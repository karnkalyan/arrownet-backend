import { Request, Response } from 'express';
import * as tariffService from '../services/tariff.service';

// ─── Tariff Plans ───────────────────────────────────────────────

export const getAllTariffPlans = async (req: Request, res: Response) => {
  try {
    const plans = await tariffService.getAllTariffPlans();
    res.status(200).json(plans);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllTariffPlansAdmin = async (req: Request, res: Response) => {
  try {
    const plans = await tariffService.getAllTariffPlansAdmin();
    res.status(200).json(plans);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getTariffPlanById = async (req: Request, res: Response) => {
  try {
    const plan = await tariffService.getTariffPlanById(Number(req.params.id));
    if (!plan) return res.status(404).json({ message: 'Tariff plan not found' });
    res.status(200).json(plan);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createTariffPlan = async (req: Request, res: Response) => {
  try {
    const plan = await tariffService.createTariffPlan(req.body);
    res.status(201).json(plan);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTariffPlan = async (req: Request, res: Response) => {
  try {
    const plan = await tariffService.updateTariffPlan(Number(req.params.id), req.body);
    res.status(200).json(plan);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTariffPlan = async (req: Request, res: Response) => {
  try {
    await tariffService.deleteTariffPlan(Number(req.params.id));
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// ─── Setup Charges ──────────────────────────────────────────────

export const getAllSetupCharges = async (req: Request, res: Response) => {
  try {
    const charges = await tariffService.getAllSetupCharges();
    res.status(200).json(charges);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllSetupChargesAdmin = async (req: Request, res: Response) => {
  try {
    const charges = await tariffService.getAllSetupChargesAdmin();
    res.status(200).json(charges);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createSetupCharge = async (req: Request, res: Response) => {
  try {
    const charge = await tariffService.createSetupCharge(req.body);
    res.status(201).json(charge);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateSetupCharge = async (req: Request, res: Response) => {
  try {
    const charge = await tariffService.updateSetupCharge(Number(req.params.id), req.body);
    res.status(200).json(charge);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteSetupCharge = async (req: Request, res: Response) => {
  try {
    await tariffService.deleteSetupCharge(Number(req.params.id));
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// ─── Tariff Notes ───────────────────────────────────────────────

export const getAllTariffNotes = async (req: Request, res: Response) => {
  try {
    const notes = await tariffService.getAllTariffNotes();
    res.status(200).json(notes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllTariffNotesAdmin = async (req: Request, res: Response) => {
  try {
    const notes = await tariffService.getAllTariffNotesAdmin();
    res.status(200).json(notes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createTariffNote = async (req: Request, res: Response) => {
  try {
    const note = await tariffService.createTariffNote(req.body);
    res.status(201).json(note);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTariffNote = async (req: Request, res: Response) => {
  try {
    const note = await tariffService.updateTariffNote(Number(req.params.id), req.body);
    res.status(200).json(note);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTariffNote = async (req: Request, res: Response) => {
  try {
    await tariffService.deleteTariffNote(Number(req.params.id));
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
