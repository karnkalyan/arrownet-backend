import { Request, Response } from 'express';
import prisma from '../config/prisma';

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }

    const submission = await prisma.contactSubmission.create({
      data: { name, email, subject, message }
    });

    res.status(201).json(submission);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllSubmissions = async (req: Request, res: Response) => {
  try {
    const submissions = await prisma.contactSubmission.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(submissions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSubmissionStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const submission = await prisma.contactSubmission.update({
      where: { id: Number(id) },
      data: { status }
    });
    res.status(200).json(submission);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSubmission = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.contactSubmission.update({
      where: { id: Number(id) },
      data: { isDeleted: true }
    });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
