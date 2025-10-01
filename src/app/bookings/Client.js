"use client";

import { useEffect, useMemo, useState } from 'react';

export default function BookingsClient() {
	const [drivers, setDrivers] = useState([]);
	const [bookings, setBookings] = useState([]);
	const [form, setForm] = useState({ customerName: '', pickupLocation: '', dropLocation: '', driverId: '' });
	const [loading, setLoading] = useState(false);

	async function fetchAll() {
		const [driversRes, bookingsRes] = await Promise.all([
			fetch('/api/drivers', { cache: 'no-store' }),
			fetch('/api/bookings', { cache: 'no-store' }),
		]);
		setDrivers(await driversRes.json());
		setBookings(await bookingsRes.json());
	}

	useEffect(() => {
		fetchAll();
	}, []);

	async function createBooking(e) {
		e.preventDefault();
		setLoading(true);
		try {
			const res = await fetch('/api/bookings', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form),
			});
			if (!res.ok) {
				const err = await res.json();
				alert(err.error || 'Failed to create booking');
				return;
			}
			setForm({ customerName: '', pickupLocation: '', dropLocation: '', driverId: '' });
			await fetchAll();
		} finally {
			setLoading(false);
		}
	}

	async function updateStatus(id, nextStatus) {
		const res = await fetch('/api/bookings', {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id, status: nextStatus }),
		});
		if (!res.ok) {
			const err = await res.json();
			alert(err.error || 'Failed to update');
			return;
		}
		await fetchAll();
	}

	const driverById = useMemo(() => Object.fromEntries(drivers.map(d => [d.id, d])), [drivers]);

	return (
		<main className="space-y-6">
			<h1 className="text-2xl font-bold">Booking Management</h1>
			<form onSubmit={createBooking} className="space-y-3 border rounded p-4">
				<div className="grid gap-2">
					<label className="text-sm font-medium">Customer Name</label>
					<input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className="border rounded p-2" required />
				</div>
				<div className="grid gap-2">
					<label className="text-sm font-medium">Pickup Location</label>
					<input value={form.pickupLocation} onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })} className="border rounded p-2" required />
				</div>
				<div className="grid gap-2">
					<label className="text-sm font-medium">Drop Location</label>
					<input value={form.dropLocation} onChange={(e) => setForm({ ...form, dropLocation: e.target.value })} className="border rounded p-2" required />
				</div>
				<div className="grid gap-2">
					<label className="text-sm font-medium">Assigned Driver</label>
					<select value={form.driverId} onChange={(e) => setForm({ ...form, driverId: e.target.value })} className="border rounded p-2" required>
						<option value="">Select a driver</option>
						{drivers.map((d) => (
							<option key={d.id} value={d.id}>{d.name} - {d.carDetails}</option>
						))}
					</select>
				</div>
				<button disabled={loading} className="bg-black text-white rounded px-4 py-2 disabled:opacity-60">{loading ? 'Creating...' : 'Create Booking'}</button>
			</form>

			<div className="space-y-2">
				<h2 className="font-semibold">All Bookings</h2>
				<div className="overflow-x-auto">
					<table className="min-w-full border">
						<thead>
							<tr className="bg-gray-50">
								<th className="text-left p-2 border">Customer</th>
								<th className="text-left p-2 border">Route</th>
								<th className="text-left p-2 border">Driver</th>
								<th className="text-left p-2 border">Status</th>
								<th className="text-left p-2 border">Action</th>
							</tr>
						</thead>
						<tbody>
							{bookings.map((b) => (
								<tr key={b.id} className="border-t">
									<td className="p-2 border">{b.customerName}</td>
									<td className="p-2 border">{b.pickupLocation} → {b.dropLocation}</td>
									<td className="p-2 border">{driverById[b.driverId]?.name || '—'}</td>
									<td className="p-2 border">{b.status}</td>
									<td className="p-2 border">
										{b.status === 'Pending' ? (
											<button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => updateStatus(b.id, 'Completed')}>Mark Completed</button>
										) : (
											<span className="text-gray-600">—</span>
										)}
									</td>
								</tr>
							))}
							{bookings.length === 0 && (
								<tr>
									<td colSpan={5} className="p-3 text-sm text-gray-500">No bookings yet.</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>
		</main>
	);
}


