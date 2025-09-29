import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownRight, Download } from "lucide-react"

const transactions = [
  {
    id: "TXN-001",
    type: "income",
    description: "Cuota mensual - Apt 301",
    amount: 850,
    date: "2024-01-15",
    method: "Transferencia bancaria",
  },
  {
    id: "TXN-002",
    type: "expense",
    description: "Mantenimiento ascensores",
    amount: 2500,
    date: "2024-01-14",
    method: "Cheque",
  },
  {
    id: "TXN-003",
    type: "income",
    description: "Reserva salón de eventos",
    amount: 300,
    date: "2024-01-14",
    method: "Efectivo",
  },
  {
    id: "TXN-004",
    type: "expense",
    description: "Servicios de limpieza",
    amount: 1200,
    date: "2024-01-13",
    method: "Transferencia bancaria",
  },
  {
    id: "TXN-005",
    type: "income",
    description: "Cuota mensual - Apt 205",
    amount: 850,
    date: "2024-01-13",
    method: "Pago en línea",
  },
]

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Transacciones Recientes</CardTitle>
            <CardDescription>Últimos movimientos financieros</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div
                  className={`p-2 rounded-full ${
                    transaction.type === "income" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  }`}
                >
                  {transaction.type === "income" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium">{transaction.description}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    <Badge variant="outline" className="text-xs">
                      {transaction.method}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-medium ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}
                >
                  {transaction.type === "income" ? "+" : "-"}${transaction.amount}
                </p>
                <p className="text-xs text-muted-foreground">{transaction.id}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t">
          <Button variant="outline" className="w-full bg-transparent">
            Ver todas las transacciones
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
