import { NextResponse } from 'next/server';
import { readJsonFile, writeJsonFile, generateId } from '@/lib/storage';

const FILE_NAME = 'drivers.json';

export async function GET() {
    const drivers = await readJsonFile(FILE_NAME, []);
    return NextResponse.json(drivers);
}

export async function POST(req) {
    const body = await req.json();
    const name = (body?.name ?? '').toString().trim();
    const carDetails = (body?.carDetails ?? '').toString().trim();
    if (!name || !carDetails) {
        return NextResponse.json({ error: 'Name and carDetails are required' }, { status: 400 });
    }
    const drivers = await readJsonFile(FILE_NAME, []);
    const newDriver = { id: generateId(), name, carDetails };
    const updated = [...drivers, newDriver];
    await writeJsonFile(FILE_NAME, updated);
    return NextResponse.json(newDriver, { status: 201 });
}


