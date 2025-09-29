'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { CheckCircle, Download, Plus, Search, Filter, Save, Edit } from "lucide-react"
import { toast } from "sonner"


////pagina para pagos
const allPayments = [
  {
    id: "PAY-001",
    unit: "Apt 301",
    resident: "María González",
    amount: 850,
    date: "2024-01-15",
    method: "Transferencia bancaria",
    status: "completed",
    concept: "Cuota mensual enero",
    reference: "TXN-001-2024",
    notes: "Pago puntual"
  },
  {
    id: "PAY-002",
    unit: "Apt 201",
    resident: "Pedro Martín",
    amount: 850,
    date: "2024-01-14",
    method: "Pago en línea",
    status: "completed",
    concept: "Cuota mensual enero",
    reference: "TXN-002-2024",
    notes: "Pago con tarjeta de crédito"
  },
  {
    id: "PAY-003",
    unit: "Apt 105",
    resident: "Ana López",
    amount: 850,
    date: "2024-01-13",
    method: "Efectivo",
    status: "completed",
    concept: "Cuota mensual enero",
    reference: "TXN-003-2024",
    notes: "Pago en administración"
  },
  {
    id: "PAY-004",
    unit: "Apt 402",
    resident: "Carlos Ruiz",
    amount: 850,
    date: "2024-01-12",
    method: "Transferencia bancaria",
    status: "completed",
    concept: "Cuota mensual enero",
    reference: "TXN-004-2024",
    notes: "Incluye multa por retraso"
  },
  {
    id: "PAY-005",
    unit: "Apt 503",
    resident: "Laura Fernández",
    amount: 1200,
    date: "2024-01-11",
    method: "Cheque",
    status: "pending",
    concept: "Cuota mensual + reserva salón",
    reference: "TXN-005-2024",
    notes: "Pendiente de verificación"
  },
  {
    id: "PAY-006",
    unit: "Apt 102",
    resident: "Roberto Silva",
    amount: 850,
    date: "2024-01-10",
    method: "Pago en línea",
    status: "completed",
    concept: "Cuota mensual enero",
    reference: "TXN-006-2024",
    notes: "Pago automático"
  }
];

interface PaymentFormData {
  unit: string;
  resident: string;
  amount: string;
  date: string;
  method: string;
  status: string;
  concept: string;
  reference: string;
  notes: string;
}

export function AllPaymentsView() {
  const [payments, setPayments] = useState(allPayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<any>(null);
  const [formData, setFormData] = useState<PaymentFormData>({
    unit: "",
    resident: "",
    amount: "",
    date: "",
    method: "",
    status: "completed",
    concept: "",
    reference: "",
    notes: ""
  });

  // Filter payments based on search and status
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleInputChange = (field: keyof PaymentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.unit || !formData.resident || !formData.amount || !formData.date) {
      toast.error("Por favor complete todos los campos obligatorios");
      return;
    }

    const newPayment = {
      id: editingPayment ? editingPayment.id : `PAY-${String(payments.length + 1).padStart(3, '0')}`,
      unit: formData.unit,
      resident: formData.resident,
      amount: parseFloat(formData.amount),
      date: formData.date,
      method: formData.method,
      status: formData.status as "completed" | "pending",
      concept: formData.concept,
      reference: formData.reference || `TXN-${String(payments.length + 1).padStart(3, '0')}-2024`,
      notes: formData.notes
    };

    if (editingPayment) {
      setPayments(prev => prev.map(p => p.id === editingPayment.id ? newPayment : p));
      toast.success("Pago actualizado exitosamente");
    } else {
      setPayments(prev => [...prev, newPayment]);
      toast.success("Nuevo pago guardado exitosamente");
    }

    // Reset form
    setFormData({
      unit: "",
      resident: "",
      amount: "",
      date: "",
      method: "",
      status: "completed",
      concept: "",
      reference: "",
      notes: ""
    });
    setEditingPayment(null);
    setIsFormOpen(false);
  };

  const handleEdit = (payment: any) => {
    setEditingPayment(payment);
    setFormData({
      unit: payment.unit,
      resident: payment.resident,
      amount: payment.amount.toString(),
      date: payment.date,
      method: payment.method,
      status: payment.status,
      concept: payment.concept,
      reference: payment.reference,
      notes: payment.notes
    });
    setIsFormOpen(true);
  };

  const handleNewPayment = () => {
    setEditingPayment(null);
    setFormData({
      unit: "",
      resident: "",
      amount: "",
      date: "",
      method: "",
      status: "completed",
      concept: "",
      reference: "",
      notes: ""
    });
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header with filters and actions */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-2xl">Todos los Pagos</CardTitle>
              <CardDescription>Gestión completa de pagos del condominio</CardDescription>
            </div>
            <div className="flex gap-2">
              <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleNewPayment} className="bg-green-600 hover:bg-green-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Pago
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingPayment ? 'Editar Pago' : 'Registrar Nuevo Pago'}
                    </DialogTitle>
                    <DialogDescription>
                      {editingPayment ? 'Modifique los datos del pago' : 'Complete la información del pago'}
                    </DialogDescription>
                  </DialogHeader>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="unit">Unidad *</Label>
                        <Input
                          id="unit"
                          placeholder="Ej: Apt 301"
                          value={formData.unit}
                          onChange={(e) => handleInputChange('unit', e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="resident">Propietario/Residente *</Label>
                        <Input
                          id="resident"
                          placeholder="Nombre completo"
                          value={formData.resident}
                          onChange={(e) => handleInputChange('resident', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="amount">Monto *</Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={formData.amount}
                          onChange={(e) => handleInputChange('amount', e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="date">Fecha *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="method">Método de Pago</Label>
                        <Select value={formData.method} onValueChange={(value) => handleInputChange('method', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar método" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Transferencia bancaria">Transferencia bancaria</SelectItem>
                            <SelectItem value="Pago en línea">Pago en línea</SelectItem>
                            <SelectItem value="Efectivo">Efectivo</SelectItem>
                            <SelectItem value="Cheque">Cheque</SelectItem>
                            <SelectItem value="Tarjeta de crédito">Tarjeta de crédito</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="status">Estado</Label>
                        <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="completed">Completado</SelectItem>
                            <SelectItem value="pending">Pendiente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="concept">Concepto</Label>
                      <Input
                        id="concept"
                        placeholder="Ej: Cuota mensual enero"
                        value={formData.concept}
                        onChange={(e) => handleInputChange('concept', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reference">Referencia</Label>
                      <Input
                        id="reference"
                        placeholder="Número de referencia"
                        value={formData.reference}
                        onChange={(e) => handleInputChange('reference', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notas</Label>
                      <Textarea
                        id="notes"
                        placeholder="Observaciones adicionales"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                      <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit" className="bg-green-600 hover:bg-green-700">
                        <Save className="mr-2 h-4 w-4" />
                        {editingPayment ? 'Actualizar' : 'Guardar'} Pago
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exportar
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por propietario, unidad o ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="completed">Completados</SelectItem>
                  <SelectItem value="pending">Pendientes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payments List */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Pagos ({filteredPayments.length})</CardTitle>
          <CardDescription>
            Mostrando {filteredPayments.length} de {payments.length} pagos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="p-4 border rounded-lg hover:bg-accent/5 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-2 rounded-full ${
                      payment.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      <CheckCircle className={`h-4 w-4 ${
                        payment.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                      }`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <h4 className="font-medium text-lg">{payment.unit}</h4>
                        <Badge variant={payment.status === 'completed' ? 'default' : 'secondary'}>
                          {payment.status === 'completed' ? 'Completado' : 'Pendiente'}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-1">{payment.resident}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-muted-foreground">
                        <div>
                          <span className="font-medium">Fecha:</span> {payment.date}
                        </div>
                        <div>
                          <span className="font-medium">Método:</span> {payment.method}
                        </div>
                        <div>
                          <span className="font-medium">Referencia:</span> {payment.reference}
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                          <span className="font-medium">Concepto:</span> {payment.concept}
                        </div>
                        {payment.notes && (
                          <div className="sm:col-span-2 lg:col-span-3">
                            <span className="font-medium">Notas:</span> {payment.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">${payment.amount}</p>
                      <p className="text-xs text-muted-foreground">{payment.id}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(payment)}
                      className="ml-2"
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredPayments.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>No se encontraron pagos que coincidan con los filtros aplicados.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                ${filteredPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Recaudado</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {filteredPayments.filter(p => p.status === 'completed').length}
              </p>
              <p className="text-sm text-muted-foreground">Pagos Completados</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {filteredPayments.filter(p => p.status === 'pending').length}
              </p>
              <p className="text-sm text-muted-foreground">Pagos Pendientes</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {filteredPayments.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Pagos</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
