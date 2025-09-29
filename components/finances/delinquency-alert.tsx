import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Brain, AlertTriangle, TrendingUp } from "lucide-react"

const delinquencyRisks = [
  { unit: "Apt 305", resident: "Roberto Díaz", riskScore: 85, reason: "Historial de pagos tardíos" },
  { unit: "Apt 412", resident: "Carmen Vega", riskScore: 72, reason: "Reducción en ingresos reportada" },
  { unit: "Apt 208", resident: "Miguel Torres", riskScore: 68, reason: "Patrón de pago irregular" },
]

export function DelinquencyAlert() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-primary" />
          <span>Predicción IA - Morosidad</span>
        </CardTitle>
        <CardDescription>Residentes con alto riesgo de morosidad</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            El sistema ha identificado 3 unidades con alto riesgo de morosidad para el próximo mes.
          </AlertDescription>
        </Alert>

        <div className="space-y-3">
          {delinquencyRisks.map((risk) => (
            <div key={risk.unit} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium">{risk.unit}</p>
                  <Badge
                    variant={risk.riskScore >= 80 ? "destructive" : risk.riskScore >= 70 ? "secondary" : "outline"}
                  >
                    {risk.riskScore}% riesgo
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{risk.resident}</p>
                <p className="text-xs text-muted-foreground mt-1">{risk.reason}</p>
              </div>
              <TrendingUp className="h-4 w-4 text-red-500" />
            </div>
          ))}
        </div>

        <div className="flex space-x-2">
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            Contactar
          </Button>
          <Button size="sm" className="flex-1">
            Plan de Acción
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
