'use client';

import { useState } from 'react';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
    currentImageUrl?: string;
    onImageUploaded: (url: string) => void;
    folder?: string;
    label?: string;
    sizeHint?: string;
}

export default function ImageUploader({
    currentImageUrl,
    onImageUploaded,
    folder = 'images',
    label = 'Upload Image',
    sizeHint
}: ImageUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(currentImageUrl || '');

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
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
                    alert('Failed to upload image');
                    setUploading(false);
                },
                async () => {
                    // Get download URL
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    setPreview(downloadURL);
                    onImageUploaded(downloadURL);
                    setUploading(false);
                    setProgress(0);
                }
            );
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to upload image');
            setUploading(false);
        }
    };

    const handleRemove = () => {
        setPreview('');
        onImageUploaded('');
    };

    return (
        <div className="space-y-3">
            <div className="flex justify-between items-baseline">
                <label className="block text-sm font-medium text-neutral-400">{label}</label>
                {sizeHint && <span className="text-xs text-neutral-500 italic">{sizeHint}</span>}
            </div>

            {preview ? (
                <div className="relative group">
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg border border-neutral-700"
                    />
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <X size={16} />
                    </button>
                </div>
            ) : (
                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-neutral-700 rounded-lg cursor-pointer bg-neutral-800/50 hover:bg-neutral-800 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {uploading ? (
                            <>
                                <Loader2 className="w-10 h-10 mb-3 text-primary-500 animate-spin" />
                                <p className="text-sm text-neutral-400">Uploading... {progress}%</p>
                            </>
                        ) : (
                            <>
                                <Upload className="w-10 h-10 mb-3 text-neutral-500" />
                                <p className="mb-2 text-sm text-neutral-400">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-neutral-500">PNG, JPG or WebP (MAX. 5MB)</p>
                            </>
                        )}
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileSelect}
                        disabled={uploading}
                    />
                </label>
            )}
        </div>
    );
}
