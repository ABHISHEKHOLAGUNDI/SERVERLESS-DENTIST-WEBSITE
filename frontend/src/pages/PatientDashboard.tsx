
import { useAuth } from '../context/AuthContext';
import { Calendar, CreditCard, LogOut, Clock, Activity } from 'lucide-react';

export default function PatientDashboard() {
    const { user, logout } = useAuth();

    // Dummy Data
    const feesPaid = 1500;
    const appointments = [
        { id: 1, doctor: "Dr. Smith", type: "Routing Checkup", date: "Oct 24, 2024", time: "10:00 AM", status: "Upcoming" },
        { id: 2, doctor: "Dr. Johnson", type: "Cleaning", date: "Nov 15, 2024", time: "2:00 PM", status: "Scheduled" }
    ];

    return (
        <div className="min-h-screen p-8 max-w-5xl mx-auto">
            {/* Top Nav */}
            <div className="flex justify-between items-center mb-10">
                {/* Welcome Bubble */}
                <div className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-full shadow-clay-outer">
                    <div className="w-10 h-10 bg-[#eef2f6] rounded-full shadow-inner flex items-center justify-center text-teal-500">
                        <Activity size={20} />
                    </div>
                    <h1 className="text-xl font-extrabold text-clay-text">
                        Hello, {user?.name || 'Patient'}
                    </h1>
                </div>

                <button onClick={logout} className="clay-button-secondary flex items-center gap-2">
                    <LogOut size={18} /> Logout
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Billing Card - Gold/Yellow Tinted Clay */}
                <div className="md:col-span-1">
                    <div className="clay-card !bg-yellow-50/80 !shadow-[8px_8px_16px_rgba(234,179,8,0.2),-8px_-8px_16px_rgba(255,255,255,0.9)] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden h-full min-h-[300px]">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 to-amber-300"></div>
                        <div className="w-20 h-20 bg-yellow-100 rounded-clay shadow-inner flex flex-col items-center justify-center text-yellow-500 mb-6">
                            <CreditCard size={36} />
                        </div>
                        <p className="text-yellow-800 font-bold uppercase tracking-widest text-sm mb-2">Total Fees Paid</p>
                        <p className="text-5xl font-black text-yellow-900">${feesPaid.toLocaleString()}</p>
                    </div>
                </div>

                {/* My Appointments */}
                <div className="md:col-span-2">
                    <div className="clay-card p-8 h-full">
                        <h2 className="text-2xl font-black text-clay-text mb-8 flex items-center gap-3">
                            <Calendar className="text-clay-accent" />
                            My Appointments
                        </h2>

                        <div className="space-y-6">
                            {appointments.map(appt => (
                                <div key={appt.id} className="relative bg-[#eef2f6] rounded-3xl p-6 shadow-[8px_8px_16px_rgba(163,177,198,0.4),-8px_-8px_16px_rgba(255,255,255,0.8)] flex flex-col md:flex-row justify-between items-start md:items-center hover:-translate-y-1 transition-transform group overflow-hidden">

                                    {/* Internal Left Inner Glow */}
                                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal-400 shadow-[2px_0_8px_rgba(45,212,191,0.5)]"></div>

                                    <div className="flex-1 pl-4 mb-4 md:mb-0">
                                        <h3 className="text-xl font-bold text-clay-text mb-1">{appt.type}</h3>
                                        <p className="text-gray-500 font-semibold">{appt.doctor}</p>
                                    </div>

                                    <div className="flex items-center gap-6 bg-white px-6 py-3 rounded-full shadow-inner flex-shrink-0">
                                        <div className="flex items-center gap-2 text-clay-text font-bold">
                                            <Calendar size={16} className="text-teal-500" /> {appt.date}
                                        </div>
                                        <div className="w-px h-6 bg-gray-200"></div>
                                        <div className="flex items-center gap-2 text-clay-text font-bold">
                                            <Clock size={16} className="text-purple-500" /> {appt.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="clay-button w-full mt-8 py-4 text-lg">
                            Request New Appointment
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
