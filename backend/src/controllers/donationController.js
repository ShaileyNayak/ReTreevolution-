import Stripe from 'stripe';
import pkg from '../generated/client/index.js';
const { PrismaClient } = pkg;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');
const prisma = new PrismaClient();

export const createCheckoutSession = async (req, res) => {
  try {
    const { amount, currency = 'usd' } = req.body;
    const donorId = req.user.userId;

    // Create a pending donation record in DB
    const donation = await prisma.donation.create({
      data: {
        donorId,
        amount,
        currency,
        status: 'PENDING'
      }
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency,
          product_data: {
            name: 'ReTreevolution Donation',
            description: 'Support reforestation efforts'
          },
          unit_amount: amount * 100, // Stripe expects cents
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:5173/payment-cancelled`,
      client_reference_id: donation.id,
      metadata: {
        donationId: donation.id
      }
    });

    // Update donation with session ID
    await prisma.donation.update({
      where: { id: donation.id },
      data: { stripeSessionId: session.id }
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ message: 'Error creating checkout session' });
  }
};

export const webhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_placeholder';
  
  let event;
  
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const donationId = session.metadata.donationId;
    
    if (donationId) {
      // Mark donation as completed
      await prisma.donation.update({
        where: { id: donationId },
        data: { status: 'COMPLETED' }
      });
      console.log(`Donation ${donationId} completed successfully.`);
    }
  }

  res.json({ received: true });
};

export const getDonationHistory = async (req, res) => {
  try {
    const donorId = req.user.userId;
    const donations = await prisma.donation.findMany({
      where: { donorId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations' });
  }
};


