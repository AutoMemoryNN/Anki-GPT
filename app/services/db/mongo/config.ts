import 'dotenv/config';

export type MongoConfig = {
    uri: string;
    dbName: string;
};

let cachedConfig: MongoConfig | null = null;

function required(name: string, value: string | undefined): string {
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

function buildFromParts(): MongoConfig {
    const protocol = process.env.MONGODB_PROTOCOL || 'mongodb+srv';
    const username = process.env.MONGODB_USERNAME;
    const password = process.env.MONGODB_PASSWORD;
    const hosts = required('MONGODB_HOSTS', process.env.MONGODB_HOSTS);
    const dbName = required('MONGODB_DB', process.env.MONGODB_DB);
    const options = process.env.MONGODB_OPTIONS?.trim();

    const auth = username && password ? `${encodeURIComponent(username)}:${encodeURIComponent(password)}@` : '';
    const query = options ? `?${options}` : '';
    const uri = `${protocol}://${auth}${hosts}/${dbName}${query}`;

    return { uri, dbName };
}

export function getMongoConfig(): MongoConfig {
    if (cachedConfig) {
        return cachedConfig;
    }

    const fullUri = process.env.MONGODB_URI?.trim();
    const dbName = process.env.MONGODB_DB?.trim();

    if (fullUri) {
        if (!dbName) {
            throw new Error('MONGODB_DB is required when using MONGODB_URI to select the default database.');
        }
        cachedConfig = { uri: fullUri, dbName };
        return cachedConfig;
    }

    cachedConfig = buildFromParts();
    return cachedConfig;
}

export const mongoConfig: MongoConfig = getMongoConfig();
