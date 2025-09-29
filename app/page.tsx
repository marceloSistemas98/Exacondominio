import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center bg-[url('/fondologin.jpg')] justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8  bg-cover bg-center bg-no-repeat p-6 rounded-lg relative before:absolute before:inset-0 before:bg-black/50 before:rounded-lg">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-white mb-2">Sistema de Gestión</h1>
            <p className="text-white/80">Administración de Condominios</p>
          </div>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Iniciar Sesión</CardTitle>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
