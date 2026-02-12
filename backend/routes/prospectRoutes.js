import express from 'express';
import {
    getAllProspects,
    getProspectById,
    createProspect,
    updateProspect,
    deleteProspect
} from '../controllers/prospectController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// All prospect routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/prospects
 * @desc    Get all prospects
 * @access  Private
 */
router.get('/', getAllProspects);

/**
 * @route   GET /api/prospects/:id
 * @desc    Get prospect by ID
 * @access  Private
 */
router.get('/:id', getProspectById);

/**
 * @route   POST /api/prospects
 * @desc    Create new prospect
 * @access  Private
 */
router.post('/', createProspect);

/**
 * @route   PUT /api/prospects/:id
 * @desc    Update prospect
 * @access  Private
 */
router.put('/:id', updateProspect);

/**
 * @route   DELETE /api/prospects/:id
 * @desc    Delete prospect
 * @access  Private
 */
router.delete('/:id', deleteProspect);

export default router;
