"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Users, Calendar, TrendingUp } from "lucide-react"

const usageData = [
  { name: "Salón de Eventos", value: 35, color: "#3b82f6" },
  { name: "Piscina", value: 25, color: "#8b5cf6" },
  { name: "Gimnasio", value: 20, color: "#06b6d4" },
  { name: "Cancha de Tenis", value: 15, color: "#84cc16" },
  { name: "Otros", value: 5, color: "#6b7280" },
]

const timeSlots = [
  { time: "Mañana (8-12h)", usage: 25, popular: false },
  { time: "Tarde (12-18h)", usage: 45, popular: false },
  { time: "Noche (18-22h)", usage: 85, popular: true },
  { time: "Fin de semana", usage: 90, popular: true },
]

const insights = [
  {
    iconName: "TrendingUp",
    title: "Pico de demanda",
    description: "Viernes y sábados por la noche son los más solicitados",
    trend: "up",
  },
  {
    iconName: "Users",
    title: "Capacidad promedio",
    description: "73% de ocupación en espacios durante eventos",
    trend: "stable",
  },
  {
    iconName: "Calendar",
    title: "Reservas anticipadas",
    description: "85% de las reservas se hacen con más de 7 días de anticipación",
    trend: "up",
  },
]

export function UsageAnalytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Análisis de Uso</CardTitle>
        <CardDescription>Patrones de uso y tendencias</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={usageData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {usageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Horarios de Mayor Demanda</h3>
          <div className="space-y-3">
            {timeSlots.map((slot) => (
              <div key={slot.time} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{slot.time}</span>
                    {slot.popular && (
                      <Badge variant="secondary" className="text-xs">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{slot.usage}%</span>
                </div>
                <Progress value={slot.usage} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Insights del Sistema</h3>
          <div className="space-y-3">
            {insights.map((insight, index) => {
              const IconComponent = insight.iconName === "TrendingUp" ? TrendingUp : 
                                   insight.iconName === "Users" ? Users : Calendar;
              return (
                <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="p-2 rounded-full bg-primary/10">
                    <IconComponent className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{insight.title}</p>
                    <p className="text-xs text-muted-foreground">{insight.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
