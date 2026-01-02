import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { api } from '../services/api';
import { ArrowRight, Check } from 'lucide-react';

export const Register = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'PROFESSIONAL' | 'PARENT'>('PARENT');
    const [licenseNumber, setLicenseNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const payload: any = {
                name,
                email,
                password,
                role
            };

            // Although not in UserRegistration schema top-level, might be needed if extended or profile created separately
            // For now, adhering to UserRegistration schema which just has name, email, password, role.
            // If license is needed, it likely goes to a separate profile endpoint or extended schema. 
            // I'll send it if role is professional, assuming backend might handle it or ignore it.
            if (role === 'PROFESSIONAL' && licenseNumber) {
                payload.licenseNumber = licenseNumber;
            }

            await api.post('/auth/register', payload);

            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-md animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-primary mb-2">Create Account</h1>
                    <p className="text-text-muted">Join our community</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <Input
                        label="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="John Doe"
                    />

                    <div>
                        <label className="block text-sm font-medium text-text mb-1.5">I am a...</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value as any)}
                            className="flex h-11 w-full rounded-xl border-2 border-slate-200 bg-surface px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all cursor-pointer"
                        >
                            <option value="PARENT">Parent / Guardian</option>
                            <option value="PROFESSIONAL">Health Professional</option>
                        </select>
                    </div>

                    {role === 'PROFESSIONAL' && (
                        <Input
                            label="License Number (CRM/CRP)"
                            value={licenseNumber}
                            onChange={(e) => setLicenseNumber(e.target.value)}
                            placeholder="e.g 12345/SP"
                        />
                    )}

                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="you@company.com"
                    />

                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        placeholder="Min. 8 characters"
                    />

                    {error && (
                        <div className="p-3 rounded-lg bg-red-50 text-alert text-sm text-center">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                        Register
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-text-muted">Already have an account? </span>
                    <Link to="/" className="font-medium text-primary hover:text-primary-dark hover:underline">
                        Sign In
                    </Link>
                </div>
            </Card>
        </div>
    );
};
