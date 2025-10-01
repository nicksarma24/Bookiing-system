"use client";

import { useEffect, useState } from 'react';

export default function DriversClient() {
	const [drivers, setDrivers] = useState([]);
	const [name, setName] = useState("");
	const [carDetails, setCarDetails] = useState("");
	const [loading, setLoading] = useState(false);

	async function fetchDrivers() {
		const res = await fetch('/api/drivers', { cache: 'no-store' });
		const data = await res.json();
		setDrivers(data);
	}

	useEffect(() => {
		fetchDrivers();
	}, []);

	async function onSubmit(e) {
		e.preventDefault();
		setLoading(true);
		try {
			const res = await fetch('/api/drivers', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, carDetails }),
			});
			if (!res.ok) {
				const err = await res.json();
				alert(err.error || 'Failed to add driver');
				return;
			}
			setName("");
			setCarDetails("");
			await fetchDrivers();
		} finally {
			setLoading(false);
		}
	}

	return (
		<main className="space-y-6">
			<h1 className="text-2xl font-bold">Driver Management</h1>
			<form onSubmit={onSubmit} className="space-y-3 border rounded p-4">
				<div className="grid gap-2">
					<label className="text-sm font-medium">Name</label>
					<input value={name} onChange={(e) => setName(e.target.value)} className="border rounded p-2" required />
				</div>
				<div className="grid gap-2">
					<label className="text-sm font-medium">Car details</label>
					<input value={carDetails} onChange={(e) => setCarDetails(e.target.value)} className="border rounded p-2" required />
				</div>
				<button disabled={loading} className="bg-black text-white rounded px-4 py-2 disabled:opacity-60">{loading ? 'Adding...' : 'Add Driver'}</button>
			</form>
			<div className="space-y-2">
				<h2 className="font-semibold">All Drivers</h2>
				<ul className="space-y-2">
					{drivers.map((d) => (
						<li key={d.id} className="border rounded p-3">
							<div className="font-medium">{d.name}</div>
							<div className="text-sm text-gray-600">{d.carDetails}</div>
						</li>
					))}
					{drivers.length === 0 && <li className="text-sm text-gray-500">No drivers yet.</li>}
				</ul>
			</div>
		</main>
	);
}


