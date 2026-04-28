import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const settings = await prisma.globalSettings.upsert({
    where: { id: 1 },
    update: {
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
      whatsappNumber: "9800000000"
    },
    create: {
      id: 1,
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
      whatsappNumber: "9800000000"
    },
  });

  console.log('Global settings seeded:', settings);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
