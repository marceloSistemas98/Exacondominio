"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Brain, TrendingUp } from "lucide-react"

interface MorosityRisk {
  id: string
  resident: string
  unit: string
  riskLevel: "low" | "medium" | "high"
  probability: number
  factors: string[]
  recommendation: string
}

const mockPredictions: MorosityRisk[] = [
  {
    id: "1",
    resident: "María García",
    unit: "101",
    riskLevel: "high",
    probability: 85,
    factors: ["Pagos tardíos recurrentes", "Reducción en ingresos"],
    recommendation: "Contactar para plan de pagos",
  },
  {
    id: "2",
    resident: "Carlos López",
    unit: "205",
    riskLevel: "medium",
    probability: 65,
    factors: ["Historial de pagos irregular"],
    recommendation: "Enviar recordatorio preventivo",
  },
  {
    id: "3",
    resident: "Ana Rodríguez",
    unit: "308",
    riskLevel: "low",
    probability: 25,
    factors: ["Cambio en patrón de pagos"],
    recommendation: "Monitorear próximo mes",
  },
]

export function MorosityPrediction() {
  const getRiskBadgeVariant = (level: string) => {
    switch (level) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getRiskLabel = (level: string) => {
    switch (level) {
      case "high":
        return "Alto"
      case "medium":
        return "Medio"
      case "low":
        return "Bajo"
      default:
        return level
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Predicción IA de Morosidad</CardTitle>
            <CardDescription>Análisis predictivo de riesgo de impago</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockPredictions.map((prediction) => (
            <div key={prediction.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{prediction.resident}</p>
                  <p className="text-sm text-muted-foreground">Unidad {prediction.unit}</p>
                </div>
                <div className="text-right">
                  <Badge variant={getRiskBadgeVariant(prediction.riskLevel)}>
                    {getRiskLabel(prediction.riskLevel)}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">{prediction.probability}% probabilidad</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-1">Factores de riesgo:</p>
                <ul className="text-sm text-muted-foreground">
                  {prediction.factors.map((factor, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <AlertTriangle className="h-3 w-3" />
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm">
                  <span className="font-medium">Recomendación:</span> {prediction.recommendation}
                </p>
                <Button size="sm" variant="outline">
                  Actuar
                </Button>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Precisión del modelo: 92%</span>
              </div>
              <Button variant="ghost" size="sm">
                Ver todos los análisis
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
