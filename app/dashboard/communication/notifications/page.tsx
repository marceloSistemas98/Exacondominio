import { NotificationCenter } from "@/components/communication/notification-center"
import { NotificationSettings } from "@/components/communication/notification-settings"

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestión de Notificaciones</h1>
        <p className="text-muted-foreground">Configuración y envío de notificaciones push</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <NotificationCenter />
        <NotificationSettings />
      </div>
    </div>
  )
}
