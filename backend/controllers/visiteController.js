import { pool } from '../config/database.js';

export const getAllVisites = async (req, res) => {
    try { const [rows] = await pool.query('SELECT v.*, p.nom as prospect_nom FROM visite v LEFT JOIN prospect p ON v.prospect_id=p.id'); res.status(200).json({ success: true, data: rows }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const getVisiteById = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM visite WHERE id=?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ success: false });
        const [products] = await pool.query('SELECT * FROM visite_produit WHERE visite_id=?', [req.params.id]);
        res.status(200).json({ success: true, data: { ...rows[0], products } });
    } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const createVisite = async (req, res) => {
    try {
        const { prospect_id, user_id, date_visite, notes, products } = req.body;
        const [r] = await pool.query('INSERT INTO visite (prospect_id, user_id, date_visite, notes) VALUES (?, ?, ?, ?)', [prospect_id, user_id || req.user.id, date_visite, notes]);
        if (products && products.length > 0) {
            const vals = products.map(p => [r.insertId, p.produit_id, p.quantite || 1]);
            await pool.query('INSERT INTO visite_produit (visite_id, produit_id, quantite) VALUES ?', [vals]);
        }
        res.status(201).json({ success: true, id: r.insertId });
    } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const deleteVisite = async (req, res) => {
    try { await pool.query('DELETE FROM visite WHERE id=?', [req.params.id]); res.status(200).json({ success: true }); }
    catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
