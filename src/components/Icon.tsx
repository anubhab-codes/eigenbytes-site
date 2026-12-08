import type {LucideIcon} from 'lucide-react';
import {
  BookMarked,
  Box,
  Boxes,
  CircleCheck,
  CircleAlert,
  Clock,
  Compass,
  Download,
  DraftingCompass,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Info,
  Layers,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  Route,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TriangleAlert,
  Users,
  Workflow,
  Wrench,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Box,
  Boxes,
  CircleAlert,
  CircleCheck,
  Clock,
  Compass,
  Download,
  DraftingCompass,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Info,
  Layers,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  Route,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TriangleAlert,
  Users,
  Workflow,
  Wrench,
};

type IconProps = {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export default function Icon({name, size = 20, strokeWidth = 1.7, className}: IconProps) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
