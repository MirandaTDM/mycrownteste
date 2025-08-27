import React, { useState, useEffect } from 'react';
import { Crown, AlertTriangle, Clock, CheckCircle, Lock, ArrowRight } from 'lucide-react';

const Etapa6Ativacao: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutos em segundos
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsExpired(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleActivate = () => {
    // Redirecionar para o checkout
    window.open('https://pay.kirvano.com/3bff3429-b203-4182-9126-c9be4763f539?aff=90488581-f318-4e61-8e28-244386c8fbe2', '_blank');
  };

  if (isExpired) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-red-500 text-white p-6 rounded-2xl">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Oferta Expirada</h1>
            <p className="mb-4">Infelizmente o tempo limite foi atingido.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-white text-red-500 px-6 py-3 rounded-xl font-bold"
            >
              Tentar Novamente
            </button>
          </div>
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

        {/* Alerta Principal */}
        <div className="bg-red-500/20 border border-red-500 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="text-red-500 w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-white text-center mb-4">
            CADASTRO INATIVO
          </h1>
        </div>

        {/* Contador Regressivo */}
        <div className="bg-gray-900 border border-yellow-500 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-center mb-3">
            <Clock className="text-yellow-500 w-6 h-6 mr-2" />
            <span className="text-white font-medium">Oportunidade disponível por mais:</span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-500 mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-500 to-red-500 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${(timeLeft / (15 * 60)) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Notificação */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-6 border border-purple-500/20">
          <div className="space-y-4 text-gray-300">
            <p>
              <strong className="text-white">Percebemos que seu cadastro não consta como ATIVO em nosso sistema.</strong>
            </p>
            <p>
              Portanto, para realizar saques e conversar com as coroas, você precisa ativar seu cadastro. 
              O processo é imediato e leva menos de 2 minutos.
            </p>
          </div>
        </div>

        {/* Lista de Benefícios */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-6 border border-purple-500/20">
          <h3 className="text-white font-bold text-lg mb-4">Ao ativar seu cadastro você terá:</h3>
          <div className="space-y-3">
            {[
              'ATIVE seu cadastro na plataforma',
              'Tenha acesso a TODAS as coroas disponíveis',
              'Comece a receber pagamentos IMEDIATAMENTE'
            ].map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" />
                <span className="text-white font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Principal */}
        <button
          onClick={handleActivate}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-6 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] mb-4 text-lg shadow-lg animate-pulse"
        >
          <div className="flex items-center justify-center space-x-2">
            <span>ATIVAR MEU CADASTRO AGORA POR R$19,90</span>
            <ArrowRight className="w-6 h-6" />
          </div>
        </button>

        {/* Garantia */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm">
            <Lock className="w-4 h-4" />
            <span>Ativação segura e rápida via PerfectPay</span>
          </div>
        </div>

        {/* Urgência adicional */}
        <div className="mt-6 bg-yellow-500/20 border border-yellow-500 rounded-xl p-4">
          <p className="text-yellow-400 text-center text-sm font-medium">
            ⚡ ÚLTIMAS VAGAS DISPONÍVEIS - Apenas {Math.floor(timeLeft / 60)} minutos restantes!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Etapa6Ativacao;