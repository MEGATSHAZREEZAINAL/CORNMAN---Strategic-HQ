import React from 'react';
import { FinanceHub } from '../FinanceHub';
import type { Invoice, Financials, ExpenseItem } from '../../types';

interface FinancePageProps {
    invoices: Invoice[];
    financials: Financials;
    expenses: ExpenseItem[];
    onScanReceipt: (receiptFile: File) => Promise<{ success: boolean, message?: string }>;
}

const FinancePage: React.FC<FinancePageProps> = (props) => {
    return (
         <div>
            <h1 className="font-teko text-5xl mb-4">Pusat Kewangan</h1>
            <p className="text-gray-400 mb-8">Urus invois, jejak perbelanjaan dengan AI, dan pantau keuntungan perniagaan anda.</p>
            <FinanceHub {...props} />
        </div>
    );
};

export default FinancePage;