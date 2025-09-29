// components/finance/account-status.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  TrendingDown,
  Download,
  Eye
} from 'lucide-react';

interface EstadoCuenta {
  propietarioId: string;
  nombrePropietario: string;
  unidad: string;
  condominio: string;
  saldoActual: number;
  cuotasVencidas: number;
  proximoPago: {
    fecha: string;
    monto: number;
    concepto: string;
  };
  historialPagos: PagoHistorial[];
  gastosPendientes: GastoPendiente[];
  estadoGeneral: 'al_dia' | 'mora' | 'critico';
}

interface PagoHistorial {
  id: string;
  fecha: string;
  concepto: string;
  monto: number;
  estado: 'pagado' | 'pendiente' | 'vencido';
  metodoPago?: string;
}

interface GastoPendiente {
  id: string;
  concepto: string;
  monto: number;
  fechaVencimiento: string;
  categoria: 'mantenimiento' | 'administracion' | 'servicios' | 'especial';
  prioridad: 'alta' | 'media' | 'baja';
}

export default function AccountStatus() {
  const [estadoCuenta, setEstadoCuenta] = useState<EstadoCuenta | null>(null);
  const [loading, setLoading] = useState(true);
  const [vistaActual, setVistaActual] = useState<'resumen' | 'historial' | 'pendientes'>('resumen');

  useEffect(() => {
    // Simular carga de datos - reemplazar con llamada real a API
    const cargarEstadoCuenta = async () => {
      try {
        // Datos simulados
        const datosSimulados: EstadoCuenta = {
          propietarioId: 'prop_001',
          nombrePropietario: 'Carlos Mendoza',
          unidad: 'Apto 4B',
          condominio: 'ElevaGreen Residencial',
          saldoActual: -1250.00,
          cuotasVencidas: 2,
          proximoPago: {
            fecha: '2024-02-15',
            monto: 850.00,
            concepto: 'Cuota Administración Febrero'
          },
          historialPagos: [
            {
              id: 'pago_001',
              fecha: '2024-01-15',
              concepto: 'Cuota Administración Enero',
              monto: 850.00,
              estado: 'pagado',
              metodoPago: 'Transferencia Bancaria'
            },
            {
              id: 'pago_002',
              fecha: '2023-12-15',
              concepto: 'Cuota Administración Diciembre',
              monto: 850.00,
              estado: 'vencido'
            },
            {
              id: 'pago_003',
              fecha: '2023-11-15',
              concepto: 'Cuota Administración Noviembre',
              monto: 850.00,
              estado: 'vencido'
            },
            {
              id: 'pago_004',
              fecha: '2023-10-15',
              concepto: 'Mantenimiento Especial',
              monto: 400.00,
              estado: 'pagado',
              metodoPago: 'Efectivo'
            }
          ],
          gastosPendientes: [
            {
              id: 'gasto_001',
              concepto: 'Cuota Administración Febrero',
              monto: 850.00,
              fechaVencimiento: '2024-02-15',
              categoria: 'administracion',
              prioridad: 'alta'
            },
            {
              id: 'gasto_002',
              concepto: 'Mantenimiento Elevadores',
              monto: 150.00,
              fechaVencimiento: '2024-02-20',
              categoria: 'mantenimiento',
              prioridad: 'media'
            },
            {
              id: 'gasto_003',
              concepto: 'Seguridad Adicional',
              monto: 200.00,
              fechaVencimiento: '2024-02-28',
              categoria: 'servicios',
              prioridad: 'baja'
            }
          ],
          estadoGeneral: 'mora'
        };

        setEstadoCuenta(datosSimulados);
        setLoading(false);
      } catch (error) {
        console.error('Error cargando estado de cuenta:', error);
        setLoading(false);
      }
    };

    cargarEstadoCuenta();
  }, []);

  const obtenerColorEstado = (estado: string) => {
    switch (estado) {
      case 'al_dia': return 'text-green-600 bg-green-100';
      case 'mora': return 'text-yellow-600 bg-yellow-100';
      case 'critico': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const obtenerIconoEstado = (estado: string) => {
    switch (estado) {
      case 'pagado': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pendiente': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'vencido': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const obtenerColorPrioridad = (prioridad: string) => {
    switch (prioridad) {
      case 'alta': return 'bg-red-500';
      case 'media': return 'bg-yellow-500';
      case 'baja': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!estadoCuenta) {
    return (
      <div className="text-center p-8">
        <p className="text-gray-500">No se pudo cargar el estado de cuenta</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con información del propietario */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{estadoCuenta.nombrePropietario}</h2>
            <p className="text-gray-600">{estadoCuenta.unidad} - {estadoCuenta.condominio}</p>
            <div className="mt-2">
              <Badge className={obtenerColorEstado(estadoCuenta.estadoGeneral)}>
                {estadoCuenta.estadoGeneral === 'al_dia' ? 'Al Día' :
                 estadoCuenta.estadoGeneral === 'mora' ? 'En Mora' : 'Estado Crítico'}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Saldo Actual</p>
            <p className={`text-2xl font-bold ${estadoCuenta.saldoActual < 0 ? 'text-red-600' : 'text-green-600'}`}>
              ${Math.abs(estadoCuenta.saldoActual).toLocaleString()}
              {estadoCuenta.saldoActual < 0 && ' (Debe)'}
            </p>
          </div>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cuotas Vencidas</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{estadoCuenta.cuotasVencidas}</div>
            <p className="text-xs text-muted-foreground">Requieren pago inmediato</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximo Pago</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${estadoCuenta.proximoPago.monto}</div>
            <p className="text-xs text-muted-foreground">
              Vence: {new Date(estadoCuenta.proximoPago.fecha).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gastos Pendientes</CardTitle>
            <DollarSign className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{estadoCuenta.gastosPendientes.length}</div>
            <p className="text-xs text-muted-foreground">Conceptos por pagar</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de contenido */}
      <Tabs defaultValue="resumen" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="resumen">Resumen</TabsTrigger>
          <TabsTrigger value="historial">Historial</TabsTrigger>
          <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
        </TabsList>

        <TabsContent value="resumen" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Próximo Pago</CardTitle>
              <CardDescription>Información del siguiente pago programado</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <div>
                  <h4 className="font-medium">{estadoCuenta.proximoPago.concepto}</h4>
                  <p className="text-sm text-gray-600">
                    Vencimiento: {new Date(estadoCuenta.proximoPago.fecha).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">
                    ${estadoCuenta.proximoPago.monto}
                  </p>
                  <Button size="sm" className="mt-2">
                    Pagar Ahora
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {estadoCuenta.cuotasVencidas > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Pagos Vencidos</CardTitle>
                <CardDescription>Cuotas que requieren atención inmediata</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {estadoCuenta.historialPagos
                    .filter(pago => pago.estado === 'vencido')
                    .map((pago) => (
                    <div key={pago.id} className="flex justify-between items-center p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <h5 className="font-medium">{pago.concepto}</h5>
                        <p className="text-sm text-gray-600">
                          Vencido: {new Date(pago.fecha).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">${pago.monto}</p>
                        <Badge variant="destructive">Vencido</Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="destructive" className="w-full mt-4">
                  Regularizar Pagos Vencidos
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="historial" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Historial de Pagos</CardTitle>
                  <CardDescription>Registro completo de transacciones</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {estadoCuenta.historialPagos.map((pago) => (
                  <div key={pago.id} className="flex justify-between items-center p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {obtenerIconoEstado(pago.estado)}
                      <div>
                        <h5 className="font-medium">{pago.concepto}</h5>
                        <p className="text-sm text-gray-600">
                          {new Date(pago.fecha).toLocaleDateString()}
                          {pago.metodoPago && ` • ${pago.metodoPago}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${pago.monto}</p>
                      <Badge variant={
                        pago.estado === 'pagado' ? 'default' :
                        pago.estado === 'pendiente' ? 'secondary' : 'destructive'
                      }>
                        {pago.estado === 'pagado' ? 'Pagado' :
                         pago.estado === 'pendiente' ? 'Pendiente' : 'Vencido'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pendientes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gastos Pendientes</CardTitle>
              <CardDescription>Conceptos próximos a vencer</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {estadoCuenta.gastosPendientes.map((gasto) => (
                  <div key={gasto.id} className="flex justify-between items-center p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${obtenerColorPrioridad(gasto.prioridad)}`}></div>
                      <div>
                        <h5 className="font-medium">{gasto.concepto}</h5>
                        <p className="text-sm text-gray-600">
                          Vence: {new Date(gasto.fechaVencimiento).toLocaleDateString()}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {gasto.categoria}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${gasto.monto}</p>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Pendiente:</span>
                  <span className="text-xl font-bold">
                    ${estadoCuenta.gastosPendientes.reduce((sum, gasto) => sum + gasto.monto, 0)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}