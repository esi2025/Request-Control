import { useEffect, useState } from 'react';
import { BarChart3, Clock, CheckCircle2, XCircle, FileText } from 'lucide-react';

interface Stats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export default function StatsSection() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
      ))}
    </div>;
  }

  const calculatePercent = (value: number) => {
    if (stats.total === 0) return 0;
    return Math.round((value / stats.total) * 100);
  };

  const statItems = [
    {
      label: 'کل درخواست‌ها',
      value: stats.total,
      percent: 100,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100'
    },
    {
      label: 'منتظر تایید',
      value: stats.pending,
      percent: calculatePercent(stats.pending),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-100'
    },
    {
      label: 'تایید شده',
      value: stats.approved,
      percent: calculatePercent(stats.approved),
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100'
    },
    {
      label: 'رد شده',
      value: stats.rejected,
      percent: calculatePercent(stats.rejected),
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100'
    }
  ];

  return (
    <div dir="rtl" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems.map((item, index) => (
        <div 
          key={index} 
          className={`bg-white p-5 rounded-xl shadow-sm border ${item.borderColor} flex flex-col justify-between transition-all hover:shadow-md`}
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2 rounded-lg ${item.bgColor}`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${item.bgColor} ${item.color}`}>
              {item.percent}%
            </span>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">{item.label}</p>
            <h3 className="text-2xl font-bold text-gray-900 font-mono">{item.value}</h3>
          </div>
          <div className="mt-4 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full ${item.color.replace('text', 'bg')} transition-all duration-1000`} 
              style={{ width: `${item.percent}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}
