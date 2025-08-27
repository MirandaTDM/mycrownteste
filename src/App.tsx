import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Etapa1Captura from './components/Etapa1Captura';
import Etapa2Perfil from './components/Etapa2Perfil';
import Etapa3Simulador from './components/Etapa3Simulador';
import Etapa4Chat from './components/Etapa4Chat';
import Etapa5Analise from './components/Etapa5Analise';
import Etapa6Ativacao from './components/Etapa6Ativacao';

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const savedStep = localStorage.getItem('currentStep');
    if (savedStep) {
      setCurrentStep(parseInt(savedStep));
    }
  }, []);

  const updateStep = (step: number) => {
    setCurrentStep(step);
    localStorage.setItem('currentStep', step.toString());
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
        <Routes>
          <Route path="/" element={<Navigate to="/etapa1" replace />} />
          <Route 
            path="/etapa1" 
            element={<Etapa1Captura onNext={() => updateStep(2)} />} 
          />
          <Route 
            path="/etapa2" 
            element={<Etapa2Perfil onNext={() => updateStep(3)} />} 
          />
          <Route 
            path="/etapa3" 
            element={<Etapa3Simulador onNext={() => updateStep(4)} />} 
          />
          <Route 
            path="/etapa4" 
            element={<Etapa4Chat onNext={() => updateStep(5)} />} 
          />
          <Route 
            path="/etapa5" 
            element={<Etapa5Analise onNext={() => updateStep(6)} />} 
          />
          <Route 
            path="/etapa6" 
            element={<Etapa6Ativacao />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;