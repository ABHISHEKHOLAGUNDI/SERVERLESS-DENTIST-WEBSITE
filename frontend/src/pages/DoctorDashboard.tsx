
import { useAuth } from '../context/AuthContext';
import { Pill, Activity, User, LogOut } from 'lucide-react';

export default function DoctorDashboard() {
    const { logout } = useAuth();

    // Dummy data representing patients assigned to the doctor
    const patients = [
        { id: 1, name: "Alice Johnson", nextAppt: "Oct 24, 10:00 AM", status: "Active", healthScore: 85 },
        { id: 2, name: "Bob Smith", nextAppt: "Oct 24, 11:30 AM", status: "Review", healthScore: 60 },
    ];

    return (
        <div className="min-h-screen p-8">
            {/* Top Nav */}
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-extrabold text-clay-text flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-clay shadow-clay-outer flex items-center justify-center text-clay-accent">
                        <Activity />
                    </div>
                    Doctor's Portal
                </h1>
                <button onClick={logout} className="clay-button-secondary flex items-center gap-2">
                    <LogOut size={18} /> Logout
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-black text-clay-text mb-6">My Patients</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {patients.map(p => (
                            <div key={p.id} className="clay-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform cursor-pointer">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-clay-text flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-[#eef2f6] shadow-inner flex items-center justify-center">
                                                <User size={16} className="text-gray-400" />
                                            </div>
                                            {p.name}
                                        </h3>
                                        <p className="text-sm font-semibold text-gray-500 mt-2">Next appt: {p.nextAppt}</p>
                                    </div>

                                    {/* Health Score Ring (CSS/SVG simulation) */}
                                    <div className="relative w-16 h-16 rounded-full bg-[#eef2f6] shadow-[inset_4px_4px_8px_rgba(163,177,198,0.5),inset_-4px_-4px_8px_rgba(255,255,255,1)] flex items-center justify-center">
                                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                                            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-200" />
                                            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="6" className={p.healthScore > 75 ? "text-teal-400" : "text-yellow-400"} strokeDasharray="175" strokeDashoffset={175 - (175 * p.healthScore) / 100} strokeLinecap="round" />
                                        </svg>
                                        <span className="relative text-xs font-black text-clay-text">{p.healthScore}</span>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex-1 rounded-full py-2 bg-clay-accent/10 text-clay-accent font-bold shadow-inner hover:bg-clay-accent/20 transition-colors flex items-center justify-center gap-2">
                                        <Pill size={16} /> Prescribe
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="clay-card p-8 sticky top-8">
                        <h2 className="text-xl font-black mb-6 text-clay-text">Quick Actions</h2>
                        <button className="clay-button w-full mb-4 !rounded-full !py-4 flex items-center justify-center gap-2 relative overflow-hidden group">
                            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-clay-primary to-teal-400 rotate-180 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                            <Pill size={20} className="relative z-10" />
                            <span className="relative z-10">Add Universal Prescription</span>
                        </button>
                        <button className="clay-button-secondary w-full !py-4">Review Schedule</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
