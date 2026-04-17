export const TAX_RATE = 0.08;

export const calculateTax = (amount) => {
  return parseFloat((amount * TAX_RATE).toFixed(2));
};

export const calculateTotalWithTax = (amount) => {
  const tax = calculateTax(amount);
  return parseFloat((amount + tax).toFixed(2));
};

export const calculateTaxBreakdown = (liters, pricePerLiter) => {
  const subtotal = parseFloat((liters * pricePerLiter).toFixed(2));
  const tax = calculateTax(subtotal);
  const total = parseFloat((subtotal + tax).toFixed(2));
  
  return {
    subtotal,
    taxRate: TAX_RATE,
    tax,
    total
  };
};

export const getTaxSummary = (transactions) => {
  const totalRevenue = transactions.reduce((sum, t) => sum + t.totalCost, 0);
  const totalTax = calculateTax(totalRevenue);
  const totalLiters = transactions.reduce((sum, t) => sum + t.liters, 0);
  
  return {
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    totalTax: parseFloat(totalTax.toFixed(2)),
    totalLiters: parseFloat(totalLiters.toFixed(2)),
    transactionCount: transactions.length,
    averageTaxPerTransaction: parseFloat((totalTax / transactions.length).toFixed(2))
  };
};

export const getTaxRates = () => {
  return [
    { state: 'Federal', rate: 0.08, type: 'Fuel Tax' },
    { state: 'Local', rate: 0.02, type: 'State Tax' },
    { state: 'Environmental', rate: 0.01, type: 'Green Tax' }
  ];
};

export const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const formatTaxReport = (transactions, startDate, endDate) => {
  const summary = getTaxSummary(transactions);
  return {
    period: { startDate, endDate },
    ...summary,
    generatedAt: new Date().toISOString()
  };
};