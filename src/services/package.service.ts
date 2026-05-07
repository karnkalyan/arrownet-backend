import prisma from '../config/prisma';

export const getAllPackages = async (includeInactive = false) => {
  return await prisma.package.findMany({
    where: {
      isDeleted: false,
      ...(includeInactive ? {} : { isActive: true })
    },
    include: {
      pricingTiers: true,
      benefits: true
    },
    orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }]
  });
};

export const getPackageById = async (id: number) => {
  return await prisma.package.findFirst({
    where: { id, isDeleted: false },
    include: {
      pricingTiers: true,
      benefits: true
    }
  });
};

export const createPackage = async (data: any) => {
  const { id, pricingTiers, benefits, priority, ...packageData } = data;
  return await prisma.package.create({
    data: {
      ...packageData,
      priority: priority ? Number(priority) : 0,
      pricingTiers: {
        create: (pricingTiers || []).map((pt: any) => ({
          duration: Number(pt.duration),
          durationUnit: pt.durationUnit,
          basePrice: parseFloat(pt.basePrice),
          taxIncPrice: parseFloat(pt.taxIncPrice),
          isBestValue: !!pt.isBestValue
        }))
      },
      benefits: {
        create: (benefits || []).map((b: any) => ({
          title: b.title,
          description: b.description,
          icon: b.icon
        }))
      }
    },
    include: {
      pricingTiers: true,
      benefits: true
    }
  });
};

export const updatePackage = async (id: number, data: any) => {
  const { pricingTiers, benefits, priority, ...packageData } = data;

  // Clear existing relations to replace with new ones (standard for dynamic lists)
  await prisma.packagePricing.deleteMany({ where: { packageId: id } });
  await prisma.packageBenefit.deleteMany({ where: { packageId: id } });

  return await prisma.package.update({
    where: { id },
    data: {
      ...packageData,
      priority: priority !== undefined ? Number(priority) : undefined,
      pricingTiers: {
        create: (pricingTiers || []).map((pt: any) => ({
          duration: Number(pt.duration),
          durationUnit: pt.durationUnit,
          basePrice: parseFloat(pt.basePrice),
          taxIncPrice: parseFloat(pt.taxIncPrice),
          isBestValue: !!pt.isBestValue
        }))
      },
      benefits: {
        create: (benefits || []).map((b: any) => ({
          title: b.title,
          description: b.description,
          icon: b.icon
        }))
      }
    },
    include: {
      pricingTiers: true,
      benefits: true
    }
  });
};

export const deletePackage = async (id: number) => {
  return await prisma.package.update({
    where: { id },
    data: { isDeleted: true }
  });
};
