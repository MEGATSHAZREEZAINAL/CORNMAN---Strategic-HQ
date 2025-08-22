import React from 'react';
import { OperationsDashboard } from '../OperationsDashboard';
import { AiStrategicBriefing } from '../AiStrategicBriefing';
import { WhatsappBotSimulator } from '../WhatsappBotSimulator';
import { SystemHandover } from '../SystemHandover';
import { SystemStatus } from '../SystemStatus';
import type { Sale, InventoryItem } from '../../types';

interface DashboardPageProps {
    sales: Sale[];
    inventory: InventoryItem[];
    totalRevenue: number;
    onRestock: (itemId: string) => void;
    aiInsight: string;
    isBriefingLoading: boolean;
    onAutoRestock: (itemName: string) => Promise<string>;
    onGenerateInvoice: (sale: Sale) => void;
    isBotConnected: boolean;
    isSystemHandover: boolean;
    onConnectBot: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = (props) => {
    if (props.isSystemHandover) {
        return (
             <div>
                <h1 className="font-teko text-5xl mb-4">System Handover & Status</h1>
                <p className="text-gray-400 mb-8">Dokumentasi, persediaan bot, dan status sistem masa nyata.</p>
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2">
                        <SystemHandover isBotConnected={props.isBotConnected} onConnect={props.onConnectBot} />
                    </div>
                    <div>
                        <SystemStatus isBotConnected={props.isBotConnected} isBriefingLoading={props.isBriefingLoading} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="font-teko text-5xl mb-4">Operations Dashboard</h1>
            <p className="text-gray-400 mb-8">Papan pemuka utama untuk memantau operasi perniagaan anda dalam masa nyata.</p>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                    <OperationsDashboard
                        sales={props.sales}
                        inventory={props.inventory}
                        totalRevenue={props.totalRevenue}
                        onRestock={props.onRestock}
                        onGenerateInvoice={props.onGenerateInvoice}
                    />
                </div>
                <div className="flex flex-col gap-8">
                    <AiStrategicBriefing insight={props.aiInsight} isLoading={props.isBriefingLoading} />
                    <WhatsappBotSimulator
                        sales={props.sales}
                        inventory={props.inventory}
                        totalRevenue={props.totalRevenue}
                        onAutoRestock={props.onAutoRestock}
                        isBotConnected={props.isBotConnected}
                    />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;