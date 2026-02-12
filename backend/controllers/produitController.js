import { pool } from '../config/database.js';

export const getAllProduits = async (req, res) => {
    try { const [rows] = await pool.query('SELECT * FROM produit ORDER BY nom ASC'); res.status(200).json({ success: true, data: rows }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const getProduitById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM produit WHERE id=?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ success: false });
        res.status(200).json({ success: true, data: rows[0] });
    }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const createProduit = async (req, res) => {
    try { const [r] = await pool.query('INSERT INTO produit SET ?', [req.body]); res.status(201).json({ success: true, id: r.insertId }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const updateProduit = async (req, res) => {
    try { await pool.query('UPDATE produit SET ? WHERE id=?', [req.body, req.params.id]); res.status(200).json({ success: true }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const deleteProduit = async (req, res) => {
    try { await pool.query('DELETE FROM produit WHERE id=?', [req.params.id]); res.status(200).json({ success: true }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
