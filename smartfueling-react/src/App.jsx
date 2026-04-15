import { useState } from 'react';
import WelcomeAndAuth from './components/WelcomeAndAuth';
import VehicleRegistration from './components/VehicleRegistration';
import ActiveFuelingDashboard from './components/ActiveFuelingDashboard';
import SummaryAndReceipt from './components/SummaryAndReceipt';

const PAGES = {
  WELCOME: 'welcome',
  VEHICLE: 'vehicle',
  FUELING: 'fueling',
  SUMMARY: 'summary'
};

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.WELCOME);
  const [fuelingData, setFuelingData] = useState({ litersDispensed: 0 });

  const handleAuthenticate = () => {
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleStartFueling = () => {
    setCurrentPage(PAGES.FUELING);
  };

  const handleStopFueling = () => {
    setFuelingData({ litersDispensed: 42.85 });
    setCurrentPage(PAGES.SUMMARY);
  };

  const handleCancelFueling = () => {
    setCurrentPage(PAGES.VEHICLE);
  };

  const handleDone = () => {
    setCurrentPage(PAGES.WELCOME);
    setFuelingData({ litersDispensed: 0 });
  };

  const handlePrint = () => {
    console.log('Printing receipt...');
  };

  const renderPage = () => {
    switch (currentPage) {
      case PAGES.WELCOME:
        return <WelcomeAndAuth onAuthenticate={handleAuthenticate} />;
      case PAGES.VEHICLE:
        return <VehicleRegistration onStartFueling={handleStartFueling} />;
      case PAGES.FUELING:
        return <ActiveFuelingDashboard onStopFueling={handleStopFueling} onCancel={handleCancelFueling} />;
      case PAGES.SUMMARY:
        return <SummaryAndReceipt fuelingData={fuelingData} onDone={handleDone} onPrint={handlePrint} />;
      default:
        return <WelcomeAndAuth onAuthenticate={handleAuthenticate} />;
    }
  };

  return (
    <div className="dark">
      {renderPage()}
    </div>
  );
}

export default App;
