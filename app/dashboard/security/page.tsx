import { SecurityOverview } from "@/components/security/security-overview"
import { AccessControl } from "@/components/security/access-control"
import { VisitorManagement } from "@/components/security/visitor-management"
import { SecurityAlerts } from "@/components/security/security-alerts"

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sistema de Seguridad</h1>
        <p className="text-muted-foreground">Control de acceso inteligente y monitoreo de seguridad</p>
      </div>

      <SecurityOverview />

      <div className="grid gap-6 lg:grid-cols-2">
        <AccessControl />
        <VisitorManagement />
      </div>

      <SecurityAlerts />
    </div>
  )
}
