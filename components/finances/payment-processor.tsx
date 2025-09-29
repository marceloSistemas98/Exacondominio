"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, Building } from "lucide-react"

export function PaymentProcessor() {
  const [selectedUnit, setSelectedUnit] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [amount, setAmount] = useState("")

  const pendingPayments = [
    { unit: "Apt 102", amount: 850, concept: "Cuota mensual Enero", dueDate: "2024-01-15" },
    { unit: "Apt 205", amount: 850, concept: "Cuota mensual Enero", dueDate: "2024-01-15" },
    { unit: "Apt 308", amount: 1200, concept: "Cuota + Multa", dueDate: "2024-01-15" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Procesar Pago</CardTitle>
        <CardDescription>Registrar pagos recibidos</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="unit">Unidad</Label>
          <Select value={selectedUnit} onValueChange={setSelectedUnit}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar unidad" />
            </SelectTrigger>
            <SelectContent>
              {pendingPayments.map((payment) => (
                <SelectItem key={payment.unit} value={payment.unit}>
                  {payment.unit} - ${payment.amount}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedUnit && (
          <div className="p-3 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">Cuota pendiente</p>
                <p className="text-xs text-muted-foreground">
                  {pendingPayments.find((p) => p.unit === selectedUnit)?.concept}
                </p>
              </div>
              <Badge variant="outline">${pendingPayments.find((p) => p.unit === selectedUnit)?.amount}</Badge>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="amount">Monto</Label>
          <Input
            id="amount"
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Método de Pago</Label>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={paymentMethod === "transfer" ? "default" : "outline"}
              size="sm"
              onClick={() => setPaymentMethod("transfer")}
              className="flex flex-col items-center p-3 h-auto"
            >
              <Building className="h-4 w-4 mb-1" />
              <span className="text-xs">Transferencia</span>
            </Button>
            <Button
              variant={paymentMethod === "card" ? "default" : "outline"}
              size="sm"
              onClick={() => setPaymentMethod("card")}
              className="flex flex-col items-center p-3 h-auto"
            >
              <CreditCard className="h-4 w-4 mb-1" />
              <span className="text-xs">Tarjeta</span>
            </Button>
            <Button
              variant={paymentMethod === "mobile" ? "default" : "outline"}
              size="sm"
              onClick={() => setPaymentMethod("mobile")}
              className="flex flex-col items-center p-3 h-auto"
            >
              <Smartphone className="h-4 w-4 mb-1" />
              <span className="text-xs">Móvil</span>
            </Button>
          </div>
        </div>

        <Button className="w-full" disabled={!selectedUnit || !amount || !paymentMethod}>
          Procesar Pago
        </Button>
      </CardContent>
    </Card>
  )
}
