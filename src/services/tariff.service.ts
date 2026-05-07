import prisma from '../config/prisma';

// ─── Setup Charges ──────────────────────────────────────────────

export const getAllSetupCharges = async () => {
  return await prisma.setupCharge.findMany({
    where: { isDeleted: false, isActive: true },
    orderBy: { sortOrder: 'asc' }
  });
};

export const getAllSetupChargesAdmin = async () => {
  return await prisma.setupCharge.findMany({
    where: { isDeleted: false },
    orderBy: { sortOrder: 'asc' }
  });
};

export const createSetupCharge = async (data: any) => {
  const { id, ...rest } = data;
  return await prisma.setupCharge.create({
    data: {
      ...rest,
      sortOrder: rest.sortOrder ? Number(rest.sortOrder) : 0
    }
  });
};

export const updateSetupCharge = async (id: number, data: any) => {
  return await prisma.setupCharge.update({
    where: { id },
    data: {
      ...data,
      sortOrder: data.sortOrder !== undefined ? Number(data.sortOrder) : undefined
    }
  });
};

export const deleteSetupCharge = async (id: number) => {
  return await prisma.setupCharge.update({
    where: { id },
    data: { isDeleted: true }
  });
};

// ─── Tariff Notes ───────────────────────────────────────────────

export const getAllTariffNotes = async () => {
  return await prisma.tariffNote.findMany({
    where: { isDeleted: false, isActive: true },
    orderBy: { sortOrder: 'asc' }
  });
};

export const getAllTariffNotesAdmin = async () => {
  return await prisma.tariffNote.findMany({
    where: { isDeleted: false },
    orderBy: { sortOrder: 'asc' }
  });
};

export const createTariffNote = async (data: any) => {
  const { id, ...rest } = data;
  return await prisma.tariffNote.create({
    data: {
      ...rest,
      sortOrder: rest.sortOrder ? Number(rest.sortOrder) : 0
    }
  });
};

export const updateTariffNote = async (id: number, data: any) => {
  return await prisma.tariffNote.update({
    where: { id },
    data: {
      ...data,
      sortOrder: data.sortOrder !== undefined ? Number(data.sortOrder) : undefined
    }
  });
};

export const deleteTariffNote = async (id: number) => {
  return await prisma.tariffNote.update({
    where: { id },
    data: { isDeleted: true }
  });
};

// ─── Legacy Tariff Plans (Stubs to prevent crash) ───────────────
export const getAllTariffPlans = async () => [];
export const getAllTariffPlansAdmin = async () => [];
export const getTariffPlanById = async (id: number) => null;
export const createTariffPlan = async (data: any) => ({});
export const updateTariffPlan = async (id: number, data: any) => ({});
export const deleteTariffPlan = async (id: number) => ({});
