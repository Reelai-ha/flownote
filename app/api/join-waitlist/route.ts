
import { NextResponse } from 'next/server';
import { Client } from 'pg';

const connectionString = 'postgresql://postgres:KIAAN0909MITTAL@db.akcvbqdyiokmfnutwqfq.supabase.co:5432/postgres';

export async function POST(request: Request) {
    const client = new Client({
        connectionString,
        ssl: { rejectUnauthorized: false }
    });

    try {
        const { email } = await request.json();

        if (!email || !email.includes('@')) {
            return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
        }

        await client.connect();

        // Upsert email (if exists, do nothing or update)
        // Using ON CONFLICT DO NOTHING to avoid duplicate errors, assuming email is unique
        const result = await client.query(
            'INSERT INTO leads (email) VALUES ($1) ON CONFLICT (email) DO NOTHING RETURNING *',
            [email]
        );

        await client.end();

        return NextResponse.json({ success: true, message: 'You have been added to the waitlist!' });
    } catch (error) {
        console.error('Database error:', error);
        await client.end(); // Ensure connection is closed
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
