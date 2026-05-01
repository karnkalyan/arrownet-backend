import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getSettings = async (req: Request, res: Response) => {
  try {
    let settings = await prisma.globalSettings.findFirst();
    if (!settings) {
      settings = await prisma.globalSettings.create({ 
        data: {
          siteName: "Arrownet",
          primaryColor: "#4c08cd",
          secondaryColor: "#ed060d",
          accentColor: "#eecf00",
          heroTitle: "The Engine Room of Your Network.",
          heroSubtitle: "Full spectrum control over your digital infrastructure.",
          heroPrimaryCTA: "Get Started",
          heroSecondaryCTA: "View Plans",
          aboutMission: "To provide seamless connectivity to every corner of Nepal.",
          aboutMarketPosition: "Leading ISP in Kathmandu Valley.",
          contactPhone: "+977 1 5971333",
          contactEmail: "info@arrownet.com.np",
          contactAddress: "Kathmandu, Nepal",
          tollFree: "16600112345",
          whatsappNumber: "9800000000",
          adminLogoUrl: "/logo.png",
          taxRate: 13,
          heroImageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          homeCtaImageUrl: "https://images.unsplash.com/photo-1614064641913-6b71a25d25ec?auto=format&fit=crop&w=1200&q=80",
          aboutPromoImageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80"
        } 
      });
    }
    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const data = { ...req.body };
    
    // Handle file uploads if they exist
    if (req.files) {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      if (files['logo'] && files['logo'][0]) {
        data.logoUrl = `/uploads/${files['logo'][0].filename}`;
      }
      if (files['favicon'] && files['favicon'][0]) {
        data.faviconUrl = `/uploads/${files['favicon'][0].filename}`;
      }
      if (files['adminLogo'] && files['adminLogo'][0]) {
        data.adminLogoUrl = `/uploads/${files['adminLogo'][0].filename}`;
      }
      if (files['heroImage'] && files['heroImage'][0]) {
        data.heroImageUrl = `/uploads/${files['heroImage'][0].filename}`;
      }
      if (files['homeCtaImage'] && files['homeCtaImage'][0]) {
        data.homeCtaImageUrl = `/uploads/${files['homeCtaImage'][0].filename}`;
      }
      if (files['aboutPromoImage'] && files['aboutPromoImage'][0]) {
        data.aboutPromoImageUrl = `/uploads/${files['aboutPromoImage'][0].filename}`;
      }
    }

    // Filter out fields that shouldn't be updated or cause Prisma errors
    const current = await prisma.globalSettings.findFirst();
    const settings = await prisma.globalSettings.update({
      where: { id: current?.id || 1 },
      data: {
        siteName: data.siteName,
        logoUrl: data.logoUrl,
        faviconUrl: data.faviconUrl,
        primaryColor: data.primaryColor,
        secondaryColor: data.secondaryColor,
        accentColor: data.accentColor,
        heroTitle: data.heroTitle,
        heroSubtitle: data.heroSubtitle,
        heroPrimaryCTA: data.heroPrimaryCTA,
        heroSecondaryCTA: data.heroSecondaryCTA,
        aboutMission: data.aboutMission,
        aboutMarketPosition: data.aboutMarketPosition,
        contactPhone: data.contactPhone,
        contactEmail: data.contactEmail,
        contactAddress: data.contactAddress,
        tollFree: data.tollFree,
        whatsappNumber: data.whatsappNumber,
        adminLogoUrl: data.adminLogoUrl,
        heroImageUrl: data.heroImageUrl,
        homeCtaImageUrl: data.homeCtaImageUrl,
        aboutPromoImageUrl: data.aboutPromoImageUrl,
        taxRate: data.taxRate !== undefined ? parseFloat(data.taxRate) : undefined,
      },
    });
    res.json(settings);
  } catch (error: any) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: error.message });
  }
};
