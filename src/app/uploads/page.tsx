'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'
import api from "@/src/services/api";

export default function UploadsPage() {
    const [file, setFile] = useState<File | null>(null)
    const [title, setTitle] = useState('')
    const [type, setType] = useState('video')

    const handleUpload = async () => {
        if (!file) return

        const formData = new FormData()

        formData.append('file', file)
        formData.append('title', title)
        formData.append('type', type)

        try {
            await api.post('/media/upload', formData)

            toast.success('Uploaded successfully')
        } catch (error) {
            toast.error('Upload failed')
        }
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Upload Media
            </h1>

            <div className="bg-zinc-900 p-6 rounded-2xl max-w-xl">
                <input
                    type="text"
                    placeholder="Media title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mb-4 bg-black border border-white/10 rounded-lg px-4 py-3"
                />

                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full mb-4 bg-black border border-white/10 rounded-lg px-4 py-3"
                >
                    <option value="video">Video</option>
                    <option value="music">Music</option>
                    <option value="photo">Photo</option>
                </select>

                <input
                    type="file"
                    onChange={(e) => {
                        if (e.target.files?.[0]) {
                            setFile(e.target.files[0])
                        }
                    }}
                    className="mb-5"
                />

                <button
                    onClick={handleUpload}
                    className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-xl font-medium"
                >
                    Upload
                </button>
            </div>
        </div>
    )
}