import { pool } from './config/database.js';

async function resetUser() {
    try {
        console.log('Deleting user youssef khouja...');
        await pool.query('DELETE FROM user WHERE username = ? AND last_name = ?', ['youssef', 'khouja']);
        console.log('User deleted successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error deleting user:', error);
        process.exit(1);
    }
}

resetUser();
