import { MongoClient } from 'mongodb';

export const DB_NAME = 'mongodb_tester';
export const COLLECTION_NAME = 'demo_users';

let client = null;
let connectionString = null;
let connected = false;

export function isConnected() {
  return connected && client !== null;
}

export function getConnectionString() {
  return connectionString;
}

export function getDatabaseName() {
  return DB_NAME;
}

export async function testAndStoreConnection(uri) {
  await disconnect();

  const newClient = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  await newClient.connect();
  await newClient.db('admin').command({ ping: 1 });
  const databases = await newClient.db().admin().listDatabases();

  client = newClient;
  connectionString = uri;
  connected = true;

  return {
    databases: databases.databases.map((d) => d.name),
    database: DB_NAME,
  };
}

export function getClient() {
  if (!isConnected()) {
    throw new Error('Not connected. Please test your connection string first.');
  }
  return client;
}

export function getCollection(collectionName = COLLECTION_NAME) {
  return getClient().db(DB_NAME).collection(collectionName);
}

export async function disconnect() {
  if (client) {
    try {
      await client.close();
    } catch {
      // ignore close errors
    }
  }
  client = null;
  connectionString = null;
  connected = false;
}
