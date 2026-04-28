import { Router } from 'express';
import * as leadController from '../controllers/lead.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Public route for lead submission
router.post('/', leadController.createLead);

// Protected routes for management
const adminRoles = ['SUPERADMIN', 'ADMIN', 'EDITOR_CRM'];
router.get('/', authenticate, requireRole(adminRoles), leadController.getLeads);
router.patch('/:id', authenticate, requireRole(adminRoles), leadController.updateLead);
router.delete('/:id', authenticate, requireRole(adminRoles), leadController.deleteLead);

export default router;
