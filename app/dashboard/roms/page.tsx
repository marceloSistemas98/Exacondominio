
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import Link from 'next/link';
import {
  Building2,
  MapPin,
  Users,
  Car,
  Wifi,
  Shield,
  Dumbbell,
  Waves,
  TreePine,
  Star,
  Calendar,
  Eye,
  Search,
  Filter,
  Phone,
  Mail,
  Clock,
  Home,
  Zap,
  Droplets,
  Wind
} from 'lucide-react';

// Types
interface Building {
  id: string;
  name: string;
  address: string;
  neighborhood: string;
  city: string;
  units: number;
  floors: number;
  yearBuilt: number;
  type: 'residencial' | 'comercial' | 'mixto';
  status: 'disponible' | 'ocupado' | 'mantenimiento';
  price: number;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  contact: {
    phone: string;
    email: string;
    manager: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: number;
  reviews: number;
}

// Datos de edificios ElevaGreen
const elevagreenBuildings: Building[] = [
  {
    id: '1',
    name: 'ElevaGreen Residencial Norte',
    address: 'Av. Libertador 2847',
    neighborhood: 'Palermo',
    city: 'Buenos Aires',
    units: 48,
    floors: 12,
    yearBuilt: 2019,
    type: 'residencial',
    status: 'disponible',
    price: 285000,
    description: 'Edificio residencial moderno con espacios verdes.',
    features: ['Balcón', 'Cocina integrada', 'Vestidor', 'Lavadero', 'Aire acondicionado'],
    amenities: ['Piscina', 'Gimnasio', 'Jardín vertical', 'Coworking', 'Parrillas', 'Seguridad 24hs'],
    images: ['/confortable-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8901',
      email: 'norte@elevagreen.com.ar',
      manager: 'Ana Martínez'
    },
    coordinates: { lat: -34.5875, lng: -58.4205 },
    rating: 4.7,
    reviews: 89
  },
  {
    id: '2',
    name: 'ElevaGreen Business Center',
    address: 'Av. Corrientes 1234',
    neighborhood: 'Microcentro',
    city: 'Buenos Aires',
    units: 72,
    floors: 18,
    yearBuilt: 2021,
    type: 'comercial',
    status: 'ocupado',
    price: 450000,
    description: 'Torre de oficinas en el centro financiero.',
    features: ['Oficinas flexibles', 'Salas de reunión', 'Terraza', 'Estacionamiento'],
    amenities: ['Café', 'Centro de conferencias', 'Terraza sky', 'Seguridad biométrica'],
    images: ['/estatus-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8902',
      email: 'business@elevagreen.com.ar',
      manager: 'Carlos Rodriguez'
    },
    coordinates: { lat: -34.6037, lng: -58.3816 },
    rating: 4.5,
    reviews: 156
  },
  {
    id: '3',
    name: 'ElevaGreen Eco Residences',
    address: 'Calle Falsa 456',
    neighborhood: 'Belgrano',
    city: 'Santa Cruz',
    units: 36,
    floors: 9,
    yearBuilt: 2020,
    type: 'residencial',
    status: 'disponible',
    price: 320000,
    description: 'Edificio residencial con paneles solares.',
    features: ['Paneles solares', 'Jardín privado', 'Sistema domótico', 'Baulera'],
    amenities: ['Huerta comunitaria', 'Bicicletas compartidas', 'Salón de usos múltiples', 'Playground'],
    images: ['/terraza-1.jpg'],
    contact: {
      phone: '+54 11 4567-8903',
      email: 'eco@elevagreen.com.ar',
      manager: 'María González'
    },
    coordinates: { lat: -34.5627, lng: -58.4548 },
    rating: 4.8,
    reviews: 67
  },
  {
    id: '4',
    name: 'ElevaGreen Towers',
    address: 'Av. Santa Fe 3210',
    neighborhood: 'Barrio Norte',
    city: 'Santa Cruz',
    units: 84,
    floors: 21,
    yearBuilt: 2018,
    type: 'mixto',
    status: 'disponible',
    price: 380000,
    description: 'Torres gemelas de uso mixto con buena vista.',
    features: ['Vista panorámica', 'Doble altura', 'Smart home', 'Cochera doble'],
    amenities: ['Spa', 'Piscina climatizada', 'Business center', 'Valet parking'],
    images: ['/duo-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8904',
      email: 'towers@elevagreen.com.ar',
      manager: 'Roberto Silva'
    },
    coordinates: { lat: -34.5956, lng: -58.3887 },
    rating: 4.6,
    reviews: 203
  },
  {
    id: '5',
    name: 'ElevaGreen Waterfront',
    address: 'Puerto Madero Este 789',
    neighborhood: 'Puerto Madero',
    city: 'Buenos Aires',
    units: 56,
    floors: 14,
    yearBuilt: 2022,
    type: 'residencial',
    status: 'disponible',
    price: 520000,
    description: 'Edificio frente al río con amenities.',
    features: ['Vista al río', 'Terraza privada', 'Jacuzzi', 'Bodega'],
    amenities: ['Marina privada', 'Infinity pool', 'Wine bar', 'Concierge'],
    images: ['/zona_descanso.jpeg'],
    contact: {
      phone: '+54 11 4567-8905',
      email: 'waterfront@elevagreen.com.ar',
      manager: 'Patricia López'
    },
    coordinates: { lat: -34.6118, lng: -58.3634 },
    rating: 4.9,
    reviews: 124
  },
  {
    id: '6',
    name: 'ElevaGreen Garden District',
    address: 'Av. del Libertador 5678',
    neighborhood: 'Núñez',
    city: 'Buenos Aires',
    units: 42,
    floors: 8,
    yearBuilt: 2020,
    type: 'residencial',
    status: 'mantenimiento',
    price: 295000,
    description: 'Complejo residencial con espacios verdes.',
    features: ['Jardín propio', 'Parrilla individual', 'Playroom', 'Lavadero amplio'],
    amenities: ['Club house', 'Cancha de tenis', 'Piscina para niños', 'Senderos'],
    images: ['/1.jpg', '/duo-b-plus-2.jpg'],
    contact: {
      phone: '+54 11 4567-8906',
      email: 'garden@elevagreen.com.ar',
      manager: 'Diego Fernández'
    },
    coordinates: { lat: -34.5436, lng: -58.4672 },
    rating: 4.4,
    reviews: 91
  },
  {
    id: '7',
    name: 'ElevaGreen Sky Plaza',
    address: 'Av. 9 de Julio 1456',
    neighborhood: 'San Nicolás',
    city: 'Buenos Aires',
    units: 96,
    floors: 25,
    yearBuilt: 2023,
    type: 'mixto',
    status: 'disponible',
    price: 480000,
    description: 'Rascacielos moderno con oficinas y residencias.',
    features: ['Smart building', 'Oficina en casa', 'Terraza sky', 'Cochera robotizada'],
    amenities: ['Helipuerto', 'Sky bar', 'Centro médico', 'Lavandería premium'],
    images: ['/estatus-a-2.jpg', '/terraza-1.jpg'],
    contact: {
      phone: '+54 11 4567-8907',
      email: 'skyplaza@elevagreen.com.ar',
      manager: 'Valentina Ruiz'
    },
    coordinates: { lat: -34.6158, lng: -58.3831 },
    rating: 4.8,
    reviews: 178
  },
  {
    id: '8',
    name: 'ElevaGreen Riverside',
    address: 'Costanera Sur 890',
    neighborhood: 'La Boca',
    city: 'Buenos Aires',
    units: 64,
    floors: 16,
    yearBuilt: 2021,
    type: 'residencial',
    status: 'disponible',
    price: 350000,
    description: 'Edificio residencial con vista al río.',
    features: ['Vista al río', 'Muelle privado', 'Balcón náutico', 'Bodega climatizada'],
    amenities: ['Club náutico', 'Kayaks', 'Muelle privado', 'Asador ribereño'],
    images: ['/1 (1).jpg'],
    contact: {
      phone: '+54 11 4567-8908',
      email: 'riverside@elevagreen.com.ar',
      manager: 'Santiago Morales'
    },
    coordinates: { lat: -34.6345, lng: -58.3515 },
    rating: 4.6,
    reviews: 134
  },
  {
    id: '9',
    name: 'ElevaGreen Metropolitan',
    address: 'Av. Córdoba 2345',
    neighborhood: 'Recoleta',
    city: 'Buenos Aires',
    units: 78,
    floors: 20,
    yearBuilt: 2020,
    type: 'residencial',
    status: 'ocupado',
    price: 420000,
    description: 'Torre residencial elegante en Recoleta.',
    features: ['Diseño francés', 'Molduras clásicas', 'Pisos de mármol', 'Vestidor walk-in'],
    amenities: ['Biblioteca', 'Sala de música', 'Wine cellar', 'Mayordomo'],
    images: ['/duo-b-plus-2.jpg'],
    contact: {
      phone: '+54 11 4567-8909',
      email: 'metropolitan@elevagreen.com.ar',
      manager: 'Isabella Fernández'
    },
    coordinates: { lat: -34.5889, lng: -58.3930 },
    rating: 4.9,
    reviews: 267
  },
  {
    id: '10',
    name: 'ElevaGreen Innovation Hub',
    address: 'Av. del Libertador 4567',
    neighborhood: 'Vicente López',
    city: 'Buenos Aires',
    units: 120,
    floors: 22,
    yearBuilt: 2022,
    type: 'comercial',
    status: 'disponible',
    price: 380000,
    description: 'Centro de innovación y coworking.',
    features: ['Laboratorios tech', 'Espacios flexibles', 'Conectividad 5G', 'Estaciones de carga'],
    amenities: ['Fab lab', 'Auditorio', 'Cafetería tech', 'Zona gaming'],
    images: ['/confortable-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8910',
      email: 'innovation@elevagreen.com.ar',
      manager: 'Mateo Vega'
    },
    coordinates: { lat: -34.5298, lng: -58.4778 },
    rating: 4.7,
    reviews: 198
  },
  {
    id: '11',
    name: 'ElevaGreen Boutique Suites',
    address: 'Thames 1890',
    neighborhood: 'Palermo Soho',
    city: 'Buenos Aires',
    units: 32,
    floors: 8,
    yearBuilt: 2023,
    type: 'residencial',
    status: 'disponible',
    price: 290000,
    description: 'Edificio boutique en Palermo Soho.',
    features: ['Loft style', 'Techos altos', 'Ventanales', 'Cocina gourmet'],
    amenities: ['Rooftop bar', 'Arte urbano', 'Bike sharing', 'Pet spa'],
    images: ['/1.jpg'],
    contact: {
      phone: '+54 11 4567-8911',
      email: 'boutique@elevagreen.com.ar',
      manager: 'Camila Torres'
    },
    coordinates: { lat: -34.5833, lng: -58.4167 },
    rating: 4.5,
    reviews: 89
  },
  {
    id: '12',
    name: 'ElevaGreen Corporate Center',
    address: 'Av. Leandro N. Alem 678',
    neighborhood: 'Retiro',
    city: 'Buenos Aires',
    units: 150,
    floors: 28,
    yearBuilt: 2019,
    type: 'comercial',
    status: 'ocupado',
    price: 520000,
    description: 'Torre corporativa en el distrito financiero.',
    features: ['LEED Platinum', 'Pisos técnicos', 'Sistemas BMS', 'Fachada inteligente'],
    amenities: ['Centro ejecutivo', 'Helipuerto', 'Restaurante', 'Banco'],
    images: ['/terraza-1.jpg'],
    contact: {
      phone: '+54 11 4567-8912',
      email: 'corporate@elevagreen.com.ar',
      manager: 'Rodrigo Mendoza'
    },
    coordinates: { lat: -34.5925, lng: -58.3747 },
    rating: 4.8,
    reviews: 312
  },
  {
    id: '13',
    name: 'ElevaGreen Family Residences',
    address: 'Av. Cabildo 3456',
    neighborhood: 'Belgrano R',
    city: 'Buenos Aires',
    units: 68,
    floors: 12,
    yearBuilt: 2021,
    type: 'residencial',
    status: 'disponible',
    price: 310000,
    description: 'Complejo familiar con espacios verdes.',
    features: ['3 y 4 ambientes', 'Balcón terraza', 'Lavadero amplio', 'Depósito'],
    amenities: ['Playground', 'Guardería', 'Pileta infantil', 'Cancha fútbol'],
    images: ['/zona_descanso.jpeg'],
    contact: {
      phone: '+54 11 4567-8913',
      email: 'family@elevagreen.com.ar',
      manager: 'Laura Jiménez'
    },
    coordinates: { lat: -34.5567, lng: -58.4589 },
    rating: 4.6,
    reviews: 156
  },
  {
    id: '14',
    name: 'ElevaGreen Loft District',
    address: 'Defensa 567',
    neighborhood: 'San Telmo',
    city: 'Buenos Aires',
    units: 45,
    floors: 10,
    yearBuilt: 2022,
    type: 'residencial',
    status: 'disponible',
    price: 275000,
    description: 'Lofts industriales en edificio histórico.',
    features: ['Loft industrial', 'Ladrillos a la vista', 'Vigas de hierro', 'Doble altura'],
    amenities: ['Galería de arte', 'Tango club', 'Café histórico', 'Patio colonial'],
    images: ['/confortable-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8914',
      email: 'loft@elevagreen.com.ar',
      manager: 'Tomás Herrera'
    },
    coordinates: { lat: -34.6214, lng: -58.3731 },
    rating: 4.4,
    reviews: 98
  },
  {
    id: '15',
    name: 'ElevaGreen Wellness Tower',
    address: 'Av. Las Heras 2890',
    neighborhood: 'Barrio Norte',
    city: 'Buenos Aires',
    units: 88,
    floors: 18,
    yearBuilt: 2023,
    type: 'residencial',
    status: 'disponible',
    price: 395000,
    description: 'Torre enfocada en bienestar y vida saludable.',
    features: ['Purificadores de aire', 'Iluminación circadiana', 'Jardín zen', 'Cocina saludable'],
    amenities: ['Spa completo', 'Yoga studio', 'Meditación', 'Nutricionista'],
    images: ['/1 (1).jpg'],
    contact: {
      phone: '+54 11 4567-8915',
      email: 'wellness@elevagreen.com.ar',
      manager: 'Sofía Ramírez'
    },
    coordinates: { lat: -34.5945, lng: -58.3967 },
    rating: 4.7,
    reviews: 145
  },
  {
    id: '16',
    name: 'ElevaGreen Student Living',
    address: 'Av. Rivadavia 4567',
    neighborhood: 'Caballito',
    city: 'Buenos Aires',
    units: 180,
    floors: 15,
    yearBuilt: 2022,
    type: 'residencial',
    status: 'disponible',
    price: 180000,
    description: 'Residencia estudiantil moderna.',
    features: ['Microdepartamentos', 'Mobiliario incluido', 'Internet fibra', 'Kitchenette'],
    amenities: ['Sala de estudio', 'Lavandería', 'Comedor común', 'Wifi gratis'],
    images: ['/terraza-1.jpg'],
    contact: {
      phone: '+54 11 4567-8916',
      email: 'student@elevagreen.com.ar',
      manager: 'Nicolás Castro'
    },
    coordinates: { lat: -34.6198, lng: -58.4370 },
    rating: 4.3,
    reviews: 234
  },
  {
    id: '17',
    name: 'ElevaGreen Luxury Penthouses',
    address: 'Av. Alvear 1234',
    neighborhood: 'Recoleta',
    city: 'Buenos Aires',
    units: 24,
    floors: 12,
    yearBuilt: 2023,
    type: 'residencial',
    status: 'disponible',
    price: 850000,
    description: 'Penthouses exclusivos en zona elegante.',
    features: ['Penthouse duplex', 'Terraza privada', 'Jacuzzi', 'Sommelier'],
    amenities: ['Mayordomo 24hs', 'Chef privado', 'Limousine', 'Concierge'],
    images: ['/duo-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8917',
      email: 'luxury@elevagreen.com.ar',
      manager: 'Victoria Sánchez'
    },
    coordinates: { lat: -34.5912, lng: -58.3889 },
    rating: 5.0,
    reviews: 67
  },
  {
    id: '18',
    name: 'ElevaGreen Coworking Spaces',
    address: 'Humboldt 1567',
    neighborhood: 'Villa Crick',
    city: 'Buenos Aires',
    units: 95,
    floors: 8,
    yearBuilt: 2021,
    type: 'comercial',
    status: 'disponible',
    price: 220000,
    description: 'Espacios de coworking flexibles.',
    features: ['Espacios flexibles', 'Salas privadas', 'Hot desk', 'Cabinas telefónicas'],
    amenities: ['Café interno', 'Eventos networking', 'Impresión 3D', 'Podcast studio'],
    images: ['/estatus-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8918',
      email: 'coworking@elevagreen.com.ar',
      manager: 'Agustín Moreno'
    },
    coordinates: { lat: -34.5789, lng: -58.4234 },
    rating: 4.5,
    reviews: 187
  },
  {
    id: '19',
    name: 'ElevaGreen Sustainable Living',
    address: 'Av. Figueroa Alcorta 7890',
    neighborhood: 'Palermo',
    city: 'Buenos Aires',
    units: 52,
    floors: 11,
    yearBuilt: 2023,
    type: 'residencial',
    status: 'mantenimiento',
    price: 340000,
    description: 'Edificio sustentable carbono neutro.',
    features: ['Carbono neutro', 'Paneles solares', 'Reciclaje de agua', 'Materiales eco'],
    amenities: ['Huerta vertical', 'Compostaje', 'Estación de carga', 'Techo verde'],
    images: ['/1.jpg'],
    contact: {
      phone: '+54 11 4567-8919',
      email: 'sustainable@elevagreen.com.ar',
      manager: 'Esperanza Verde'
    },
    coordinates: { lat: -34.5756, lng: -58.4089 },
    rating: 4.9,
    reviews: 123
  },
  {
    id: '20',
    name: 'ElevaGreen Seniors Community',
    address: 'Av. Scalabrini Ortiz 2345',
    neighborhood: 'Villa Crespo',
    city: 'Buenos Aires',
    units: 76,
    floors: 6,
    yearBuilt: 2022,
    type: 'residencial',
    status: 'disponible',
    price: 265000,
    description: 'Comunidad para adultos mayores activos.',
    features: ['Accesibilidad total', 'Emergencias médicas', 'Pisos antideslizantes', 'Iluminación LED'],
    amenities: ['Centro médico', 'Fisioterapia', 'Biblioteca', 'Jardín terapéutico'],
    images: ['/confortable-a-2.jpg'],
    contact: {
      phone: '+54 11 4567-8920',
      email: 'seniors@elevagreen.com.ar',
      manager: 'Carmen Delgado'
    },
    coordinates: { lat: -34.6012, lng: -58.4398 },
    rating: 4.6,
    reviews: 201
  },
  {
    id: '21',
    name: 'ElevaGreen Art District',
    address: 'Pasaje Dardo Rocha 456',
    neighborhood: 'La Plata',
    city: 'Buenos Aires',
    units: 38,
    floors: 9,
    yearBuilt: 2021,
    type: 'mixto',
    status: 'disponible',
    price: 195000,
    description: 'Complejo cultural con galerías y talleres.',
    features: ['Talleres de arte', 'Galerías', 'Techos altos', 'Luz natural'],
    amenities: ['Galería pública', 'Talleres', 'Café cultural', 'Exposiciones'],
    images: ['/zona_descanso.jpeg'],
    contact: {
      phone: '+54 11 4567-8921',
      email: 'art@elevagreen.com.ar',
      manager: 'Lucía Artista'
    },
    coordinates: { lat: -34.9214, lng: -57.9544 },
    rating: 4.4,
    reviews: 112
  }
];

export default function BuildingsPage() {
  const [buildings] = useState<Building[]>(elevagreenBuildings);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  // Estados para agendar visita
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [scheduleBuilding, setScheduleBuilding] = useState<Building | null>(null);
  const [scheduleForm, setScheduleForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  const filteredBuildings = buildings.filter(building => {
    const matchesSearch = building.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         building.neighborhood.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         building.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || building.type === filterType;
    const matchesStatus = filterStatus === 'all' || building.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'disponible': return 'bg-green-100 text-green-800';
      case 'ocupado': return 'bg-blue-100 text-blue-800';
      case 'mantenimiento': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'residencial': return <Home className="h-4 w-4" />;
      case 'comercial': return <Building2 className="h-4 w-4" />;
      case 'mixto': return <Building2 className="h-4 w-4" />;
      default: return <Building2 className="h-4 w-4" />;
    }
  };

  // Funciones para agendar visita
  const handleScheduleVisit = (building: Building) => {
    setScheduleBuilding(building);
    setIsScheduleModalOpen(true);
  };

  const handleScheduleFormChange = (field: string, value: string) => {
    setScheduleForm(prev => ({ ...prev, [field]: value }));
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!scheduleForm.name || !scheduleForm.email || !scheduleForm.phone || !scheduleForm.date || !scheduleForm.time) {
      toast.error("Por favor complete todos los campos obligatorios");
      return;
    }

    // Aquí podrías enviar los datos a tu backend
    toast.success(`¡Visita agendada exitosamente para ${scheduleBuilding?.name}!`);
    
    // Reset form
    setScheduleForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      message: ''
    });
    setIsScheduleModalOpen(false);
    setScheduleBuilding(null);
  };

  const resetScheduleForm = () => {
    setScheduleForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      message: ''
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Edificios ElevaGreen</h1>
          <p className="text-muted-foreground">Explora nuestra cartera de propiedades premium</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsScheduleModalOpen(true)}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Agendar Visita
          </Button>
          <Button className="bg-green-600 hover:bg-green-700">
            <Eye className="h-4 w-4 mr-2" />
            Tour Virtual
          </Button>
        </div>
      </div>

      {/* Filtros y Búsqueda */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Propiedades</CardTitle>
          <CardDescription>Encuentra el edificio perfecto para ti</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, barrio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">Todos los tipos</option>
              <option value="residencial">Residencial</option>
              <option value="comercial">Comercial</option>
              <option value="mixto">Mixto</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            >
              <option value="all">Todos los estados</option>
              <option value="disponible">Disponible</option>
              <option value="ocupado">Ocupado</option>
              <option value="mantenimiento">En Mantenimiento</option>
            </select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Más Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Grid de Edificios */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuildings.map((building) => (
          <Card key={building.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={building.images[0]} 
                alt={building.name}
                className="w-full h-full object-cover"
              />
              <Badge className={`absolute top-3 right-3 ${getStatusColor(building.status)}`}>
                {building.status}
              </Badge>
            </div>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{building.name}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {building.neighborhood}, {building.city}
                  </div>
                </div>
                <div className="flex items-center">
                  {getTypeIcon(building.type)}
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {building.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                  {building.units} unidades
                </div>
                <div className="flex items-center">
                  <Building2 className="h-4 w-4 mr-2 text-muted-foreground" />
                  {building.floors} pisos
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  {building.yearBuilt}
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2 text-yellow-500" />
                  {building.rating} ({building.reviews})
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    ${building.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">USD desde</p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      onClick={() => setSelectedBuilding(building)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Ver Detalles
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">{building.name}</DialogTitle>
                    </DialogHeader>
                    
                    {selectedBuilding && (
                      <div className="space-y-6">
                        {/* Imagen Principal */}
                        <div className="aspect-video rounded-lg relative overflow-hidden">
                          <img 
                            src={selectedBuilding.images[0]} 
                            alt={selectedBuilding.name}
                            className="w-full h-full object-cover"
                          />
                          <Badge className={`absolute top-4 right-4 ${getStatusColor(selectedBuilding.status)}`}>
                            {selectedBuilding.status}
                          </Badge>
                        </div>

                        <Tabs defaultValue="general" className="w-full">
                          <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="general">General</TabsTrigger>
                            <TabsTrigger value="features">Características</TabsTrigger>
                            <TabsTrigger value="amenities">Amenities</TabsTrigger>
                            <TabsTrigger value="contact">Contacto</TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="general" className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-semibold mb-3">Información General</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Dirección:</span>
                                    <span>{selectedBuilding.address}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Barrio:</span>
                                    <span>{selectedBuilding.neighborhood}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tipo:</span>
                                    <span className="capitalize">{selectedBuilding.type}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Unidades:</span>
                                    <span>{selectedBuilding.units}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Pisos:</span>
                                    <span>{selectedBuilding.floors}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Año:</span>
                                    <span>{selectedBuilding.yearBuilt}</span>
                                  </div>
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold mb-3">Precio y Valoración</h4>
                                <div className="space-y-3">
                                  <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <p className="text-3xl font-bold text-green-600">
                                      ${selectedBuilding.price.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-muted-foreground">USD desde</p>
                                  </div>
                                  <div className="flex items-center justify-center space-x-2">
                                    <div className="flex">
                                      {[...Array(5)].map((_, i) => (
                                        <Star 
                                          key={i} 
                                          className={`h-4 w-4 ${i < Math.floor(selectedBuilding.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                                        />
                                      ))}
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                      {selectedBuilding.rating} ({selectedBuilding.reviews} reseñas)
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold mb-3">Descripción</h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {selectedBuilding.description}
                              </p>
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="features" className="space-y-4">
                            <h4 className="font-semibold">Características de las Unidades</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                              {selectedBuilding.features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                  <Zap className="h-4 w-4 text-green-600" />
                                  <span className="text-sm">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="amenities" className="space-y-4">
                            <h4 className="font-semibold">Amenities del Edificio</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                              {selectedBuilding.amenities.map((amenity, index) => (
                                <div key={index} className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                                  <Waves className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm">{amenity}</span>
                                </div>
                              ))}
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="contact" className="space-y-4">
                            <h4 className="font-semibold">Información de Contacto</h4>
                            <div className="grid md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                  <Phone className="h-5 w-5 text-green-600" />
                                  <div>
                                    <p className="font-medium">{selectedBuilding.contact.phone}</p>
                                    <p className="text-sm text-muted-foreground">Teléfono</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <Mail className="h-5 w-5 text-green-600" />
                                  <div>
                                    <p className="font-medium">{selectedBuilding.contact.email}</p>
                                    <p className="text-sm text-muted-foreground">Email</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                  <Users className="h-5 w-5 text-green-600" />
                                  <div>
                                    <p className="font-medium">{selectedBuilding.contact.manager}</p>
                                    <p className="text-sm text-muted-foreground">Gerente de Propiedad</p>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="space-y-3">
                                <Button className="w-full bg-green-600 hover:bg-green-700">
                                  <Phone className="h-4 w-4 mr-2" />
                                  Llamar Ahora
                                </Button>
                                <Button variant="outline" className="w-full">
                                  <Mail className="h-4 w-4 mr-2" />
                                  Enviar Email
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="w-full"
                                  onClick={() => handleScheduleVisit(selectedBuilding!)}
                                >
                                  <Calendar className="h-4 w-4 mr-2" />
                                  Agendar Visita
                                </Button>
                              </div>
                            </div>
                          </TabsContent>
                        </Tabs>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBuildings.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron edificios</h3>
            <p className="text-muted-foreground">
              Intenta ajustar los filtros de búsqueda para encontrar más propiedades.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Modal para Agendar Visita */}
      <Dialog open={isScheduleModalOpen} onOpenChange={(open) => {
        setIsScheduleModalOpen(open);
        if (!open) {
          resetScheduleForm();
          setScheduleBuilding(null);
        }
      }}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Agendar Visita</DialogTitle>
            <p className="text-muted-foreground">
              {scheduleBuilding ? `${scheduleBuilding.name}` : 'Selecciona una fecha y hora para tu visita'}
            </p>
          </DialogHeader>
          
          <form onSubmit={handleScheduleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo *</Label>
                <Input
                  id="name"
                  placeholder="Tu nombre completo"
                  value={scheduleForm.name}
                  onChange={(e) => handleScheduleFormChange('name', e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={scheduleForm.email}
                  onChange={(e) => handleScheduleFormChange('email', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+54 11 1234-5678"
                value={scheduleForm.phone}
                onChange={(e) => handleScheduleFormChange('phone', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Fecha preferida *</Label>
                <Input
                  id="date"
                  type="date"
                  value={scheduleForm.date}
                  onChange={(e) => handleScheduleFormChange('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">Hora preferida *</Label>
                <Select value={scheduleForm.time} onValueChange={(value) => handleScheduleFormChange('time', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar hora" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="12:00">12:00 PM</SelectItem>
                    <SelectItem value="14:00">02:00 PM</SelectItem>
                    <SelectItem value="15:00">03:00 PM</SelectItem>
                    <SelectItem value="16:00">04:00 PM</SelectItem>
                    <SelectItem value="17:00">05:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Mensaje adicional</Label>
              <Textarea
                id="message"
                placeholder="¿Hay algo específico que te gustaría ver durante la visita?"
                value={scheduleForm.message}
                onChange={(e) => handleScheduleFormChange('message', e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsScheduleModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                className="bg-green-600 hover:bg-green-700"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Confirmar Visita
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}