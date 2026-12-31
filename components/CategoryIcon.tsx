import React from 'react';
import {
  Car,
  Droplets,
  Hammer,
  Paintbrush,
  Scissors,
  ShieldCheck,
  Sparkles,
  Truck,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react-native';

interface CategoryIconProps {
  name: string;
  size?: number;
  color: string;
}

export function CategoryIcon({ name, size = 22, color }: CategoryIconProps) {
  switch (name) {
    case 'Zap':
      return <Zap size={size} color={color} strokeWidth={2.1} />;
    case 'Droplets':
      return <Droplets size={size} color={color} strokeWidth={2.1} />;
    case 'Hammer':
      return <Hammer size={size} color={color} strokeWidth={2.1} />;
    case 'Wind':
      return <Wind size={size} color={color} strokeWidth={2.1} />;
    case 'Wrench':
      return <Wrench size={size} color={color} strokeWidth={2.1} />;
    case 'Paintbrush':
      return <Paintbrush size={size} color={color} strokeWidth={2.1} />;
    case 'Sparkles':
      return <Sparkles size={size} color={color} strokeWidth={2.1} />;
    case 'Car':
      return <Car size={size} color={color} strokeWidth={2.1} />;
    case 'Scissors':
      return <Scissors size={size} color={color} strokeWidth={2.1} />;
    case 'ShieldCheck':
      return <ShieldCheck size={size} color={color} strokeWidth={2.1} />;
    case 'Truck':
      return <Truck size={size} color={color} strokeWidth={2.1} />;
    default:
      return <Wrench size={size} color={color} strokeWidth={2.1} />;
  }
}
