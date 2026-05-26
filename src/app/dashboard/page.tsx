export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-4 gap-5">
                <div className="bg-zinc-900 p-5 rounded-2xl">
                    <p className="text-white/60 text-sm">
                        Total Videos
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        124
                    </h2>
                </div>

                <div className="bg-zinc-900 p-5 rounded-2xl">
                    <p className="text-white/60 text-sm">
                        Total Music
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        83
                    </h2>
                </div>

                <div className="bg-zinc-900 p-5 rounded-2xl">
                    <p className="text-white/60 text-sm">
                        Devices Online
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        19
                    </h2>
                </div>

                <div className="bg-zinc-900 p-5 rounded-2xl">
                    <p className="text-white/60 text-sm">
                        Active Playlists
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        7
                    </h2>
                </div>
            </div>
        </div>
    )
}