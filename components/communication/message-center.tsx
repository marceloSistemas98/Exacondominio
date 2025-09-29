"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, Inbox } from "lucide-react"

const messages = [
  {
    id: 1,
    from: "María González - Apt 301",
    subject: "Consulta sobre cuotas",
    preview: "Buenos días, quisiera consultar sobre el detalle de las cuotas del mes...",
    date: "2024-01-15",
    read: false,
    type: "inquiry",
  },
  {
    id: 2,
    from: "Carlos Ruiz - Apt 102",
    subject: "Problema con el ascensor",
    preview: "El ascensor del bloque B está haciendo ruidos extraños...",
    date: "2024-01-14",
    read: true,
    type: "maintenance",
  },
  {
    id: 3,
    from: "Ana López - Apt 205",
    subject: "Reserva de salón",
    preview: "Me gustaría reservar el salón de eventos para el próximo sábado...",
    date: "2024-01-13",
    read: true,
    type: "reservation",
  },
]

export function MessageCenter() {
  const [activeTab, setActiveTab] = useState("inbox")
  const [newMessage, setNewMessage] = useState({ to: "", subject: "", content: "" })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Centro de Mensajes</CardTitle>
        <CardDescription>Comunicación directa con residentes</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="inbox" className="flex items-center space-x-2">
              <Inbox className="h-4 w-4" />
              <span>Bandeja de Entrada</span>
            </TabsTrigger>
            <TabsTrigger value="compose" className="flex items-center space-x-2">
              <Send className="h-4 w-4" />
              <span>Nuevo Mensaje</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inbox" className="space-y-4">
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`border rounded-lg p-3 cursor-pointer hover:bg-muted/50 transition-colors ${
                    !message.read ? "bg-blue-50 border-blue-200" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium">{message.from}</h4>
                      {!message.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {message.type === "inquiry"
                          ? "Consulta"
                          : message.type === "maintenance"
                            ? "Mantenimiento"
                            : "Reserva"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{message.date}</span>
                    </div>
                  </div>
                  <h5 className="text-sm font-medium mb-1">{message.subject}</h5>
                  <p className="text-xs text-muted-foreground">{message.preview}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="compose" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Para</label>
                <Input
                  placeholder="Seleccionar destinatario..."
                  value={newMessage.to}
                  onChange={(e) => setNewMessage({ ...newMessage, to: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Asunto</label>
                <Input
                  placeholder="Asunto del mensaje"
                  value={newMessage.subject}
                  onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Mensaje</label>
                <Textarea
                  placeholder="Escribe tu mensaje..."
                  rows={4}
                  value={newMessage.content}
                  onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                />
              </div>
              <Button className="w-full">
                <Send className="mr-2 h-4 w-4" />
                Enviar Mensaje
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
