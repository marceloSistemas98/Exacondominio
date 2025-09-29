import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BuildingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Edificios</h1>
        <p className="text-muted-foreground">Gestión de edificios del condominio</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Edificios</CardTitle>
          <CardDescription>Administración de propiedades</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">La gestión de edificios estará disponible próximamente.</p>
        </CardContent>
      </Card>
    </div>
  )
}