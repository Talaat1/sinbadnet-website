'use client';

import { useState } from 'react';
import { Vacancy } from '@/lib/types';
import { X, Save, Plus, Trash2 } from 'lucide-react';

interface VacancyEditorProps {
    vacancy: Partial<Vacancy> | null;
    onSave: (vacancy: Partial<Vacancy>) => void;
    onCancel: () => void;
}

export default function VacancyEditor({ vacancy, onSave, onCancel }: VacancyEditorProps) {
    if (!vacancy) return null;

    const [formData, setFormData] = useState<Partial<Vacancy>>(vacancy);
    const [requirements, setRequirements] = useState<string[]>(vacancy.requirements || ['']);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            requirements: requirements.filter(r => r.trim())
        });
    };

    const addRequirement = () => setRequirements([...requirements, '']);
    const removeRequirement = (idx: number) => setRequirements(requirements.filter((_, i) => i !== idx));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <form onSubmit={handleSubmit}>
                    <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900 sticky top-0 z-10">
                        <h3 className="text-xl font-bold text-white">{formData.id ? 'Edit Vacancy' : 'New Vacancy'}</h3>
                        <button type="button" onClick={onCancel} className="p-2 hover:bg-neutral-800 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Job Details */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Job Title *</label>
                                <input
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.title || ''}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Department *</label>
                                <select
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.department || 'Localization'}
                                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                                >
                                    <option>Localization</option>
                                    <option>Marketing & UA</option>
                                    <option>Community Management</option>
                                    <option>QA</option>
                                    <option>Production</option>
                                    <option>Operations</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Location *</label>
                                <input
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.location || 'Remote'}
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Type *</label>
                                <select
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.type || 'Full-time'}
                                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                                >
                                    <option>Full-time</option>
                                    <option>Contract</option>
                                    <option>Freelance</option>
                                    <option>Internship</option>
                                </select>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Job Description *</label>
                            <textarea
                                required
                                rows={4}
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                value={formData.description || ''}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        {/* Requirements */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-white">Requirements</h4>
                                <button type="button" onClick={addRequirement} className="px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded text-sm flex items-center gap-2 text-white font-medium transition-colors">
                                    <Plus size={14} /> Add Requirement
                                </button>
                            </div>
                            <div className="space-y-2">
                                {requirements.map((req, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <input
                                            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                            value={req}
                                            onChange={e => {
                                                const newReqs = [...requirements];
                                                newReqs[idx] = e.target.value;
                                                setRequirements(newReqs);
                                            }}
                                            placeholder={`Requirement ${idx + 1}`}
                                        />
                                        <button type="button" onClick={() => removeRequirement(idx)} className="p-2 hover:bg-red-500/10 rounded-lg text-red-400">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-6 border-t border-neutral-800 flex justify-end gap-4 bg-neutral-900 sticky bottom-0">
                        <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg font-bold bg-neutral-700 hover:bg-neutral-600 text-white transition-colors border border-neutral-600">
                            Cancel
                        </button>
                        <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg font-bold flex items-center gap-2 text-white transition-colors">
                            <Save size={18} /> Save Vacancy
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
