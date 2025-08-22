import React from 'react';
import { CustomerHub } from '../CustomerHub';
import type { Customer } from '../../types';

interface CustomersPageProps {
    customers: Customer[];
    onAddCustomer: (name: string, phone: string) => void;
}

const CustomersPage: React.FC<CustomersPageProps> = ({ customers, onAddCustomer }) => {
    return (
        <div>
            <h1 className="font-teko text-5xl mb-4">Customer Relationship Management</h1>
            <p className="text-gray-400 mb-8">Urus perhubungan pelanggan, jejak kesetiaan, dan dapatkan pandangan berharga dengan segmen AI.</p>
            <CustomerHub customers={customers} onAddCustomer={onAddCustomer} />
        </div>
    );
};

export default CustomersPage;
