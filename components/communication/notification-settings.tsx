import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Smartphone, Mail, MessageSquare } from "lucide-react"

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-5 w-5" />
          <span>Configuración de Notificaciones</span>
        </CardTitle>
        <CardDescription>Personaliza cómo y cuándo se envían las notificaciones</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-medium text-sm">Canales de Notificación</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="push-notifications">Notificaciones Push</Label>
                  <p className="text-xs text-muted-foreground">Enviar notificaciones a la app móvil</p>
                </div>
              </div>
              <Switch id="push-notifications" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="email-notifications">Notificaciones por Email</Label>
                  <p className="text-xs text-muted-foreground">Enviar copia por correo electrónico</p>
                </div>
              </div>
              <Switch id="email-notifications" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="sms-notifications">Notificaciones SMS</Label>
                  <p className="text-xs text-muted-foreground">Solo para emergencias</p>
                </div>
              </div>
              <Switch id="sms-notifications" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Horarios de Envío</h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Hora de inicio</Label>
              <Select defaultValue="08:00">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="07:00">07:00</SelectItem>
                  <SelectItem value="08:00">08:00</SelectItem>
                  <SelectItem value="09:00">09:00</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Hora de fin</Label>
              <Select defaultValue="22:00">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20:00">20:00</SelectItem>
                  <SelectItem value="21:00">21:00</SelectItem>
                  <SelectItem value="22:00">22:00</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Tipos de Notificación</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="payment-reminders">Recordatorios de pago</Label>
              <Switch id="payment-reminders" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="maintenance-alerts">Alertas de mantenimiento</Label>
              <Switch id="maintenance-alerts" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="security-alerts">Alertas de seguridad</Label>
              <Switch id="security-alerts" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="general-announcements">Comunicados generales</Label>
              <Switch id="general-announcements" defaultChecked />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
