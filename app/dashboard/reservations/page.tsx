import { ReservationCalendar } from "@/components/reservations/reservation-calendar"
import { SpaceOverview } from "@/components/reservations/space-overview"
import { RecentReservations } from "@/components/reservations/recent-reservations"
import { ReservationStats } from "@/components/reservations/reservation-stats"

export default function ReservationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sistema de Reservas</h1>
        <p className="text-muted-foreground">Gestión de espacios comunes y reservas</p>
      </div>

      <ReservationStats />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ReservationCalendar />
        </div>
        <div className="space-y-6">
          <SpaceOverview />
          <RecentReservations />
        </div>
      </div>
    </div>
  )
}
