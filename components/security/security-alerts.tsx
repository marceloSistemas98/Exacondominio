"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Car, Eye, Brain, Clock, MapPin, CheckCircle, XCircle } from "lucide-react"

const anomalyAlerts = [
  {
    id: 1,
    type: "behavior",
    title: "Comportamiento Sospechoso Detectado",
    description: "Persona merodeando en el área de estacionamiento por más de 20 minutos",
    location: "Estacionamiento Nivel B1",
    time: "14:32",
    severity: "high",
    status: "active",
    confidence: 87,
  },
  {
    id: 2,
    type: "access",
    title: "Intento de Acceso No Autorizado",
    description: "Múltiples intentos fallidos de reconocimiento facial",
    location: "Entrada Principal",
    time: "13:45",
    severity: "medium",
    status: "resolved",
    confidence: 92,
  },
]

const vehicleAlerts = [
  {
    id: 1,
    plate: "ABC-123",
    type: "unauthorized",
    time: "15:20",
    location: "Entrada Vehicular",
    status: "active",
    confidence: 94,
  },
  {
    id: 2,
    plate: "XYZ-789",
    type: "visitor",
    time: "14:55",
    location: "Entrada Vehicular",
    status: "authorized",
    confidence: 98,
  },
  {
    id: 3,
    plate: "DEF-456",
    type: "resident",
    time: "14:30",
    location: "Entrada Vehicular",
    status: "authorized",
    confidence: 96,
  },
]

export function SecurityAlerts() {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-primary" />
          <span>Sistema de Seguridad Inteligente</span>
        </CardTitle>
        <CardDescription>Detección de anomalías y reconocimiento vehicular con IA</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="anomalies" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="anomalies">Detección de Anomalías</TabsTrigger>
            <TabsTrigger value="vehicles">Reconocimiento Vehicular</TabsTrigger>
          </TabsList>

          <TabsContent value="anomalies" className="space-y-4">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                El sistema de IA está monitoreando continuamente las cámaras de seguridad para detectar comportamientos
                anómalos.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              {anomalyAlerts.map((alert) => (
                <div key={alert.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div
                        className={`p-2 rounded-full ${
                          alert.severity === "high"
                            ? "bg-red-100 text-red-600"
                            : alert.severity === "medium"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {alert.type === "behavior" ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <AlertTriangle className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-sm mb-1">{alert.title}</h3>
                        <p className="text-xs text-muted-foreground mb-2">{alert.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{alert.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{alert.time}</span>
                          </div>
                          <span>Confianza: {alert.confidence}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          alert.severity === "high"
                            ? "destructive"
                            : alert.severity === "medium"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-xs"
                      >
                        {alert.severity === "high" ? "Alta" : alert.severity === "medium" ? "Media" : "Baja"}
                      </Badge>
                      {alert.status === "active" ? (
                        <Button variant="outline" size="sm">
                          Investigar
                        </Button>
                      ) : (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vehicles" className="space-y-4">
            <Alert>
              <Car className="h-4 w-4" />
              <AlertDescription>
                Sistema OCR activo en todas las entradas vehiculares. Reconocimiento automático de placas en tiempo
                real.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              {vehicleAlerts.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Car className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium font-mono">{vehicle.plate}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{vehicle.time}</span>
                        <span>•</span>
                        <span>{vehicle.location}</span>
                        <span>•</span>
                        <span>Confianza: {vehicle.confidence}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {vehicle.status === "authorized" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    <Badge
                      variant={
                        vehicle.type === "resident"
                          ? "secondary"
                          : vehicle.type === "visitor"
                            ? "outline"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                      {vehicle.type === "resident"
                        ? "Residente"
                        : vehicle.type === "visitor"
                          ? "Visitante"
                          : "No Autorizado"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
