import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, X, Heart, CheckCircle } from 'lucide-react';

interface Etapa3SimuladorProps {
  onNext: () => void;
}

interface Perfil {
  id: number;
  nome: string;
  idade: number;
  cidade: string;
  foto: string;
  verificado: boolean;
  vip: boolean;
  online?: boolean;
}

const perfis: Perfil[] = [
  {
    id: 1,
    nome: 'Márcia Galvão',
    idade: 55,
    cidade: 'São Paulo - SP',
    foto: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    verificado: true,
    vip: true
  },
  {
    id: 2,
    nome: 'Cristina Mello',
    idade: 49,
    cidade: 'Rio de Janeiro - RJ',
    foto: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    verificado: true,
    vip: true,
    online: true
  },
  {
    id: 3,
    nome: 'Fernanda Lima',
    idade: 52,
    cidade: 'Belo Horizonte - MG',
    foto: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    verificado: true,
    vip: true
  },
  {
    id: 4,
    nome: 'Juliana Paes',
    idade: 48,
    cidade: 'Brasília - DF',
    foto: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
    verificado: true,
    vip: true
  }
];

const Etapa3Simulador: React.FC<Etapa3SimuladorProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<Perfil | null>(null);

  const currentProfile = perfis[currentIndex];

  const handleAction = (action: 'skip' | 'like') => {
    if (isAnimating) return;

    setIsAnimating(true);

    if (action === 'like') {
      // Salvar perfil escolhido
      localStorage.setItem('matchedProfile', JSON.stringify(currentProfile));
      setMatchedProfile(currentProfile);
      
      // Mostrar animação de match
      setTimeout(() => {
        setShowMatch(true);
        // Som de match (simulado)
        console.log('🔊 Match sound!');
      }, 500);

      // Redirecionar após animação
      setTimeout(() => {
        onNext();
        navigate('/etapa4');
      }, 3000);
    } else {
      // Som de skip (simulado)
      console.log('🔊 Swoosh sound!');
      
      setTimeout(() => {
        if (currentIndex < perfis.length - 1) {
          setCurrentIndex(currentIndex + 1);
        }
        setIsAnimating(false);
      }, 500);
    }
  };

  if (showMatch) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 flex items-center justify-center p-4">
        <div className="text-center animate-bounce">
          <div className="text-8xl mb-4 animate-pulse">💖</div>
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4 animate-pulse">
            MATCH!
          </h1>
          <p className="text-white text-xl">
            Você e {matchedProfile?.nome} se curtiram!
          </p>
        </div>
      </div>
    );
  }

  if (currentIndex >= perfis.length) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Não há mais perfis disponíveis</p>
          <button
            onClick={() => {
              onNext();
              navigate('/etapa4');
            }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            Continuar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center mb-4">
            <Crown className="text-yellow-400 w-8 h-8 mr-2" />
            <span className="text-white font-bold text-xl">Coroas Ricas</span>
            <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full ml-2">
              Verificado
            </div>
          </div>
        </div>

        {/* Card do Perfil */}
        <div className="relative">
          <div className={`bg-gray-900 rounded-2xl overflow-hidden border border-purple-500/20 transition-all duration-500 ${
            isAnimating ? 'transform scale-95 opacity-50' : ''
          }`}>
            {/* Foto */}
            <div className="relative h-96">
              <img
                src={currentProfile.foto}
                alt={currentProfile.nome}
                className="w-full h-full object-cover"
              />
              
              {/* Status Online */}
              {currentProfile.online && (
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                  Online agora
                </div>
              )}

              {/* Selos */}
              <div className="absolute top-4 left-4 flex space-x-2">
                {currentProfile.verificado && (
                  <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verificado
                  </div>
                )}
                {currentProfile.vip && (
                  <div className="bg-yellow-500 text-black text-xs px-2 py-1 rounded-full font-bold">
                    VIP
                  </div>
                )}
              </div>
            </div>

            {/* Informações */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentProfile.nome}
              </h2>
              <p className="text-gray-300 mb-4">
                {currentProfile.idade} anos
              </p>
              <p className="text-gray-400 text-sm flex items-center">
                📍 {currentProfile.cidade}
              </p>
            </div>
          </div>

          {/* Pergunta */}
          <div className="text-center mt-6 mb-6">
            <h3 className="text-white text-xl font-bold">
              Você topa conversar com ela?
            </h3>
          </div>

          {/* Botões de Ação */}
          <div className="flex justify-center space-x-6">
            <button
              onClick={() => handleAction('skip')}
              disabled={isAnimating}
              className="bg-gray-600 hover:bg-gray-700 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 disabled:opacity-50"
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              onClick={() => handleAction('like')}
              disabled={isAnimating}
              className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 disabled:opacity-50"
            >
              <Heart className="w-8 h-8" />
            </button>
          </div>

          <div className="text-center mt-4">
            <div className="flex justify-center space-x-2">
              <span className="text-gray-400 text-sm">Pular</span>
              <span className="text-gray-400 text-sm">•</span>
              <span className="text-green-400 text-sm">Quero!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Etapa3Simulador;