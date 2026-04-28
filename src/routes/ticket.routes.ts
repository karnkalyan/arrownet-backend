import { Router } from 'express';
import * as ticketController from '../controllers/ticket.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Require auth for all ticket routes
router.use(authenticate);

router.get('/', requireRole(['ADMIN', 'SUPERADMIN']) as any, ticketController.getAllTickets);
router.get('/:id', ticketController.getTicketById);
router.post('/', ticketController.createTicket);
router.post('/:id/messages', ticketController.addMessage);
router.put('/:id/status', requireRole(['ADMIN', 'SUPERADMIN']) as any, ticketController.updateStatus);

export default router;
