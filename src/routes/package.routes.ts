import { Router } from 'express';
import * as packageController from '../controllers/package.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', packageController.getAllPackages);
router.get('/:id', packageController.getPackageById);

// Admin only routes
router.post('/', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, packageController.createPackage);
router.put('/:id', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, packageController.updatePackage);
router.delete('/:id', authenticate, requireRole(['ADMIN', 'SUPERADMIN']) as any, packageController.deletePackage);

export default router;
