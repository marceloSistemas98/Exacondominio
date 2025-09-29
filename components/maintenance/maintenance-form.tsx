"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface MaintenanceFormData {
  title: string
  description: string
  area: string
  date: Date
  priority: 'high' | 'medium' | 'low'
}

interface MaintenanceFormProps {
  onSubmit: (data: MaintenanceFormData) => void
}

const areas = [
  { value: "common", label: "Áreas Comunes" },
  { value: "elevator", label: "Ascensores" },
  { value: "pool", label: "Piscina" },
  { value: "gym", label: "Gimnasio" },
  { value: "parking", label: "Estacionamiento" },
  { value: "garden", label: "Jardines" },
]

const priorities = [
  { value: "high", label: "Alta", color: "text-red-500" },
  { value: "medium", label: "Media", color: "text-yellow-500" },
  { value: "low", label: "Baja", color: "text-green-500" },
]

export function MaintenanceForm({ onSubmit }: MaintenanceFormProps) {
  const [formData, setFormData] = useState<MaintenanceFormData>({
    title: "",
    description: "",
    area: "",
    date: new Date(),
    priority: "medium"
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Título</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Ej: Reparación de ascensor"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="area">Área</Label>
        <Select
          value={formData.area}
          onValueChange={(value) => setFormData({ ...formData, area: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar área" />
          </SelectTrigger>
          <SelectContent>
            {areas.map((area) => (
              <SelectItem key={area.value} value={area.value}>
                {area.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Fecha</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !formData.date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formData.date ? format(formData.date, "PPP") : "Seleccionar fecha"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={formData.date}
              onSelect={(date) => date && setFormData({ ...formData, date })}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label htmlFor="priority">Prioridad</Label>
        <Select
          value={formData.priority}
          onValueChange={(value: 'high' | 'medium' | 'low') => 
            setFormData({ ...formData, priority: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar prioridad" />
          </SelectTrigger>
          <SelectContent>
            {priorities.map((priority) => (
              <SelectItem key={priority.value} value={priority.value}>
                {priority.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe el mantenimiento requerido..."
          className="min-h-[100px]"
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Guardar
      </Button>
    </form>
  )
}