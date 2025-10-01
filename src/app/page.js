import Link from 'next/link';

export default function Home() {
	return (
		<main className="space-y-6">
			<h1 className="text-3xl font-bold">Booking System</h1>
			<p className="text-gray-600">Use the links below to manage drivers and bookings.</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<Link href="/drivers" className="rounded border p-6 hover:bg-gray-50">
					<h2 className="text-xl font-semibold">Driver Management →</h2>
					<p className="text-sm text-gray-600">Add drivers and view the list.</p>
				</Link>
				<Link href="/bookings" className="rounded border p-6 hover:bg-gray-50">
					<h2 className="text-xl font-semibold">Booking Management →</h2>
					<p className="text-sm text-gray-600">Create bookings and update status.</p>
				</Link>
			</div>
		</main>
	);
}


