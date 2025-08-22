import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardTitle, CardDescription } from './Card';
import type { Customer } from '../types';
import { AiButton } from './UI';
import { generateCustomerSegments } from '../services/geminiService';

interface CustomerHubProps {
    customers: Customer[];
    onAddCustomer: (name: string, phone: string) => void;
}

const AiCustomerSegments = ({ customers }: { customers: Customer[] }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [segments, setSegments] = useState<Record<string, Customer[]>>({});
    const [error, setError] = useState('');

    const handleAnalyze = useCallback(async () => {
        setIsLoading(true);
        setSegments({});
        setError('');

        try {
            const parsedSegments = await generateCustomerSegments(customers);
            setSegments(parsedSegments);
        } catch (e: any) {
            console.error("Failed to generate or parse AI response for segmentation:", e);
            setError(e.message || 'Sesuatu yang tidak kena telah berlaku.');
        }

        setIsLoading(false);
    }, [customers]);

    return (
        <Card>
            <CardContent>
                <CardTitle>💡 SEGMEN PELANGGAN AI</CardTitle>
                <CardDescription>Analisa dan kelompokkan pelanggan anda secara automatik untuk tindakan pemasaran yang lebih bijak.</CardDescription>
                <AiButton onClick={handleAnalyze} disabled={isLoading || customers.length < 3} className="mb-4 disabled:opacity-50">
                    {isLoading ? 'MENGANALISA...' : 'ANALISA & SEGMENKAN PELANGGAN'}
                </AiButton>
                {customers.length < 3 && <p className="text-xs text-yellow-400 -mt-2 mb-2">Perlukan sekurang-kurangnya 3 pelanggan untuk analisa.</p>}
                <div className="bg-black p-4 rounded-lg mt-2 min-h-[300px]">
                    {isLoading && <p className="text-center animate-pulse pt-20">AI sedang menganalisa data pelanggan...</p>}
                    {error && <p className="text-center text-red-500 pt-20">{error}</p>}
                    {Object.keys(segments).length === 0 && !isLoading && !error && (
                        <p className="text-center text-gray-500 pt-20">Segmen pelanggan akan muncul di sini.</p>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {Object.entries(segments).map(([title, customerList]) => (
                            <div key={title}>
                                <h4 className="font-bold text-[#39FF14] mb-2">{title} ({customerList.length})</h4>
                                <ul className="text-sm text-gray-300 space-y-1">
                                    {customerList.map(c => <li key={c.id}>{c.name}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};


export const CustomerHub = ({ customers, onAddCustomer }: CustomerHubProps): React.ReactNode => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && phone) {
            onAddCustomer(name, phone);
            setName('');
            setPhone('');
        }
    };
    
    return (
        <div>
            <div className="mb-8">
                <AiCustomerSegments customers={customers} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent>
                            <CardTitle>👥 PANGKALAN DATA PELANGGAN</CardTitle>
                            <CardDescription>Urus perhubungan pelanggan, jejak kesetiaan, dan lihat sejarah.</CardDescription>
                            <div className="mt-6 bg-black p-4 rounded-lg">
                                <div className="overflow-x-auto h-[400px]">
                                    <table className="w-full text-sm text-left text-gray-300">
                                        <thead className="text-xs text-gray-400 uppercase bg-black sticky top-0">
                                            <tr>
                                                <th scope="col" className="px-6 py-3">Name</th>
                                                <th scope="col" className="px-6 py-3">Phone</th>
                                                <th scope="col" className="px-6 py-3">Last Seen</th>
                                                <th scope="col" className="px-6 py-3">Total Spent</th>
                                            </tr>
                                        </thead>
                                        <tbody className="overflow-y-auto">
                                            {customers.sort((a,b) => b.totalSpent - a.totalSpent).map(customer => (
                                                <tr key={customer.id} className="border-b border-gray-700 hover:bg-[#1E1E1E]">
                                                    <td className="px-6 py-4 font-bold">{customer.name}</td>
                                                    <td className="px-6 py-4 font-mono">{customer.phone}</td>
                                                    <td className="px-6 py-4">{new Date(customer.lastSeen).toLocaleDateString('en-GB')}</td>
                                                    <td className="px-6 py-4 font-mono text-green-400">RM{customer.totalSpent.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <Card>
                        <CardContent>
                            <CardTitle>➕ TAMBAH PELANGGAN BARU</CardTitle>
                            <CardDescription>Tambah pelanggan baru ke pangkalan data CRM anda.</CardDescription>
                            <form onSubmit={handleSubmit} className="bg-black p-4 rounded-lg mt-6 flex flex-col gap-4">
                                <div>
                                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300">Customer Name</label>
                                    <input 
                                        type="text" 
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="bg-[#1E1E1E] border border-gray-600 text-white text-sm rounded-lg focus:ring-[#39FF14] focus:border-[#39FF14] block w-full p-2.5"
                                        placeholder="e.g. Ali bin Abu"
                                        required 
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-300">Phone Number</label>
                                    <input 
                                        type="tel" 
                                        id="phone"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="bg-[#1E1E1E] border border-gray-600 text-white text-sm rounded-lg focus:ring-[#39FF14] focus:border-[#39FF14] block w-full p-2.5"
                                        placeholder="e.g. 012-3456789"
                                        required 
                                    />
                                </div>
                                <AiButton type="submit" className="mt-4">
                                    SAVE CUSTOMER
                                </AiButton>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};