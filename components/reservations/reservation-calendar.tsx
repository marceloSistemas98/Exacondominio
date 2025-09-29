"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

const mockReservations = [
  {
    id: 1,
    space: "Salón de Eventos",
    date: "2024-01-20",
    time: "18:00-22:00",
    resident: "María González - Apt 301",
    status: "confirmed",
    amount: 150,
  },
  {
    id: 2,
    space: "Piscina",
    date: "2024-01-21",
    time: "10:00-14:00",
    resident: "Carlos Ruiz - Apt 102",
    status: "pending",
    amount: 80,
  },
  {
    id: 3,
    space: "Cancha de Tenis",
    date: "2024-01-22",
    time: "16:00-18:00",
    resident: "Ana López - Apt 205",
    status: "confirmed",
    amount: 60,
  },
]

const spaces = [
  { id: 1, name: "Salón de Eventos", capacity: 50, rate: 150 },
  { id: 2, name: "Piscina", capacity: 30, rate: 80 },
  { id: 3, name: "Cancha de Tenis", capacity: 4, rate: 60 },
  { id: 4, name: "Gimnasio", capacity: 15, rate: 40 },
  { id: 5, name: "Sala de Reuniones", capacity: 12, rate: 50 },
]

export function ReservationCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", { month: "long", year: "numeric" })
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Calendario de Reservas</CardTitle>
            <CardDescription>Gestión de reservas de espacios comunes</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nueva Reserva
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Crear Nueva Reserva</DialogTitle>
                <DialogDescription>Reservar un espacio común para un residente</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="resident">Residente</Label>
                  <Input id="resident" placeholder="Nombre del residente y unidad" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="space">Espacio</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar espacio" />
                    </SelectTrigger>
                    <SelectContent>
                      {spaces.map((space) => (
                        <SelectItem key={space.id} value={space.id.toString()}>
                          {space.name} - ${space.rate}/día
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Horario</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar horario" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Mañana (8:00-12:00)</SelectItem>
                        <SelectItem value="afternoon">Tarde (14:00-18:00)</SelectItem>
                        <SelectItem value="evening">Noche (18:00-22:00)</SelectItem>
                        <SelectItem value="full">Día completo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notas adicionales</Label>
                  <Textarea id="notes" placeholder="Detalles de la reserva..." rows={3} />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>Crear Reserva</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Calendar Header */}
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="text-lg font-semibold capitalize">{formatDate(currentDate)}</h3>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}

            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="p-2"></div>
            ))}

            {days.map((day) => {
              const dateStr = `2024-01-${day.toString().padStart(2, "0")}`
              const dayReservations = mockReservations.filter((r) => r.date === dateStr)

              return (
                <div
                  key={day}
                  className="p-2 min-h-[80px] border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedDate(dateStr)}
                >
                  <div className="text-sm font-medium mb-1">{day}</div>
                  <div className="space-y-1">
                    {dayReservations.slice(0, 2).map((reservation) => (
                      <div key={reservation.id} className="text-xs p-1 rounded bg-primary/10 text-primary truncate">
                        {reservation.space}
                      </div>
                    ))}
                    {dayReservations.length > 2 && (
                      <div className="text-xs text-muted-foreground">+{dayReservations.length - 2} más</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
