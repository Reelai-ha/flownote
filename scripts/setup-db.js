
const { Client } = require('pg');

const client = new Client({
    connectionString: 'postgresql://postgres:KIAAN0909MITTAL@db.akcvbqdyiokmfnutwqfq.supabase.co:5432/postgres',
    ssl: { rejectUnauthorized: false }
});

async function setup() {
    try {
        await client.connect();
        console.log('Connected to Supabase.');

        await client.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        source TEXT DEFAULT 'landing_page'
      );
    `);

        console.log('Table "leads" created or already exists.');
    } catch (err) {
        console.error('Error setting up DB:', err);
    } finally {
        await client.end();
    }
}

setup();
