import { CommunicationOverview } from "@/components/communication/communication-overview"
import { AnnouncementsList } from "@/components/communication/announcements-list"
import { MessageCenter } from "@/components/communication/message-center"
import { EmergencyAlerts } from "@/components/communication/emergency-alerts"

export default function CommunicationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Centro de Comunicación</h1>
        <p className="text-muted-foreground">Gestión de comunicados, mensajes y alertas</p>
      </div>

      <CommunicationOverview />

      <div className="grid gap-6 lg:grid-cols-2">
        <AnnouncementsList />
        <MessageCenter />
      </div>

      <EmergencyAlerts />
    </div>
  )
}
