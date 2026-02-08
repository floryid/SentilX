import { LucideIcon } from 'lucide-react';

interface PlaceholderProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export default function Placeholder({ title, description, icon: Icon }: PlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500 border-2 border-dashed border-slate-800 rounded-lg bg-slate-900/30">
      {Icon && <Icon className="h-16 w-16 mb-4 opacity-20" />}
      <h2 className="text-2xl font-bold text-slate-400 mb-2">{title}</h2>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}
