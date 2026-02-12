import { pool } from '../config/database.js';

export const getAllProspects = async (req, res) => {
    try { const [rows] = await pool.query('SELECT * FROM prospect ORDER BY created_at DESC'); res.status(200).json({ success: true, data: rows }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const createProspect = async (req, res) => {
    try { const [r] = await pool.query('INSERT INTO prospect SET ?', [req.body]); res.status(201).json({ success: true, width: r.insertId, ...req.body }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const updateProspect = async (req, res) => {
    try { await pool.query('UPDATE prospect SET ? WHERE id = ?', [req.body, req.params.id]); res.status(200).json({ success: true }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const deleteProspect = async (req, res) => {
    try { await pool.query('DELETE FROM prospect WHERE id = ?', [req.params.id]); res.status(200).json({ success: true }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const getProspectById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM prospect WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ success: false });
        res.status(200).json({ success: true, data: rows[0] });
    }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
