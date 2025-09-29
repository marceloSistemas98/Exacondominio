import { FinancialOverview } from "@/components/finances/financial-overview"
import { PaymentStatus } from "@/components/finances/payment-status"
import { RecentTransactions } from "@/components/finances/recent-transactions"
import { DelinquencyAlert } from "@/components/finances/delinquency-alert"

export default function FinancesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestión Financiera</h1>
        <p className="text-muted-foreground">Administración de cuotas, pagos y reportes financieros</p>
      </div>

      <FinancialOverview />

      <div className="grid gap-6 md:grid-cols-2">
        <PaymentStatus />
        <DelinquencyAlert />
      </div>

      <RecentTransactions />
    </div>
  )
}
