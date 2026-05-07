import { Router } from 'express';
import * as contactController from '../controllers/contact.controller';

const router = Router();

router.post('/submit', contactController.submitContactForm);
router.get('/submissions', contactController.getAllSubmissions);
router.put('/submissions/:id/status', contactController.updateSubmissionStatus);
router.delete('/submissions/:id', contactController.deleteSubmission);

export default router;
