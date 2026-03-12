import React, { useState, useEffect } from 'react';
import { UsersIcon, CheckBadgeIcon, CurrencyDollarIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('https://api.equaly.co/api/admin/stats', {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('equaly_token')}` }
                });
                const data = await res.json();
                if (data.success) {
                    setStats(data);
                }
            } catch (err) {
                console.error("Error fetching admin stats", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div className="p-10 text-white">Cargando datos de administración...</div>;
    if (!stats) return <div className="p-10 text-red-500">Error cargando admin dashboard</div>;

    const summary = stats.summary;

    return (
        <div className="flex-1 overflow-y-auto hide-scrollbar p-6 lg:p-10 text-white font-sans max-w-7xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-8">Resumen Administrativo</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div className="bg-surfaceDark border border-borderC rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center">
                            <UsersIcon className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-sm font-bold">Total Usuarios Registrados</p>
                    </div>
                    <p className="text-4xl font-extrabold text-white">{summary.totalUsers}</p>
                </div>

                <div className="bg-surfaceDark border border-borderC rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center">
                            <CheckBadgeIcon className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-sm font-bold">Planes Activos Comprados</p>
                    </div>
                    <p className="text-4xl font-extrabold text-white">{summary.totalPlansActive}</p>
                    <p className="text-teal-400 text-sm mt-2 font-bold">${Number(summary.totalPlansUSD).toFixed(2)} USD</p>
                </div>

                <div className="bg-surfaceDark border border-borderC rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center">
                            <CurrencyDollarIcon className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-sm font-bold">Operaciones en Divisas</p>
                    </div>
                    <p className="text-4xl font-extrabold text-white">{summary.totalDivisasPurchased}</p>
                    <p className="text-emerald-400 text-sm mt-2 font-bold">${Number(summary.totalDivisasUSD).toFixed(2)} USD</p>
                </div>

                <div className="bg-surfaceDark border border-borderC rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-orange-500/20 text-orange-400 rounded-full flex items-center justify-center">
                            <PresentationChartLineIcon className="w-6 h-6" />
                        </div>
                        <p className="text-gray-400 text-sm font-bold">Capital Total Invertido</p>
                    </div>
                    <p className="text-4xl font-extrabold text-white">
                        ${(Number(summary.totalPlansUSD) + Number(summary.totalDivisasUSD)).toFixed(2)}
                    </p>
                </div>
            </div>

            {/* List of Recent Users */}
            <div className="bg-surface border border-borderC rounded-2xl p-6 shadow-lg mb-8">
                <h2 className="text-xl font-bold mb-4">Últimos Usuarios</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead>
                            <tr className="border-b border-borderC">
                                <th className="py-3 px-4 text-gray-400 font-bold uppercase">Nombre</th>
                                <th className="py-3 px-4 text-gray-400 font-bold uppercase">Correo</th>
                                <th className="py-3 px-4 text-gray-400 font-bold uppercase">País</th>
                                <th className="py-3 px-4 text-gray-400 font-bold uppercase">Registro</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentUsers.map(user => (
                                <tr key={user.id} className="border-b border-borderC/30 hover:bg-surfaceDark transition-colors">
                                    <td className="py-3 px-4 text-white font-medium">{user.name}</td>
                                    <td className="py-3 px-4 text-gray-300">{user.email}</td>
                                    <td className="py-3 px-4 text-gray-400">{user.country || 'N/A'}</td>
                                    <td className="py-3 px-4 text-gray-400">{new Date(user.created_at).toLocaleDateString()}</td>
                                </tr>
                            ))}
                            {stats.recentUsers.length === 0 && (
                                <tr><td colSpan="4" className="py-6 text-center text-gray-500">No hay usuarios registrados</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Plans */}
                <div className="bg-surface border border-borderC rounded-2xl p-6 shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Últimos Planes Adquiridos</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead>
                                <tr className="border-b border-borderC">
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase">Usuario</th>
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase">Plan</th>
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase text-right">Inversión</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentPlans.map(plan => (
                                    <tr key={plan.id} className="border-b border-borderC/30 hover:bg-surfaceDark transition-colors">
                                        <td className="py-3 px-4 text-white">{plan.user_name}</td>
                                        <td className="py-3 px-4 text-teal-400 font-bold uppercase">{plan.plan_name}</td>
                                        <td className="py-3 px-4 text-gray-300 text-right font-medium">${Number(plan.amount_invested).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Divisas */}
                <div className="bg-surface border border-borderC rounded-2xl p-6 shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Últimas Divisas Adquiridas</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead>
                                <tr className="border-b border-borderC">
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase">Usuario</th>
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase">Divisa</th>
                                    <th className="py-3 px-4 text-gray-400 font-bold uppercase text-right">Monto (USD)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentDivisas.map(divisa => (
                                    <tr key={divisa.id} className="border-b border-borderC/30 hover:bg-surfaceDark transition-colors">
                                        <td className="py-3 px-4 text-white">{divisa.user_name}</td>
                                        <td className="py-3 px-4 text-emerald-400 font-bold uppercase">{divisa.divisa_type}</td>
                                        <td className="py-3 px-4 text-gray-300 text-right font-medium">${Number(divisa.amount_usd_paid).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </div>
    );
}
