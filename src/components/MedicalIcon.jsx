"use client";

import {
  Activity,
  Award,
  Bandage,
  Bone,
  ClipboardList,
  Clock,
  Cross,
  HeartPulse,
  Microscope,
  ShieldAlert,
  ShieldCheck,
  ShieldPlus,
  Siren,
  Sparkles,
  Spline,
  Stethoscope,
} from "lucide-react";

const iconMap = {
  Activity,
  Award,
  Bandage,
  Bone,
  ClipboardList,
  Clock,
  Cross,
  HeartPulse,
  Microscope,
  ShieldAlert,
  ShieldCheck,
  ShieldPlus,
  Siren,
  Sparkles,
  Spline,
  Stethoscope,
};

export default function MedicalIcon({ name, size = 22, strokeWidth = 1.9, className = "" }) {
  const IconComponent = iconMap[name] || Stethoscope;
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} />;
}

