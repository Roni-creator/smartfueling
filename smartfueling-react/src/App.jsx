import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import RoleSelector from './components/auth/RoleSelector';
import WelcomeAndAuth from './components/auth/WelcomeAndAuth';
import VehicleRegistration from './components/fueling/VehicleRegistration';
import ActiveFuelingDashboard from './components/fueling/ActiveFuelingDashboard';
import PaymentProcessing from './components/fueling/PaymentProcessing';
import SummaryAndReceipt from './components/history/SummaryAndReceipt';
import ReceiptHistory from './components/history/ReceiptHistory';
import OperatorDashboard from './components/dashboard/OperatorDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import ErrorDisplay from './components/common/ErrorDisplay';

const PAGES = {
  ROLE_SELECT: 'role_select',
  WELCOME: 'welcome',
  VEHICLE: 'vehicle',
  FUELING: 'fueling',
  PAYMENT: 'payment',
  SUMMARY: 'summary',
  HISTORY: 'history'
};

function App() {
  const { role, setIsAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState(PAGES.ROLE_SELECT);
  const [fuelingData, setFuelingData] = useState({ litersDispensed: 0 });
  const [vehicleData, setVehicleData] = useState(null);

  const handleRoleSelect = (selectedRole) => {
    if (selectedRole === 'owner') {
      setCurrentPage(PAGES.WELCOME);
    } else if (selectedRole === 'operator') {
      setCurrentPage(PAGES.VEHICLE);
    } else if (selectedRole === 'admin') {
      setCurrentPage(PAGES.VEHICLE);
    }
  };

  const handleAuthenticate = () => {
    setIsAuthenticated(true);
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleStartFueling = (vehicle) => {
    setVehicleData(vehicle);
    setCurrentPage(PAGES.FUELING);
  };

  const handleStopFueling = (data) => {
    setFuelingData({ 
      litersDispensed: data.litersDispensed, 
      totalCost: data.totalCost,
      vehicle: data 
    });
    setCurrentPage(PAGES.PAYMENT);
  };

  const handlePaymentSuccess = () => {
    setCurrentPage(PAGES.SUMMARY);
  };

  const handlePaymentFailure = () => {
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleCancelFueling = () => {
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleDone = () => {
    setCurrentPage(PAGES.ROLE_SELECT);
    setFuelingData({ litersDispensed: 0 });
  };

  const handleShowHistory = () => {
    setCurrentPage(PAGES.HISTORY);
  };

  const handleBackFromHistory = () => {
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleLogout = () => {
    setCurrentPage(PAGES.ROLE_SELECT);
  };

  const handlePrint = () => {
    console.log('Printing receipt...');
  };

  const renderPage = () => {
    if (role === 'operator') {
      return <OperatorDashboard onLogout={handleLogout} />;
    }
    if (role === 'admin') {
      return <AdminDashboard onLogout={handleLogout} />;
    }

    switch (currentPage) {
      case PAGES.ROLE_SELECT:
        return <RoleSelector onComplete={handleRoleSelect} />;
      case PAGES.WELCOME:
        return <WelcomeAndAuth onAuthenticate={handleAuthenticate} />;
      case PAGES.VEHICLE:
        return <VehicleRegistration onStartFueling={handleStartFueling} onShowHistory={handleShowHistory} />;
      case PAGES.FUELING:
        return <ActiveFuelingDashboard vehicleData={vehicleData} onStopFueling={handleStopFueling} onCancel={handleCancelFueling} />;
      case PAGES.PAYMENT:
        return <PaymentProcessing fuelingData={fuelingData} onSuccess={handlePaymentSuccess} onFailure={handlePaymentFailure} />;
      case PAGES.SUMMARY:
        return <SummaryAndReceipt fuelingData={fuelingData} onDone={handleDone} onPrint={handlePrint} />;
      case PAGES.HISTORY:
        return <ReceiptHistory onBack={handleBackFromHistory} />;
      default:
        return <RoleSelector onComplete={handleRoleSelect} />;
    }
  };

  return (
    <div className="dark">
      {renderPage()}
      <ErrorDisplay />
    </div>
  );
}

export default App;