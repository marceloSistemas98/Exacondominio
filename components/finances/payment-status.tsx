import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, AlertTriangle } from "lucide-react"

const paymentData = [
  { unit: "Apt 101", resident: "María González", amount: 850, status: "paid", dueDate: "2024-01-15" },
  { unit: "Apt 102", resident: "Carlos Ruiz", amount: 850, status: "pending", dueDate: "2024-01-15" },
  { unit: "Apt 103", resident: "Ana López", amount: 850, status: "overdue", dueDate: "2024-01-15" },
  { unit: "Apt 201", resident: "Pedro Martín", amount: 850, status: "paid", dueDate: "2024-01-15" },
  { unit: "Apt 202", resident: "Laura Silva", amount: 850, status: "pending", dueDate: "2024-01-15" },
]

export function PaymentStatus() {
  const paidCount = paymentData.filter((p) => p.status === "paid").length
  const totalCount = paymentData.length
  const paymentRate = (paidCount / totalCount) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle>Estado de Pagos</CardTitle>
        <CardDescription>Cuotas del mes actual</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progreso de cobro</span>
            <span>
              {paidCount}/{totalCount} pagadas
            </span>
          </div>
          <Progress value={paymentRate} className="h-2" />
        </div>

        <div className="space-y-3">
          {paymentData.slice(0, 5).map((payment) => (
            <div key={payment.unit} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {payment.status === "paid" && <CheckCircle className="h-4 w-4 text-green-500" />}
                {payment.status === "pending" && <Clock className="h-4 w-4 text-yellow-500" />}
                {payment.status === "overdue" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                <div>
                  <p className="text-sm font-medium">{payment.unit}</p>
                  <p className="text-xs text-muted-foreground">{payment.resident}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">${payment.amount}</p>
                <Badge
                  variant={
                    payment.status === "paid" ? "secondary" : payment.status === "pending" ? "outline" : "destructive"
                  }
                  className="text-xs"
                >
                  {payment.status === "paid" ? "Pagado" : payment.status === "pending" ? "Pendiente" : "Vencido"}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <Button className="w-full bg-transparent" variant="outline">
          Ver todos los pagos
        </Button>
      </CardContent>
    </Card>
  )
}
