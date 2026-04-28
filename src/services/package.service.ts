import prisma from '../config/prisma';

export const getAllPackages = async () => {
  return await prisma.package.findMany({ where: { isDeleted: false } });
};

export const getPackageById = async (id: number) => {
  return await prisma.package.findFirst({ where: { id, isDeleted: false } });
};

export const createPackage = async (data: any) => {
  return await prisma.package.create({ data });
};

export const updatePackage = async (id: number, data: any) => {
  return await prisma.package.update({
    where: { id },
    data,
  });
};

export const deletePackage = async (id: number) => {
  return await prisma.package.update({
    where: { id },
    data: { isDeleted: true },
  });
};
