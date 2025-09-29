import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Activity, Camera, Shield, AlertTriangle, Eye, Zap } from "lucide-react"

const systemStatus = [
  { name: "Reconocimiento Facial", status: "active", uptime: 99.8 },
  { name: "Detección de Anomalías", status: "active", uptime: 98.5 },
  { name: "OCR Vehicular", status: "active", uptime: 97.2 },
  { name: "Análisis de Comportamiento", status: "maintenance", uptime: 85.0 },
]

const recentEvents = [
  {
    id: 1,
    type: "access",
    message: "Acceso autorizado - María González",
    time: "15:32",
    severity: "info",
  },
  {
    id: 2,
    type: "anomaly",
    message: "Comportamiento sospechoso detectado en Lobby",
    time: "15:28",
    severity: "warning",
  },
  {
    id: 3,
    type: "vehicle",
    message: "Vehículo no autorizado detectado",
    time: "15:20",
    severity: "alert",
  },
  {
    id: 4,
    type: "visitor",
    message: "Nuevo visitante registrado",
    time: "15:15",
    severity: "info",
  },
]

export function SecurityMonitoring() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Estado del Sistema</span>
          </CardTitle>
          <CardDescription>Monitoreo de servicios de seguridad</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {systemStatus.map((system) => (
            <div key={system.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">{system.name}</span>
                <Badge variant={system.status === "active" ? "secondary" : "destructive"} className="text-xs">
                  {system.status === "active" ? "Activo" : "Mantenimiento"}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Tiempo de actividad</span>
                  <span>{system.uptime}%</span>
                </div>
                <Progress value={system.uptime} className="h-2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="h-5 w-5" />
            <span>Eventos Recientes</span>
          </CardTitle>
          <CardDescription>Actividad de seguridad en tiempo real</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentEvents.map((event) => (
            <div key={event.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/50">
              <div
                className={`p-1 rounded-full ${
                  event.severity === "alert"
                    ? "bg-red-100 text-red-600"
                    : event.severity === "warning"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-blue-100 text-blue-600"
                }`}
              >
                {event.type === "access" && <Shield className="h-3 w-3" />}
                {event.type === "anomaly" && <AlertTriangle className="h-3 w-3" />}
                {event.type === "vehicle" && <Zap className="h-3 w-3" />}
                {event.type === "visitor" && <Camera className="h-3 w-3" />}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium">{event.message}</p>
                <p className="text-xs text-muted-foreground">{event.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Activar Alerta General
          </Button>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <Camera className="mr-2 h-4 w-4" />
            Ver Todas las Cámaras
          </Button>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            <Shield className="mr-2 h-4 w-4" />
            Bloquear Accesos
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
