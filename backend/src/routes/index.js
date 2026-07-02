import express from 'express';
import { register, login } from '../controllers/authController.js';
import { createCheckoutSession, webhook, getDonationHistory } from '../controllers/donationController.js';
import { createAlert, listAlerts, verifyAlert } from '../controllers/alertController.js';
import { onboard, submitReport, checkStatus } from '../controllers/organizationController.js';
import { getTopDonors, getTopOrgs } from '../controllers/rankingController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Auth
router.post('/auth/register', register);
router.post('/auth/login', login);

// Donations
router.post('/donations/checkout', authenticateJWT, createCheckoutSession);
router.get('/donations/history', authenticateJWT, getDonationHistory);
// Webhook should ideally not have express.json() applied before it, but we handle it in server setup usually.
router.post('/donations/webhook', express.raw({ type: 'application/json' }), webhook);

// Alerts
router.post('/alerts', authenticateJWT, requireRole(['ADMIN', 'RANGER']), createAlert);
router.get('/alerts', listAlerts);
router.patch('/alerts/:id/verify', authenticateJWT, requireRole(['ADMIN', 'RANGER']), verifyAlert);

// Organizations
router.post('/organizations/onboard', authenticateJWT, requireRole(['ORG']), onboard);
router.post('/organizations/reports', authenticateJWT, requireRole(['ORG']), submitReport);
router.get('/organizations/status', authenticateJWT, requireRole(['ORG']), checkStatus);

// Rankings
router.get('/rankings/donors', getTopDonors);
router.get('/rankings/organizations', getTopOrgs);

export default router;
