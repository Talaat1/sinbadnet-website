'use client';

import { useEditor, EditorContent, Mark } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import { FontFamily } from '@tiptap/extension-font-family';
import Placeholder from '@tiptap/extension-placeholder';
import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    List,
    ListOrdered,
    Link as LinkIcon,
    Undo,
    Redo,
    AlignCenter,
    AlignLeft,
    AlignRight,
    Palette,
    Type,
    Baseline
} from 'lucide-react';
import { useState } from 'react';

// Custom Font Size Mark
const FontSize = Mark.create({
    name: 'fontSize',
    addAttributes() {
        return {
            size: {
                default: null,
                parseHTML: element => element.style.fontSize,
                renderHTML: attributes => {
                    if (!attributes.size) {
                        return {};
                    }
                    return {
                        style: `font-size: ${attributes.size}`,
                    };
                },
            },
        };
    },
    parseHTML() {
        return [
            {
                style: 'font-size',
            },
        ];
    },
    renderHTML({ HTMLAttributes }) {
        return ['span', HTMLAttributes, 0];
    },
    addCommands() {
        return {
            setFontSize: (size: string) => ({ chain }: any) => {
                return chain()
                    .setMark(this.name, { size })
                    .run();
            },
            unsetFontSize: () => ({ chain }: any) => {
                return chain()
                    .unsetMark(this.name)
                    .run();
            },
        } as any;
    },
});

interface RichTextEditorProps {
    content: string;
    onChange: (html: string) => void;
    placeholder?: string;
    minHeight?: string;
}

const COLORS = [
    { name: 'White', color: '#ffffff' },
    { name: 'Primary', color: '#0ea5e9' }, // primary-500
    { name: 'Gray', color: '#94a3b8' },    // slate-400
    { name: 'Red', color: '#ef4444' },     // red-500
    { name: 'Yellow', color: '#f59e0b' },  // amber-500
    { name: 'Green', color: '#22c55e' },   // green-500
];

const FONT_SIZES = [
    { label: 'Small', value: '14px' },
    { label: 'Normal', value: '16px' },
    { label: 'Large', value: '20px' },
    { label: 'Huge', value: '30px' },
    { label: 'Giant', value: '48px' },
];

const FONT_FAMILIES = [
    { label: 'Default', value: 'var(--font-inter), sans-serif' },
    { label: 'Serif', value: 'Georgia, serif' },
    { label: 'Monospace', value: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' },
    { label: 'Premium (Outfit)', value: 'var(--font-outfit), sans-serif' },
    { label: 'Impact', value: 'Impact, Charcoal, sans-serif' },
];

export default function RichTextEditor({ content, onChange, placeholder = 'Start typing...', minHeight = '200px' }: RichTextEditorProps) {
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [showSizePicker, setShowSizePicker] = useState(false);
    const [showFontPicker, setShowFontPicker] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            TextStyle,
            Color,
            FontSize,
            FontFamily,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary-600 underline',
                },
            }),
            Placeholder.configure({
                placeholder,
            }),
        ],
        content,
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm max-w-none focus:outline-none p-4 text-white min-h-[150px] rendered-html',
            },
        },
    });

    const addLink = () => {
        const url = window.prompt('Enter URL:');
        if (url && editor) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    if (!editor) {
        return null;
    }

    return (
        <div className="border border-neutral-700 rounded-lg bg-neutral-900 overflow-visible relative">
            {/* Toolbar */}
            <div className="border-b border-neutral-700 p-2 flex gap-1 bg-neutral-800/50 flex-wrap sticky top-0 z-20">
                {/* Basic Formatting */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('bold') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Bold"
                >
                    <Bold size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('italic') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Italic"
                >
                    <Italic size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('underline') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Underline"
                >
                    <UnderlineIcon size={18} />
                </button>

                <div className="w-px bg-neutral-700 mx-1" />

                {/* Alignment */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().setTextAlign('left').run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive({ textAlign: 'left' }) ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Align Left"
                >
                    <AlignLeft size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().setTextAlign('center').run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive({ textAlign: 'center' }) ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Align Center"
                >
                    <AlignCenter size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().setTextAlign('right').run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive({ textAlign: 'right' }) ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Align Right"
                >
                    <AlignRight size={18} />
                </button>

                <div className="w-px bg-neutral-700 mx-1" />

                {/* Font Family Selection */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => { setShowFontPicker(!showFontPicker); setShowSizePicker(false); setShowColorPicker(false); }}
                        className={`p-2 rounded hover:bg-neutral-700 transition-colors ${showFontPicker ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                        title="Font Family"
                    >
                        <Baseline size={18} />
                    </button>
                    {showFontPicker && (
                        <div className="absolute top-full left-0 mt-1 bg-neutral-800 border border-neutral-700 rounded-lg shadow-xl p-2 min-w-[200px] z-30">
                            {FONT_FAMILIES.map(font => (
                                <button
                                    key={font.value}
                                    type="button"
                                    onClick={() => {
                                        editor.chain().focus().setFontFamily(font.value).run();
                                        setShowFontPicker(false);
                                    }}
                                    className="w-full text-left px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-700 rounded transition-colors"
                                    style={{ fontFamily: font.value }}
                                >
                                    {font.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Font Size & Color */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => { setShowSizePicker(!showSizePicker); setShowColorPicker(false); setShowFontPicker(false); }}
                        className={`p-2 rounded hover:bg-neutral-700 transition-colors ${showSizePicker ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                        title="Font Size"
                    >
                        <Type size={18} />
                    </button>
                    {showSizePicker && (
                        <div className="absolute top-full left-0 mt-1 bg-neutral-800 border border-neutral-700 rounded-lg shadow-xl p-2 min-w-[120px] z-30">
                            {FONT_SIZES.map(size => (
                                <button
                                    key={size.value}
                                    type="button"
                                    onClick={() => {
                                        (editor.chain().focus() as any).setFontSize(size.value).run();
                                        setShowSizePicker(false);
                                    }}
                                    className="w-full text-left px-3 py-1.5 text-sm text-neutral-300 hover:bg-neutral-700 rounded transition-colors"
                                >
                                    {size.label}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    (editor.chain().focus() as any).unsetFontSize().run();
                                    setShowSizePicker(false);
                                }}
                                className="w-full text-left px-3 py-1.5 text-sm text-red-400 hover:bg-neutral-700 rounded transition-colors border-t border-neutral-700 mt-1 pt-2"
                            >
                                Reset Size
                            </button>
                        </div>
                    )}
                </div>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() => { setShowColorPicker(!showColorPicker); setShowSizePicker(false); setShowFontPicker(false); }}
                        className={`p-2 rounded hover:bg-neutral-700 transition-colors ${showColorPicker ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                        title="Text Color"
                    >
                        <Palette size={18} />
                    </button>
                    {showColorPicker && (
                        <div className="absolute top-full left-0 mt-1 bg-neutral-800 border border-neutral-700 rounded-lg shadow-xl p-2 flex gap-2 z-30">
                            {COLORS.map(c => (
                                <button
                                    key={c.color}
                                    type="button"
                                    onClick={() => {
                                        editor.chain().focus().setColor(c.color).run();
                                        setShowColorPicker(false);
                                    }}
                                    className="w-6 h-6 rounded-full border border-neutral-600 hover:scale-110 transition-transform"
                                    style={{ backgroundColor: c.color }}
                                    title={c.name}
                                />
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    editor.chain().focus().unsetColor().run();
                                    setShowColorPicker(false);
                                }}
                                className="text-[10px] text-neutral-400 hover:text-white uppercase font-bold"
                            >
                                Clear
                            </button>
                        </div>
                    )}
                </div>

                <div className="w-px bg-neutral-700 mx-1" />

                {/* Lists */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('bulletList') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Bullet List"
                >
                    <List size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('orderedList') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Numbered List"
                >
                    <ListOrdered size={18} />
                </button>

                <div className="w-px bg-neutral-700 mx-1" />

                {/* Link */}
                <button
                    type="button"
                    onClick={addLink}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('link') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'}`}
                    title="Add Link"
                >
                    <LinkIcon size={18} />
                </button>

                <div className="flex-grow" />

                {/* History */}
                <button
                    type="button"
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                    className="p-2 rounded hover:bg-neutral-700 transition-colors text-neutral-400 disabled:opacity-30"
                    title="Undo"
                >
                    <Undo size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                    className="p-2 rounded hover:bg-neutral-700 transition-colors text-neutral-400 disabled:opacity-30"
                    title="Redo"
                >
                    <Redo size={18} />
                </button>
            </div>

            {/* Editor Content */}
            <div className="text-white bg-neutral-900" style={{ minHeight }}>
                <EditorContent editor={editor} />
            </div>

            {/* Placeholder styling */}
            <style jsx global>{`
                .ProseMirror p.is-editor-empty:first-child::before {
                    content: attr(data-placeholder);
                    float: left;
                    color: #4b5563;
                    pointer-events: none;
                    height: 0;
                }
                .ProseMirror {
                    color: white !important;
                    min-height: 150px;
                }
                .ProseMirror span[style*="color"] {
                    color: inherit;
                }
                .ProseMirror [style*="font-family"] {
                    font-family: inherit;
                }
            `}</style>
        </div>
    );
}
