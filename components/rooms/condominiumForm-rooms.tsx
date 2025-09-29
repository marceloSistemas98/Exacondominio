"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"

// Types
interface CondominiumFormData {
    name: string
    address: string
    units: number
    type: 'residential' | 'commercial' | 'mixed'
    description: string
}

interface CondominiumFormProps {
    onSubmit: (data: CondominiumFormData) => void
    isSubmitting?: boolean
}

// Constants
const buildingTypes = [
    { value: "residential", label: "Residencial" },
    { value: "commercial", label: "Comercial" },
    { value: "mixed", label: "Uso Mixto" },
] as const

export function CondominiumForm({ onSubmit, isSubmitting = false }: CondominiumFormProps) {
    // Hooks
    const { toast } = useToast()
    const [formData, setFormData] = useState<CondominiumFormData>({
        name: "",
        address: "",
        units: 1,
        type: "residential",
        description: ""
    })

    // Handlers
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        try {
            await onSubmit(formData)
            toast({
                title: "Condominio registrado",
                description: "El condominio se ha creado correctamente",
            })
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo crear el condominio",
                variant: "destructive",
            })
        }
    }

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: id === 'units' ? parseInt(value) || 0 : value
        }))
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Nombre del Condominio</Label>
                <Input
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej: Residencial El Bosque"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                    id="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Dirección completa"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="units">Número de Unidades</Label>
                <Input
                    id="units"
                    type="number"
                    value={formData.units}
                    onChange={handleInputChange}
                    min={1}
                    required
                    disabled={isSubmitting}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="type">Tipo de Edificio</Label>
                <Select
                    value={formData.type}
                    onValueChange={(value: CondominiumFormData['type']) => 
                        setFormData(prev => ({ ...prev, type: value }))
                    }
                    disabled={isSubmitting}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                        {buildingTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                                {type.label}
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
                    onChange={handleInputChange}
                    placeholder="Descripción del condominio..."
                    className="min-h-[100px]"
                    required
                    disabled={isSubmitting}
                />
            </div>

            <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Guardando...' : 'Guardar Condominio'}
            </Button>
        </form>
    )
}