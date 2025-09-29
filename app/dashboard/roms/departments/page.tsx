import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Departamentos</h1>
        <p className="text-muted-foreground">Gestión de departamentos y unidades</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Departamentos</CardTitle>
          <CardDescription>Administración de unidades residenciales</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">La gestión de departamentos estará disponible próximamente.</p>
        </CardContent>
      </Card>
    </div>
  )
}