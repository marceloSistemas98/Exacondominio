"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { MoreVertical, Trash2 } from "lucide-react"

interface MaintenanceRequest {
  id: string
  title: string
  description: string
  area: string
  date: Date
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in-progress' | 'completed'
}

interface MaintenanceListProps {
  requests: MaintenanceRequest[]
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: MaintenanceRequest['status']) => void
}

const priorityColors = {
  high: "bg-red-100 text-red-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-green-100 text-green-800"
}

const statusColors = {
  pending: "bg-gray-100 text-gray-800",
  'in-progress': "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800"
}

export function MaintenanceList({ requests, onDelete, onUpdateStatus }: MaintenanceListProps) {
  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div key={request.id} className="p-4 border rounded-lg hover:bg-accent/5 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div className="space-y-1">
              <h3 className="font-medium">{request.title}</h3>
              <div className="flex gap-2">
                <Badge variant="secondary" className={priorityColors[request.priority]}>
                  {request.priority}
                </Badge>
                <Badge variant="secondary" className={statusColors[request.status]}>
                  {request.status}
                </Badge>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => onUpdateStatus(request.id, 'in-progress')}
                  disabled={request.status === 'in-progress'}
                >
                  Marcar en progreso
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onUpdateStatus(request.id, 'completed')}
                  disabled={request.status === 'completed'}
                >
                  Marcar completado
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(request.id)}
                  className="text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Área: {request.area}</p>
            <p>Fecha: {request.date.toLocaleDateString()}</p>
            <p className="line-clamp-2">{request.description}</p>
          </div>
        </div>
      ))}
      {requests.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          No hay solicitudes pendientes
        </p>
      )}
    </div>
  )
}