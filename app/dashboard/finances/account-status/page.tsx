import AccountStatus from "@/components/finances/account-status"
import { MainLayout } from "@/components/layout/main-layout"

export default function AccountStatusPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Estado de Cuenta</h1>
            <p className="text-muted-foreground text-pretty">Consulta tu historial de pagos y cuotas pendientes</p>
          </div>
        </div>
        <AccountStatus />
      </div>
    </MainLayout>
  )
}
