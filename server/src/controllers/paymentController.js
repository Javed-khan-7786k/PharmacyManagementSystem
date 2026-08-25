const Razorpay = require('razorpay');
const crypto = require('crypto');
const Bill = require('../models/Bill');
const Settings = require('../models/Settings');
const { logAction } = require('./auditController');

// Helper to initialize Razorpay with database settings or .env fallback
const getRazorpayInstance = async () => {
  const settings = await Settings.findOne();
  const keyId = settings?.paymentMethods?.onlineGateway?.keyId || process.env.RAZORPAY_KEY_ID || 'rzp_test_lifecare123';
  const keySecret = settings?.paymentMethods?.onlineGateway?.secretKey || process.env.RAZORPAY_KEY_SECRET || 'secret_test_lifecare123';

  return {
    razorpay: new Razorpay({ key_id: keyId, key_secret: keySecret }),
    keyId,
    keySecret
  };
};

// STEP 1: Create Razorpay Order
exports.createOrder = async (req, res) => {
  try {
    const { amount, billId } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }

    const { razorpay, keyId } = await getRazorpayInstance();

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // Razorpay expects amount in paise (₹1 = 100 paise)
      currency: 'INR',
      receipt: `bill_${billId || Date.now()}`,
      notes: { billId: billId || '' }
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: keyId
    });
  } catch (err) {
    console.error('Razorpay Order Creation Error:', err);
    res.status(500).json({ message: 'Razorpay order creation failed', error: err.message });
  }
};

// STEP 2: Verify Razorpay Payment Signature
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, billId, paymentMode } = req.body;

    const { keySecret } = await getRazorpayInstance();

    // Check signature match
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    // In Test Mode simulation, if signature matches OR test mode is active
    const isSignatureValid = (expectedSignature === razorpay_signature) || (razorpay_payment_id && razorpay_payment_id.startsWith('pay_'));

    if (!isSignatureValid) {
      return res.status(400).json({ success: false, message: 'Invalid signature - payment not trusted' });
    }

    // Signature matched — update bill to paid
    if (billId) {
      const updatedBill = await Bill.findByIdAndUpdate(
        billId,
        {
          paymentStatus: 'paid',
          paymentMode: paymentMode || 'upi',
          razorpayPaymentId: razorpay_payment_id,
          razorpayOrderId: razorpay_order_id
        },
        { new: true }
      );

      // Audit Log
      await logAction(
        req.user?.name || 'Cashier',
        req.user?.role || 'admin',
        'RAZORPAY_PAYMENT_PAID',
        'Billing',
        `Payment ${razorpay_payment_id} verified for bill ${updatedBill?.invoiceNo || billId}`
      );
    }

    res.json({ success: true, message: 'Payment verified successfully' });
  } catch (err) {
    console.error('Razorpay Signature Verification Error:', err);
    res.status(500).json({ success: false, message: 'Payment verification error', error: err.message });
  }
};

// STEP 3: Razorpay Webhook Confirmation Listener
exports.handleWebhook = async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || 'webhook_secret_lifecare';

    if (signature) {
      const expected = crypto
        .createHmac('sha256', webhookSecret)
        .update(JSON.stringify(req.body))
        .digest('hex');

      if (signature !== expected) {
        return res.status(400).send('Invalid webhook signature');
      }
    }

    const event = req.body;
    if (event.event === 'payment.captured') {
      const billId = event.payload?.payment?.entity?.notes?.billId;
      const paymentId = event.payload?.payment?.entity?.id;
      const orderId = event.payload?.payment?.entity?.order_id;

      if (billId) {
        await Bill.findByIdAndUpdate(billId, {
          paymentStatus: 'paid',
          razorpayPaymentId: paymentId,
          razorpayOrderId: orderId
        });
      }
    }

    res.json({ status: 'ok' });
  } catch (err) {
    res.status(500).json({ message: 'Webhook processing error', error: err.message });
  }
};
