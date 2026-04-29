import { Request, Response } from 'express';
import * as packageService from '../services/package.service';

export const getAllPackages = async (req: Request, res: Response) => {
  try {
    const includeInactive = req.query.admin === 'true';
    const packages = await packageService.getAllPackages(includeInactive);
    res.json(packages);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPackageById = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.getPackageById(Number(req.params.id));
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    res.json(pkg);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createPackage = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.createPackage(req.body);
    res.status(201).json(pkg);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updatePackage = async (req: Request, res: Response) => {
  try {
    const pkg = await packageService.updatePackage(Number(req.params.id), req.body);
    res.json(pkg);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deletePackage = async (req: Request, res: Response) => {
  try {
    await packageService.deletePackage(Number(req.params.id));
    res.status(204).send();
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
