"use client"
import {
    Home,
    DollarSign,
    Shield,
    Wrench,
    Calendar,
    MessageSquare,
    BarChart3,
    Users,
    CreditCard,
    FileText,
    Camera,
    UserCheck,
    AlertTriangle,
} from "lucide-react"
import { usePathname } from "next/navigation"

interface SidebarProps {
    isOpen: boolean
    onClose: () => void
}

const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    {
        name: "Finanzas",
        href: "/finance",
        icon: DollarSign,
        subItems: [
            { name: "Estado de Cuenta", href: "/finance/account-status", icon: FileText },
            { name: "Pagos", href: "/finance/payments", icon: CreditCard },
        ],
    },
    {
        name: "Seguridad",
        href: "/security",
        icon: Shield,
        subItems: [
            { name: "Control de Accesos", href: "/security/access-control", icon: Camera },
            { name: "Visitantes", href: "/security/visitors", icon: UserCheck },
            { name: "Detección de Anomalías", href: "/security/anomalies", icon: AlertTriangle },
        ],
    },
    { name: "Mantenimiento", href: "/maintenance", icon: Wrench },
    { name: "Reservas", href: "/reservations", icon: Calendar },
    { name: "Comunicación", href: "/communication", icon: MessageSquare },
    { name: "Reportes", href: "/reports", icon: BarChart3 },
    { name: "Usuarios", href: "/users", icon: Users },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname()

    return (
        <>
            {isOpen && <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={onClose} />}
            {isOpen && <div className="fixed inset-y-0 left-0 z-50 w-64 bg-background shadow-md md:hidden">{/* Sidebar content */}</div>}
        </>
    )

}