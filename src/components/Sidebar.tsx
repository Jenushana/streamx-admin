'use client'

import Link from 'next/link'
import { LayoutDashboard, Upload, Tv, ListVideo } from 'lucide-react'

const links = [
    {
        href: '/dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
    },
    {
        href: '/uploads',
        label: 'Uploads',
        icon: Upload,
    },
    {
        href: '/devices',
        label: 'Devices',
        icon: Tv,
    },
    {
        href: '/playlists',
        label: 'Playlists',
        icon: ListVideo,
    },
]

export default function Sidebar() {
    return (
        <aside className="w-[250px] bg-[#0f0f0f] border-r border-white/10 h-screen p-5">
            <h1 className="text-2xl font-bold text-red-500 mb-10">
                StreamX
            </h1>

            <nav className="space-y-2">
                {links.map((link) => {
                    const Icon = link.icon

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition"
                        >
                            <Icon size={18} />
                            {link.label}
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}