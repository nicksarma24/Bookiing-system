import { NextResponse } from 'next/server';
import { readJsonFile, writeJsonFile, generateId } from '@/lib/storage';

const FILE_NAME = 'bookings.json';
const DRIVERS_FILE = 'drivers.json';

export async function GET() {
    const bookings = await readJsonFile(FILE_NAME, []);
    return NextResponse.json(bookings);
}

export async function POST(req) {
    const body = await req.json();
    const customerName = (body?.customerName ?? '').toString().trim();
    const pickupLocation = (body?.pickupLocation ?? '').toString().trim();
    const dropLocation = (body?.dropLocation ?? '').toString().trim();
    const driverId = (body?.driverId ?? '').toString().trim();
    if (!customerName || !pickupLocation || !dropLocation || !driverId) {
        return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }
    const drivers = await readJsonFile(DRIVERS_FILE, []);
    const driverExists = drivers.some(d => d.id === driverId);
    if (!driverExists) {
        return NextResponse.json({ error: 'Invalid driver' }, { status: 400 });
    }
    const bookings = await readJsonFile(FILE_NAME, []);
    const newBooking = {
        id: generateId(),
        customerName,
        pickupLocation,
        dropLocation,
        driverId,
        status: 'Pending',
    };
    const updated = [...bookings, newBooking];
    await writeJsonFile(FILE_NAME, updated);
    return NextResponse.json(newBooking, { status: 201 });
}

export async function PATCH(req) {
    const body = await req.json();
    const id = (body?.id ?? '').toString().trim();
    const status = (body?.status ?? '').toString().trim();
    if (!id || !status) {
        return NextResponse.json({ error: 'id and status are required' }, { status: 400 });
    }
    if (!['Pending', 'Completed'].includes(status)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    const bookings = await readJsonFile(FILE_NAME, []);
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) {
        return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
    const updated = bookings.slice();
    updated[idx] = { ...updated[idx], status };
    await writeJsonFile(FILE_NAME, updated);
    return NextResponse.json(updated[idx]);
}


