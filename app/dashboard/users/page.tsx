'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Edit,
  Trash2,
  Building2,
  Home,
  Mail,
  Phone,
  Calendar,
  Shield,
  Key
} from 'lucide-react';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'propietario' | 'inquilino';
  status: 'activo' | 'inactivo' | 'pendiente';
  properties: string[];
  createdAt: string;
  lastLogin?: string;
  document: string;
}

// Datos de ejemplo
const initialUsers: User[] = [
  {
    id: '1',
    name: 'Juan Administrador',
    email: 'admin@elevagreen.com',
    phone: '+54 11 1234-5678',
    role: 'admin',
    status: 'activo',
    properties: [],
    createdAt: '2024-01-15',
    lastLogin: '2024-01-27',
    document: '12345678'
  },
  {
    id: '2',
    name: 'María González',
    email: 'maria.gonzalez@email.com',
    phone: '+54 11 2345-6789',
    role: 'propietario',
    status: 'activo',
    properties: ['ElevaGreen Residencial Norte - Apt 301', 'ElevaGreen Towers - Apt 1205'],
    createdAt: '2024-01-10',
    lastLogin: '2024-01-26',
    document: '23456789'
  },
  {
    id: '3',
    name: 'Carlos Ruiz',
    email: 'carlos.ruiz@email.com',
    phone: '+54 11 3456-7890',
    role: 'inquilino',
    status: 'activo',
    properties: ['ElevaGreen Waterfront - Apt 502'],
    createdAt: '2024-01-12',
    lastLogin: '2024-01-25',
    document: '34567890'
  },
  {
    id: '4',
    name: 'Ana López',
    email: 'ana.lopez@email.com',
    phone: '+54 11 4567-8901',
    role: 'propietario',
    status: 'pendiente',
    properties: ['ElevaGreen Eco Residences - Apt 105'],
    createdAt: '2024-01-20',
    document: '45678901'
  }
];

interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: 'propietario' | 'inquilino';
  document: string;
  properties: string[];
  notes: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    phone: '',
    role: 'propietario',
    document: '',
    properties: [],
    notes: ''
  });

  // Propiedades disponibles
  const availableProperties = [
    'ElevaGreen Residencial Norte - Apt 301',
    'ElevaGreen Residencial Norte - Apt 302',
    'ElevaGreen Business Center - Oficina 1201',
    'ElevaGreen Eco Residences - Apt 105',
    'ElevaGreen Towers - Apt 1205',
    'ElevaGreen Waterfront - Apt 502',
    'ElevaGreen Garden District - Casa 15'
  ];

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.document.includes(searchTerm);
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'propietario': return 'bg-blue-100 text-blue-800';
      case 'inquilino': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'activo': return 'bg-green-100 text-green-800';
      case 'inactivo': return 'bg-red-100 text-red-800';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Shield className="h-4 w-4" />;
      case 'propietario': return <Building2 className="h-4 w-4" />;
      case 'inquilino': return <Home className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  const handleInputChange = (field: keyof UserFormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.document) {
      toast.error("Por favor complete todos los campos obligatorios");
      return;
    }

    const newUser: User = {
      id: editingUser ? editingUser.id : `${users.length + 1}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      document: formData.document,
      properties: formData.properties,
      status: 'pendiente',
      createdAt: editingUser ? editingUser.createdAt : new Date().toISOString().split('T')[0],
      lastLogin: editingUser?.lastLogin
    };

    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...newUser, status: editingUser.status } : u));
      toast.success("Usuario actualizado exitosamente");
    } else {
      setUsers(prev => [...prev, newUser]);
      toast.success("Usuario registrado exitosamente. Pendiente de activación.");
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'propietario',
      document: '',
      properties: [],
      notes: ''
    });
    setEditingUser(null);
    setIsFormOpen(false);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role as 'propietario' | 'inquilino',
      document: user.document,
      properties: user.properties,
      notes: ''
    });
    setIsFormOpen(true);
  };

  const handleStatusChange = (userId: string, newStatus: 'activo' | 'inactivo' | 'pendiente') => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    toast.success(`Estado del usuario actualizado a ${newStatus}`);
  };

  const handleDelete = (userId: string) => {
    if (confirm('¿Está seguro de que desea eliminar este usuario?')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
      toast.success("Usuario eliminado exitosamente");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestión de Usuarios</h1>
          <p className="text-muted-foreground">Administra propietarios, inquilinos y accesos al sistema</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => {
                resetForm();
                setIsFormOpen(true);
              }}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Registrar Usuario
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingUser ? 'Editar Usuario' : 'Registrar Nuevo Usuario'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo *</Label>
                  <Input
                    id="name"
                    placeholder="Nombre completo"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="document">Documento *</Label>
                  <Input
                    id="document"
                    placeholder="DNI/CUIT"
                    value={formData.document}
                    onChange={(e) => handleInputChange('document', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+54 11 1234-5678"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Rol *</Label>
                <Select value={formData.role} onValueChange={(value: 'propietario' | 'inquilino') => handleInputChange('role', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="propietario">Propietario</SelectItem>
                    <SelectItem value="inquilino">Inquilino</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Propiedades asignadas</Label>
                <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto border rounded-md p-2">
                  {availableProperties.map((property) => (
                    <label key={property} className="flex items-center space-x-2 text-sm">
                      <input
                        type="checkbox"
                        checked={formData.properties.includes(property)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleInputChange('properties', [...formData.properties, property]);
                          } else {
                            handleInputChange('properties', formData.properties.filter(p => p !== property));
                          }
                        }}
                        className="rounded"
                      />
                      <span>{property}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas adicionales</Label>
                <Textarea
                  id="notes"
                  placeholder="Información adicional sobre el usuario"
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  {editingUser ? 'Actualizar' : 'Registrar'} Usuario
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros de Búsqueda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, email o documento..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por rol" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los roles</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="propietario">Propietario</SelectItem>
                <SelectItem value="inquilino">Inquilino</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="inactivo">Inactivo</SelectItem>
                <SelectItem value="pendiente">Pendiente</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Más Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <div className="grid gap-4">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="flex items-start space-x-4 flex-1">
                  <div className={`p-3 rounded-full ${getRoleColor(user.role)}`}>
                    {getRoleIcon(user.role)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{user.name}</h3>
                      <div className="flex gap-2">
                        <Badge className={getRoleColor(user.role)}>
                          {user.role}
                        </Badge>
                        <Badge className={getStatusColor(user.status)}>
                          {user.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2" />
                        {user.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {user.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Registro: {user.createdAt}
                      </div>
                    </div>
                    
                    {user.properties.length > 0 && (
                      <div className="mb-2">
                        <p className="text-sm font-medium mb-1">Propiedades:</p>
                        <div className="flex flex-wrap gap-1">
                          {user.properties.map((property, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {property}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2">
                  {user.role !== 'admin' && (
                    <Select
                      value={user.status}
                      onValueChange={(value: 'activo' | 'inactivo' | 'pendiente') => 
                        handleStatusChange(user.id, value)
                      }
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="activo">Activo</SelectItem>
                        <SelectItem value="inactivo">Inactivo</SelectItem>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(user)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  
                  {user.role !== 'admin' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron usuarios</h3>
            <p className="text-muted-foreground">
              Intenta ajustar los filtros de búsqueda o registra un nuevo usuario.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {users.filter(u => u.role === 'admin').length}
              </p>
              <p className="text-sm text-muted-foreground">Administradores</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {users.filter(u => u.role === 'propietario').length}
              </p>
              <p className="text-sm text-muted-foreground">Propietarios</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {users.filter(u => u.role === 'inquilino').length}
              </p>
              <p className="text-sm text-muted-foreground">Inquilinos</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {users.filter(u => u.status === 'pendiente').length}
              </p>
              <p className="text-sm text-muted-foreground">Pendientes</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
