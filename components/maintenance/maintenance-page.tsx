import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MaintenanceForm } from "./maintenance-form"

export default function MaintenancePage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Gestión de Mantenimiento</h1>
      <Card>
        <CardHeader>
          <CardTitle>Registrar Mantenimiento</CardTitle>
        </CardHeader>
        <CardContent>
          <MaintenanceForm onSubmit={(data) => console.log(data)} />
        </CardContent>
      </Card>
    </div>
  )
} 