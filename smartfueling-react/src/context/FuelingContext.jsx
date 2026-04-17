import { createContext, useState, useContext } from 'react';

const FuelingContext = createContext(null);

export function FuelingProvider({ children }) {
  const [currentSession, setCurrentSession] = useState(null);
  const [litres, setLitres] = useState(0);
  const [cost, setCost] = useState(0);
  const [pumpStatus, setPumpStatus] = useState('idle');
  const [transactionHistory, setTransactionHistory] = useState([
    { id: 1, date: '2024-10-15', liters: 42.50, totalCost: 83.51 },
    { id: 2, date: '2024-10-10', liters: 38.20, totalCost: 75.06 },
    { id: 3, date: '2024-10-05', liters: 45.00, totalCost: 88.43 },
    { id: 4, date: '2024-09-28', liters: 35.75, totalCost: 70.24 },
    { id: 5, date: '2024-09-20', liters: 50.00, totalCost: 98.25 },
  ]);

  const addTransaction = (transaction) => {
    setTransactionHistory(prev => [transaction, ...prev]);
  };

  return (
    <FuelingContext.Provider value={{ currentSession, litres, cost, pumpStatus, transactionHistory, addTransaction, setCurrentSession, setLitres, setCost, setPumpStatus }}>
      {children}
    </FuelingContext.Provider>
  );
}

export function useFueling() {
  return useContext(FuelingContext);
}