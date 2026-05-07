import prisma from '../config/prisma';

// --- Announcements ---
export const getAnnouncements = async () => {
  return await prisma.cMSAnnouncement.findMany({ where: { isDeleted: false } });
};
export const createAnnouncement = async (data: any) => {
  return await prisma.cMSAnnouncement.create({ data });
};
export const updateAnnouncement = async (id: number, data: any) => {
  return await prisma.cMSAnnouncement.update({ where: { id }, data });
};
export const deleteAnnouncement = async (id: number) => {
  return await prisma.cMSAnnouncement.update({ where: { id }, data: { isDeleted: true } });
};

export const bulkUpdateAnnouncements = async (texts: string[]) => {
  // Use a transaction to ensure atomicity
  return await prisma.$transaction(async (tx) => {
    await tx.cMSAnnouncement.deleteMany({});
    if (texts.length > 0) {
      await tx.cMSAnnouncement.createMany({
        data: texts.map(text => ({ text }))
      });
    }
    return await tx.cMSAnnouncement.findMany({ where: { isDeleted: false } });
  });
};

// --- Services ---
export const getServices = async () => {
  return await prisma.cMSService.findMany({ where: { isDeleted: false } });
};
export const createService = async (data: any) => {
  return await prisma.cMSService.create({ data });
};
export const updateService = async (id: number, data: any) => {
  return await prisma.cMSService.update({ where: { id }, data });
};
export const deleteService = async (id: number) => {
  return await prisma.cMSService.update({ where: { id }, data: { isDeleted: true } });
};

// --- Careers ---
export const getCareers = async () => {
  return await prisma.cMSCareer.findMany({ where: { isDeleted: false } });
};
export const createCareer = async (data: any) => {
  return await prisma.cMSCareer.create({ data });
};
export const updateCareer = async (id: number, data: any) => {
  return await prisma.cMSCareer.update({ where: { id }, data });
};
export const deleteCareer = async (id: number) => {
  return await prisma.cMSCareer.update({ where: { id }, data: { isDeleted: true } });
};

// --- Blogs ---
export const getBlogs = async () => {
  return await prisma.blogPost.findMany({ where: { isDeleted: false } });
};
export const createBlog = async (data: any) => {
  return await prisma.blogPost.create({ data });
};
export const updateBlog = async (id: number, data: any) => {
  return await prisma.blogPost.update({ where: { id }, data });
};
export const deleteBlog = async (id: number) => {
  return await prisma.blogPost.update({ where: { id }, data: { isDeleted: true } });
};

// --- FAQs ---
export const getFaqs = async () => {
  return await prisma.fAQ.findMany({ where: { isDeleted: false } });
};
export const createFaq = async (data: any) => {
  return await prisma.fAQ.create({ data });
};
export const updateFaq = async (id: number, data: any) => {
  return await prisma.fAQ.update({ where: { id }, data });
};
export const deleteFaq = async (id: number) => {
  return await prisma.fAQ.update({ where: { id }, data: { isDeleted: true } });
};

// --- Branches ---
export const getBranches = async () => {
  return await prisma.branch.findMany({ where: { isDeleted: false } });
};
export const createBranch = async (data: any) => {
  const { id, lat, lon, ...rest } = data;
  return await prisma.branch.create({
    data: {
      ...rest,
      lat: parseFloat(lat),
      lon: parseFloat(lon)
    }
  });
};
export const updateBranch = async (id: number, data: any) => {
  const { lat, lon, ...rest } = data;
  return await prisma.branch.update({
    where: { id },
    data: {
      ...rest,
      lat: lat !== undefined ? parseFloat(lat) : undefined,
      lon: lon !== undefined ? parseFloat(lon) : undefined
    }
  });
};
export const deleteBranch = async (id: number) => {
  return await prisma.branch.update({ where: { id }, data: { isDeleted: true } });
};

// --- Testimonials ---
export const getTestimonials = async () => {
  return await prisma.testimonial.findMany({ where: { isDeleted: false } });
};
export const createTestimonial = async (data: any) => {
  return await prisma.testimonial.create({ data });
};
export const updateTestimonial = async (id: number, data: any) => {
  return await prisma.testimonial.update({ where: { id }, data });
};
export const deleteTestimonial = async (id: number) => {
  return await prisma.testimonial.update({ where: { id }, data: { isDeleted: true } });
};
