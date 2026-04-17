import { useError } from '../../context/ErrorContext';

export default function ErrorDisplay() {
  const { error, clearError } = useError();

  if (!error) return null;

  const getIcon = () => {
    switch (error.type) {
      case 'auth':
        return 'lock';
      case 'payment':
        return 'credit_card';
      case 'fueling':
        return 'local_gas_station';
      default:
        return 'error';
    }
  };

  const getTitle = () => {
    switch (error.type) {
      case 'auth':
        return 'Authentication Failed';
      case 'payment':
        return 'Payment Error';
      case 'fueling':
        return 'Fueling System Error';
      default:
        return 'System Error';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-surface-container-high rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-outline-variant">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-4xl text-error" style={{fontVariationSettings: "'FILL' 1"}}>
              {getIcon()}
            </span>
          </div>
          <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">{getTitle()}</h2>
          <p className="font-body text-on-surface-variant mb-6">{error.message}</p>
          <button 
            onClick={clearError}
            className="w-full py-3 bg-primary text-on-primary font-bold rounded-xl hover:bg-primary/90 transition-colors"
          >
            TRY AGAIN
          </button>
        </div>
      </div>
    </div>
  );
}