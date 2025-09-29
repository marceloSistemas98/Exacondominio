'use client';

import { useState } from 'react';
import { PaymentProcessor } from "@/components/finances/payment-processor"
import { PaymentHistory } from "@/components/finances/payment-history"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Plus } from "lucide-react"
import { AllPaymentsView } from '@/components/finances/all-payments-view';

export default function PaymentsPage() {
  const [showAllPayments, setShowAllPayments] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion de Pagos</h1>
          <p className="text-muted-foreground">Gestiona tus pagos EN LINEA </p>
        </div>
        <Button
          onClick={() => setShowAllPayments(!showAllPayments)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Eye className="mr-2 h-4 w-4" />
          {showAllPayments ? 'Vista Normal' : 'Ver Todos los Pagos'}
        </Button>
      </div>

      {showAllPayments ? (
        <AllPaymentsView />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <PaymentProcessor />
          <PaymentHistory />
        </div>
      )}
    </div>
  )
}
