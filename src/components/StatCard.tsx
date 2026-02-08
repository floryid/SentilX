import { clsx } from 'clsx';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'red' | 'yellow' | 'green' | 'blue';
}

export default function StatCard({ title, value, change, trend, color = 'blue' }: StatCardProps) {
  const colorClasses = {
    red: 'border-red-500/50 text-red-500',
    yellow: 'border-yellow-500/50 text-yellow-500',
    green: 'border-green-500/50 text-green-500',
    blue: 'border-blue-500/50 text-blue-500',
  };

  return (
    <div className={clsx(
      "bg-slate-900/50 border rounded-lg p-5 hover:bg-slate-800 transition-colors cursor-pointer",
      colorClasses[color].split(' ')[0] // use only border class
    )}>
      <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className="mt-2 flex items-baseline justify-between">
        <p className="text-2xl font-bold text-white">{value}</p>
        {change && (
          <div className={clsx(
            "flex items-center text-sm font-medium",
            trend === 'up' ? 'text-red-400' : 'text-green-400' // High attacks = bad (red)
          )}>
            {trend === 'up' ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
            {change}
          </div>
        )}
      </div>
    </div>
  );
}
