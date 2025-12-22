'use client';

import { useState } from 'react';
import { CaseStudy } from '@/lib/firestore';
import { X, Save } from 'lucide-react';
import ImageUploader from './ImageUploader';

interface CaseStudyEditorProps {
    caseStudy: Partial<CaseStudy> | null;
    onSave: (caseStudy: Partial<CaseStudy>) => void;
    onCancel: () => void;
}

export default function CaseStudyEditor({ caseStudy, onSave, onCancel }: CaseStudyEditorProps) {
    if (!caseStudy) return null;

    const [formData, setFormData] = useState<Partial<CaseStudy>>(caseStudy);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <form onSubmit={handleSubmit}>
                    <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900 sticky top-0 z-10">
                        <h3 className="text-xl font-bold text-white">{formData.id ? 'Edit Case Study' : 'New Case Study'}</h3>
                        <button type="button" onClick={onCancel} className="p-2 hover:bg-neutral-800 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Image Upload */}
                        <ImageUploader
                            currentImageUrl={formData.image}
                            onImageUploaded={(url) => setFormData({ ...formData, image: url })}
                            folder="case-studies"
                            label="Case Study Image"
                        />

                        {/* Basic Info */}
                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Project Title *</label>
                            <input

                                required
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500 font-bold"
                                value={formData.title || ''}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g., Scaling a Top-Tier Mobile RPG in UAE"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">Category *</label>
                                <select
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.category || 'Marketing'}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option>Marketing</option>
                                    <option>Localization</option>
                                    <option>Community</option>
                                    <option>QA</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-white mb-2">URL Slug *</label>
                                <input
                                    required
                                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                    value={formData.slug || ''}
                                    onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                    placeholder="e.g., rpg-launch-uae"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-white mb-2">The Challenge *</label>
                            <textarea
                                required
                                rows={3}
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                value={formData.challenge || ''}
                                onChange={e => setFormData({ ...formData, challenge: e.target.value })}
                                placeholder="What problem did the client face?"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Our Role *</label>
                            <input
                                required
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                value={formData.role || ''}
                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                                placeholder="e.g., Full Localization & Influencer Marketing"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-white mb-2">Key Outcome *</label>
                            <textarea
                                required
                                rows={2}
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                value={formData.outcome || ''}
                                onChange={e => setFormData({ ...formData, outcome: e.target.value })}
                                placeholder="What measurable results did we achieve?"
                            />
                        </div>
                    </div>

                    <div className="p-6 border-t border-neutral-800 flex justify-end gap-4 bg-neutral-900 sticky bottom-0">
                        <button type="button" onClick={onCancel} className="px-8 py-3 rounded-lg font-bold bg-neutral-700 hover:bg-neutral-600 text-white transition-colors border border-neutral-600">
                            Cancel
                        </button>
                        <button type="submit" className="px-8 py-3 bg-primary-600 hover:bg-primary-500 rounded-lg font-bold flex items-center gap-2 text-white transition-colors">
                            <Save size={16} /> Save Case Study
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
