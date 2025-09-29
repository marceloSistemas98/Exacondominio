"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Plus, Clock, User, Phone } from "lucide-react"

const visitors = [
  {
    id: 1,
    name: "Roberto Silva",
    phone: "+1234567890",
    visitingUnit: "Apt 301",
    visitingResident: "María González",
    entryTime: "14:30",
    status: "inside",
    purpose: "Visita familiar",
  },
  {
    id: 2,
    name: "Ana Martínez",
    phone: "+1234567891",
    visitingUnit: "Apt 205",
    visitingResident: "Pedro López",
    entryTime: "13:15",
    status: "inside",
    purpose: "Entrega de paquete",
  },
  {
    id: 3,
    name: "Luis Rodríguez",
    phone: "+1234567892",
    visitingUnit: "Apt 102",
    visitingResident: "Carlos Ruiz",
    entryTime: "12:45",
    status: "exited",
    purpose: "Mantenimiento",
  },
  {
    id: 4,
    name: "Carmen Vega",
    phone: "+1234567893",
    visitingUnit: "Apt 401",
    visitingResident: "Laura Silva",
    entryTime: "11:20",
    status: "inside",
    purpose: "Visita social",
  },
]

export function VisitorManagement() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newVisitor, setNewVisitor] = useState({
    name: "",
    phone: "",
    visitingUnit: "",
    purpose: "",
  })

  const activeVisitors = visitors.filter((v) => v.status === "inside").length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <span>Gestión de Visitantes</span>
            </CardTitle>
            <CardDescription>Control automático de visitantes</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Registrar Visitante
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Visitante</DialogTitle>
                <DialogDescription>Autorizar el ingreso de un visitante</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="visitor-name">Nombre del Visitante</Label>
                  <Input
                    id="visitor-name"
                    placeholder="Nombre completo"
                    value={newVisitor.name}
                    onChange={(e) => setNewVisitor({ ...newVisitor, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visitor-phone">Teléfono</Label>
                  <Input
                    id="visitor-phone"
                    placeholder="Número de contacto"
                    value={newVisitor.phone}
                    onChange={(e) => setNewVisitor({ ...newVisitor, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visiting-unit">Unidad a Visitar</Label>
                  <Select
                    value={newVisitor.visitingUnit}
                    onValueChange={(value) => setNewVisitor({ ...newVisitor, visitingUnit: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar unidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apt-301">Apt 301 - María González</SelectItem>
                      <SelectItem value="apt-205">Apt 205 - Pedro López</SelectItem>
                      <SelectItem value="apt-102">Apt 102 - Carlos Ruiz</SelectItem>
                      <SelectItem value="apt-401">Apt 401 - Laura Silva</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visit-purpose">Motivo de la Visita</Label>
                  <Select
                    value={newVisitor.purpose}
                    onValueChange={(value) => setNewVisitor({ ...newVisitor, purpose: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar motivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family">Visita familiar</SelectItem>
                      <SelectItem value="social">Visita social</SelectItem>
                      <SelectItem value="delivery">Entrega de paquete</SelectItem>
                      <SelectItem value="maintenance">Mantenimiento</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>Autorizar Ingreso</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Visitantes Activos</span>
          </div>
          <Badge variant="secondary">{activeVisitors}</Badge>
        </div>

        <div className="space-y-3">
          {visitors.slice(0, 4).map((visitor) => (
            <div key={visitor.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-primary/10">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{visitor.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>Visitando: {visitor.visitingUnit}</span>
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    <span>{visitor.entryTime}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                    <Phone className="h-3 w-3" />
                    <span>{visitor.phone}</span>
                    <span>•</span>
                    <span>{visitor.purpose}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={visitor.status === "inside" ? "secondary" : "outline"} className="text-xs">
                  {visitor.status === "inside" ? "Dentro" : "Salió"}
                </Badge>
                {visitor.status === "inside" && (
                  <Button variant="outline" size="sm">
                    Registrar Salida
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
