import { SecurityMonitoring } from "@/components/security/security-monitoring"
import { CameraGrid } from "@/components/security/camera-grid"

export default function SecurityMonitoringPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Monitoreo de Seguridad</h1>
        <p className="text-muted-foreground">Vigilancia en tiempo real y análisis de video</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CameraGrid />
        </div>
        <div>
          <SecurityMonitoring />
        </div>
      </div>
    </div>
  )
}
