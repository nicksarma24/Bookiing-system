import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

async function ensureDataDirExists() {
	try {
		await fs.mkdir(DATA_DIR, { recursive: true });
	} catch {}
}

export async function readJsonFile(fileName, fallback) {
	await ensureDataDirExists();
	const filePath = path.join(DATA_DIR, fileName);
	try {
		const data = await fs.readFile(filePath, 'utf-8');
		return JSON.parse(data);
	} catch (error) {
		if (error && (error.code === 'ENOENT' || error.code === 'EISDIR')) {
			await writeJsonFile(fileName, fallback);
			return fallback;
		}
		throw error;
	}
}

export async function writeJsonFile(fileName, data) {
	await ensureDataDirExists();
	const filePath = path.join(DATA_DIR, fileName);
	const json = JSON.stringify(data, null, 2);
	await fs.writeFile(filePath, json, 'utf-8');
}

export function generateId() {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		// @ts-expect-error Node 18+ has crypto.randomUUID
		return crypto.randomUUID();
	}
	return Math.random().toString(36).slice(2) + Date.now().toString(36);
}


