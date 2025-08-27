import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Loader2 } from 'lucide-react';

interface Etapa5AnaliseProps {
  onNext: () => void;
}

const Etapa5Analise: React.FC<Etapa5AnaliseProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    'Analisando seu perfil...',
    'Verificando compatibilidade...',
    'Conectando com as parceiras mais interessantes...',
    'Finalizando conexão segura...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onNext();
            navigate('/etapa6');
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onNext, navigate]);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    return () => clearInterval(stepInterval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Crown className="text-yellow-400 w-12 h-12 mr-3" />
            <span className="text-white font-bold text-2xl">Coroas Ricas</span>
          </div>
        </div>

        {/* Loading Animation */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-gray-700 rounded-full"></div>
            <div 
              className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"
              style={{
                background: `conic-gradient(from 0deg, #8B5CF6 ${progress * 3.6}deg, transparent ${progress * 3.6}deg)`
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-xl">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
            <div 
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Status Text */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`text-lg transition-all duration-500 ${
                index === currentStep
                  ? 'text-white font-semibold scale-105'
                  : index < currentStep
                  ? 'text-green-400'
                  : 'text-gray-500'
              }`}
            >
              {index < currentStep && '✓ '}
              {index === currentStep && <Loader2 className="inline w-5 h-5 mr-2 animate-spin" />}
              {step}
            </div>
          ))}
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-gray-400 text-sm">
          <p>Aguarde enquanto preparamos sua experiência premium...</p>
        </div>
      </div>
    </div>
  );
};

export default Etapa5Analise;