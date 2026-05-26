const devices = [
    {
        name: 'Samsung TV Living Room',
        status: 'online',
    },
    {
        name: 'LG TV Lobby',
        status: 'offline',
    },
]

export default function DevicesPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Devices
            </h1>

            <div className="space-y-4">
                {devices.map((device) => (
                    <div
                        key={device.name}
                        className="bg-zinc-900 p-5 rounded-2xl flex items-center justify-between"
                    >
                        <div>
                            <h2 className="font-semibold">
                                {device.name}
                            </h2>
                        </div>

                        <div className="flex items-center gap-2">
                            <div
                                className={`w-3 h-3 rounded-full ${
                                    device.status === 'online'
                                        ? 'bg-green-500'
                                        : 'bg-red-500'
                                }`}
                            />

                            <span className="text-sm text-white/70 capitalize">
                {device.status}
              </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}