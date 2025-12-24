'use client';

import { useState, useEffect } from 'react';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { Upload, X, Loader2, FileText } from 'lucide-react';

interface FileUploaderProps {
    currentFileUrl?: string;
    onFileUploaded: (url: string) => void;
    folder?: string;
    label?: string;
    accept?: string;
    sizeHint?: string;
}

export default function FileUploader({
    currentFileUrl,
    onFileUploaded,
    folder = 'documents',
    label = 'Upload Document',
    accept = '.pdf,.doc,.docx',
    sizeHint
}: FileUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(currentFileUrl || '');

    useEffect(() => {
        if (currentFileUrl) {
            setPreview(currentFileUrl);
        }
    }, [currentFileUrl]);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file size (max 25MB)
        if (file.size > 25 * 1024 * 1024) {
            alert('File size must be less than 25MB');
            return;
        }

        setUploading(true);

        try {
            // Create a unique filename
            const timestamp = Date.now();
            const filename = `${timestamp}_${file.name.replace(/\s+/g, '_')}`;
            const storageRef = ref(storage, `${folder}/${filename}`);

            // Upload file
            const uploadTask = uploadBytesResumable(storageRef, file);

            uploadTask.on(
                'state_changed',
                (snapshot) => {
                    const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    setProgress(Math.round(prog));
                },
                (error) => {
                    console.error('Upload error:', error);
                    alert('Failed to upload file');
                    setUploading(false);
                },
                async () => {
                    // Get download URL
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    setPreview(downloadURL);
                    onFileUploaded(downloadURL);
                    setUploading(false);
                    setProgress(0);
                }
            );
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to upload file');
            setUploading(false);
        }
    };

    const handleRemove = () => {
        if (confirm('Are you sure you want to decouple this file? (Note: The file remains in storage until manually cleaned up)')) {
            setPreview('');
            onFileUploaded('');
        }
    };

    return (
        <div className="space-y-3">
            <div className="flex justify-between items-baseline">
                <label className="block text-sm font-medium text-neutral-400">{label}</label>
                {sizeHint && <span className="text-xs text-neutral-500 italic">{sizeHint}</span>}
            </div>

            {preview ? (
                <div className="relative group bg-neutral-900 border border-neutral-700 rounded-lg p-4 flex items-center space-x-4">
                    <div className="p-3 bg-neutral-800 rounded-lg">
                        <FileText size={24} className="text-primary-500" />
                    </div>
                    <div className="flex-grow overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">Document Uploaded</p>
                        <a href={preview} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-400 hover:text-primary-300 hover:underline truncate block">
                            View File
                        </a>
                    </div>
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>
            ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-700 rounded-lg cursor-pointer bg-neutral-800/50 hover:bg-neutral-800 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {uploading ? (
                            <>
                                <Loader2 className="w-8 h-8 mb-2 text-primary-500 animate-spin" />
                                <p className="text-sm text-neutral-400">Uploading... {progress}%</p>
                            </>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 mb-2 text-neutral-500" />
                                <p className="mb-1 text-sm text-neutral-400">
                                    <span className="font-semibold">Click to upload doc</span>
                                </p>
                                <p className="text-xs text-neutral-500">PDF, DOCX (MAX. 25MB)</p>
                            </>
                        )}
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept={accept}
                        onChange={handleFileSelect}
                        disabled={uploading}
                    />
                </label>
            )}
        </div>
    );
}
