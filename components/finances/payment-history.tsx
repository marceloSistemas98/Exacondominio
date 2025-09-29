'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Download } from "lucide-react"

const paymentHistory = [
  {
    id: "PAY-001",
    unit: "Apt 301",
    resident: "María González",
    amount: 850,
    date: "2024-01-15",
    method: "Transferencia bancaria",
    status: "completed",
  },
  {
    id: "PAY-002",
    unit: "Apt 201",
    resident: "Pedro Martín",
    amount: 850,
    date: "2024-01-14",
    method: "Pago en línea",
    status: "completed",
  },
  {
    id: "PAY-003",
    unit: "Apt 105",
    resident: "Ana López",
    amount: 850,
    date: "2024-01-13",
    method: "Efectivo",
    status: "completed",
  },
  {
    id: "PAY-004",
    unit: "Apt 402",
    resident: "Carlos Ruiz",
    amount: 850,
    date: "2024-01-12",
    method: "Transferencia bancaria",
    status: "completed",
  },
]

export function PaymentHistory() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Historial de Pagos</CardTitle>
            <CardDescription>Pagos procesados recientemente</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {paymentHistory.map((payment) => (
            <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-green-100">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">{payment.unit}</p>
                  <p className="text-xs text-muted-foreground">{payment.resident}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-xs text-muted-foreground">{payment.date}</p>
                    <Badge variant="outline" className="text-xs">
                      {payment.method}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">${payment.amount}</p>
                <p className="text-xs text-muted-foreground">{payment.id}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
