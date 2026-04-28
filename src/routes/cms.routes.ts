import { Router } from 'express';
import * as cmsController from '../controllers/cms.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Public routes for the frontend
router.get('/announcements', cmsController.getAnnouncements);
router.get('/services', cmsController.getServices);
router.get('/careers', cmsController.getCareers);
router.get('/blogs', cmsController.getBlogs);
router.get('/faqs', cmsController.getFaqs);
router.get('/branches', cmsController.getBranches);
router.get('/testimonials', cmsController.getTestimonials);

// Admin routes for CMS CRUD
const cmsRoles = ['SUPERADMIN', 'ADMIN', 'EDITOR_CRM'];

// Announcements
router.post('/announcements', authenticate, requireRole(cmsRoles), cmsController.createAnnouncement);
router.put('/announcements/bulk', authenticate, requireRole(cmsRoles), cmsController.bulkUpdateAnnouncements);
router.put('/announcements/:id', authenticate, requireRole(cmsRoles), cmsController.updateAnnouncement);
router.delete('/announcements/:id', authenticate, requireRole(cmsRoles), cmsController.deleteAnnouncement);

// Services
router.post('/services', authenticate, requireRole(cmsRoles), cmsController.createService);
router.put('/services/:id', authenticate, requireRole(cmsRoles), cmsController.updateService);
router.delete('/services/:id', authenticate, requireRole(cmsRoles), cmsController.deleteService);

// Careers
router.post('/careers', authenticate, requireRole(cmsRoles), cmsController.createCareer);
router.put('/careers/:id', authenticate, requireRole(cmsRoles), cmsController.updateCareer);
router.delete('/careers/:id', authenticate, requireRole(cmsRoles), cmsController.deleteCareer);

// Blogs
router.post('/blogs', authenticate, requireRole(cmsRoles), cmsController.createBlog);
router.put('/blogs/:id', authenticate, requireRole(cmsRoles), cmsController.updateBlog);
router.delete('/blogs/:id', authenticate, requireRole(cmsRoles), cmsController.deleteBlog);

// FAQs
router.post('/faqs', authenticate, requireRole(cmsRoles), cmsController.createFaq);
router.put('/faqs/:id', authenticate, requireRole(cmsRoles), cmsController.updateFaq);
router.delete('/faqs/:id', authenticate, requireRole(cmsRoles), cmsController.deleteFaq);

// Branches
router.post('/branches', authenticate, requireRole(cmsRoles), cmsController.createBranch);
router.put('/branches/:id', authenticate, requireRole(cmsRoles), cmsController.updateBranch);
router.delete('/branches/:id', authenticate, requireRole(cmsRoles), cmsController.deleteBranch);

// Testimonials
router.post('/testimonials', authenticate, requireRole(cmsRoles), cmsController.createTestimonial);
router.put('/testimonials/:id', authenticate, requireRole(cmsRoles), cmsController.updateTestimonial);
router.delete('/testimonials/:id', authenticate, requireRole(cmsRoles), cmsController.deleteTestimonial);

export default router;
