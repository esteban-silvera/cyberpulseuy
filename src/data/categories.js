import {
  Layers,
  ShieldAlert,
  Wrench,
  Newspaper,
  Activity,
  ShieldCheck,
} from 'lucide-react'

export const categories = [
  {
    id: 'all',
    name: 'Todo',
    icon: Layers,
    color: '#22D3EE',
  },
  {
    id: 'incidents',
    name: 'Incidentes',
    icon: ShieldAlert,
    color: '#FF4757',
  },
  {
    id: 'tools',
    name: 'Herramientas',
    icon: Wrench,
    color: '#FFD43B',
  },
  {
    id: 'news',
    name: 'Noticias',
    icon: Newspaper,
    color: '#2563EB',
    textColor: '#6098FF',
  },
  {
    id: 'analysis',
    name: 'Análisis',
    icon: Activity,
    color: '#A78BFA',
  },
  {
    id: 'prevention',
    name: 'Prevención',
    icon: ShieldCheck,
    color: '#2ED573',
  },
]