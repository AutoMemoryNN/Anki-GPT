import { mongoConfig } from './config';
import { MongoClient, type Db } from 'mongodb';

declare global {
    var __mongoClient: MongoClient | undefined;
}

let clientPromise: Promise<MongoClient> | null = null;

async function createClient(): Promise<MongoClient> {
    const client = new MongoClient(mongoConfig.uri, {});
    await client.connect();
    return client;
}

export async function getMongoClient(): Promise<MongoClient> {
    if (global.__mongoClient) {
        return global.__mongoClient;
    }
    if (!clientPromise) {
        clientPromise = createClient();
    }
    global.__mongoClient = await clientPromise;
    return global.__mongoClient;
}

export async function getDb(name?: string): Promise<Db> {
    const client = await getMongoClient();
    return client.db(name ?? mongoConfig.dbName);
}

export async function closeMongoClient(): Promise<void> {
    if (global.__mongoClient) {
        await global.__mongoClient.close();
        global.__mongoClient = undefined;
        clientPromise = null;
    }
}

export async function establishMongoConnection(): Promise<void> {
    const c = await getMongoClient();
    await c.db(mongoConfig.dbName).command({ ping: 1 });
}

try {
    await establishMongoConnection();
    console.log(`[DB] Mongo connected (db="${process.env.MONGODB_DB}")`);
} catch (err) {
    console.error('[DB] Mongo connection failed:', err);
    process.exit(1);
}
