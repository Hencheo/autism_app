import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { api, setAuthToken } from '../services/api';
import { ArrowRight } from 'lucide-react';

export const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });

            const { accessToken, user } = response.data;

            setAuthToken(accessToken);
            toast.success('Login successful!');

            // Dynamic redirection based on role
            if (user?.role === 'PROFESSIONAL') {
                navigate('/doctor');
            } else if (user?.role === 'PARENT') {
                navigate('/parent');
            } else {
                // Fallback or explicit error
                navigate('/');
                setError('Unknown User Role');
            }

        } catch (err: any) {
            const errorMsg = 'Login failed. Please check your credentials.';
            setError(errorMsg);
            toast.error(errorMsg);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-md animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-primary mb-2">Welcome Back</h1>
                    <p className="text-text-muted">Access your care platform</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                    />

                    {error && (
                        <div className="p-3 rounded-lg bg-red-50 text-alert text-sm text-center">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                        Sign In
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-text-muted">Don't have an account? </span>
                    <Link to="/register" className="font-medium text-primary hover:text-primary-dark hover:underline">
                        Register now
                    </Link>
                </div>
            </Card>
        </div>
    );
};
