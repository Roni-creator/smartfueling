export const authenticateUser = (method) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.1;
      if (success) {
        resolve({
          id: 'user-001',
          name: 'John Doe',
          method: method,
          timestamp: new Date().toISOString()
        });
      } else {
        reject(new Error('Authentication failed. Please try again.'));
      }
    }, 1500);
  });
};

export const validateSession = (user) => {
  return user && user.id ? true : false;
};

export const logoutUser = () => {
  return Promise.resolve(true);
};

export const getAuthMethods = () => {
  return [
    { id: 'card', name: 'Insert/Tap Card', icon: 'contactless', description: 'Support for EMV, NFC & RFID' },
    { id: 'pin', name: 'Enter PIN', icon: 'dialpad', description: 'Manual identification entry' },
    { id: 'biometric', name: 'Use Biometrics', icon: 'fingerprint', description: 'Facial scan or fingerprint' }
  ];
};