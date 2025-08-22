import type { Collection, Document } from 'mongodb';
import { getDb } from './client.server';

export async function getCollection<TSchema extends Document = Document>(name: string): Promise<Collection<TSchema>> {
    const db = await getDb();
    return db.collection<TSchema>(name);
}
