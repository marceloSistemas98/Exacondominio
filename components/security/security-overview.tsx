import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, Car, AlertTriangle, Eye, CheckCircle } from "lucide-react"

export function SecurityOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Accesos Hoy</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">247</div>
          <div className="flex items-center text-xs text-muted-foreground">
            <CheckCircle className="mr-1 h-3 w-3 text-green-500" />
            98.4% reconocimientos exitosos
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Visitantes Registrados</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">34</div>
          <div className="flex items-center text-xs text-muted-foreground">12 visitantes activos</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Vehículos Detectados</CardTitle>
          <Car className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">89</div>
          <div className="flex items-center text-xs text-muted-foreground">
            <Eye className="mr-1 h-3 w-3 text-blue-500" />
            OCR activo en 3 entradas
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Alertas de Seguridad</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3</div>
          <div className="flex items-center text-xs text-muted-foreground">
            <AlertTriangle className="mr-1 h-3 w-3 text-yellow-500" />2 anomalías detectadas
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
