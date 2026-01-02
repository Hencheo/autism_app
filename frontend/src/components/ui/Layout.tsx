import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './Button';
import { LogOut } from 'lucide-react';
import { setAuthToken } from '../../services/api';

export const Layout = ({ children }: { children: React.ReactNode }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        setAuthToken('');
        navigate('/');
    };

    const isDoctor = location.pathname.includes('/doctor');

    return (
        <div className="min-h-screen bg-background">
            <header className="bg-surface border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDoctor ? 'bg-primary' : 'bg-accent'}`}>
                            <span className="text-white font-bold">{isDoctor ? 'D' : 'P'}</span>
                        </div>
                        <span className="font-bold text-lg text-primary">
                            {isDoctor ? 'Portal do Especialista' : 'Área da Família'}
                        </span>
                    </div>

                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Sair
                    </Button>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
};
