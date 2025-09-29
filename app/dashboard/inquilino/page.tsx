'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  Home,
  DollarSign,
  Calendar,
  FileText,
  Phone,
  Mail,
  AlertCircle,
  CheckCircle,
  Clock,
  Wrench,
  Users,
  Plus,
  MessageSquare,
  Shield
} from 'lucide-react';

// Datos de ejemplo para un inquilino
const inquilinoData = {
  id: '3',
  name: 'Carlos Ruiz',
  email: 'carlos.ruiz@email.com',
  phone: '+54 11 3456-7890',
  document: '34567890',
  property: {
    id: '1',
    name: 'ElevaGreen Waterfront',
    unit: 'Apt 502',
    address: 'Puerto Madero Este 789, Puerto Madero',
    area: '95m²',
    rent: 180000,
    expenses: 45000,
    owner: 'Patricia López',
    ownerPhone: '+54 11 4567-8905',
    ownerEmail: 'patricia.lopez@email.com',
    leaseStart: '2023-06-01',
    leaseEnd: '2025-06-01'
  }
};

const recentPayments = [
  {
    id: 'PAY-001',
    concept: 'Alquiler Enero 2024',
    amount: 180000,
    date: '2024-01-05',
    status: 'pagado',
    type: 'alquiler'
  },
  {
    id: 'PAY-002',
    concept: 'Expensas Enero 2024',
    amount: 45000,
    date: '2024-01-05',
    status: 'pagado',
    type: 'expensas'
  },
  {
    id: 'PAY-003',
    concept: 'Alquiler Febrero 2024',
    amount: 180000,
    date: '2024-02-05',
    status: 'pendiente',
    type: 'alquiler'
  }
];

const maintenanceRequests = [
  {
    id: 'MANT-001',
    description: 'Aire acondicionado no enfría correctamente',
    status: 'pendiente',
    priority: 'media',
    date: '2024-01-22',
    category: 'climatizacion'
  },
  {
    id: 'MANT-002',
    description: 'Canilla de cocina gotea',
    status: 'en_progreso',
    priority: 'baja',
    date: '2024-01-20',
    category: 'plomeria',
    assignedTo: 'Juan Pérez - Plomero'
  },
  {
    id: 'MANT-003',
    description: 'Problema con cerradura principal',
    status: 'completado',
    priority: 'alta',
    date: '2024-01-15',
    category: 'cerrajeria',
    assignedTo: 'María López - Cerrajera'
  }
];

const buildingInfo = {
  amenities: [
    'Piscina climatizada',
    'Gimnasio 24hs',
    'Sala de reuniones',
    'Parrillas',
    'Seguridad 24hs',
    'Concierge'
  ],
  rules: [
    'Horario de silencio: 22:00 - 08:00',
    'No se permiten mascotas en áreas comunes',
    'Reserva previa para uso de amenities',
    'Máximo 2 invitados por unidad en piscina'
  ],
  contacts: {
    administration: '+54 11 4567-8905',
    security: '+54 11 4567-8906',
    maintenance: '+54 11 4567-8907'
  }
};

export default function InquilinoPage() {
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [maintenanceForm, setMaintenanceForm] = useState({
    category: '',
    priority: 'media',
    description: '',
    location: ''
  });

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

  const handleMaintenanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!maintenanceForm.category || !maintenanceForm.description) {
      toast.error("Por favor complete todos los campos obligatorios");
      return;
    }

    toast.success("Solicitud de mantenimiento enviada exitosamente");
    
    setMaintenanceForm({
      category: '',
      priority: 'media',
      description: '',
      location: ''
    });
    setIsMaintenanceModalOpen(false);
  };

  const totalMonthlyPayment = inquilinoData.property.rent + inquilinoData.property.expenses;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Portal del Inquilino</h1>
          <p className="text-muted-foreground">Bienvenido, {inquilinoData.name}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium">{inquilinoData.name}</p>
            <p className="text-xs text-muted-foreground">{inquilinoData.property.unit}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
            <Home className="h-5 w-5 text-green-600" />
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Mi Unidad</p>
                <p className="text-2xl font-bold">{inquilinoData.property.unit}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pago Mensual</p>
                <p className="text-2xl font-bold">${totalMonthlyPayment.toLocaleString()}</p>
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
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Contrato hasta</p>
                <p className="text-lg font-bold">{new Date(inquilinoData.property.leaseEnd).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="property" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="property">Mi Propiedad</TabsTrigger>
          <TabsTrigger value="payments">Pagos</TabsTrigger>
          <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
          <TabsTrigger value="building">Edificio</TabsTrigger>
        </TabsList>

        <TabsContent value="property" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Información de la Propiedad</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Edificio:</span>
                    <span className="font-medium">{inquilinoData.property.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Unidad:</span>
                    <span className="font-medium">{inquilinoData.property.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dirección:</span>
                    <span className="font-medium">{inquilinoData.property.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Área:</span>
                    <span className="font-medium">{inquilinoData.property.area}</span>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">Costos Mensuales</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Alquiler:</span>
                      <span>${inquilinoData.property.rent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expensas:</span>
                      <span>${inquilinoData.property.expenses.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-1">
                      <span>Total:</span>
                      <span>${totalMonthlyPayment.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información del Propietario</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nombre:</span>
                    <span className="font-medium">{inquilinoData.property.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Teléfono:</span>
                    <span className="font-medium">{inquilinoData.property.ownerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium">{inquilinoData.property.ownerEmail}</span>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">Contrato</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Inicio:</span>
                      <span>{new Date(inquilinoData.property.leaseStart).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fin:</span>
                      <span>{new Date(inquilinoData.property.leaseEnd).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button size="sm" className="flex-1">
                    <Phone className="h-4 w-4 mr-2" />
                    Llamar
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Pagos</CardTitle>
              <CardDescription>Consulta tus pagos de alquiler y expensas</CardDescription>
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
                        <p className="font-medium">{payment.concept}</p>
                        <p className="text-sm text-muted-foreground capitalize">{payment.type}</p>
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
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Solicitudes de Mantenimiento</h2>
              <p className="text-muted-foreground">Gestiona las solicitudes de tu unidad</p>
            </div>
            <Dialog open={isMaintenanceModalOpen} onOpenChange={setIsMaintenanceModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Solicitud
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Nueva Solicitud de Mantenimiento</DialogTitle>
                </DialogHeader>
                
                <form onSubmit={handleMaintenanceSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría *</Label>
                    <Select value={maintenanceForm.category} onValueChange={(value) => setMaintenanceForm(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="plomeria">Plomería</SelectItem>
                        <SelectItem value="electricidad">Electricidad</SelectItem>
                        <SelectItem value="climatizacion">Climatización</SelectItem>
                        <SelectItem value="cerrajeria">Cerrajería</SelectItem>
                        <SelectItem value="pintura">Pintura</SelectItem>
                        <SelectItem value="otros">Otros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Prioridad</Label>
                    <Select value={maintenanceForm.priority} onValueChange={(value) => setMaintenanceForm(prev => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="baja">Baja</SelectItem>
                        <SelectItem value="media">Media</SelectItem>
                        <SelectItem value="alta">Alta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Ubicación específica</Label>
                    <Input
                      id="location"
                      placeholder="Ej: Baño principal, cocina, living..."
                      value={maintenanceForm.location}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción del problema *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe detalladamente el problema..."
                      value={maintenanceForm.description}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsMaintenanceModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      Enviar Solicitud
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {maintenanceRequests.map((request) => (
                  <div key={request.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{request.description}</h4>
                        <p className="text-sm text-muted-foreground capitalize">Categoría: {request.category}</p>
                        {request.assignedTo && (
                          <p className="text-sm text-muted-foreground">Asignado a: {request.assignedTo}</p>
                        )}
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

        <TabsContent value="building" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Amenities Disponibles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {buildingInfo.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reglamento del Edificio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {buildingInfo.rules.map((rule, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{rule}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Contactos Importantes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 border rounded-lg">
                    <Phone className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-medium">Administración</h4>
                    <p className="text-sm text-muted-foreground">{buildingInfo.contacts.administration}</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-medium">Seguridad</h4>
                    <p className="text-sm text-muted-foreground">{buildingInfo.contacts.security}</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Wrench className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <h4 className="font-medium">Mantenimiento</h4>
                    <p className="text-sm text-muted-foreground">{buildingInfo.contacts.maintenance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
