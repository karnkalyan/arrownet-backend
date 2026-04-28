import { Request, Response } from 'express';
import * as leadService from '../services/lead.service';

export const createLead = async (req: Request, res: Response) => {
  try {
    const lead = await leadService.createLead(req.body);
    res.status(201).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeads = async (req: Request, res: Response) => {
  try {
    const leads = await leadService.getLeads(req.query);
    res.status(200).json(leads);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLead = async (req: Request, res: Response) => {
  try {
    const lead = await leadService.updateLead(Number(req.params.id), req.body);
    res.status(200).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLead = async (req: Request, res: Response) => {
  try {
    await leadService.deleteLead(Number(req.params.id));
    res.status(200).json({ message: 'Lead soft-deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
