import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Crown } from 'lucide-react';

interface Etapa1CapturaProps {
  onNext: () => void;
}

const Etapa1Captura: React.FC<Etapa1CapturaProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    email: ''
  });
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailBlur = () => {
    if (formData.email && !validateEmail(formData.email)) {
      setEmailError('Por favor, insira um e-mail válido');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.email || !validateEmail(formData.email)) {
      return;
    }

    setIsSubmitting(true);
    localStorage.setItem('userData', JSON.stringify(formData));
    
    setTimeout(() => {
      onNext();
      navigate('/etapa2');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 w-full max-w-md mx-auto rounded-2xl shadow-2xl border border-purple-500/20 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-center">
          <div className="flex items-center justify-center mb-3">
            <Crown className="text-yellow-400 w-8 h-8 mr-2" />
            <span className="text-white font-bold text-lg">Coroas Ricas</span>
            <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full ml-2">
              Verificado
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white mb-3 text-center leading-tight">
            ACESSO EXCLUSIVO:<br />
            Fale com Coroas Ricas Hoje
          </h1>
          
          <p className="text-gray-300 text-center mb-6 text-sm">
            Insira seus dados para entrar no chat online e encontrar sua parceira ideal.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Seu Nome Completo"
                value={formData.nome}
                onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300"
                required
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="seu.melhor@email.com"
                value={formData.email}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, email: e.target.value }));
                  setEmailError('');
                }}
                onBlur={handleEmailBlur}
                className={`w-full px-4 py-3 bg-gray-800 border rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all duration-300 ${
                  emailError 
                    ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' 
                    : 'border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500'
                }`}
                required
              />
              {emailError && (
                <p className="text-red-500 text-sm mt-2">{emailError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !formData.nome || !formData.email || emailError !== ''}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed animate-pulse"
            >
              {isSubmitting ? 'ACESSANDO...' : 'ACESSAR AGORA'}
            </button>
          </form>

          {/* Selo de Confiança */}
          <div className="mt-6 flex items-center justify-center">
            <div className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 flex items-center space-x-2">
              <Shield className="text-green-500 w-5 h-5" />
              <span className="text-gray-300 text-sm">
                Seus dados estão 100% protegidos e são confidenciais.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-800 p-4 text-center">
          <p className="text-gray-400 text-xs">
            Copyright © 2025 - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Etapa1Captura;