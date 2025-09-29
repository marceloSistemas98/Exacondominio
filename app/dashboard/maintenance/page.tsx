"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

// Components
import { MaintenanceForm } from "@/components/maintenance/maintenance-form"
import { MaintenanceList } from "@/components/maintenance/maintenance-list"
import { MaintenanceCalendar } from "@/components/maintenance/maintenanceCalendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

// Types de  Maintenance 
interface MaintenanceRequest {
  id: string
  title: string
  description: string
  area: string
  date: Date
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in-progress' | 'completed'
}

type MaintenanceFormData = Omit<MaintenanceRequest, 'id' | 'status'>

export default function MaintenancePage() {
  // State
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([])

  // Handlers
  const handleMaintenanceSubmit = (data: MaintenanceFormData) => {
    const newRequest: MaintenanceRequest = {
      ...data,
      id: crypto.randomUUID(),
      status: 'pending'
    }
    setMaintenanceRequests(prev => [...prev, newRequest])
    setIsDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    setMaintenanceRequests(prev => prev.filter(request => request.id !== id))
  }

  const handleUpdateStatus = (id: string, status: MaintenanceRequest['status']) => {
    setMaintenanceRequests(prev => 
      prev.map(request => request.id === id ? { ...request, status } : request)
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Gestión de Mantenimiento</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Mantenimiento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Registrar Mantenimiento</DialogTitle>
            </DialogHeader>
            <MaintenanceForm onSubmit={handleMaintenanceSubmit} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes Pendientes</CardTitle>
            <p className="text-sm text-muted-foreground">
              {maintenanceRequests.filter(r => r.status === 'pending').length} pendientes
            </p>
          </CardHeader>
          <CardContent>
            <MaintenanceList 
              requests={maintenanceRequests}
              onDelete={handleDelete}
              onUpdateStatus={handleUpdateStatus}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Calendario de Mantenimiento</CardTitle>
          </CardHeader>
          <CardContent>
            <MaintenanceCalendar events={maintenanceRequests} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}