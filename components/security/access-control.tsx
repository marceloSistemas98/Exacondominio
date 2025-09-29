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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, UserCheck, Camera, Plus, Clock, CheckCircle, XCircle } from "lucide-react"

const accessLogs = [
  {
    id: 1,
    type: "facial",
    resident: "María González",
    unit: "Apt 301",
    time: "08:45",
    location: "Entrada Principal",
    status: "success",
    confidence: 98.5,
  },
  {
    id: 2,
    type: "facial",
    resident: "Carlos Ruiz",
    unit: "Apt 102",
    time: "08:32",
    location: "Entrada Garaje",
    status: "success",
    confidence: 96.2,
  },
  {
    id: 3,
    type: "manual",
    resident: "Visitante - Ana López",
    unit: "Apt 205",
    time: "08:15",
    location: "Entrada Principal",
    status: "success",
    confidence: null,
  },
  {
    id: 4,
    type: "facial",
    resident: "Desconocido",
    unit: "-",
    time: "07:58",
    location: "Entrada Principal",
    status: "denied",
    confidence: 45.3,
  },
]

const cameras = [
  { id: 1, name: "Entrada Principal", status: "active", lastSeen: "Hace 2 min" },
  { id: 2, name: "Entrada Garaje", status: "active", lastSeen: "Hace 1 min" },
  { id: 3, name: "Entrada Peatonal", status: "maintenance", lastSeen: "Hace 2 horas" },
  { id: 4, name: "Lobby Principal", status: "active", lastSeen: "Hace 30 seg" },
]

export function AccessControl() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Control de Acceso</span>
            </CardTitle>
            <CardDescription>Reconocimiento facial y gestión de accesos</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Registrar Residente
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Residente</DialogTitle>
                <DialogDescription>Agregar residente al sistema de reconocimiento facial</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="resident-name">Nombre Completo</Label>
                  <Input id="resident-name" placeholder="Nombre del residente" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="resident-unit">Unidad</Label>
                  <Input id="resident-unit" placeholder="Ej: Apt 301" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="resident-phone">Teléfono</Label>
                  <Input id="resident-phone" placeholder="Número de contacto" />
                </div>
                <div className="space-y-2">
                  <Label>Captura Facial</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <Camera className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
                    <p className="text-sm text-muted-foreground">Hacer clic para capturar foto facial</p>
                    <Button variant="outline" className="mt-2 bg-transparent">
                      Activar Cámara
                    </Button>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>Registrar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="logs" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="logs">Registro de Accesos</TabsTrigger>
            <TabsTrigger value="cameras">Estado de Cámaras</TabsTrigger>
          </TabsList>

          <TabsContent value="logs" className="space-y-4">
            <div className="space-y-3">
              {accessLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      {log.type === "facial" ? (
                        <UserCheck className="h-4 w-4 text-primary" />
                      ) : (
                        <Shield className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{log.resident}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{log.time}</span>
                        <span>•</span>
                        <span>{log.location}</span>
                        {log.confidence && <span>• Confianza: {log.confidence}%</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {log.status === "success" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    <Badge variant={log.status === "success" ? "secondary" : "destructive"} className="text-xs">
                      {log.status === "success" ? "Permitido" : "Denegado"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cameras" className="space-y-4">
            <div className="space-y-3">
              {cameras.map((camera) => (
                <div key={camera.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Camera className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{camera.name}</p>
                      <p className="text-xs text-muted-foreground">{camera.lastSeen}</p>
                    </div>
                  </div>
                  <Badge variant={camera.status === "active" ? "secondary" : "destructive"} className="text-xs">
                    {camera.status === "active" ? "Activa" : "Mantenimiento"}
                  </Badge>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
