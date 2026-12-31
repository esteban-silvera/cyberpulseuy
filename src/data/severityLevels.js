import {
  OctagonAlert,
  TriangleAlert,
  CircleAlert,
  ShieldCheck,
  CircleHelp,
} from 'lucide-react'

export const severityLevels = {
  critical: {
    name: 'Crítica',
    color: '#FF4757',
    icon: OctagonAlert,
  },

  high: {
    name: 'Alta',
    color: '#FF914D',
    icon: TriangleAlert,
  },

  medium: {
    name: 'Media',
    color: '#FFD43B',
    icon: CircleAlert,
  },

  low: {
    name: 'Baja',
    color: '#2ED573',
    icon: ShieldCheck,
  },

  unassessed: {
    name: 'Sin evaluar',
    color: '#CBD5E1',
    icon: CircleHelp,
  },
}