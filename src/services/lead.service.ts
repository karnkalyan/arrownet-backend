import prisma from '../config/prisma';

export const createLead = async (data: any) => {
  return await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email,
      notes: data.notes,
    }
  });
};

export const getLeads = async (query: any) => {
  const { status, isRead } = query;
  return await prisma.lead.findMany({
    where: {
      isDeleted: false,
      ...(status && { status }),
      ...(isRead !== undefined && { isRead: isRead === 'true' })
    },
    orderBy: { createdAt: 'desc' }
  });
};

export const updateLead = async (id: number, data: any) => {
  return await prisma.lead.update({
    where: { id },
    data
  });
};

export const deleteLead = async (id: number) => {
  return await prisma.lead.update({
    where: { id },
    data: { isDeleted: true }
  });
};
