import pkg from '../generated/client/index.js';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export const onboard = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name } = req.body;
    
    const existingOrg = await prisma.organization.findUnique({ where: { userId } });
    if (existingOrg) {
      return res.status(400).json({ message: 'User already has an organization profile' });
    }

    const org = await prisma.organization.create({
      data: {
        userId,
        name,
        status: 'APPROVED', // Assuming auto-approval for prototype
        lastReportDate: new Date()
      }
    });

    res.status(201).json(org);
  } catch (error) {
    console.error('Onboard error:', error);
    res.status(500).json({ message: 'Error creating organization' });
  }
};

export const submitReport = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { month, year, content } = req.body;
    
    const org = await prisma.organization.findUnique({ where: { userId } });
    if (!org) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    const report = await prisma.report.create({
      data: {
        orgId: org.id,
        month,
        year,
        content
      }
    });

    // Update last report date and clear grace period if applicable
    await prisma.organization.update({
      where: { id: org.id },
      data: { 
        lastReportDate: new Date(),
        gracePeriodEndsAt: null,
        status: 'APPROVED' // Reset status if it was suspended
      }
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: 'Error submitting report' });
  }
};

export const checkStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const org = await prisma.organization.findUnique({ where: { userId } });
    
    if (!org) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    const now = new Date();
    const lastReport = org.lastReportDate ? new Date(org.lastReportDate) : null;
    
    let isGracePeriod = false;
    let daysRemaining = 0;

    if (lastReport) {
      const daysSinceReport = Math.floor((now - lastReport) / (1000 * 60 * 60 * 24));
      
      // Assume reports are due every 30 days
      if (daysSinceReport > 30) {
        if (!org.gracePeriodEndsAt) {
          // Enter grace period
          const graceEnd = new Date();
          graceEnd.setDate(graceEnd.getDate() + 15);
          
          await prisma.organization.update({
            where: { id: org.id },
            data: { gracePeriodEndsAt: graceEnd }
          });
          
          isGracePeriod = true;
          daysRemaining = 15;
        } else {
          // Already in grace period
          const graceEnd = new Date(org.gracePeriodEndsAt);
          if (now > graceEnd) {
            // Grace period expired, suspend
            if (org.status !== 'SUSPENDED') {
              await prisma.organization.update({
                where: { id: org.id },
                data: { status: 'SUSPENDED' }
              });
            }
          } else {
            isGracePeriod = true;
            daysRemaining = Math.max(0, Math.ceil((graceEnd - now) / (1000 * 60 * 60 * 24)));
          }
        }
      }
    }

    res.json({
      status: org.status,
      lastReportDate: org.lastReportDate,
      isGracePeriod,
      daysRemaining
    });
  } catch (error) {
    res.status(500).json({ message: 'Error checking status' });
  }
};


