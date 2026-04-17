export const PRICE_PER_LITER = 1.965;
export const MAX_CAPACITY = 55;

export const startFuelingSession = (vehicleData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        sessionId: `session-${Date.now()}`,
        vehicle: vehicleData,
        startTime: new Date().toISOString(),
        status: 'active'
      });
    }, 500);
  });
};

export const calculateFuelCost = (liters) => {
  return parseFloat((liters * PRICE_PER_LITER).toFixed(2));
};

export const calculateProgress = (dispensed, maxCapacity = MAX_CAPACITY) => {
  return Math.min((dispensed / maxCapacity) * 100, 100);
};

export const stopFuelingSession = (sessionData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        sessionId: sessionData.sessionId,
        endTime: new Date().toISOString(),
        litersDispensed: sessionData.litersDispensed,
        totalCost: sessionData.totalCost,
        status: 'completed'
      });
    }, 300);
  });
};

export const getFuelTypes = () => {
  return [
    { id: 'regular', name: 'Regular', price: 1.85 },
    { id: 'premium', name: 'Premium 98', price: 2.10 },
    { id: 'diesel', name: 'Diesel', price: 1.95 },
    { id: 'electric', name: 'High-Density Ion', price: 1.965 }
  ];
};

export const simulateFlowRate = () => {
  return Math.floor(Math.random() * 60) + 40;
};