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
interface OwnerFormData {
    firstName: string
    lastName: string
    email: string
    phone: string
    documentType: 'cedula' | 'pasaporte' | 'ruc'
    documentNumber: string
    address: string
    emergencyContact: string
    emergencyPhone: string
    unitNumber: string
    ownershipType: 'propietario' | 'arrendatario' | 'familiar'
    notes: string
}

interface OwnerFormProps {
    onSubmit: (data: OwnerFormData) => void
    isSubmitting?: boolean
}

// Constants
const documentTypes = [
    { value: "cedula", label: "Cédula de Identidad" },
    { value: "pasaporte", label: "Pasaporte" },
    { value: "ruc", label: "RUC" },
] as const

const ownershipTypes = [
    { value: "propietario", label: "Propietario" },
    { value: "arrendatario", label: "Arrendatario" },
    { value: "familiar", label: "Familiar Autorizado" },
] as const

export function OwnerForm({ onSubmit, isSubmitting = false }: OwnerFormProps) {
    // Hooks
    const { toast } = useToast()
    const [formData, setFormData] = useState<OwnerFormData>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        documentType: "cedula",
        documentNumber: "",
        address: "",
        emergencyContact: "",
        emergencyPhone: "",
        unitNumber: "",
        ownershipType: "propietario",
        notes: ""
    })

    // Handlers
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        try {
            await onSubmit(formData)
            toast({
                title: "Propietario registrado",
                description: "El propietario se ha registrado correctamente",
            })
            // Reset form
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                documentType: "cedula",
                documentNumber: "",
                address: "",
                emergencyContact: "",
                emergencyPhone: "",
                unitNumber: "",
                ownershipType: "propietario",
                notes: ""
            })
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo registrar el propietario",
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
            [id]: value
        }))
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Personal Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                    Información Personal
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">Nombres</Label>
                        <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="Nombres completos"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Apellidos</Label>
                        <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            placeholder="Apellidos completos"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="documentType">Tipo de Documento</Label>
                        <Select
                            value={formData.documentType}
                            onValueChange={(value: OwnerFormData['documentType']) => 
                                setFormData(prev => ({ ...prev, documentType: value }))
                            }
                            disabled={isSubmitting}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {documentTypes.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                        {type.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="documentNumber">Número de Documento</Label>
                        <Input
                            id="documentNumber"
                            value={formData.documentNumber}
                            onChange={handleInputChange}
                            placeholder="Número de documento"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                    Información de Contacto
                </h3>
                
                <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="correo@ejemplo.com"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Ej: +593 99 123 4567"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="address">Dirección de Residencia</Label>
                    <Input
                        id="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Dirección completa"
                        required
                        disabled={isSubmitting}
                    />
                </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                    Contacto de Emergencia
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="emergencyContact">Nombre del Contacto</Label>
                        <Input
                            id="emergencyContact"
                            value={formData.emergencyContact}
                            onChange={handleInputChange}
                            placeholder="Nombre completo"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="emergencyPhone">Teléfono de Emergencia</Label>
                        <Input
                            id="emergencyPhone"
                            type="tel"
                            value={formData.emergencyPhone}
                            onChange={handleInputChange}
                            placeholder="Teléfono de contacto"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                </div>
            </div>

            {/* Property Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                    Información de la Propiedad
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="unitNumber">Número de Unidad</Label>
                        <Input
                            id="unitNumber"
                            value={formData.unitNumber}
                            onChange={handleInputChange}
                            placeholder="Ej: Apto 101, Casa 25"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="ownershipType">Tipo de Ocupación</Label>
                        <Select
                            value={formData.ownershipType}
                            onValueChange={(value: OwnerFormData['ownershipType']) => 
                                setFormData(prev => ({ ...prev, ownershipType: value }))
                            }
                            disabled={isSubmitting}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                {ownershipTypes.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                        {type.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
                <Label htmlFor="notes">Notas Adicionales</Label>
                <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Información adicional relevante..."
                    className="min-h-[80px]"
                    disabled={isSubmitting}
                />
            </div>

            <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Registrando...' : 'Registrar Propietario'}
            </Button>
        </form>
    )
}
