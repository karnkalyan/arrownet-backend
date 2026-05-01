import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const submitApplication = async (req: Request, res: Response) => {
  try {
    const { jobId, jobTitle, name, email, phone, coverLetter } = req.body;
    
    // req.file is from multer
    const cvUrl = req.file ? `/uploads/cvs/${req.file.filename}` : '';

    if (!cvUrl) {
      return res.status(400).json({ message: 'CV/Resume is required.' });
    }

    const application = await prisma.jobApplication.create({
      data: {
        jobId: jobId ? parseInt(jobId) : null,
        jobTitle: jobTitle || 'General Application',
        fullName: name,
        email,
        phone,
        experienceSummary: coverLetter || '',
        cvUrl
      }
    });

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    console.error('Error submitting job application:', error);
    res.status(500).json({ message: 'Error submitting application', error });
  }
};

export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await prisma.jobApplication.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications', error });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await prisma.jobApplication.update({
      where: { id: Number(id) },
      data: { status }
    });

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Error updating application status', error });
  }
};
