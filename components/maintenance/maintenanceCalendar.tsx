"use client"

import { Calendar, dateFnsLocalizer, View } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { es } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'

// Types
interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  priority: 'high' | 'medium' | 'low'
}

interface MaintenanceCalendarProps {
  events: Array<{
    id: string
    title: string
    date: Date
    priority: 'high' | 'medium' | 'low'
    description: string
  }>
}

// Calendar configuration
const locales = { es }

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

const messages = {
  next: "Siguiente",
  previous: "Anterior",
  today: "Hoy",
  month: "Mes",
  week: "Semana",
  day: "Día",
  agenda: "Agenda",
  date: "Fecha",
  time: "Hora",
  event: "Evento",
  noEventsInRange: "No hay eventos en este período",
}

const views: View[] = ['month', 'week', 'day', 'agenda']

// Priority colors
const priorityColors = {
  high: {
    bg: '#FEE2E2',
    text: '#991B1B'
  },
  medium: {
    bg: '#FEF3C7',
    text: '#92400E'
  },
  low: {
    bg: '#DCFCE7',
    text: '#166534'
  }
}

export function MaintenanceCalendar({ events }: MaintenanceCalendarProps) {
  const calendarEvents: CalendarEvent[] = events.map(event => ({
    id: event.id,
    title: event.title,
    start: new Date(event.date),
    end: new Date(event.date),
    priority: event.priority,
  }))

  const eventStyleGetter = (event: CalendarEvent) => {
    const colors = priorityColors[event.priority] || { bg: '#E5E7EB', text: '#374151' }

    return {
      style: {
        backgroundColor: colors.bg,
        color: colors.text,
        border: '1px solid',
        borderColor: colors.bg,
        borderRadius: '4px',
        padding: '2px 5px',
        fontSize: '0.875rem',
        fontWeight: 500,
      }
    }
  }

  return (
    <div className="h-[600px] p-4 bg-white rounded-lg shadow-sm">
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        eventPropGetter={eventStyleGetter}
        views={views}
        messages={messages}
        culture="es"
        popup
        selectable
        className="rounded-md"
        defaultView="month"
        tooltipAccessor={event => event.title}
      />
    </div>
  )
}