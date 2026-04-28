import prisma from '../config/prisma';

export const getAllTickets = async () => {
  return await prisma.ticket.findMany({
    where: { isDeleted: false },
    include: { customer: true, messages: true },
  });
};

export const getTicketById = async (id: string) => {
  return await prisma.ticket.findFirst({
    where: { id, isDeleted: false },
    include: {
      customer: true,
      messages: true,
    },
  });
};

export const createTicket = async (customerId: string, subject: string, priority: string, initialMessage?: string) => {
  return await prisma.ticket.create({
    data: {
      customerId,
      subject,
      priority,
      status: 'Open',
      ...(initialMessage ? {
        messages: {
          create: {
            sender: 'Customer',
            text: initialMessage,
            time: new Date().toLocaleString(),
          },
        },
      } : {}),
    },
    include: { messages: true },
  });
};

export const addTicketMessage = async (ticketId: string, sender: string, text: string) => {
  return await prisma.ticketMessage.create({
    data: {
      ticketId,
      sender,
      text,
    },
  });
};

export const updateTicketStatus = async (id: string, status: string) => {
  return await prisma.ticket.update({
    where: { id },
    data: { status },
  });
};
