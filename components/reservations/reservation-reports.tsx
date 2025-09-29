"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Download, TrendingUp } from "lucide-react"

const monthlyData = [
  { month: "Ene", reservations: 32, revenue: 2400 },
  { month: "Feb", reservations: 28, revenue: 2100 },
  { month: "Mar", reservations: 45, revenue: 3200 },
  { month: "Abr", reservations: 38, revenue: 2800 },
  { month: "May", reservations: 52, revenue: 3800 },
  { month: "Jun", reservations: 47, revenue: 3420 },
]

const topSpaces = [
  { name: "Salón de Eventos", reservations: 18, revenue: 2700, growth: 15 },
  { name: "Piscina", reservations: 12, revenue: 960, growth: 8 },
  { name: "Gimnasio", reservations: 9, revenue: 360, growth: -5 },
  { name: "Cancha de Tenis", reservations: 8, revenue: 480, growth: 12 },
]

export function ReservationReports() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Reportes de Reservas</CardTitle>
            <CardDescription>Análisis de rendimiento mensual</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Select defaultValue="6months">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3months">3 meses</SelectItem>
                <SelectItem value="6months">6 meses</SelectItem>
                <SelectItem value="12months">12 meses</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="reservations" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-sm">Espacios Más Populares</h3>
          <div className="space-y-3">
            {topSpaces.map((space, index) => (
              <div key={space.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{space.name}</p>
                    <p className="text-xs text-muted-foreground">{space.reservations} reservas este mes</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">${space.revenue}</p>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className={`h-3 w-3 ${space.growth > 0 ? "text-green-500" : "text-red-500"}`} />
                    <span className={`text-xs ${space.growth > 0 ? "text-green-500" : "text-red-500"}`}>
                      {space.growth > 0 ? "+" : ""}
                      {space.growth}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
