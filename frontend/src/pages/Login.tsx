import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // In a real app we fetch from our hono backend here
            const res = await fetch('http://localhost:8787/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Login failed');
            }

            login(data);
            navigate(`/${data.role === 'admin' ? 'admin' : data.role}`);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="clay-card w-full max-w-md p-8">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-clay-card rounded-clay flex items-center justify-center shadow-clay-outer shrink-0 mb-4 text-clay-primary">
                        <LogIn size={32} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-clay-text">DentalCare+</h1>
                    <p className="text-clay-text/70 mt-2 font-medium">Please sign in to continue</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-100 text-red-600 rounded-xl text-center font-semibold animate-pulse shadow-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-clay-text/80 mb-2 pl-2">Email Address</label>
                        <input
                            type="email"
                            required
                            className="clay-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@dentalcare.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-clay-text/80 mb-2 pl-2">Password</label>
                        <input
                            type="password"
                            required
                            className="clay-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="clay-button w-full mt-8 flex items-center justify-center text-lg"
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}
