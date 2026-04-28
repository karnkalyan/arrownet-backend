import { Request, Response } from 'express';
import * as cmsService from '../services/cms.service';

// --- Announcements ---
export const getAnnouncements = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getAnnouncements()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createAnnouncement = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createAnnouncement(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateAnnouncement = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateAnnouncement(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const bulkUpdateAnnouncements = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.bulkUpdateAnnouncements(req.body.announcements)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteAnnouncement = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteAnnouncement(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- Services ---
export const getServices = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getServices()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createService = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createService(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateService = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateService(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteService = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteService(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- Careers ---
export const getCareers = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getCareers()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createCareer = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createCareer(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateCareer = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateCareer(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteCareer = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteCareer(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- Blogs ---
export const getBlogs = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getBlogs()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createBlog = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createBlog(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateBlog = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateBlog(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteBlog = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteBlog(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- FAQs ---
export const getFaqs = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getFaqs()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createFaq = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createFaq(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateFaq = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateFaq(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteFaq = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteFaq(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- Branches ---
export const getBranches = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getBranches()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createBranch = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createBranch(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateBranch = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateBranch(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteBranch = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteBranch(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};

// --- Testimonials ---
export const getTestimonials = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.getTestimonials()); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const createTestimonial = async (req: Request, res: Response) => {
  try { res.status(201).json(await cmsService.createTestimonial(req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const updateTestimonial = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.updateTestimonial(Number(req.params.id), req.body)); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
export const deleteTestimonial = async (req: Request, res: Response) => {
  try { res.status(200).json(await cmsService.deleteTestimonial(Number(req.params.id))); } 
  catch (error: any) { res.status(500).json({ message: error.message }); }
};
