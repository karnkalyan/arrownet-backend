import { Request, Response } from 'express';
import * as ticketService from '../services/ticket.service';

export const getAllTickets = async (req: Request, res: Response) => {
  try {
    const tickets = await ticketService.getAllTickets();
    res.status(200).json(tickets);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getTicketById = async (req: Request, res: Response) => {
  try {
    const ticket = await ticketService.getTicketById(req.params.id as string);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.status(200).json(ticket);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createTicket = async (req: Request, res: Response) => {
  try {
    const { customerId, subject, priority, message } = req.body;
    const ticket = await ticketService.createTicket(customerId, subject, priority, message);
    res.status(201).json(ticket);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const addMessage = async (req: Request, res: Response) => {
  try {
    const { sender, text } = req.body;
    const message = await ticketService.addTicketMessage(req.params.id as string, sender, text);
    res.status(201).json(message);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updateStatus = async (req: Request, res: Response) => {
  try {
    const ticket = await ticketService.updateTicketStatus(req.params.id as string, req.body.status);
    res.status(200).json(ticket);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
