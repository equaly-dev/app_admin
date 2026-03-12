import React, { useState, useEffect } from 'react';
import { UserIcon, CheckCircleIcon, XCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export default function UsersAdmin() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('equaly_token');
            const res = await fetch('https://api.equaly.co/api/admin/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (data.success) {
                setUsers(data.users);
            }
        } catch (err) {
            console.error("Error fetching users list:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="flex-1 overflow-y-auto hide-scrollbar p-6 lg:p-10 text-white font-sans">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">Consulta de Usuarios</h1>
                    <p className="text-gray-400 text-sm">Registro detallado de estatus e inversiones por cliente.</p>
                </div>
                <button
                    onClick={fetchUsers}
                    className="bg-surface border border-borderC text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/5 transition flex gap-2 items-center"
                >
                    <ArrowPathIcon className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Actualizar
                </button>
            </div>

            <div className="bg-surface border border-borderC rounded-2xl shadow-lg mt-6 overflow-hidden">
                <div className="p-6 border-b border-borderC flex items-center gap-2">
                    <UserIcon className="w-5 h-5 text-indigo-400" />
                    <h2 className="text-lg font-bold text-white">Directorio de Clientes</h2>
                </div>

                {loading ? (
                    <div className="p-10 text-center text-gray-500">Cargando datos de clientes...</div>
                ) : (
                    <div className="overflow-x-auto hide-scrollbar">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-[#1e293b]/50 border-b border-borderC">
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider">Cliente</th>
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider">País</th>
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider">Estado</th>
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider text-center">Transacciones</th>
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider text-right">Detalle por Activo ($USD)</th>
                                    <th className="py-4 px-6 text-xs text-gray-400 font-bold uppercase tracking-wider text-right">Inversión Total</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {users.map((u, i) => (
                                    <tr key={u.id} className="border-b border-borderC/50 hover:bg-surfaceDark transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold">
                                                    {u.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white">{u.name}</p>
                                                    <p className="text-xs text-gray-500">{u.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-300">
                                            {u.country || 'N/A'}
                                        </td>
                                        <td className="py-4 px-6">
                                            {u.isActive ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                    <CheckCircleIcon className="w-3.5 h-3.5" /> Activo
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-500/10 text-gray-400 border border-gray-500/20">
                                                    <XCircleIcon className="w-3.5 h-3.5" /> Inactivo
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-4 px-6 text-center text-gray-300 font-bold">
                                            {u.totalTransactions}
                                            <p className="text-[10px] text-gray-500 font-normal mt-1">
                                                ({u.details.plansCount} Planes, {u.details.divisasCount} Divisas, {u.details.cryptosCount} Criptos)
                                            </p>
                                        </td>
                                        <td className="py-4 px-6 text-right text-gray-400 text-xs">
                                            <div>Planes: ${u.details.plansUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                                            <div>Divisas: ${u.details.divisasUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                                            <div>Criptos: ${u.details.cryptosUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <span className="font-bold text-white text-base">
                                                ${u.totalInvestedUSD.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-500">
                                            No hay usuarios registrados en la base de datos que cumplan los filtros.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
