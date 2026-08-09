import React from "react";
import * as Icons from "lucide-react";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className = "w-5 h-5", size }) => {
  const LucideIcon = (Icons as any)[name] || Icons.AppWindow;
  return <LucideIcon className={className} size={size} />;
};
