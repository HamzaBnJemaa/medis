import express from 'express';
import {
    getAllVisites,
    getVisiteById,
    createVisite,
    deleteVisite
} from '../controllers/visiteController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// All visit routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/visites
 * @desc    Get all visits
 * @access  Private
 */
router.get('/', getAllVisites);

/**
 * @route   GET /api/visites/:id
 * @desc    Get visit by ID with products
 * @access  Private
 */
router.get('/:id', getVisiteById);

/**
 * @route   POST /api/visites
 * @desc    Create new visit
 * @access  Private
 */
router.post('/', createVisite);

/**
 * @route   DELETE /api/visites/:id
 * @desc    Delete visit
 * @access  Private
 */
router.delete('/:id', deleteVisite);

export default router;
