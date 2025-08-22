import React, { useState, useCallback, useRef } from 'react';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import type { Invoice, Financials, ExpenseItem } from '../types';
import { AiButton } from './UI';
import { generateGeminiContent } from '../services/geminiService';
import { BASE_PROMPT } from '../constants';
import { ArrowTrendingUpIcon, DocumentTextIcon, QrCodeIcon } from './Icons';

interface FinanceHubProps {
    invoices: Invoice[];
    financials: Financials;
    expenses: ExpenseItem[];
    onScanReceipt: (receiptFile: File) => Promise<{success: boolean, message?: string}>;
}

const getStatusBadge = (status: Invoice['status']) => {
    switch (status) {
        case 'paid':
            return <span className="text-xs font-bold text-green-900 bg-green-300 px-2 py-1 rounded-full">PAID</span>;
        case 'pending':
            return <span className="text-xs font-bold text-yellow-900 bg-yellow-300 px-2 py-1 rounded-full">PENDING</span>;
        case 'overdue':
            return <span className="text-xs font-bold text-red-900 bg-red-300 px-2 py-1 rounded-full">OVERDUE</span>;
    }
}

const GoalGauge = ({ value, goal }: { value: number, goal: number }) => {
    const percentage = Math.min((value / goal) * 100, 100);
    const circumference = 2 * Math.PI * 52; // 2 * pi * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <Card className="h-full">
            <CardContent className="flex flex-col">
                <CardTitle>🎯 KEMAJUAN MATLAMAT BULANAN</CardTitle>
                <CardDescription>Sasaran: RM{goal.toLocaleString()}/bulan</CardDescription>
                <div className="flex-grow flex items-center justify-center relative">
                    <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="#2a2a2a" strokeWidth="12" />
                        <circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="none"
                            stroke="#39FF14"
                            strokeWidth="12"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-in-out"
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                        <span className="font-teko text-5xl text-white">{percentage.toFixed(0)}%</span>
                        <span className="font-mono text-sm text-gray-400">Tercapai</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

const ProfitLoss = ({ financials }: { financials: Financials }) => (
    <Card className="h-full">
        <CardContent>
            <CardTitle>📈 UNTUNG & RUGI (MTD)</CardTitle>
            <CardDescription>Ringkasan kewangan bulan-ke-tarikh.</CardDescription>
            <div className="bg-black p-4 mt-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">Hasil Jualan</span>
                    <span className="font-mono text-green-400">+ RM {financials.totalRevenue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">Kos Barang Dijual (COGS)</span>
                    <span className="font-mono text-yellow-400">- RM {financials.cogs.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">Perbelanjaan Tetap</span>
                    <span className="font-mono text-yellow-400">- RM {financials.expenses.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">Perbelanjaan Boleh Ubah</span>
                    <span className="font-mono text-yellow-400">- RM {financials.variableExpenses.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-700 my-2"></div>
                <div className="flex justify-between items-center text-base">
                    <span className="font-bold text-white">KEUNTUNGAN BERSIH</span>
                    <span className={`font-mono font-bold ${financials.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        RM {financials.profit.toFixed(2)}
                    </span>
                </div>
            </div>
        </CardContent>
    </Card>
);

const ReceiptScanner = ({ onScanReceipt }: { onScanReceipt: (receiptFile: File) => Promise<{success: boolean, message?: string}>}) => {
    const [isScanning, setIsScanning] = useState(false);
    const [error, setError] = useState('');
    const [previewUrl, setPreviewUrl] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setError('');
            setPreviewUrl(URL.createObjectURL(file));
            setIsScanning(true);
            const result = await onScanReceipt(file);
            if(!result.success){
                setError(result.message || 'Gagal memproses resit.');
                setPreviewUrl(''); // Clear preview on error
            }
            setIsScanning(false);
        }
    };
    
    return (
        <Card>
            <CardContent>
                <CardTitle>🧾 PENGIMBAS RESIT AI</CardTitle>
                <CardDescription>Muat naik gambar resit untuk merekod perbelanjaan secara automatik.</CardDescription>
                 <div className="mt-4 grid grid-cols-2 gap-4">
                     <div 
                        className="bg-black aspect-square rounded-lg flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-gray-600 cursor-pointer hover:border-[#39FF14]"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {isScanning ? (
                             <p className="text-yellow-400 animate-pulse">Mengimbas...</p>
                        ) : previewUrl && !error ? (
                            <img src={previewUrl} alt="Receipt Preview" className="max-w-full max-h-full object-contain" />
                        ) : (
                            <>
                                <QrCodeIcon className="w-12 h-12 text-gray-500 mb-2" />
                                <p className="text-sm text-gray-400">Klik untuk muat naik atau ambil gambar resit</p>
                            </>
                        )}
                        <input type="file" accept="image/*" capture="environment" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                     </div>
                     <div className="bg-black p-4 rounded-lg">
                        <h4 className="font-bold text-white mb-2">Status</h4>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                        {!isScanning && !error && <p className="text-sm text-gray-400">Sedia untuk mengimbas.</p>}
                        {isScanning && <p className="text-sm text-yellow-400 animate-pulse">AI sedang mengekstrak data...</p>}
                     </div>
                 </div>
            </CardContent>
        </Card>
    );
};

const ExpenseTracker = ({ expenses }: { expenses: ExpenseItem[] }) => (
    <Card>
        <CardContent>
            <CardTitle>💸 PENJEJAK PERBELANJAAN</CardTitle>
            <CardDescription>Lihat semua perbelanjaan yang direkodkan.</CardDescription>
            <div className="bg-black p-4 rounded-lg mt-4 h-64 overflow-y-auto">
                 {expenses.length === 0 ? (
                     <p className="text-center text-gray-500 pt-10">Tiada perbelanjaan direkodkan.</p>
                 ) : (
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-black sticky top-0">
                           <tr>
                                <th className="py-2">Tarikh</th>
                                <th className="py-2">Penerangan</th>
                                <th className="py-2">Kategori</th>
                                <th className="py-2 text-right">Jumlah</th>
                                <th className="py-2 text-center">Resit</th>
                           </tr>
                        </thead>
                        <tbody>
                            {expenses.map(exp => (
                                <tr key={exp.id} className="border-b border-gray-700">
                                    <td className="py-2">{exp.date}</td>
                                    <td className="py-2">{exp.description}</td>
                                    <td className="py-2"><span className="text-xs bg-gray-700 px-2 py-1 rounded-full">{exp.category}</span></td>
                                    <td className="py-2 text-right font-mono text-yellow-400">RM{exp.amount.toFixed(2)}</td>
                                    <td className="py-2 text-center">
                                        {exp.imageUrl && (
                                            <a href={exp.imageUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">[Lihat]</a>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 )}
            </div>
        </CardContent>
    </Card>
);


export const FinanceHub = ({ invoices, financials, expenses, onScanReceipt }: FinanceHubProps): React.ReactNode => {
    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <GoalGauge value={financials.totalRevenue} goal={financials.goal} />
                <ProfitLoss financials={financials} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <ReceiptScanner onScanReceipt={onScanReceipt} />
                <ExpenseTracker expenses={expenses} />
            </div>
            
            <Card>
                <CardContent>
                    <CardTitle>🧾 PENJEJAKAN INVOIS</CardTitle>
                    <CardDescription>Urus semua invois keluar anda di satu tempat.</CardDescription>
                    <div className="mt-6 bg-black p-4 rounded-lg">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-300">
                                <thead className="text-xs text-gray-400 uppercase bg-[#1E1E1E]">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Invoice ID</th>
                                        <th scope="col" className="px-6 py-3">Customer</th>
                                        <th scope="col" className="px-6 py-3">Date</th>
                                        <th scope="col" className="px-6 py-3">Amount</th>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoices.map(invoice => (
                                        <tr key={invoice.id} className="border-b border-gray-700 hover:bg-[#1E1E1E]">
                                            <td className="px-6 py-4 font-mono">{`INV-${invoice.id.substring(0,6)}`}</td>
                                            <td className="px-6 py-4">{invoice.customerName}</td>
                                            <td className="px-6 py-4">{new Date(invoice.date).toLocaleDateString('en-GB')}</td>
                                            <td className="px-6 py-4 font-mono">RM{invoice.amount.toFixed(2)}</td>
                                            <td className="px-6 py-4">{getStatusBadge(invoice.status)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};