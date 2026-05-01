import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import * as settingsController from '../controllers/settings.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.get('/', settingsController.getSettings);
router.put('/', authenticate, requireRole(['SUPERADMIN', 'ADMIN']), upload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'favicon', maxCount: 1 },
  { name: 'adminLogo', maxCount: 1 },
  { name: 'heroImage', maxCount: 1 },
  { name: 'homeCtaImage', maxCount: 1 },
  { name: 'aboutPromoImage', maxCount: 1 }
]), settingsController.updateSettings);

export default router;
