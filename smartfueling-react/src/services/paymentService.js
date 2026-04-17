export const processPayment = (amount, method = 'card') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.1;
      if (success) {
        resolve({
          transactionId: `txn-${Date.now()}`,
          amount: amount,
          method: method,
          status: 'approved',
          timestamp: new Date().toISOString(),
          lastFour: '8829'
        });
      } else {
        reject(new Error('Payment processing failed. Please try again or use a different payment method.'));
      }
    }, 3000);
  });
};

export const validatePaymentMethod = (method) => {
  const validMethods = ['card', 'pin', 'biometric', 'wallet'];
  return validMethods.includes(method);
};

export const getPaymentMethods = () => {
  return [
    { id: 'card', name: 'Credit/Debit Card', icon: 'credit_card', isDefault: true },
    { id: 'wallet', name: 'Digital Wallet', icon: 'account_balance_wallet', isDefault: false },
    { id: 'account', name: 'Account Charge', icon: 'business', isDefault: false }
  ];
};

export const calculateProcessingFee = (amount) => {
  return parseFloat((amount * 0.029 + 0.30).toFixed(2));
};

export const getPaymentStatus = (transactionId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        transactionId: transactionId,
        status: 'completed',
        verified: true
      });
    }, 500);
  });
};