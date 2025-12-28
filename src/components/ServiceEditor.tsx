'use client';

import { useState } from 'react';
import { Service } from '@/lib/types';
import { X, Save, Plus, Trash2 } from 'lucide-react';
import RichTextEditor from './RichTextEditor';
import ImageUploader from './ImageUploader';

interface ServiceEditorProps {
    service: Partial<Service> | null;
    onSave: (service: Partial<Service>) => void;
    onCancel: () => void;
}

export default function ServiceEditor({ service, onSave, onCancel }: ServiceEditorProps) {
    if (!service) return null;

    const [formData, setFormData] = useState<Partial<Service>>(service);
    const [bullets, setBullets] = useState<string[]>(service.bullets || ['']);
    const [deliverables, setDeliverables] = useState<string[]>(service.deliverables || ['']);
    const [processSteps, setProcessSteps] = useState<{ title: string; desc: string }[]>(
        service.process || [{ title: '', desc: '' }]
    );
    const [outcomes, setOutcomes] = useState<string[]>(service.outcomes || ['']);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            bullets: bullets.filter(b => b.trim()),
            deliverables: deliverables.filter(d => d.trim()),
            process: processSteps.filter(p => p.title.trim() || p.desc.trim()),
            outcomes: outcomes.filter(o => o.trim())
        });
    };

    const addBullet = () => setBullets([...bullets, '']);
    const removeBullet = (idx: number) => setBullets(bullets.filter((_, i) => i !== idx));

    const addDeliverable = () => setDeliverables([...deliverables, '']);
    const removeDeliverable = (idx: number) => setDeliverables(deliverables.filter((_, i) => i !== idx));

    const addProcess = () => setProcessSteps([...processSteps, { title: '', desc: '' }]);
    const removeProcess = (idx: number) => setProcessSteps(processSteps.filter((_, i) => i !== idx));

    const addOutcome = () => setOutcomes([...outcomes, '']);
    const removeOutcome = (idx: number) => setOutcomes(outcomes.filter((_, i) => i !== idx));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <form onSubmit={handleSubmit}>
                    {/* Header */}
                    <div className="p-6 border-b border-neutral-800 flex justify-between items-center sticky top-0 bg-neutral-900 z-50">
                        <h3 className="text-xl font-bold text-white">{formData.id ? 'Edit Service' : 'New Service'}</h3>
                        <button type="button" onClick={onCancel} className="p-2 hover:bg-neutral-800 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="p-6 space-y-8">
                        {/* Basic Info */}
                        <div>
                            <h4 className="text-lg font-bold mb-4 text-white">Basic Information</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Service Title *</label>
                                    <input
                                        required
                                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                        value={formData.title || ''}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        placeholder="Service title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">URL Slug *</label>
                                    <input
                                        required
                                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                        value={formData.slug || ''}
                                        onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                        placeholder="e.g., marketing-ua"
                                    />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="block text-sm font-bold text-white mb-2">Short Description *</label>
                                <RichTextEditor
                                    content={formData.shortDescription || ''}
                                    onChange={(html) => setFormData({ ...formData, shortDescription: html })}
                                    placeholder="One-line summary for service cards"
                                    minHeight="100px"
                                />
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Icon Name</label>
                                    <input
                                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary-500"
                                        value={formData.icon || ''}
                                        onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        placeholder="Globe, Megaphone, Users, etc."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white mb-2">Subtitle (Detail Page)</label>
                                    <RichTextEditor
                                        content={formData.subtitle || ''}
                                        onChange={(html) => setFormData({ ...formData, subtitle: html })}
                                        placeholder="Hero subtitle on detail page"
                                        minHeight="80px"
                                    />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="block text-sm font-bold text-white mb-2">Service Hero Image</label>
                                <ImageUploader
                                    currentImageUrl={formData.heroImage}
                                    onImageUploaded={(url) => setFormData({ ...formData, heroImage: url })}
                                    folder="services"
                                    label="Upload Hero Image"
                                    sizeHint="Recommended: 1920x600px, Max 1MB"
                                />
                            </div>
                            <div className="mt-4">
                                <label className="block text-sm font-bold text-white mb-2">Focus / Full Description</label>
                                <RichTextEditor
                                    content={formData.focus || ''}
                                    onChange={(html) => setFormData({ ...formData, focus: html })}
                                    placeholder="Detailed 'What We Do' paragraph for the detail page"
                                    minHeight="150px"
                                />
                            </div>
                        </div>

                        {/* Bullets */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-white">Key Bullets (Service Card)</h4>
                                <button type="button" onClick={addBullet} className="px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded text-sm flex items-center gap-2 text-white font-medium transition-colors">
                                    <Plus size={14} /> Add Bullet
                                </button>
                            </div>
                            <div className="space-y-2">
                                {bullets.map((bullet, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <div className="flex-1">
                                            <RichTextEditor
                                                content={bullet}
                                                onChange={(html) => {
                                                    const newBullets = [...bullets];
                                                    newBullets[idx] = html;
                                                    setBullets(newBullets);
                                                }}
                                                placeholder={`Bullet point ${idx + 1}`}
                                                minHeight="60px"
                                            />
                                        </div>
                                        <button type="button" onClick={() => removeBullet(idx)} className="p-2 hover:bg-red-500/10 rounded-lg text-red-400">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Deliverables */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-white">Deliverables (Detail Page)</h4>
                                <button type="button" onClick={addDeliverable} className="px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded text-sm flex items-center gap-2 text-white font-medium transition-colors">
                                    <Plus size={14} /> Add Deliverable
                                </button>
                            </div>
                            <div className="space-y-2">
                                {deliverables.map((del, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <div className="flex-1">
                                            <RichTextEditor
                                                content={del}
                                                onChange={(html) => {
                                                    const newDel = [...deliverables];
                                                    newDel[idx] = html;
                                                    setDeliverables(newDel);
                                                }}
                                                placeholder="Deliverable item"
                                                minHeight="60px"
                                            />
                                        </div>
                                        <button type="button" onClick={() => removeDeliverable(idx)} className="p-2 hover:bg-red-500/10 rounded-lg text-red-400">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Process Steps */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-white">How We Work (Process)</h4>
                                <button type="button" onClick={addProcess} className="px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded text-sm flex items-center gap-2 text-white font-medium transition-colors">
                                    <Plus size={14} /> Add Step
                                </button>
                            </div>
                            <div className="space-y-4">
                                {processSteps.map((step, idx) => (
                                    <div key={idx} className="bg-neutral-800/50 p-4 rounded-lg border border-neutral-700">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-sm font-bold text-neutral-500">Step {idx + 1}</span>
                                            <button type="button" onClick={() => removeProcess(idx)} className="p-1 hover:bg-red-500/10 rounded text-red-400">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        <RichTextEditor
                                            content={step.title}
                                            onChange={(html) => {
                                                const newSteps = [...processSteps];
                                                newSteps[idx].title = html;
                                                setProcessSteps(newSteps);
                                            }}
                                            placeholder="Step title (e.g., Discovery)"
                                            minHeight="60px"
                                        />
                                        <div className="mt-2">
                                            <RichTextEditor
                                                content={step.desc}
                                                onChange={(html) => {
                                                    const newSteps = [...processSteps];
                                                    newSteps[idx].desc = html;
                                                    setProcessSteps(newSteps);
                                                }}
                                                placeholder="Description of what happens in this step"
                                                minHeight="80px"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Outcomes */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-lg font-bold text-white">Outcomes / Why it Matters</h4>
                                <button type="button" onClick={addOutcome} className="px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded text-sm flex items-center gap-2 text-white font-medium transition-colors">
                                    <Plus size={14} /> Add Outcome
                                </button>
                            </div>
                            <div className="space-y-2">
                                {outcomes.map((outcome, idx) => (
                                    <div key={idx} className="flex gap-2">
                                        <div className="flex-1">
                                            <RichTextEditor
                                                content={outcome}
                                                onChange={(html) => {
                                                    const newOutcomes = [...outcomes];
                                                    newOutcomes[idx] = html;
                                                    setOutcomes(newOutcomes);
                                                }}
                                                placeholder="Key benefit or outcome"
                                                minHeight="60px"
                                            />
                                        </div>
                                        <button type="button" onClick={() => removeOutcome(idx)} className="p-2 hover:bg-red-500/10 rounded-lg text-red-400">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-neutral-800 flex justify-end gap-4 bg-neutral-900 sticky bottom-0 z-50">
                        <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg font-bold bg-neutral-700 hover:bg-neutral-600 text-white transition-colors border border-neutral-600">
                            Cancel
                        </button>
                        <button type="submit" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 rounded-lg font-bold flex items-center gap-2 text-white transition-colors">
                            <Save size={18} /> Save Service
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
