"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Eye, Calendar, Users } from "lucide-react"

const announcements = [
  {
    id: 1,
    title: "Mantenimiento de Ascensores",
    content: "Se realizará mantenimiento preventivo de todos los ascensores el próximo martes de 9:00 AM a 2:00 PM.",
    priority: "high",
    date: "2024-01-15",
    author: "Administración",
    views: 142,
    status: "active",
  },
  {
    id: 2,
    title: "Reunión de Consorcio",
    content:
      "Convocatoria a reunión ordinaria de consorcio para el día 25 de enero a las 19:00 horas en el salón de eventos.",
    priority: "medium",
    date: "2024-01-14",
    author: "Administración",
    views: 98,
    status: "active",
  },
  {
    id: 3,
    title: "Nuevas Normas de Piscina",
    content:
      "Se establecen nuevos horarios y normas de uso para la piscina comunitaria. Vigente desde el 1 de febrero.",
    priority: "low",
    date: "2024-01-13",
    author: "Administración",
    views: 76,
    status: "active",
  },
]

export function AnnouncementsList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Comunicados</CardTitle>
            <CardDescription>Avisos y comunicaciones oficiales</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Comunicado
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Comunicado</DialogTitle>
                <DialogDescription>Publica un nuevo comunicado para todos los residentes</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" placeholder="Título del comunicado" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Contenido</Label>
                  <Textarea id="content" placeholder="Escribe el contenido del comunicado..." rows={4} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Prioridad</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar prioridad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Baja</SelectItem>
                      <SelectItem value="medium">Media</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsDialogOpen(false)}>Publicar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-sm">{announcement.title}</h3>
                    <Badge
                      variant={
                        announcement.priority === "high"
                          ? "destructive"
                          : announcement.priority === "medium"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {announcement.priority === "high"
                        ? "Alta"
                        : announcement.priority === "medium"
                          ? "Media"
                          : "Baja"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{announcement.content}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{announcement.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{announcement.views} vistas</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{announcement.author}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
