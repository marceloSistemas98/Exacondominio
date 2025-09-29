"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Siren, Shield, Zap, Plus } from "lucide-react"

const emergencyAlerts = [
  {
    id: 1,
    type: "fire",
    title: "Simulacro de Incendio",
    message: "Se realizará simulacro de evacuación el próximo viernes a las 10:00 AM",
    date: "2024-01-10",
    status: "scheduled",
    recipients: 150,
  },
  {
    id: 2,
    type: "maintenance",
    title: "Corte de Agua Programado",
    message: "Corte de suministro de agua por mantenimiento de tanques. Duración estimada: 4 horas",
    date: "2024-01-08",
    status: "sent",
    recipients: 150,
  },
]

const alertTypes = [
  { value: "fire", label: "Incendio", icon: AlertTriangle, color: "text-red-500" },
  { value: "security", label: "Seguridad", icon: Shield, color: "text-yellow-500" },
  { value: "maintenance", label: "Mantenimiento", icon: Zap, color: "text-blue-500" },
  { value: "general", label: "General", icon: Siren, color: "text-gray-500" },
]

export function EmergencyAlerts() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [alertForm, setAlertForm] = useState({
    type: "",
    title: "",
    message: "",
    priority: "high",
  })

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Siren className="h-5 w-5 text-red-500" />
              <span>Sistema de Alertas de Emergencia</span>
            </CardTitle>
            <CardDescription>Gestión de comunicaciones críticas y emergencias</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nueva Alerta
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Crear Alerta de Emergencia</DialogTitle>
                <DialogDescription>Esta alerta se enviará inmediatamente a todos los residentes</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="alert-type">Tipo de Alerta</Label>
                  <Select value={alertForm.type} onValueChange={(value) => setAlertForm({ ...alertForm, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo de alerta" />
                    </SelectTrigger>
                    <SelectContent>
                      {alertTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center space-x-2">
                            <type.icon className={`h-4 w-4 ${type.color}`} />
                            <span>{type.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alert-title">Título</Label>
                  <Input
                    id="alert-title"
                    placeholder="Título de la alerta"
                    value={alertForm.title}
                    onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alert-message">Mensaje</Label>
                  <Textarea
                    id="alert-message"
                    placeholder="Mensaje de la alerta..."
                    rows={3}
                    value={alertForm.message}
                    onChange={(e) => setAlertForm({ ...alertForm, message: e.target.value })}
                  />
                </div>
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Esta alerta se enviará inmediatamente a todos los residentes via push notification, SMS y email.
                  </AlertDescription>
                </Alert>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button variant="destructive" onClick={() => setIsDialogOpen(false)}>
                    Enviar Alerta
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          {emergencyAlerts.map((alert) => {
            const alertType = alertTypes.find((type) => type.value === alert.type) || alertTypes[3]
            return (
              <div key={alert.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full bg-gray-100`}>
                      <alertType.icon className={`h-4 w-4 ${alertType.color}`} />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{alert.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                    </div>
                  </div>
                  <Badge variant={alert.status === "sent" ? "secondary" : "outline"} className="text-xs">
                    {alert.status === "sent" ? "Enviada" : "Programada"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{alert.date}</span>
                  <span>{alert.recipients} destinatarios</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-medium text-sm mb-2">Protocolos de Emergencia</h4>
          <div className="grid gap-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-3 w-3 text-red-500" />
              <span>Incendio: Evacuación inmediata, punto de encuentro en el estacionamiento</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-3 w-3 text-yellow-500" />
              <span>Seguridad: Contactar a seguridad interna y autoridades si es necesario</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-3 w-3 text-blue-500" />
              <span>Mantenimiento: Notificar a residentes con 24h de anticipación</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
