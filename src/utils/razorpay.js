/**
 * Utility to handle Razorpay checkout
 * Note: In a real production app, you would:
 * 1. Create an order on your backend (using Razorpay Node SDK)
 * 2. Get the order_id
 * 3. Pass it to this function
 * 
 * For this MVP, we will use the Razorpay "Simple Integration" (standard checkout)
 * for demonstration purposes.
 */

export const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initializePayment = async ({ 
  amount, 
  name = "Dealora CRM", 
  description = "Pro Plan Subscription",
  onSuccess,
  onCancel 
}) => {
  const res = await loadRazorpay();

  if (!res) {
    alert("Razorpay SDK failed to load. Are you online?");
    return;
  }

  const options = {
    key: "rzp_test_dummykey", // Replace with your actual Key ID from Razorpay Dashboard
    amount: amount * 100, // Amount is in currency subunits (e.g., paise for INR)
    currency: "INR",
    name,
    description,
    image: "/logo.png",
    handler: function (response) {
      // payment_id: response.razorpay_payment_id
      // order_id: response.razorpay_order_id
      // signature: response.razorpay_signature
      console.log("Payment Successful:", response);
      if (onSuccess) onSuccess(response);
    },
    prefill: {
      name: "",
      email: "",
      contact: "",
    },
    notes: {
      address: "Dealora Corporate Office",
    },
    theme: {
      color: "#3b82f6",
    },
    modal: {
      ondismiss: function() {
        if (onCancel) onCancel();
      }
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
