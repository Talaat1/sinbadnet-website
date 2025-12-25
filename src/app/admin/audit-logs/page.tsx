'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, limit, getDocs, Timestamp } from 'firebase/firestore';
import { Activity, Loader2, RotateCcw, AlertTriangle } from 'lucide-react';
import { updateSiteSettings } from '@/lib/siteSettings';
import {
    updateService, createService, deleteService,
    updateCaseStudy, createCaseStudy, deleteCaseStudy,
    updateVacancy, createVacancy, deleteVacancy,
    Service, CaseStudy, Vacancy
} from '@/lib/firestore';

interface AuditLog {
    id: string;
    timestamp: Timestamp;
    userEmail: string;
    action: string;
    details: string;
    metadata?: any;
    previousData?: any;
}

export default function AuditLogsPage() {
    const { user } = useAuth();
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [reverting, setReverting] = useState<string | null>(null);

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
            const logsCol = collection(db, 'audit_logs');
            const q = query(logsCol, orderBy('timestamp', 'desc'), limit(50));
            const snapshot = await getDocs(q);
            const logsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AuditLog));
            setLogs(logsData);
        } catch (error) {
            console.error('Error fetching logs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRevert = async (log: AuditLog) => {
        if (!confirm('⚠️ Are you sure you want to undo this action? This will restore the data to its state before this change.')) return;

        setReverting(log.id);
        try {
            console.log('Reverting action:', log.action, 'with data:', log.previousData);

            // Helper to extract "before" values from granular format
            const extractBeforeValues = (data: any) => {
                const isNewFormat = Object.values(data).some((v: any) =>
                    v && typeof v === 'object' && 'before' in v && 'after' in v
                );

                if (isNewFormat) {
                    const beforeValues: Record<string, any> = {};
                    Object.entries(data).forEach(([key, value]: [string, any]) => {
                        if (value && typeof value === 'object' && 'before' in value) {
                            beforeValues[key] = value.before;
                        }
                    });
                    return beforeValues;
                } else {
                    // Old format: use as-is
                    return data;
                }
            };

            if (log.action === 'UPDATE_SETTINGS') {
                if (log.previousData) {
                    const beforeValues = extractBeforeValues(log.previousData);
                    await updateSiteSettings(beforeValues);
                }
            }
            else if (log.action === 'UPDATE_SERVICE') {
                if (log.previousData) {
                    const beforeValues = extractBeforeValues(log.previousData);
                    await updateService(log.metadata.id, beforeValues);
                }
            }
            else if (log.action === 'CREATE_SERVICE') {
                // Undo Create = Delete
                if (log.metadata.id) await deleteService(log.metadata.id);
            }
            else if (log.action === 'DELETE_SERVICE') {
                // Undo Delete = Create (Restore)
                if (log.previousData) await createService(log.previousData);
            }

            // Case Studies
            else if (log.action === 'UPDATE_CASE_STUDY') {
                if (log.previousData) {
                    const beforeValues = extractBeforeValues(log.previousData);
                    await updateCaseStudy(log.metadata.id, beforeValues);
                }
            }
            else if (log.action === 'CREATE_CASE_STUDY') {
                if (log.metadata.id) await deleteCaseStudy(log.metadata.id);
            }
            else if (log.action === 'DELETE_CASE_STUDY') {
                if (log.previousData) await createCaseStudy(log.previousData);
            }

            // Vacancies
            else if (log.action === 'UPDATE_VACANCY') {
                if (log.previousData) {
                    const beforeValues = extractBeforeValues(log.previousData);
                    await updateVacancy(log.metadata.id, beforeValues);
                }
            }
            else if (log.action === 'CREATE_VACANCY') {
                if (log.metadata.id) await deleteVacancy(log.metadata.id);
            }
            else if (log.action === 'DELETE_VACANCY') {
                if (log.previousData) await createVacancy(log.previousData);
            }

            alert('✅ Change reverted successfully!');

        } catch (err) {
            console.error('Revert failed:', err);
            alert('❌ Failed to revert changes.');
        } finally {
            setReverting(null);
            fetchLogs();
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
                    <AlertTriangle size={64} className="text-red-500 mb-4" />
                    <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
                    <p className="text-neutral-400">You do not have permission to view this page.</p>
                    <button
                        onClick={() => window.location.href = '/admin'}
                        className="mt-6 px-6 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors"
                    >
                        Return to Dashboard
                    </button>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-neutral-950 text-white p-8">
                <div className="max-w-6xl mx-auto">
                    <header className="mb-8 border-b border-neutral-800 pb-6 flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                                <Activity className="text-primary-500" />
                                System Audit Logs
                            </h1>
                            <p className="text-neutral-400">Restricted access log of all CMS modifications.</p>
                        </div>
                        <button onClick={fetchLogs} className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors">
                            <RotateCcw size={20} />
                        </button>
                    </header>

                    <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left table-fixed">
                                <colgroup>
                                    <col className="w-40" /> {/* Timestamp */}
                                    <col className="w-48" /> {/* User */}
                                    <col className="w-36" /> {/* Action */}
                                    <col className="w-auto" /> {/* Details - flexible */}
                                    <col className="w-24" /> {/* Undo - wider */}
                                </colgroup>
                                <thead className="bg-neutral-800/50 text-neutral-400 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Timestamp</th>
                                        <th className="px-6 py-4 font-semibold">User</th>
                                        <th className="px-6 py-4 font-semibold">Action</th>
                                        <th className="px-6 py-4 font-semibold">Details</th>
                                        <th className="px-6 py-4 font-semibold text-right">Undo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-800">
                                    {logs.map((log) => {
                                        // Parse details if it's JSON string
                                        let displayDetails = log.details;
                                        try {
                                            const parsed = JSON.parse(log.details);
                                            if (typeof parsed === 'object') {
                                                displayDetails = 'Updated multiple fields';
                                            }
                                        } catch {
                                            // Not JSON, use as-is
                                        }

                                        return (
                                            <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                                                <td className="px-6 py-4 text-neutral-400 text-sm whitespace-nowrap">
                                                    {log.timestamp?.toDate().toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-primary-900/50 text-primary-400 flex items-center justify-center text-xs font-bold ring-1 ring-primary-500/20">
                                                            {log.userEmail[0].toUpperCase()}
                                                        </div>
                                                        <span className="text-sm font-medium truncate">{log.userEmail}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide whitespace-nowrap ${log.action.includes('DELETE') ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                        log.action.includes('CREATE') ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                            'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                                        }`}>
                                                        {log.action.replace(/_/g, ' ')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-neutral-300">
                                                    <p className="font-medium mb-1">{displayDetails}</p>
                                                    {log.previousData && (() => {
                                                        try {
                                                            const data = log.previousData;

                                                            // Check if this is the new format (before/after structure)
                                                            const isBeforeAfterFormat = Object.values(data).some((v: any) =>
                                                                v && typeof v === 'object' && 'before' in v && 'after' in v
                                                            );

                                                            if (isBeforeAfterFormat) {
                                                                // New format: Show before → after comparison
                                                                const changes = Object.entries(data).filter(([_, value]) =>
                                                                    value && typeof value === 'object' && 'before' in (value as any) && 'after' in (value as any)
                                                                );
                                                                const displayChanges = changes.slice(0, 3);

                                                                const formatValue = (val: any) => {
                                                                    if (val === null || val === undefined) return '(empty)';
                                                                    if (typeof val === 'string')
                                                                        return val.replace(/<[^>]*>/g, ''); // Remove HTML, show full text
                                                                    if (typeof val === 'object')
                                                                        return `[${Array.isArray(val) ? val.length + ' items' : 'Object'}]`;
                                                                    return String(val);
                                                                };

                                                                return (
                                                                    <div className="mt-2 space-y-2">
                                                                        {displayChanges.map(([key, value]: [string, any]) => {
                                                                            const before = value.before;
                                                                            const after = value.after;

                                                                            return (
                                                                                <div key={key} className="text-xs bg-neutral-800/50 p-2 rounded border border-neutral-700">
                                                                                    <div className="text-neutral-400 font-bold mb-1">{key}</div>
                                                                                    <div className="flex items-center gap-2 flex-wrap">
                                                                                        <span className="text-red-400 line-through">{formatValue(before)}</span>
                                                                                        <span className="text-neutral-600">→</span>
                                                                                        <span className="text-green-400 font-medium">{formatValue(after)}</span>
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                        {changes.length > 3 && (
                                                                            <details className="mt-2">
                                                                                <summary className="text-xs text-neutral-600 italic cursor-pointer hover:text-primary-400">
                                                                                    +{changes.length - 3} more changes (click to expand)
                                                                                </summary>
                                                                                <div className="mt-2 space-y-2 pl-2 border-l-2 border-neutral-800">
                                                                                    {changes.slice(3).map(([key, value]: [string, any]) => {
                                                                                        const before = value.before;
                                                                                        const after = value.after;

                                                                                        return (
                                                                                            <div key={key} className="text-xs bg-neutral-800/50 p-2 rounded border border-neutral-700">
                                                                                                <div className="text-neutral-400 font-bold mb-1">{key}</div>
                                                                                                <div className="flex items-center gap-2 flex-wrap">
                                                                                                    <span className="text-red-400 line-through">{formatValue(before)}</span>
                                                                                                    <span className="text-neutral-600">→</span>
                                                                                                    <span className="text-green-400 font-medium">{formatValue(after)}</span>
                                                                                                </div>
                                                                                            </div>
                                                                                        );
                                                                                    })}
                                                                                </div>
                                                                            </details>
                                                                        )}
                                                                        <details className="mt-2 cursor-pointer text-xs text-neutral-500">
                                                                            <summary className="hover:text-primary-400 transition-colors">
                                                                                View Raw JSON
                                                                            </summary>
                                                                            <pre className="mt-2 p-3 bg-black/50 rounded overflow-x-auto text-[10px] text-green-400 font-mono border border-neutral-800 max-h-64 overflow-y-auto">
                                                                                {JSON.stringify(log.previousData, null, 2)}
                                                                            </pre>
                                                                        </details>
                                                                    </div>
                                                                );
                                                            } else {
                                                                // Old format: Show previous data fields
                                                                const keys = Object.keys(data).filter(k => !k.includes('At') && k !== 'id');
                                                                const displayKeys = keys.slice(0, 3);

                                                                return (
                                                                    <div className="mt-2 space-y-1">
                                                                        {displayKeys.map(key => (
                                                                            <div key={key} className="text-xs text-neutral-500">
                                                                                <span className="text-neutral-400 font-medium">{key}:</span>{' '}
                                                                                <span className="text-neutral-300">
                                                                                    {typeof data[key] === 'string' && data[key].length > 50
                                                                                        ? data[key].substring(0, 50).replace(/<[^>]*>/g, '') + '...'
                                                                                        : typeof data[key] === 'object'
                                                                                            ? `[${Array.isArray(data[key]) ? data[key].length + ' items' : 'Object'}]`
                                                                                            : String(data[key])}
                                                                                </span>
                                                                            </div>
                                                                        ))}
                                                                        {keys.length > 3 && (
                                                                            <details className="mt-1">
                                                                                <summary className="text-xs text-neutral-600 italic cursor-pointer hover:text-primary-400">
                                                                                    +{keys.length - 3} more fields (click to expand)
                                                                                </summary>
                                                                                <div className="mt-2 space-y-1 pl-2 border-l-2 border-neutral-800">
                                                                                    {keys.slice(3).map(key => (
                                                                                        <div key={key} className="text-xs text-neutral-500">
                                                                                            <span className="text-neutral-400 font-medium">{key}:</span>{' '}
                                                                                            <span className="text-neutral-300">
                                                                                                {typeof data[key] === 'string' && data[key].length > 50
                                                                                                    ? data[key].substring(0, 50).replace(/<[^>]*>/g, '') + '...'
                                                                                                    : typeof data[key] === 'object'
                                                                                                        ? `[${Array.isArray(data[key]) ? data[key].length + ' items' : 'Object'}]`
                                                                                                        : String(data[key])}
                                                                                            </span>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </details>
                                                                        )}
                                                                        <details className="mt-2 cursor-pointer text-xs text-neutral-500">
                                                                            <summary className="hover:text-primary-400 transition-colors">
                                                                                View Full JSON Snapshot
                                                                            </summary>
                                                                            <pre className="mt-2 p-3 bg-black/50 rounded overflow-x-auto text-[10px] text-green-400 font-mono border border-neutral-800 max-h-64 overflow-y-auto">
                                                                                {JSON.stringify(log.previousData, null, 2)}
                                                                            </pre>
                                                                        </details>
                                                                    </div>
                                                                );
                                                            }
                                                        } catch (e) {
                                                            return <span className="text-xs text-neutral-600">Data snapshot available</span>;
                                                        }
                                                    })()}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    {(log.previousData || (log.action.includes('CREATE') && log.metadata?.id)) && (
                                                        <button
                                                            onClick={() => handleRevert(log)}
                                                            disabled={reverting === log.id}
                                                            className="p-2 text-neutral-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
                                                            title="Undo this action"
                                                        >
                                                            {reverting === log.id ? (
                                                                <Loader2 size={16} className="animate-spin" />
                                                            ) : (
                                                                <RotateCcw size={16} />
                                                            )}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {logs.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-neutral-500">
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
