import pkg from '../generated/client/index.js';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export const getTopDonors = async (req, res) => {
  try {
    const donors = await prisma.user.findMany({
      where: { role: 'DONOR' },
      include: {
        Donations: {
          where: { status: 'COMPLETED' }
        }
      }
    });

    const rankedDonors = donors.map(donor => {
      const totalDonated = donor.Donations.reduce((sum, d) => sum + d.amount, 0);
      return {
        id: donor.id,
        name: donor.name,
        totalDonated
      };
    }).sort((a, b) => b.totalDonated - a.totalDonated).slice(0, 10);

    res.json(rankedDonors);
  } catch (error) {
    console.error('Ranking error:', error);
    res.status(500).json({ message: 'Error fetching top donors' });
  }
};

export const getTopOrgs = async (req, res) => {
  try {
    const orgs = await prisma.organization.findMany({
      include: {
        _count: {
          select: { Reports: true }
        }
      }
    });

    const rankedOrgs = orgs.map(org => {
      return {
        id: org.id,
        name: org.name,
        reportCount: org._count.Reports,
        status: org.status
      };
    }).sort((a, b) => b.reportCount - a.reportCount).slice(0, 10);

    res.json(rankedOrgs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching top organizations' });
  }
};


