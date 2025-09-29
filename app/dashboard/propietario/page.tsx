'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Building2,
  DollarSign,
  Calendar,
  FileText,
  Phone,
  Mail,
  AlertCircle,
  CheckCircle,
  Clock,
  Home,
  Wrench,
  Users
} from 'lucide-react';

// Datos de ejemplo para un propietario
const propietarioData = {
  id: '2',
  name: 'María González',
  email: 'maria.gonzalez@email.com',
  phone: '+54 11 2345-6789',
  document: '23456789',
  properties: [
    {
      id: '1',
      name: 'ElevaGreen Residencial Norte',
      unit: 'Apt 301',
      address: 'Av. Libertador 2847, Palermo',
      type: 'Departamento',
      area: '85m²',
      status: 'ocupado',
      monthlyFee: 85000,
      tenant: 'Carlos Mendoza'
    },
    {
      id: '2',
      name: 'ElevaGreen Towers',
      unit: 'Apt 1205',
      address: 'Av. Santa Fe 3210, Barrio Norte',
      type: 'Departamento',
      area: '120m²',
      status: 'disponible',
      monthlyFee: 120000,
      tenant: null
    }
  ]
};

const recentPayments = [
  {
    id: 'PAY-001',
    property: 'Apt 301 - ElevaGreen Norte',
    amount: 85000,
    date: '2024-01-15',
    status: 'pagado',
    concept: 'Expensas Enero 2024'
  },
  {
    id: 'PAY-002',
    property: 'Apt 1205 - ElevaGreen Towers',
    amount: 120000,
    date: '2024-01-15',
    status: 'pagado',
    concept: 'Expensas Enero 2024'
  },
  {
    id: 'PAY-003',
    property: 'Apt 301 - ElevaGreen Norte',
    amount: 85000,
    date: '2024-02-15',
    status: 'pendiente',
    concept: 'Expensas Febrero 2024'
  }
];

const maintenanceRequests = [
  {
    id: 'MANT-001',
    property: 'Apt 301',
    description: 'Filtración en baño principal',
    status: 'en_progreso',
    priority: 'alta',
    date: '2024-01-20',
    assignedTo: 'Juan Pérez - Plomero'
  },
  {
    id: 'MANT-002',
    property: 'Apt 1205',
    description: 'Cambio de cerradura',
    status: 'completado',
    priority: 'media',
    date: '2024-01-18',
    assignedTo: 'María López - Cerrajera'
  }
];

const notifications = [
  {
    id: 'NOT-001',
    title: 'Reunión de Consorcio',
    message: 'Se convoca a reunión ordinaria para el 15 de febrero a las 19:00hs',
    date: '2024-01-25',
    type: 'info',
    read: false
  },
  {
    id: 'NOT-002',
    title: 'Mantenimiento Ascensores',
    message: 'El día 28/01 se realizará mantenimiento preventivo de ascensores',
    date: '2024-01-24',
    type: 'warning',
    read: true
  }
];

export default function PropietarioPage() {
  const [selectedProperty, setSelectedProperty] = useState(propietarioData.properties[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ocupado': return 'bg-blue-100 text-blue-800';
      case 'disponible': return 'bg-green-100 text-green-800';
      case 'mantenimiento': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'pagado': return 'bg-green-100 text-green-800';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'vencido': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMaintenanceStatusColor = (status: string) => {
    switch (status) {
      case 'completado': return 'bg-green-100 text-green-800';
      case 'en_progreso': return 'bg-blue-100 text-blue-800';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta': return 'bg-red-100 text-red-800';
      case 'media': return 'bg-yellow-100 text-yellow-800';
      case 'baja': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Portal del Propietario</h1>
          <p className="text-muted-foreground">Bienvenido, {propietarioData.name}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium">{propietarioData.name}</p>
            <p className="text-xs text-muted-foreground">{propietarioData.email}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
            <Users className="h-5 w-5 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Propiedades</p>
                <p className="text-2xl font-bold">{propietarioData.properties.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Expensas Mes</p>
                <p className="text-2xl font-bold">
                  ${propietarioData.properties.reduce((sum, prop) => sum + prop.monthlyFee, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Wrench className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Mantenimientos</p>
                <p className="text-2xl font-bold">{maintenanceRequests.filter(r => r.status !== 'completado').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Notificaciones</p>
                <p className="text-2xl font-bold">{notifications.filter(n => !n.read).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="properties" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="properties">Mis Propiedades</TabsTrigger>
          <TabsTrigger value="payments">Pagos</TabsTrigger>
          <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
        </TabsList>

        <TabsContent value="properties" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mis Propiedades</CardTitle>
              <CardDescription>Gestiona tus propiedades en ElevaGreen</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {propietarioData.properties.map((property) => (
                  <Card key={property.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{property.unit}</h3>
                          <p className="text-sm text-muted-foreground">{property.name}</p>
                        </div>
                        <Badge className={getStatusColor(property.status)}>
                          {property.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Dirección:</span>
                          <span>{property.address}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Área:</span>
                          <span>{property.area}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Expensas:</span>
                          <span className="font-semibold">${property.monthlyFee.toLocaleString()}</span>
                        </div>
                        {property.tenant && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Inquilino:</span>
                            <span>{property.tenant}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4 flex gap-2">
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4 mr-2" />
                          Ver Detalles
                        </Button>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-2" />
                          Contactar Admin
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Pagos</CardTitle>
              <CardDescription>Consulta tus pagos y expensas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${payment.status === 'pagado' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                        {payment.status === 'pagado' ? 
                          <CheckCircle className="h-4 w-4 text-green-600" /> :
                          <Clock className="h-4 w-4 text-yellow-600" />
                        }
                      </div>
                      <div>
                        <p className="font-medium">{payment.property}</p>
                        <p className="text-sm text-muted-foreground">{payment.concept}</p>
                        <p className="text-xs text-muted-foreground">{payment.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${payment.amount.toLocaleString()}</p>
                      <Badge className={getPaymentStatusColor(payment.status)}>
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes de Mantenimiento</CardTitle>
              <CardDescription>Estado de tus solicitudes de mantenimiento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceRequests.map((request) => (
                  <div key={request.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{request.property} - {request.description}</h4>
                        <p className="text-sm text-muted-foreground">Asignado a: {request.assignedTo}</p>
                        <p className="text-xs text-muted-foreground">Fecha: {request.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getMaintenanceStatusColor(request.status)}>
                          {request.status.replace('_', ' ')}
                        </Badge>
                        <Badge className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notificaciones</CardTitle>
              <CardDescription>Mantente informado sobre tu condominio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-4 border rounded-lg ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium">{notification.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.date}</p>
                      </div>
                      {!notification.read && (
                        <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
