import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './Card';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  BrainIcon,
  ChartBarIcon,
  BoltIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ClockIcon
} from './Icons';

interface SystemStatusAdvancedProps {
  isBotConnected: boolean;
  isBriefingLoading: boolean;
}

interface ServiceStatus {
  name: string;
  icon: React.ReactNode;
  status: 'operational' | 'degraded' | 'offline' | 'maintenance';
  statusText: string;
  metric?: string;
  trend?: 'up' | 'down' | 'stable';
}

const StatusIndicator = ({ status }: { status: ServiceStatus['status'] }) => {
  const colors = {
    operational: 'bg-green-400',
    degraded: 'bg-yellow-400',
    offline: 'bg-red-400',
    maintenance: 'bg-blue-400'
  };

  return (
    <div className="relative">
      <div className={`w-3 h-3 rounded-full ${colors[status]} animate-pulse`} />
      <div className={`absolute inset-0 w-3 h-3 rounded-full ${colors[status]} animate-ping`} />
    </div>
  );
};

const TrendIndicator = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
  if (trend === 'up') {
    return <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />;
  } else if (trend === 'down') {
    return <ArrowTrendingUpIcon className="w-4 h-4 text-red-400 rotate-180" />;
  }
  return <span className="text-gray-500">—</span>;
};

const ServiceRow = ({ service }: { service: ServiceStatus }) => {
  const statusColors = {
    operational: 'text-green-400',
    degraded: 'text-yellow-400',
    offline: 'text-red-400',
    maintenance: 'text-blue-400'
  };

  return (
    <li className="flex items-center justify-between py-3 border-b border-[#2a2a2a] last:border-b-0 hover:bg-gray-900/50 transition-colors px-2 -mx-2 rounded">
      <div className="flex items-center gap-3">
        <div className="text-gray-500">{service.icon}</div>
        <span className="text-gray-300 font-medium">{service.name}</span>
      </div>
      <div className="flex items-center gap-3">
        {service.metric && (
          <span className="text-xs text-gray-500">{service.metric}</span>
        )}
        {service.trend && <TrendIndicator trend={service.trend} />}
        <StatusIndicator status={service.status} />
        <span className={`text-sm font-bold ${statusColors[service.status]} min-w-[100px] text-right`}>
          {service.statusText}
        </span>
      </div>
    </li>
  );
};

export const SystemStatusAdvanced = ({
  isBotConnected,
  isBriefingLoading,
}: SystemStatusAdvancedProps): React.ReactNode => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [uptime, setUptime] = useState(99.97);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const services: ServiceStatus[] = [
    {
      name: 'AI Strategic Advisor',
      icon: <BrainIcon className="w-5 h-5" />,
      status: isBriefingLoading ? 'degraded' : 'operational',
      statusText: isBriefingLoading ? 'ANALYZING' : 'OPERATIONAL',
      metric: '0.8s avg',
      trend: 'stable'
    },
    {
      name: 'WhatsApp Command Center',
      icon: <ChartBarIcon className="w-5 h-5" />,
      status: isBotConnected ? 'operational' : 'offline',
      statusText: isBotConnected ? 'CONNECTED' : 'DISCONNECTED',
      metric: isBotConnected ? '127 msgs' : undefined,
      trend: isBotConnected ? 'up' : undefined
    },
    {
      name: 'Inventory Monitor',
      icon: <BoltIcon className="w-5 h-5" />,
      status: 'operational',
      statusText: 'ONLINE',
      metric: 'Real-time',
      trend: 'stable'
    },
    {
      name: 'Payment Gateway',
      icon: <ShieldCheckIcon className="w-5 h-5" />,
      status: 'maintenance',
      statusText: 'MAINTENANCE',
      metric: 'Back at 3PM',
      trend: undefined
    },
    {
      name: 'Content Autopublisher',
      icon: <ClockIcon className="w-5 h-5" />,
      status: 'operational',
      statusText: 'SCHEDULED',
      metric: '3 pending',
      trend: 'up'
    }
  ];

  const operationalCount = services.filter(s => s.status === 'operational').length;
  const hasIssues = services.some(s => s.status === 'degraded' || s.status === 'offline');

  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-teko text-3xl">SYSTEM STATUS</h3>
          <div className="text-xs text-gray-500">
            {currentTime.toLocaleTimeString('en-US', { hour12: false })}
          </div>
        </div>

        {/* Overall Status Summary */}
        <div className={`mb-4 p-3 rounded-lg border ${
          hasIssues 
            ? 'bg-yellow-900/20 border-yellow-800' 
            : 'bg-green-900/20 border-green-800'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {hasIssues ? (
                <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />
              ) : (
                <CheckCircleIcon className="w-5 h-5 text-green-400" />
              )}
              <span className={`font-bold ${hasIssues ? 'text-yellow-400' : 'text-green-400'}`}>
                {operationalCount} of {services.length} Services Operational
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {uptime}% uptime
            </span>
          </div>
        </div>

        {/* Service List */}
        <ul className="bg-black p-4 rounded-lg space-y-1">
          {services.map((service, index) => (
            <ServiceRow key={index} service={service} />
          ))}
        </ul>

        {/* Performance Metrics */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-gray-900 p-3 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Response Time</div>
            <div className="text-lg font-bold text-green-400">0.3s</div>
            <div className="text-xs text-gray-600">-12% from last hour</div>
          </div>
          <div className="bg-gray-900 p-3 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Active Users</div>
            <div className="text-lg font-bold text-blue-400">247</div>
            <div className="text-xs text-gray-600">+8% from yesterday</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 flex gap-2">
          <button className="flex-1 py-2 px-3 bg-gray-800 hover:bg-gray-700 rounded text-xs text-gray-400 transition-colors">
            View Logs
          </button>
          <button className="flex-1 py-2 px-3 bg-gray-800 hover:bg-gray-700 rounded text-xs text-gray-400 transition-colors">
            Health Check
          </button>
        </div>
      </CardContent>
    </Card>
  );
};