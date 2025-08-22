import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface MainLayoutProps {
    children: ReactNode;
    activePage: string;
    setActivePage: (page: string) => void;
}

export const MainLayout = ({ children, activePage, setActivePage }: MainLayoutProps) => {
    return (
        <div className="flex h-screen bg-[#121212] text-[#E0E0E0]">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
            <div className="flex flex-col flex-1">
                <Header />
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
