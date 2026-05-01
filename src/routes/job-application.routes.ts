import { Router } from 'express';
import * as jobApplicationController from '../controllers/job-application.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = Router();

// Setup multer for CV uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), 'uploads', 'cvs');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.pdf' && ext !== '.doc' && ext !== '.docx') {
      return cb(new Error('Only PDF, DOC, and DOCX files are allowed'));
    }
    cb(null, true);
  }
});

// Public route for candidates to apply
router.post('/apply', upload.single('cv'), jobApplicationController.submitApplication);

// Admin routes
const adminRoles = ['SUPERADMIN', 'ADMIN', 'EDITOR_CRM'];
router.get('/', authenticate, requireRole(adminRoles), jobApplicationController.getApplications);
router.put('/:id/status', authenticate, requireRole(adminRoles), jobApplicationController.updateApplicationStatus);

export default router;
