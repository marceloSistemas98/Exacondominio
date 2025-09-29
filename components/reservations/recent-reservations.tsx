import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, User, MoreHorizontal } from "lucide-react"

const recentReservations = [
  {
    id: 1,
    space: "Salón de Eventos",
    resident: "María González",
    unit: "Apt 301",
    date: "2024-01-20",
    time: "18:00-22:00",
    status: "confirmed",
    amount: 150,
  },
  {
    id: 2,
    space: "Piscina",
    resident: "Carlos Ruiz",
    unit: "Apt 102",
    date: "2024-01-21",
    time: "10:00-14:00",
    status: "pending",
    amount: 80,
  },
  {
    id: 3,
    space: "Gimnasio",
    resident: "Ana López",
    unit: "Apt 205",
    date: "2024-01-19",
    time: "07:00-09:00",
    status: "completed",
    amount: 40,
  },
  {
    id: 4,
    space: "Sala de Reuniones",
    resident: "Pedro Martín",
    unit: "Apt 401",
    date: "2024-01-22",
    time: "15:00-17:00",
    status: "confirmed",
    amount: 50,
  },
]

export function RecentReservations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservas Recientes</CardTitle>
        <CardDescription>Últimas reservas realizadas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentReservations.map((reservation) => (
            <div key={reservation.id} className="border rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-medium">{reservation.space}</h4>
                    <Badge
                      variant={
                        reservation.status === "confirmed"
                          ? "secondary"
                          : reservation.status === "pending"
                            ? "outline"
                            : reservation.status === "completed"
                              ? "default"
                              : "destructive"
                      }
                      className="text-xs"
                    >
                      {reservation.status === "confirmed"
                        ? "Confirmada"
                        : reservation.status === "pending"
                          ? "Pendiente"
                          : reservation.status === "completed"
                            ? "Completada"
                            : "Cancelada"}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <User className="h-3 w-3" />
                      <span>
                        {reservation.resident} - {reservation.unit}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>
                        {reservation.date} • {reservation.time}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">${reservation.amount}</p>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent">
          Ver todas las reservas
        </Button>
      </CardContent>
    </Card>
  )
}
