"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, Play, Pause, Maximize, Settings } from "lucide-react"

const cameras = [
  {
    id: 1,
    name: "Entrada Principal",
    location: "Lobby",
    status: "active",
    recording: true,
    lastMotion: "Hace 2 min",
  },
  {
    id: 2,
    name: "Entrada Garaje",
    location: "Estacionamiento",
    status: "active",
    recording: true,
    lastMotion: "Hace 5 min",
  },
  {
    id: 3,
    name: "Piscina",
    location: "Área Recreativa",
    status: "active",
    recording: false,
    lastMotion: "Hace 1 hora",
  },
  {
    id: 4,
    name: "Entrada Peatonal",
    location: "Lateral",
    status: "maintenance",
    recording: false,
    lastMotion: "Hace 3 horas",
  },
  {
    id: 5,
    name: "Salón de Eventos",
    location: "Planta Baja",
    status: "active",
    recording: true,
    lastMotion: "Hace 30 min",
  },
  {
    id: 6,
    name: "Gimnasio",
    location: "Planta Baja",
    status: "active",
    recording: true,
    lastMotion: "Hace 15 min",
  },
]

export function CameraGrid() {
  const [selectedCamera, setSelectedCamera] = useState<number | null>(null)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Camera className="h-5 w-5" />
              <span>Grid de Cámaras</span>
            </CardTitle>
            <CardDescription>Monitoreo en tiempo real de todas las cámaras</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Configurar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cameras.map((camera) => (
            <div
              key={camera.id}
              className={`relative border rounded-lg overflow-hidden cursor-pointer transition-all ${
                selectedCamera === camera.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedCamera(camera.id)}
            >
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                {camera.status === "active" ? (
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-white/60 mx-auto mb-2" />
                    <p className="text-white/60 text-xs">Feed en vivo</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-red-400 mx-auto mb-2" />
                    <p className="text-red-400 text-xs">Sin señal</p>
                  </div>
                )}
              </div>

              <div className="absolute top-2 left-2">
                <Badge variant={camera.status === "active" ? "secondary" : "destructive"} className="text-xs">
                  {camera.status === "active" ? "En línea" : "Fuera de línea"}
                </Badge>
              </div>

              <div className="absolute top-2 right-2 flex space-x-1">
                {camera.recording && <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>}
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2">
                <p className="text-xs font-medium">{camera.name}</p>
                <p className="text-xs text-white/70">{camera.location}</p>
                <p className="text-xs text-white/70">Último movimiento: {camera.lastMotion}</p>
              </div>

              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <div className="flex space-x-2">
                  <Button size="sm" variant="secondary">
                    {camera.recording ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button size="sm" variant="secondary">
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedCamera && (
          <div className="mt-4 p-4 border rounded-lg bg-muted/50">
            <h3 className="font-medium text-sm mb-2">
              Cámara seleccionada: {cameras.find((c) => c.id === selectedCamera)?.name}
            </h3>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                Ver en pantalla completa
              </Button>
              <Button size="sm" variant="outline">
                Descargar grabación
              </Button>
              <Button size="sm" variant="outline">
                Configurar alertas
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
