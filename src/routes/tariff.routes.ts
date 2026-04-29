import { Router } from 'express';
import * as tariffController from '../controllers/tariff.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// ─── Public Routes ──────────────────────────────────────────────
router.get('/', tariffController.getAllTariffPlans);
router.get('/setup-charges', tariffController.getAllSetupCharges);
router.get('/notes', tariffController.getAllTariffNotes);
router.get('/:id', tariffController.getTariffPlanById);

// ─── Admin Routes ───────────────────────────────────────────────
const adminAuth = [authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any];

// Tariff Plans
router.get('/admin/all', ...adminAuth, tariffController.getAllTariffPlansAdmin);
router.post('/', ...adminAuth, tariffController.createTariffPlan);
router.put('/:id', ...adminAuth, tariffController.updateTariffPlan);
router.delete('/:id', ...adminAuth, tariffController.deleteTariffPlan);

// Setup Charges
router.get('/admin/setup-charges', ...adminAuth, tariffController.getAllSetupChargesAdmin);
router.post('/setup-charges', ...adminAuth, tariffController.createSetupCharge);
router.put('/setup-charges/:id', ...adminAuth, tariffController.updateSetupCharge);
router.delete('/setup-charges/:id', ...adminAuth, tariffController.deleteSetupCharge);

// Tariff Notes
router.get('/admin/notes', ...adminAuth, tariffController.getAllTariffNotesAdmin);
router.post('/notes', ...adminAuth, tariffController.createTariffNote);
router.put('/notes/:id', ...adminAuth, tariffController.updateTariffNote);
router.delete('/notes/:id', ...adminAuth, tariffController.deleteTariffNote);

export default router;
