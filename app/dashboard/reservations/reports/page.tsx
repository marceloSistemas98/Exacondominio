import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReservationReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reportes de Reservas</h1>
        <p className="text-muted-foreground">Análisis de uso y rendimiento de espacios comunes</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Reportes de Reservas</CardTitle>
            <CardDescription>Análisis de rendimiento mensual</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Los reportes detallados estarán disponibles próximamente.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Análisis de Uso</CardTitle>
            <CardDescription>Patrones de uso y tendencias</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Los análisis de uso estarán disponibles próximamente.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
