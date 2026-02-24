import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Activity, DollarSign, UserPlus, LogOut, Check } from 'lucide-react';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const [stats, setStats] = useState({ totalRevenue: 0, activePatients: 0, totalDoctors: 0 });
    const [usersList, setUsersList] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    // Form State
    const [role, setRole] = useState<'patient' | 'doctor'>('patient');
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', initialFeesPaid: '', medicalHistory: '', specialization: ''
    });

    const fetchDashboardData = async () => {
        try {
            const res = await fetch('http://localhost:8787/api/admin/users', {
                headers: { Authorization: `Bearer ${user?.token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setStats(data.stats);
                setUsersList(data.users);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, [user]);

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8787/api/admin/create-user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user?.token}`
                },
                body: JSON.stringify({ ...formData, role })
            });

            if (res.ok) {
                alert('User created successfully');
                setIsModalOpen(false);
                fetchDashboardData();
                setFormData({ name: '', email: '', password: '', initialFeesPaid: '', medicalHistory: '', specialization: '' });
            }
        } catch (e) {
            alert('Failed to create user');
        }
    };

    return (
        <div className="min-h-screen p-8">
            {/* Top Nav */}
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-extrabold text-clay-text flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-clay shadow-clay-outer flex items-center justify-center text-clay-primary">
                        <Users />
                    </div>
                    Admin Control Center
                </h1>
                <button onClick={logout} className="clay-button-secondary flex items-center gap-2">
                    <LogOut size={18} /> Logout
                </button>
            </div>

            {/* Stats Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="clay-card p-6 flex flex-col items-center justify-center text-center">
                    <DollarSign className="text-green-500 mb-4" size={40} />
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-1">Total Revenue</p>
                    <p className="text-4xl font-extrabold text-clay-text">${stats.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="clay-card p-6 flex flex-col items-center justify-center text-center">
                    <Activity className="text-blue-500 mb-4" size={40} />
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-1">Active Patients</p>
                    <p className="text-4xl font-extrabold text-clay-text">{stats.activePatients}</p>
                </div>
                <div className="clay-card p-6 flex flex-col items-center justify-center text-center">
                    <Check className="text-purple-500 mb-4" size={40} />
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-1">Total Doctors</p>
                    <p className="text-4xl font-extrabold text-clay-text">{stats.totalDoctors}</p>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="clay-card p-8 min-h-[500px]">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-black text-clay-text">Registered Users</h2>
                    <button onClick={() => setIsModalOpen(true)} className="clay-button flex items-center gap-2">
                        <UserPlus size={20} /> Mint New User
                    </button>
                </div>

                {/* Floating Table List */}
                <div className="space-y-4">
                    {loading ? <p className="text-center animate-pulse py-10 font-bold text-gray-400">Loading Data...</p> :
                        usersList.filter((u: any) => u.role !== 'admin').map((u: any) => (
                            <div key={u.id} className="bg-[#eef2f6] rounded-2xl p-5 flex justify-between items-center shadow-[inset_2px_2px_4px_rgba(163,177,198,0.3),inset_-2px_-2px_4px_rgba(255,255,255,0.7)] hover:scale-[1.01] transition-transform">
                                <div>
                                    <p className="font-extrabold text-lg text-clay-text">{u.name}</p>
                                    <p className="text-sm text-gray-500 font-semibold">{u.email}</p>
                                </div>
                                <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${u.role === 'doctor' ? 'bg-purple-100 text-purple-600' : 'bg-teal-100 text-teal-600'}`}>
                                    {u.role}
                                </span>
                            </div>
                        ))}
                </div>
            </div>

            {/* Modal overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-white/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <div className="clay-card w-full max-w-2xl p-8 relative animate-in fade-in zoom-in duration-200">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#eef2f6] shadow-inner flex items-center justify-center font-bold text-gray-500 hover:text-red-500 transition-colors">
                            ✕
                        </button>
                        <h2 className="text-3xl font-black mb-8 text-clay-text">Register User</h2>

                        <form onSubmit={handleCreateUser} className="space-y-6">
                            <div className="flex gap-4 p-2 bg-[#eef2f6] rounded-2xl shadow-inner mb-6">
                                <button type="button" onClick={() => setRole('patient')} className={`flex-1 py-3 font-bold rounded-xl transition-all ${role === 'patient' ? 'bg-white shadow-clay-outer text-teal-600' : 'text-gray-400'}`}>Patient</button>
                                <button type="button" onClick={() => setRole('doctor')} className={`flex-1 py-3 font-bold rounded-xl transition-all ${role === 'doctor' ? 'bg-white shadow-clay-outer text-purple-600' : 'text-gray-400'}`}>Doctor</button>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Name</label>
                                    <input required className="clay-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Full Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Email</label>
                                    <input required type="email" className="clay-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="Email Address" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Password</label>
                                    <input required type="password" className="clay-input" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Temporary Password" />
                                </div>

                                {role === 'patient' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Initial Fees Paid ($)</label>
                                            <input required type="number" className="clay-input" value={formData.initialFeesPaid} onChange={e => setFormData({ ...formData, initialFeesPaid: e.target.value })} placeholder="0.00" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Medical History Notes</label>
                                            <input className="clay-input" value={formData.medicalHistory} onChange={e => setFormData({ ...formData, medicalHistory: e.target.value })} placeholder="Any previous conditions..." />
                                        </div>
                                    </>
                                )}

                                {role === 'doctor' && (
                                    <div className="col-span-2">
                                        <label className="block text-sm font-bold text-gray-500 mb-2 pl-2">Specialization</label>
                                        <input required className="clay-input" value={formData.specialization} onChange={e => setFormData({ ...formData, specialization: e.target.value })} placeholder="e.g. Orthodontist" />
                                    </div>
                                )}
                            </div>

                            <button type="submit" className="clay-button w-full mt-4 text-xl py-4">Mint {role === 'doctor' ? 'Doctor' : 'Patient'}</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
