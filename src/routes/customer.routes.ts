import { Router } from 'express';
import * as customerController from '../controllers/customer.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Admin only routes for managing customers
router.get('/', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, customerController.getAllCustomers);
router.get('/:id', authenticate, requireRole(['ADMIN', 'SUPERADMIN', 'CUSTOMER']) as any, customerController.getCustomerById);
router.post('/', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, customerController.createCustomer);
router.put('/:id', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, customerController.updateCustomer);
router.delete('/:id', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, customerController.deleteCustomer);

export default router;
