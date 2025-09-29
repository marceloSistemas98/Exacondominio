"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Settings, Users, DollarSign } from "lucide-react"

const spaces = [
  {
    id: 1,
    name: "Salón de Eventos",
    capacity: 50,
    rate: 150,
    occupancy: 85,
    status: "active",
    description: "Espacio amplio para celebraciones",
  },
  {
    id: 2,
    name: "Piscina",
    capacity: 30,
    rate: 80,
    occupancy: 60,
    status: "active",
    description: "Piscina climatizada con área de descanso",
  },
  {
    id: 3,
    name: "Cancha de Tenis",
    capacity: 4,
    rate: 60,
    occupancy: 45,
    status: "maintenance",
    description: "Cancha profesional con iluminación",
  },
  {
    id: 4,
    name: "Gimnasio",
    capacity: 15,
    rate: 40,
    occupancy: 70,
    status: "active",
    description: "Equipamiento completo de ejercicio",
  },
]

export function SpaceOverview() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedSpace, setSelectedSpace] = useState<(typeof spaces)[0] | null>(null)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Espacios Comunes</CardTitle>
            <CardDescription>Gestión y configuración de espacios</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="mr-2 h-4 w-4" />
                Configurar
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Configurar Espacio</DialogTitle>
                <DialogDescription>Editar configuración del espacio seleccionado</DialogDescription>
              </DialogHeader>
              {selectedSpace && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="space-name">Nombre del Espacio</Label>
                    <Input id="space-name" defaultValue={selectedSpace.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="space-description">Descripción</Label>
                    <Textarea id="space-description" defaultValue={selectedSpace.description} rows={3} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="capacity">Capacidad</Label>
                      <Input id="capacity" type="number" defaultValue={selectedSpace.capacity} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rate">Tarifa por día</Label>
                      <Input id="rate" type="number" defaultValue={selectedSpace.rate} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="active-status">Espacio activo</Label>
                      <p className="text-xs text-muted-foreground">Permitir nuevas reservas</p>
                    </div>
                    <Switch id="active-status" defaultChecked={selectedSpace.status === "active"} />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={() => setIsDialogOpen(false)}>Guardar Cambios</Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {spaces.map((space) => (
            <div key={space.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-sm">{space.name}</h3>
                    <Badge variant={space.status === "active" ? "secondary" : "destructive"} className="text-xs">
                      {space.status === "active" ? "Activo" : "Mantenimiento"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{space.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{space.capacity} personas</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-3 w-3" />
                      <span>${space.rate}/día</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedSpace(space)
                    setIsDialogOpen(true)
                  }}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Ocupación del mes</span>
                  <span>{space.occupancy}%</span>
                </div>
                <Progress value={space.occupancy} className="h-2" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
