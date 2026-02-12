import { pool } from './config/database.js';

async function inspect() {
    try {
        const [rows] = await pool.query('DESCRIBE user');
        console.log('--- REQUIRED FIELDS ---');
        rows.forEach(r => {
            if (r.Null === 'NO' && r.Default === null && r.Extra !== 'auto_increment') {
                console.log(`REQUIRED: ${r.Field}`);
            }
        });
        console.log('--- END ---');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
inspect();
