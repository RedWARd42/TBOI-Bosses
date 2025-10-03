import dotenv from 'dotenv';
import { pool } from './database.js';
import itemsData from '../data/items.json' assert { type: 'json' };

dotenv.config();

console.log("PGUSER:", process.env.PGUSER);
console.log("PGPASSWORD:", process.env.PGPASSWORD ? "[SET]" : "[MISSING]");

const createBossesTable = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS bosses CASCADE;

        CREATE TABLE IF NOT EXISTS bosses (
            id BIGSERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            image TEXT,
            slug VARCHAR(255) UNIQUE NOT NULL,
            created_at TIMESTAMPTZ DEFAULT now()
        );
    `;

    try {
        await pool.query(createTableQuery);
        console.log('bosses table created successfully');
    } catch (error) {
        console.error('Error creating bosses table:', error);
        throw error;
    }
};

const seedBossesTable = async () => {
    await createBossesTable();

    const insertQuery = `
        INSERT INTO bosses (name, description, image, slug)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (slug) DO NOTHING;
    `;


    for (const item of itemsData) {
        const values = [
            item.name,
            item.description,
            item.image,
            item.slug
        ];
        await pool.query(insertQuery, values);
    }

    console.log('Data inserted successfully');

};

(async () => {
    try {
        await seedBossesTable();
    } catch (err) {
        console.error(err);
    } finally {
        await pool.end();
    }
})();