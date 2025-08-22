import React from 'react';
import { UserRole } from '../../types';

interface HeaderProps {
    // In a real app, you'd pass a user object.
    // For now, we'll simulate it.
}

const mockUser = {
    name: "CORNMAN Owner",
    role: UserRole.OWNER,
    avatarUrl: "https://static.vecteezy.com/system/resources/thumbnails/002/387/767/small/user-profile-icon-free-vector.jpg"
}

export const Header = ({}: HeaderProps) => {
    return (
        <header className="bg-[#1E1E1E] border-b border-[#333] p-4 flex justify-between items-center flex-shrink-0">
            <div>
                 <h1 className="font-teko text-2xl md:text-3xl tracking-[0.1em]">CORNMAN</h1>
                 <p className="text-xs text-gray-500 -mt-1">STRATEGIC HQ</p>
            </div>
            <div className="flex items-center gap-4">
                 <div className="hidden sm:flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                    <span>DEMO MODE</span>
                 </div>
                 <div className="flex items-center gap-3">
                     <div className="text-right hidden sm:block">
                        <p className="font-bold text-sm text-white">{mockUser.name}</p>
                        <p className="text-xs text-gray-400">{mockUser.role}</p>
                     </div>
                     <img src={mockUser.avatarUrl} alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-[#39FF14]" />
                 </div>
            </div>
        </header>
    );
};
