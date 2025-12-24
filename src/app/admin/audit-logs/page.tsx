'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { Loader2, ShieldAlert, Clock, User, Activity } from 'lucide-react';
import { AuditLog } from '@/lib/logging';

export default function AuditLogsPage() {
    const { user } = useAuth();
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        if (user?.email === 'mat@sinbadnet.com') {
            setIsAuthorized(true);
            fetchLogs();
        } else if (user) {
            setIsAuthorized(false);
            setLoading(false);
        }
    }, [user]);

    const fetchLogs = async () => {
        try {
            const q = query(collection(db, 'audit_logs'), orderBy('timestamp', 'desc'), limit(100));
            const snapshot = await getDocs(q);
            const logsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as AuditLog[];
            setLogs(logsData);
        } catch (error) {
            console.error('Error fetching logs:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <ProtectedRoute>
                <div className="flex h-screen items-center justify-center bg-neutral-950">
                    <Loader2 className="animate-spin text-primary-500" size={48} />
                </div>
            </ProtectedRoute>
        );
    }

    if (!isAuthorized) {
        return (
            <ProtectedRoute>
                <div className="flex h-screen flex-col items-center justify-center bg-neutral-950 text-white p-4">
                    <ShieldAlert size={64} className="text-red-500 mb-4" />
                    <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
                    <p className="text-neutral-400">You do not have permission to view this page.</p>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-neutral-950 text-white p-8">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-8 border-b border-neutral-800 pb-6">
                        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Activity className="text-primary-500" />
                            System Audit Logs
                        </h1>
                        <p className="text-neutral-400">Restricted access log of all CMS modifications.</p>
                    </header>

                    <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-neutral-800 text-neutral-400 uppercase text-xs font-bold tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Timestamp</th>
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Action</th>
                                        <th className="px-6 py-4">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-800">
                                    {logs.map((log) => (
                                        <tr key={log.id} className="hover:bg-neutral-800/50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-400 font-mono">
                                                <div className="flex items-center gap-2">
                                                    <Clock size={14} />
                                                    {log.timestamp?.toDate ? log.timestamp.toDate().toLocaleString() : 'Pending...'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center gap-2">
                                                    <User size={14} className="text-primary-500" />
                                                    {log.userEmail}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${log.action.includes('DELETE') ? 'bg-red-500/20 text-red-500' :
                                                        log.action.includes('create') ? 'bg-green-500/20 text-green-500' :
                                                            'bg-blue-500/20 text-blue-500'
                                                    }`}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-neutral-300">
                                                {log.details}
                                                {log.metadata && (
                                                    <pre className="mt-1 text-xs text-neutral-500 overflow-x-auto max-w-md">
                                                        {JSON.stringify(log.metadata, null, 2)}
                                                    </pre>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {logs.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center text-neutral-500">
                                                No logs found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
