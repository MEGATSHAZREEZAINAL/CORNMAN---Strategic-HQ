import React from 'react';
import { Card } from '../Card';

const SettingsPage = () => {
    return (
        <div>
            <h1 className="font-teko text-5xl mb-4">Tetapan</h1>
            <p className="text-gray-400 mb-8">Urus tetapan akaun, pasukan, dan integrasi anda.</p>
            <Card>
                <div className="p-12 text-center">
                    <p className="font-teko text-3xl text-gray-600 tracking-widest">HALAMAN TETAPAN</p>
                    <p className="text-sm text-gray-500">Kawasan ini sedang dalam pembinaan. Ciri-ciri masa depan akan merangkumi:</p>
                    <ul className="text-sm text-gray-400 mt-4 list-disc list-inside">
                        <li>Pengurusan Profil Pengguna</li>
                        <li>Pengurusan Ahli Pasukan & Kebenaran</li>
                        <li>Tetapan Pengebilan & Langganan</li>
                        <li>Konfigurasi Integrasi (cth: Supabase, Twilio)</li>
                        <li>Tetapan Notifikasi</li>
                    </ul>
                </div>
            </Card>
        </div>
    );
};

export default SettingsPage;
