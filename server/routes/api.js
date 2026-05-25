import { Router } from 'express';
import {
  testAndStoreConnection,
  disconnect,
  isConnected,
  getCollection,
  getDatabaseName,
  DB_NAME,
  COLLECTION_NAME,
} from '../lib/connection.js';

const router = Router();

function friendlyError(err) {
  const msg = err.message || '';

  // SSL/TLS errors
  if (msg.includes('ssl') || msg.includes('SSL') || msg.includes('tlsv1') || msg.includes('TLS')) {
    if (msg.includes('alert internal error')) {
      return 'SSL/TLS handshake failed. Your cluster may require a different TLS version, or your IP may not be whitelisted in Atlas. Check your Atlas Network Access settings.';
    }
    if (msg.includes('certificate') || msg.includes('CERT')) {
      return 'SSL certificate verification failed. If using a self-signed certificate, try adding ?tlsAllowInvalidCertificates=true to your connection string.';
    }
    return 'SSL/TLS connection error. Ensure your cluster supports TLS and your network allows secure connections.';
  }

  // Authentication errors
  if (msg.includes('Authentication failed') || msg.includes('auth') || err.code === 18) {
    return 'Authentication failed. Please check your username and password in the connection string.';
  }

  // DNS / SRV lookup errors
  if (msg.includes('querySrv') || msg.includes('ENOTFOUND') || msg.includes('getaddrinfo')) {
    return 'Could not resolve the hostname. Check your connection string for typos, or verify your internet/DNS is working.';
  }

  // Timeout errors
  if (msg.includes('timed out') || msg.includes('timeout') || msg.includes('ETIMEDOUT')) {
    return 'Connection timed out. Ensure your MongoDB server is running and your IP is whitelisted in Atlas Network Access.';
  }

  // Connection refused
  if (msg.includes('ECONNREFUSED')) {
    return 'Connection refused. Make sure MongoDB is running on the specified host and port.';
  }

  // Connection reset
  if (msg.includes('ECONNRESET')) {
    return 'Connection was reset by the server. This may be a network issue or the server rejected the connection.';
  }

  // Network unreachable
  if (msg.includes('ENETUNREACH') || msg.includes('EHOSTUNREACH')) {
    return 'Network unreachable. Check your internet connection and firewall settings.';
  }

  // Invalid connection string format
  if (msg.includes('Invalid connection string') || msg.includes('Invalid scheme')) {
    return 'Invalid connection string format. It should start with mongodb:// or mongodb+srv://';
  }

  // Fallback: return original but trimmed
  return msg.length > 200 ? msg.substring(0, 200) + '...' : msg || 'Failed to connect to MongoDB.';
}

function requireConnection(req, res, next) {
  if (!isConnected()) {
    return res.status(400).json({
      success: false,
      error: 'No active connection. Test your connection string first.',
    });
  }
  next();
}

router.get('/status', (_req, res) => {
  res.json({
    success: true,
    connected: isConnected(),
    database: isConnected() ? getDatabaseName() : null,
    collection: COLLECTION_NAME,
  });
});

router.post('/test-connection', async (req, res) => {
  try {
    const { connectionString } = req.body;

    if (!connectionString || typeof connectionString !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Connection string is required.',
      });
    }

    const trimmed = connectionString.trim();
    if (!trimmed.startsWith('mongodb://') && !trimmed.startsWith('mongodb+srv://')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid MongoDB URI. Must start with mongodb:// or mongodb+srv://',
      });
    }

    const result = await testAndStoreConnection(trimmed);

    res.json({
      success: true,
      message: 'Connection successful!',
      database: result.database,
      databases: result.databases,
    });
  } catch (err) {
    await disconnect();
    res.status(400).json({
      success: false,
      error: friendlyError(err),
    });
  }
});

router.post('/disconnect', async (_req, res) => {
  await disconnect();
  res.json({ success: true, message: 'Disconnected.' });
});

router.post('/create-demo-data', requireConnection, async (_req, res) => {
  try {
    const collection = getCollection();
    await collection.deleteMany({});

    const now = new Date();
    const demoUsers = [
      {
        name: 'Alice Johnson',
        email: 'alice@example.com',
        age: 28,
        createdAt: now,
      },
      {
        name: 'Bob Smith',
        email: 'bob@example.com',
        age: 34,
        createdAt: now,
      },
      {
        name: 'Carol Williams',
        email: 'carol@example.com',
        age: 22,
        createdAt: now,
      },
    ];

    const result = await collection.insertMany(demoUsers);

    res.json({
      success: true,
      message: `Created ${result.insertedCount} demo documents.`,
      count: result.insertedCount,
      insertedIds: Object.values(result.insertedIds).map((id) => id.toString()),
      database: DB_NAME,
      collection: COLLECTION_NAME,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to create demo data.',
    });
  }
});

router.get('/documents', requireConnection, async (req, res) => {
  try {
    const collectionName = req.query.collection || COLLECTION_NAME;
    const collection = getCollection(collectionName);
    const documents = await collection.find({}).toArray();

    res.json({
      success: true,
      count: documents.length,
      documents: documents.map((doc) => ({
        ...doc,
        _id: doc._id.toString(),
      })),
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch documents.',
    });
  }
});

router.post('/insert', requireConnection, async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || age === undefined || age === null) {
      return res.status(400).json({
        success: false,
        error: 'name, email, and age are required.',
      });
    }

    const parsedAge = Number(age);
    if (Number.isNaN(parsedAge)) {
      return res.status(400).json({
        success: false,
        error: 'age must be a valid number.',
      });
    }

    const collection = getCollection();
    const existing = await collection.findOne({ email: email.trim() });

    if (existing) {
      return res.status(409).json({
        success: false,
        error: `A user with email "${email}" already exists.`,
      });
    }

    const doc = {
      name: String(name).trim(),
      email: String(email).trim(),
      age: parsedAge,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(doc);

    res.json({
      success: true,
      message: 'Document inserted.',
      insertedId: result.insertedId.toString(),
      document: { ...doc, _id: result.insertedId.toString() },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to insert document.',
    });
  }
});

router.put('/update', requireConnection, async (req, res) => {
  try {
    const { email, name, age } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'email is required to identify the document.',
      });
    }

    if (name === undefined && age === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Provide at least name or age to update.',
      });
    }

    const update = {};
    if (name !== undefined) update.name = String(name).trim();
    if (age !== undefined) {
      const parsedAge = Number(age);
      if (Number.isNaN(parsedAge)) {
        return res.status(400).json({
          success: false,
          error: 'age must be a valid number.',
        });
      }
      update.age = parsedAge;
    }

    const collection = getCollection();
    const result = await collection.findOneAndUpdate(
      { email: String(email).trim() },
      { $set: update },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        error: `No user found with email "${email}".`,
      });
    }

    res.json({
      success: true,
      message: 'Document updated.',
      document: { ...result, _id: result._id.toString() },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to update document.',
    });
  }
});

router.delete('/delete', requireConnection, async (req, res) => {
  try {
    const email = req.body?.email || req.query?.email;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'email is required.',
      });
    }

    const collection = getCollection();
    const result = await collection.deleteOne({ email: String(email).trim() });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        error: `No user found with email "${email}".`,
      });
    }

    res.json({
      success: true,
      message: 'Document deleted.',
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to delete document.',
    });
  }
});

router.post('/query', requireConnection, async (req, res) => {
  try {
    const { filter, collection: collectionName } = req.body;
    let parsedFilter = {};

    if (filter !== undefined && filter !== null && filter !== '') {
      if (typeof filter === 'string') {
        try {
          parsedFilter = JSON.parse(filter);
        } catch {
          return res.status(400).json({
            success: false,
            error: 'Invalid JSON filter. Example: { "age": { "$gt": 25 } }',
          });
        }
      } else if (typeof filter === 'object') {
        parsedFilter = filter;
      } else {
        return res.status(400).json({
          success: false,
          error: 'Filter must be a JSON object or string.',
        });
      }
    }

    const col = getCollection(collectionName || COLLECTION_NAME);
    const documents = await col.find(parsedFilter).toArray();

    res.json({
      success: true,
      count: documents.length,
      filter: parsedFilter,
      documents: documents.map((doc) => ({
        ...doc,
        _id: doc._id.toString(),
      })),
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to run query.',
    });
  }
});

export default router;
