// Admin Dashboard - Full Content Management System
'use client';

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import ServiceEditor from '@/components/ServiceEditor';
import CaseStudyEditor from '@/components/CaseStudyEditor';
import SiteSettingsEditor from '@/components/SiteSettingsEditor';
import {
    getServices,
    getCaseStudies,
    createService,
    updateService,
    deleteService,
    createCaseStudy,
    updateCaseStudy,
    deleteCaseStudy,
    getVacancies,
    createVacancy,
    updateVacancy,
    deleteVacancy,
} from '@/lib/firestore';
import {
    Service,
    CaseStudy,
    Vacancy
} from '@/lib/types';
import VacancyEditor from '@/components/VacancyEditor';
import {
    LayoutDashboard,
    FileText,
    Settings,
    LogOut,
    ExternalLink,
    Plus,
    Edit,
    Trash2,
    Search,
    Briefcase,
    Loader2,
    Palette,
    Users,
    Home,
    Info,
    Building2,
    Phone,
    Globe,
    Monitor,
    Activity
} from 'lucide-react';

type TabType = 'dashboard' | 'home-settings' | 'about-settings' | 'services' | 'case-studies' | 'company-profile-settings' | 'careers' | 'contact-settings' | 'global-settings' | 'visibility' | 'settings';

export default function AdminDashboard() {
    const { user, signOut } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    // Content state
    const [services, setServices] = useState<Service[]>([]);
    const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
    const [vacancies, setVacancies] = useState<Vacancy[]>([]);

    // Modal state
    const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
    const [editingCaseStudy, setEditingCaseStudy] = useState<Partial<CaseStudy> | null>(null);
    const [editingVacancy, setEditingVacancy] = useState<Partial<Vacancy> | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const [sData, cData, vData] = await Promise.all([
            getServices(),
            getCaseStudies(),
            getVacancies()
        ]);
        setServices(sData);
        setCaseStudies(cData);
        setVacancies(vData);
        setLoading(false);
    };

    const stats = [
        { label: 'Total Services', value: services.length.toString(), change: 'Active' },
        { label: 'Case Studies', value: caseStudies.length.toString(), change: 'Published' },
        { label: 'Open Vacancies', value: vacancies.length.toString(), change: 'Hiring' },
    ];

    const navItems = [
        { id: 'dashboard' as TabType, icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'home-settings' as TabType, icon: Home, label: 'Home' },
        { id: 'about-settings' as TabType, icon: Info, label: 'About' },
        { id: 'services' as TabType, icon: Briefcase, label: 'Services' },
        { id: 'case-studies' as TabType, icon: FileText, label: 'Portfolio' },
        { id: 'company-profile-settings' as TabType, icon: Building2, label: 'Company Profile' },
        { id: 'careers' as TabType, icon: Users, label: 'Careers' },
        { id: 'contact-settings' as TabType, icon: Phone, label: 'Contact' },
        { id: 'global-settings' as TabType, icon: Globe, label: 'Global Settings' },
        { id: 'visibility' as TabType, icon: Activity, label: 'Section Visibility' },
        { id: 'settings' as TabType, icon: Settings, label: 'Account' },
    ];

    // --- Service Handlers ---
    const handleSaveService = async (service: Partial<Service>) => {
        try {
            if (service.id) {
                // Find previous state
                const previousService = services.find(s => s.id === service.id);

                // Calculate changes (only for updates)
                const changes: Record<string, { before: any; after: any }> = {};
                if (previousService) {
                    Object.keys(service).forEach(key => {
                        if (JSON.stringify((service as any)[key]) !== JSON.stringify((previousService as any)[key])) {
                            changes[key] = {
                                before: (previousService as any)[key],
                                after: (service as any)[key]
                            };
                        }
                    });
                }

                await updateService(service.id, service);

                // Log with granular changes
                if (user?.email && Object.keys(changes).length > 0) {
                    const { logAdminAction } = await import('@/lib/logging');
                    const changedFields = Object.keys(changes);
                    const summary = changedFields.length === 1
                        ? `Changed ${changedFields[0]} in: ${service.title}`
                        : `Changed ${changedFields.length} fields in: ${service.title}`;

                    await logAdminAction(
                        user.email,
                        'UPDATE_SERVICE',
                        summary,
                        { id: service.id, title: service.title, fields: changedFields.length },
                        changes
                    );
                }
            } else {
                await createService(service as Service);

                // Log creation
                if (user?.email) {
                    const { logAdminAction } = await import('@/lib/logging');
                    await logAdminAction(
                        user.email,
                        'CREATE_SERVICE',
                        `Created service: ${service.title}`,
                        { id: service.id, title: service.title },
                        null
                    );
                }
            }

            setEditingService(null);
            fetchData();
        } catch (err) {
            console.error('Save error:', err);
            alert('Failed to save service');
        }
    };

    const handleDeleteService = async (id: string) => {
        if (!confirm('Are you sure you want to delete this service?')) return;
        try {
            const serviceToDelete = services.find(s => s.id === id);
            await deleteService(id);

            // Log Action
            if (user?.email) {
                const { logAdminAction } = await import('@/lib/logging');
                await logAdminAction(
                    user.email,
                    'DELETE_SERVICE',
                    `Deleted service: ${serviceToDelete?.title || id}`,
                    { id },
                    serviceToDelete // <--- Previous State (The deleted item)
                );
            }

            fetchData();
        } catch (err) {
            alert('Failed to delete');
        }
    };

    // --- Case Study Handlers ---
    const handleSaveCaseStudy = async (caseStudy: Partial<CaseStudy>) => {
        try {
            if (caseStudy.id) {
                // Find previous state
                const previousCaseStudy = caseStudies.find(c => c.id === caseStudy.id);

                // Calculate changes (only for updates)
                const changes: Record<string, { before: any; after: any }> = {};
                if (previousCaseStudy) {
                    Object.keys(caseStudy).forEach(key => {
                        if (JSON.stringify((caseStudy as any)[key]) !== JSON.stringify((previousCaseStudy as any)[key])) {
                            changes[key] = {
                                before: (previousCaseStudy as any)[key],
                                after: (caseStudy as any)[key]
                            };
                        }
                    });
                }

                await updateCaseStudy(caseStudy.id, caseStudy);

                // Log with granular changes
                if (user?.email && Object.keys(changes).length > 0) {
                    const { logAdminAction } = await import('@/lib/logging');
                    const changedFields = Object.keys(changes);
                    const summary = changedFields.length === 1
                        ? `Changed ${changedFields[0]} in: ${caseStudy.title}`
                        : `Changed ${changedFields.length} fields in: ${caseStudy.title}`;

                    await logAdminAction(
                        user.email,
                        'UPDATE_CASE_STUDY',
                        summary,
                        { id: caseStudy.id, title: caseStudy.title, fields: changedFields.length },
                        changes
                    );
                }
            } else {
                await createCaseStudy(caseStudy as CaseStudy);

                // Log creation
                if (user?.email) {
                    const { logAdminAction } = await import('@/lib/logging');
                    await logAdminAction(
                        user.email,
                        'CREATE_CASE_STUDY',
                        `Created case study: ${caseStudy.title}`,
                        { id: caseStudy.id, title: caseStudy.title },
                        null
                    );
                }
            }

            setEditingCaseStudy(null);
            fetchData();
        } catch (err) {
            console.error('Save error:', err);
            alert('Failed to save case study');
        }
    };

    const handleDeleteCaseStudy = async (id: string) => {
        if (!confirm('Are you sure you want to delete this case study?')) return;
        try {
            const studyToDelete = caseStudies.find(c => c.id === id);
            await deleteCaseStudy(id);

            // Log Action
            if (user?.email) {
                const { logAdminAction } = await import('@/lib/logging');
                await logAdminAction(
                    user.email,
                    'DELETE_CASE_STUDY',
                    `Deleted case study: ${studyToDelete?.title || id}`,
                    { id },
                    studyToDelete // <--- Previous State
                );
            }

            fetchData();
        } catch (err) {
            alert('Failed to delete');
        }
    };

    // --- Vacancy Handlers ---
    const handleSaveVacancy = async (vacancy: Partial<Vacancy>) => {
        try {
            if (vacancy.id) {
                // Find previous state
                const previousVacancy = vacancies.find(v => v.id === vacancy.id);

                // Calculate changes (only for updates)
                const changes: Record<string, { before: any; after: any }> = {};
                if (previousVacancy) {
                    Object.keys(vacancy).forEach(key => {
                        if (JSON.stringify((vacancy as any)[key]) !== JSON.stringify((previousVacancy as any)[key])) {
                            changes[key] = {
                                before: (previousVacancy as any)[key],
                                after: (vacancy as any)[key]
                            };
                        }
                    });
                }

                await updateVacancy(vacancy.id, vacancy);

                // Log with granular changes
                if (user?.email && Object.keys(changes).length > 0) {
                    const { logAdminAction } = await import('@/lib/logging');
                    const changedFields = Object.keys(changes);
                    const summary = changedFields.length === 1
                        ? `Changed ${changedFields[0]} in: ${vacancy.title}`
                        : `Changed ${changedFields.length} fields in: ${vacancy.title}`;

                    await logAdminAction(
                        user.email,
                        'UPDATE_VACANCY',
                        summary,
                        { id: vacancy.id, title: vacancy.title, fields: changedFields.length },
                        changes
                    );
                }
            } else {
                await createVacancy(vacancy as Vacancy);

                // Log creation
                if (user?.email) {
                    const { logAdminAction } = await import('@/lib/logging');
                    await logAdminAction(
                        user.email,
                        'CREATE_VACANCY',
                        `Created vacancy: ${vacancy.title}`,
                        { id: vacancy.id, title: vacancy.title },
                        null
                    );
                }
            }

            setEditingVacancy(null);
            fetchData();
        } catch (err) {
            console.error('Save error:', err);
            alert('Failed to save vacancy');
        }
    };

    const handleDeleteVacancy = async (id: string) => {
        if (!confirm('Are you sure you want to delete this vacancy?')) return;
        try {
            const vacancyToDelete = vacancies.find(v => v.id === id);
            await deleteVacancy(id);

            // Log Action
            if (user?.email) {
                const { logAdminAction } = await import('@/lib/logging');
                await logAdminAction(
                    user.email,
                    'DELETE_VACANCY',
                    `Deleted vacancy: ${vacancyToDelete?.title || id}`,
                    { id },
                    vacancyToDelete // <--- Previous State
                );
            }

            fetchData();
        } catch (err) {
            alert('Failed to delete');
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-neutral-950 text-white font-inter flex">
                {/* Sidebar */}
                <aside className="w-64 border-r border-neutral-800 flex flex-col sticky top-0 h-screen overflow-y-auto">
                    <div className="p-6">
                        <h1 className="text-xl font-bold tracking-tight text-primary-500">Sinbadnet CMS</h1>
                        <p className="text-xs text-neutral-500 mt-1">Content Management</p>
                    </div>

                    <nav className="flex-grow px-4 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.id
                                    ? 'bg-primary-600/10 text-primary-400'
                                    : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                                    }`}
                            >
                                <item.icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    {/* Audit Logs (Super Admin Only) */}
                    {user?.email === 'mat@sinbadnet.com' && (
                        <button
                            onClick={() => window.open('/admin/audit-logs', '_blank')}
                            className="w-full flex items-center space-x-3 px-6 py-4 text-neutral-400 hover:bg-white/5 hover:text-white transition-colors border-l-4 border-transparent hover:border-red-500"
                        >
                            <Activity size={20} />
                            <span className="font-medium">Audit Logs</span>
                        </button>
                    )}

                    <div className="pt-8 mt-8 border-t border-white/5 px-6">
                        <div className="flex items-center space-x-3 px-4 py-3 text-neutral-400">
                            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs">
                                {user?.email?.[0].toUpperCase()}
                            </div>
                            <div className="flex-grow overflow-hidden">
                                <p className="text-sm font-medium text-white truncate">{user?.email}</p>
                                <p className="text-xs">Administrator</p>
                            </div>
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="mt-2 w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Sign Out</span>
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-grow p-8 overflow-y-auto h-screen">
                    <header className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold">
                                {activeTab === 'dashboard' && 'Content Overview'}
                                {activeTab === 'home-settings' && 'Home Page Configuration'}
                                {activeTab === 'about-settings' && 'About Page Configuration'}
                                {activeTab === 'services' && 'Manage Services'}
                                {activeTab === 'case-studies' && 'Manage Portfolio'}
                                {activeTab === 'company-profile-settings' && 'Company Profile Configuration'}
                                {activeTab === 'careers' && 'Manage Careers'}
                                {activeTab === 'contact-settings' && 'Contact Page Configuration'}
                                {activeTab === 'global-settings' && 'Global Site Settings'}
                                {activeTab === 'settings' && 'Account Settings'}
                            </h2>
                            <p className="text-neutral-400">
                                {activeTab === 'dashboard' && 'Your website at a glance'}
                                {activeTab === 'home-settings' && 'Edit hero, sections, and call-to-actions'}
                                {activeTab === 'about-settings' && 'Update your story and mission'}
                                {activeTab === 'services' && 'Manage services page and offerings'}
                                {activeTab === 'case-studies' && 'Update portfolio page and case studies'}
                                {activeTab === 'company-profile-settings' && 'Edit company profile page content'}
                                {activeTab === 'careers' && 'Post vacancies and edit careers page'}
                                {activeTab === 'contact-settings' && 'Update contact info and form settings'}
                                {activeTab === 'global-settings' && 'Edit navigation, footer, and social links'}
                                {activeTab === 'settings' && 'Account preferences'}
                            </p>
                        </div>
                        <a
                            href="/"
                            target="_blank"
                            className="flex items-center space-x-2 px-4 py-2 border border-neutral-800 rounded-lg hover:bg-neutral-900 transition-colors text-sm"
                        >
                            <span>Preview Site</span>
                            <ExternalLink size={14} />
                        </a>
                    </header>

                    {loading ? (
                        <div className="flex items-center justify-center h-64">
                            <Loader2 className="animate-spin text-primary-500" size={48} />
                        </div>
                    ) : (
                        <>
                            {/* Dashboard Tab */}
                            {activeTab === 'dashboard' && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                        {stats.map((stat) => (
                                            <div key={stat.label} className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800">
                                                <p className="text-sm text-neutral-400 mb-1">{stat.label}</p>
                                                <div className="flex items-end space-x-3">
                                                    <span className="text-3xl font-bold">{stat.value}</span>
                                                    <span className="text-xs text-primary-400 mb-1 font-medium">{stat.change}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="font-bold flex items-center gap-2">
                                                    <Briefcase size={20} className="text-primary-500" />
                                                    Services
                                                </h3>
                                                <button onClick={() => setActiveTab('services')} className="text-xs text-primary-400 hover:text-primary-300">
                                                    Manage →
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                {services.slice(0, 4).map(s => (
                                                    <div key={s.id} className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg hover:bg-neutral-750 transition-colors">
                                                        <span className="text-sm">{s.title}</span>
                                                        <button onClick={() => setEditingService(s)} className="text-neutral-500 hover:text-white">
                                                            <Edit size={14} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="font-bold flex items-center gap-2">
                                                    <FileText size={20} className="text-primary-500" />
                                                    Portfolio
                                                </h3>
                                                <button onClick={() => setActiveTab('case-studies')} className="text-xs text-primary-400 hover:text-primary-300">
                                                    Manage →
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                {caseStudies.slice(0, 4).map(c => (
                                                    <div key={c.id} className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg hover:bg-neutral-750 transition-colors">
                                                        <div>
                                                            <p className="text-sm">{c.title}</p>
                                                            <p className="text-xs text-neutral-500">{c.category}</p>
                                                        </div>
                                                        <button onClick={() => setEditingCaseStudy(c)} className="text-neutral-500 hover:text-white">
                                                            <Edit size={14} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Services Tab */}
                            {activeTab === 'services' && (
                                <div className="space-y-8">
                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden p-6 pb-2">
                                        <h3 className="text-lg font-bold text-white mb-4">Service Page Settings</h3>
                                        <SiteSettingsEditor section="services" />
                                    </div>

                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
                                        <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                                            <div className="relative max-w-xs w-full">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                                                <input
                                                    type="text"
                                                    placeholder="Search services..."
                                                    className="w-full bg-neutral-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-500"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                            <button
                                                onClick={() => setEditingService({ title: '', slug: '', shortDescription: '', bullets: [''], icon: 'Globe' })}
                                                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
                                            >
                                                <Plus size={16} /> Add Service
                                            </button>
                                        </div>
                                        <table className="w-full text-left">
                                            <thead className="bg-neutral-800/50 text-neutral-400 text-xs uppercase">
                                                <tr>
                                                    <th className="px-6 py-4 font-semibold">Service</th>
                                                    <th className="px-6 py-4 font-semibold">Slug</th>
                                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-neutral-800">
                                                {services.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase())).map(s => (
                                                    <tr key={s.id} className="hover:bg-neutral-900/50 transition-colors">
                                                        <td className="px-6 py-4 font-medium">{s.title}</td>
                                                        <td className="px-6 py-4 text-neutral-500 text-sm">{s.slug}</td>
                                                        <td className="px-6 py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => setEditingService(s)} className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white"><Edit size={16} /></button>
                                                                <button onClick={() => handleDeleteService(s.id!)} className="p-2 hover:bg-red-500/10 rounded-lg text-neutral-400 hover:text-red-400"><Trash2 size={16} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Case Studies Tab (Portfolio) */}
                            {activeTab === 'case-studies' && (
                                <div className="space-y-8">
                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden p-6 pb-2">
                                        <h3 className="text-lg font-bold text-white mb-4">Portfolio Page Settings</h3>
                                        <SiteSettingsEditor section="portfolio" />
                                    </div>

                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
                                        <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                                            <div className="relative max-w-xs w-full">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                                                <input
                                                    type="text"
                                                    placeholder="Search portfolio..."
                                                    className="w-full bg-neutral-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-500"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                            <button
                                                onClick={() => setEditingCaseStudy({ title: '', category: 'Marketing', slug: '', challenge: '', role: '', outcome: '', image: '/case-rpg.png' })}
                                                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
                                            >
                                                <Plus size={16} /> Add Case Study
                                            </button>
                                        </div>
                                        <table className="w-full text-left">
                                            <thead className="bg-neutral-800/50 text-neutral-400 text-xs uppercase">
                                                <tr>
                                                    <th className="px-6 py-4 font-semibold">Project</th>
                                                    <th className="px-6 py-4 font-semibold">Category</th>
                                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-neutral-800">
                                                {caseStudies.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase())).map(c => (
                                                    <tr key={c.id} className="hover:bg-neutral-900/50 transition-colors">
                                                        <td className="px-6 py-4 font-medium">{c.title}</td>
                                                        <td className="px-6 py-4 text-neutral-500 text-sm">
                                                            <span className="px-2 py-1 bg-neutral-800 rounded-md border border-neutral-700 text-xs">
                                                                {c.category}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => setEditingCaseStudy(c)} className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white"><Edit size={16} /></button>
                                                                <button onClick={() => handleDeleteCaseStudy(c.id!)} className="p-2 hover:bg-red-500/10 rounded-lg text-neutral-400 hover:text-red-400"><Trash2 size={16} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Careers Tab */}
                            {activeTab === 'careers' && (
                                <div className="space-y-8">
                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden p-6 pb-2">
                                        <h3 className="text-lg font-bold text-white mb-4">Careers Page Settings</h3>
                                        <SiteSettingsEditor section="careers" />
                                    </div>

                                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
                                        <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                                            <div className="relative max-w-xs w-full">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                                                <input
                                                    type="text"
                                                    placeholder="Search vacancies..."
                                                    className="w-full bg-neutral-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-500"
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                            </div>
                                            <button
                                                onClick={() => setEditingVacancy({ title: '', department: 'Localization', location: 'Remote', type: 'Full-time', description: '', requirements: [''] })}
                                                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
                                            >
                                                <Plus size={16} /> Add Vacancy
                                            </button>
                                        </div>
                                        <table className="w-full text-left">
                                            <thead className="bg-neutral-800/50 text-neutral-400 text-xs uppercase">
                                                <tr>
                                                    <th className="px-6 py-4 font-semibold">Role</th>
                                                    <th className="px-6 py-4 font-semibold">Department</th>
                                                    <th className="px-6 py-4 font-semibold">Type</th>
                                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-neutral-800">
                                                {vacancies.filter(v => v.title.toLowerCase().includes(searchQuery.toLowerCase())).map(v => (
                                                    <tr key={v.id} className="hover:bg-neutral-900/50 transition-colors">
                                                        <td className="px-6 py-4 font-medium">
                                                            <div>{v.title}</div>
                                                            <div className="text-xs text-neutral-500">{v.location}</div>
                                                        </td>
                                                        <td className="px-6 py-4 text-neutral-400 text-sm">{v.department}</td>
                                                        <td className="px-6 py-4 text-neutral-400 text-sm">
                                                            <span className="px-2 py-1 bg-neutral-800 rounded-md border border-neutral-700 text-xs">
                                                                {v.type}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => setEditingVacancy(v)} className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 hover:text-white"><Edit size={16} /></button>
                                                                <button onClick={() => handleDeleteVacancy(v.id!)} className="p-2 hover:bg-red-500/10 rounded-lg text-neutral-400 hover:text-red-400"><Trash2 size={16} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Other Page Settings Tabs */}
                            {activeTab === 'home-settings' && <SiteSettingsEditor section="home" />}
                            {activeTab === 'about-settings' && <SiteSettingsEditor section="about" />}
                            {activeTab === 'company-profile-settings' && <SiteSettingsEditor section="company-profile" />}
                            {activeTab === 'contact-settings' && <SiteSettingsEditor section="contact" />}
                            {activeTab === 'global-settings' && <SiteSettingsEditor section="global" />}
                            {activeTab === 'visibility' && <SiteSettingsEditor section="visibility" />}

                            {/* Account Settings Tab */}
                            {activeTab === 'settings' && (
                                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-12 text-center text-neutral-500">
                                    <Settings size={64} className="mx-auto mb-4 opacity-20" />
                                    <h3 className="text-xl font-bold mb-2 text-white">Account Settings</h3>
                                    <p className="mb-6">Manage your account preferences and security settings.</p>
                                    <div className="bg-neutral-800 p-6 rounded-lg max-w-md mx-auto text-left">
                                        <p className="text-sm text-neutral-400 mb-2">Logged in as:</p>
                                        <p className="font-bold text-white">{user?.email}</p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>

            {/* Modals */}
            {editingService && (
                <ServiceEditor
                    service={editingService}
                    onSave={handleSaveService}
                    onCancel={() => setEditingService(null)}
                />
            )}

            {editingCaseStudy && (
                <CaseStudyEditor
                    caseStudy={editingCaseStudy}
                    onSave={handleSaveCaseStudy}
                    onCancel={() => setEditingCaseStudy(null)}
                />
            )}

            {editingVacancy && (
                <VacancyEditor
                    vacancy={editingVacancy}
                    onSave={handleSaveVacancy}
                    onCancel={() => setEditingVacancy(null)}
                />
            )}
        </ProtectedRoute>
    );
}
