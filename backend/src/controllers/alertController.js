import pkg from '../generated/client/index.js';
const { PrismaClient } = pkg;
import { getIo } from '../sockets/index.js';

const prisma = new PrismaClient();

export const createAlert = async (req, res) => {
  try {
    const { type, lat, lng, severity = 1 } = req.body;
    
    const alert = await prisma.alert.create({
      data: {
        type,
        lat,
        lng,
        severity,
        status: 'UNVERIFIED'
      }
    });

    // Broadcast new alert via Socket.IO
    const io = getIo();
    if (io) {
      io.emit('new_alert', alert);
    }

    res.status(201).json(alert);
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({ message: 'Error creating alert' });
  }
};

export const listAlerts = async (req, res) => {
  try {
    const alerts = await prisma.alert.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching alerts' });
  }
};

export const verifyAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // VERIFIED or FALSE_ALARM
    
    if (!['VERIFIED', 'FALSE_ALARM'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const updatedAlert = await prisma.alert.update({
      where: { id },
      data: { status }
    });

    res.json(updatedAlert);
  } catch (error) {
    res.status(500).json({ message: 'Error verifying alert' });
  }
};


