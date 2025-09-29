"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Send, Users, Clock } from "lucide-react"

const notificationHistory = [
  {
    id: 1,
    title: "Pago de cuotas vencido",
    message: "Recordatorio: Su cuota mensual está vencida",
    recipients: 23,
    sent: "2024-01-15 09:30",
    type: "payment",
    status: "delivered",
  },
  {
    id: 2,
    title: "Mantenimiento programado",
    message: "Mantenimiento de ascensores mañana de 9-14h",
    recipients: 150,
    sent: "2024-01-14 16:00",
    type: "maintenance",
    status: "delivered",
  },
  {
    id: 3,
    title: "Nueva reserva disponible",
    message: "El salón de eventos está disponible para reservas",
    recipients: 150,
    sent: "2024-01-13 10:15",
    type: "general",
    status: "delivered",
  },
]

export function NotificationCenter() {
  const [notification, setNotification] = useState({
    title: "",
    message: "",
    recipients: "all",
    type: "general",
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Bell className="h-5 w-5" />
          <span>Centro de Notificaciones</span>
        </CardTitle>
        <CardDescription>Envío de notificaciones push a residentes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-medium text-sm">Enviar Nueva Notificación</h3>

          <div className="space-y-2">
            <Label htmlFor="notification-title">Título</Label>
            <Input
              id="notification-title"
              placeholder="Título de la notificación"
              value={notification.title}
              onChange={(e) => setNotification({ ...notification, title: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notification-message">Mensaje</Label>
            <Textarea
              id="notification-message"
              placeholder="Contenido de la notificación..."
              rows={3}
              value={notification.message}
              onChange={(e) => setNotification({ ...notification, message: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Destinatarios</Label>
              <Select
                value={notification.recipients}
                onValueChange={(value) => setNotification({ ...notification, recipients: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los residentes</SelectItem>
                  <SelectItem value="owners">Solo propietarios</SelectItem>
                  <SelectItem value="tenants">Solo inquilinos</SelectItem>
                  <SelectItem value="delinquent">Morosos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select
                value={notification.type}
                onValueChange={(value) => setNotification({ ...notification, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="payment">Pagos</SelectItem>
                  <SelectItem value="maintenance">Mantenimiento</SelectItem>
                  <SelectItem value="security">Seguridad</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button className="w-full">
            <Send className="mr-2 h-4 w-4" />
            Enviar Notificación
          </Button>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Historial de Notificaciones</h3>
          <div className="space-y-3">
            {notificationHistory.map((notif) => (
              <div key={notif.id} className="border rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-sm">{notif.title}</h4>
                    <p className="text-xs text-muted-foreground">{notif.message}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {notif.type === "payment" ? "Pagos" : notif.type === "maintenance" ? "Mantenimiento" : "General"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{notif.recipients} destinatarios</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{notif.sent}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Entregada
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
