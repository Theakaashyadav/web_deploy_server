import {ShoppingCart,HeartPulse,GraduationCap,Plane,Calculator,Building,Monitor,Car,Handshake,Wrench,Truck,Smile,Scale,Factory,Pill,Utensils,Sparkles,Dumbbell,Store,HardHat,Cloud} from 'lucide-react';

const icons = {
  'e-commerce':ShoppingCart, healthcare:HeartPulse, 'education-e-learning':GraduationCap,
  'travel-tourism':Plane, 'accounting-finance':Calculator, 'real-estate':Building,
  'it-technology':Monitor, automotive:Car, b2b:Handshake, plumbing:Wrench,
  'movers-packers':Truck, dental:Smile, 'law-firms':Scale, manufacturing:Factory,
  pharmaceutical:Pill, 'hotels-restaurants':Utensils, 'cleaning-businesses':Sparkles,
  fitness:Dumbbell, retail:Store, construction:HardHat, saas:Cloud,
};
export default function IndustryIcon({slug,size=18}:{slug:string;size?:number}){
  const Icon=icons[slug as keyof typeof icons] ?? Building;
  return <Icon size={size} aria-hidden="true"/>;
}
