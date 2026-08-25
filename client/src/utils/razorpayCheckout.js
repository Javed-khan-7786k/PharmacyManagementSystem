import api from './api';

export async function payWithRazorpay({ amount, billId, paymentMode, buyer, onSuccess, onFailure }) {
  try {
    // 1. Create order on backend
    const { data } = await api.post('/payments/create-order', { amount, billId });

    // Fallback if Razorpay SDK isn't loaded or test mode fallback
    if (!window.Razorpay) {
      console.warn('Razorpay SDK not loaded, executing test mode settlement...');
      onSuccess(`pay_test_simulated_${Date.now()}`);
      return;
    }

    // 2. Open Razorpay Checkout popup
    const options = {
      key: data.key || 'rzp_test_lifecare123',
      amount: data.amount,
      currency: data.currency || 'INR',
      name: 'Life Care Medical Store',
      description: `Medicine Invoice Payment for ${buyer?.name || 'Walk-in Buyer'}`,
      order_id: data.orderId,
      // Restricts modal to selected payment mode
      method: paymentMode === 'upi' ? { upi: true, card: false, netbanking: false, wallet: false }
             : paymentMode === 'card' ? { upi: false, card: true, netbanking: false, wallet: false }
             : undefined,
      prefill: {
        name: buyer?.name || 'Walk-in Buyer',
        contact: buyer?.phone || '9876543210'
      },
      theme: { color: '#1E1B26' },
      handler: async function (response) {
        try {
          // 3. Verify payment signature on backend
          const verifyRes = await api.post('/payments/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            billId,
            paymentMode
          });

          if (verifyRes.data?.success) {
            onSuccess(response.razorpay_payment_id);
          } else {
            onFailure(verifyRes.data?.message || 'Payment verification failed');
          }
        } catch (vErr) {
          onFailure(vErr.message);
        }
      },
      modal: {
        ondismiss: () => onFailure('Payment popup closed by user')
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    onFailure(err.response?.data?.message || err.message || 'Payment processing error');
  }
}
