import express from 'express';
import {
    getAllProduits,
    getProduitById,
    createProduit,
    updateProduit,
    deleteProduit
} from '../controllers/produitController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// All product routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/produits
 * @desc    Get all products
 * @access  Private
 */
router.get('/', getAllProduits);

/**
 * @route   GET /api/produits/:id
 * @desc    Get product by ID
 * @access  Private
 */
router.get('/:id', getProduitById);

/**
 * @route   POST /api/produits
 * @desc    Create new product
 * @access  Private
 */
router.post('/', createProduit);

/**
 * @route   PUT /api/produits/:id
 * @desc    Update product
 * @access  Private
 */
router.put('/:id', updateProduit);

/**
 * @route   DELETE /api/produits/:id
 * @desc    Delete product
 * @access  Private
 */
router.delete('/:id', deleteProduit);

export default router;
