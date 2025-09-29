"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/context/auth-context"
import { USER_ROLES } from "@/utils/constants"
import { LoadingSpinner } from "../common/loading-spinner"



export function ProfileForm() {
  const { state } = useAuth()
  const [formData, setFormData] = useState({
    name: state.user?.name || "",
    email: state.user?.email || "",
    phone: "",
    unit: state.user?.unit || "",
    role: state.user?.role || "",
  })
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setIsLoading(true)

    try {
      // TODO: Implement actual profile update API call
      console.log("Updating profile:", formData)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess("Perfil actualizado exitosamente")
    } catch (err) {
      setError("Error al actualizar el perfil. Por favor, intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return "Administrador"
      case USER_ROLES.RESIDENT:
        return "Residente"
      case USER_ROLES.SECURITY:
        return "Seguridad"
      case USER_ROLES.MAINTENANCE:
        return "Mantenimiento"
      default:
        return role
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {success && (
        <Alert>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Nombre Completo</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          placeholder="Juan Pérez"
          required
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          placeholder="tu@email.com"
          required
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Teléfono</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => handleInputChange("phone", e.target.value)}
          placeholder="+1 234 567 8900"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="role">Rol</Label>
          <Input id="role" value={getRoleLabel(formData.role)} disabled className="bg-muted" />
          <p className="text-xs text-muted-foreground">El rol no puede ser modificado por el usuario</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="unit">Unidad</Label>
          <Input
            id="unit"
            value={formData.unit}
            onChange={(e) => handleInputChange("unit", e.target.value)}
            placeholder="Ej: 101, A-205"
            disabled={isLoading}
          />
        </div>
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size="sm" className="mr-2" />
            Actualizando...
          </>
        ) : (
          "Actualizar Perfil"
        )}
      </Button>
    </form>
  )
}
