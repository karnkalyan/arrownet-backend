import prisma from '../config/prisma';

export const getAllCustomers = async () => {
  return await prisma.customerProfile.findMany({
    where: { isDeleted: false },
    include: { user: true, plan: true, usage: true, tickets: true },
  });
};

export const getCustomerById = async (id: string) => {
  return await prisma.customerProfile.findFirst({
    where: { id, isDeleted: false },
    include: {
      user: true,
      plan: true,
      usage: true,
      invoices: true,
      tickets: { include: { messages: true } },
    },
  });
};

export const createCustomer = async (data: any, userId: string) => {
  return await prisma.customerProfile.create({
    data: { ...data, userId },
  });
};

export const updateCustomer = async (id: string, data: any) => {
  return await prisma.customerProfile.update({
    where: { id },
    data,
  });
};

export const deleteCustomer = async (id: string) => {
  return await prisma.customerProfile.update({ where: { id }, data: { isDeleted: true } });
};
