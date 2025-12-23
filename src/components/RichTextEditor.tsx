'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import { Bold, Italic, List, ListOrdered, Link as LinkIcon, Undo, Redo } from 'lucide-react';

interface RichTextEditorProps {
    content: string;
    onChange: (html: string) => void;
    placeholder?: string;
    minHeight?: string;
}

export default function RichTextEditor({ content, onChange, placeholder = 'Start typing...', minHeight = '200px' }: RichTextEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary-600 underline',
                },
            }),
        ],
        content,
        immediatelyRender: false, // Fix SSR hydration issue
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm max-w-none focus:outline-none p-4',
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
        <div className="border border-neutral-700 rounded-lg bg-neutral-900 overflow-hidden">
            {/* Toolbar */}
            <div className="border-b border-neutral-700 p-2 flex gap-1 bg-neutral-800/50 flex-wrap">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('bold') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'
                        }`}
                    title="Bold"
                >
                    <Bold size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('italic') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'
                        }`}
                    title="Italic"
                >
                    <Italic size={18} />
                </button>
                <div className="w-px bg-neutral-700 mx-1" />
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('bulletList') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'
                        }`}
                    title="Bullet List"
                >
                    <List size={18} />
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('orderedList') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'
                        }`}
                    title="Numbered List"
                >
                    <ListOrdered size={18} />
                </button>
                <div className="w-px bg-neutral-700 mx-1" />
                <button
                    type="button"
                    onClick={addLink}
                    className={`p-2 rounded hover:bg-neutral-700 transition-colors ${editor.isActive('link') ? 'bg-neutral-700 text-primary-400' : 'text-neutral-400'
                        }`}
                    title="Add Link"
                >
                    <LinkIcon size={18} />
                </button>
                <div className="w-px bg-neutral-700 mx-1" />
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

            {/* Editor */}
            <EditorContent
                editor={editor}
                className="text-white"
                style={{ minHeight }}
            />
        </div>
    );
}
