import { pool } from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const login = async (req, res) => {
    try {
        const { username, lastName, password } = req.body;
        if (!username || !lastName || !password) return res.status(400).json({ success: false, message: 'Provide username, lastName, password' });

        const [users] = await pool.query('SELECT * FROM user WHERE username = ? AND last_name = ?', [username, lastName]);
        if (users.length === 0) return res.status(401).json({ success: false, message: 'Invalid credentials' });

        const user = users[0];
        // Check both password fields
        const isMatch = await bcrypt.compare(password, user.password || user.mot_de_passe);
        if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, username: user.username, lastName: user.last_name, type: user.type }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

        res.status(200).json({ success: true, message: 'Login successful', token, user: { id: user.id, username: user.username, lastName: user.last_name, email: user.email, type: user.type } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

export const register = async (req, res) => {
    try {
        const { username, lastName, password, email, type } = req.body;
        if (!username || !lastName || !password) return res.status(400).json({ success: false, message: 'Provide required fields' });

        const [existing] = await pool.query('SELECT * FROM user WHERE username = ? AND last_name = ?', [username, lastName]);
        if (existing.length > 0) return res.status(409).json({ success: false, message: 'User exists' });

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Default type to 'admin' if not provided
        const userType = type || 'admin';

        // Insert into both password and mot_de_passe columns as they are required
        const [result] = await pool.query(
            'INSERT INTO user (username, last_name, password, mot_de_passe, email, type) VALUES (?, ?, ?, ?, ?, ?)',
            [username, lastName, hash, hash, email, userType]
        );

        const token = jwt.sign({ id: result.insertId, username, lastName, type: userType }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({ success: true, message: 'Registered', token, user: { id: result.insertId, username, lastName, email, type: userType } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

export const getProfile = async (req, res) => {
    try {
        const [users] = await pool.query('SELECT id, username, last_name, email, type, created_at FROM user WHERE id = ?', [req.user.id]);
        if (users.length === 0) return res.status(404).json({ success: false, message: 'User not found' });
        res.status(200).json({ success: true, user: users[0] });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
