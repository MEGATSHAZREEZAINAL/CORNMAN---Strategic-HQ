import React from 'react';
import {
    LayoutDashboard,
    DollarSign,
    Users,
    Globe,
    Megaphone,
    Lightbulb,
    Target,
    Power,
    Settings
} from '../Icons';

interface SidebarProps {
    activePage: string;
    setActivePage: (page: string) => void;
}

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'finance', label: 'Kewangan', icon: DollarSign },
    { id: 'customers', label: 'Pelanggan', icon: Users },
    { id: 'website', label: 'Website', icon: Globe },
    { id: 'marketing', label: 'Pemasaran', icon: Megaphone },
    { id: 'strategy', label: 'Strategi', icon: Lightbulb },
    { id: 'projects', label: 'Projek', icon: Target },
];

const bottomNavItems = [
    { id: 'system', label: 'Sistem', icon: Power },
    { id: 'settings', label: 'Tetapan', icon: Settings },
]

const NavItem = ({ item, isActive, onClick }: any) => (
    <li>
        <button
            onClick={onClick}
            className={`w-full flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${
                isActive
                    ? 'bg-[#39FF14] text-black'
                    : 'text-gray-400 hover:bg-[#2a2a2a] hover:text-white'
            }`}
        >
            <item.icon className="w-6 h-6" />
            <span className="ml-4 font-bold">{item.label}</span>
        </button>
    </li>
);


export const Sidebar = ({ activePage, setActivePage }: SidebarProps) => {
    return (
        <aside className="w-64 bg-[#1E1E1E] border-r border-[#333] p-4 flex flex-col flex-shrink-0">
            <div className="text-center mb-10">
                 <div className="bg-[#39FF14] text-black w-12 h-12 flex items-center justify-center rounded-full mx-auto">
                    <span className="font-teko text-3xl">C</span>
                </div>
            </div>
            <nav className="flex-1">
                <ul>
                    {navItems.map(item => (
                        <NavItem
                            key={item.id}
                            item={item}
                            isActive={activePage === item.id}
                            onClick={() => setActivePage(item.id)}
                        />
                    ))}
                </ul>
            </nav>
            <nav>
                 <ul>
                    {bottomNavItems.map(item => (
                        <NavItem
                            key={item.id}
                            item={item}
                            isActive={activePage === item.id}
                            onClick={() => setActivePage(item.id)}
                        />
                    ))}
                </ul>
            </nav>
        </aside>
    );
};
