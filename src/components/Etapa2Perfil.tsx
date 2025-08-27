import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Upload, Camera } from 'lucide-react';

interface Etapa2PerfilProps {
  onNext: () => void;
}

const Etapa2Perfil: React.FC<Etapa2PerfilProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const [descricao, setDescricao] = useState('');
  const [fotos, setFotos] = useState<string[]>(['', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileUpload = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newFotos = [...fotos];
        newFotos[index] = e.target?.result as string;
        setFotos(newFotos);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!descricao.trim()) {
      return;
    }

    setIsSubmitting(true);
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    localStorage.setItem('userData', JSON.stringify({
      ...userData,
      descricao,
      fotos: fotos.filter(foto => foto !== '')
    }));
    
    setTimeout(() => {
      onNext();
      navigate('/etapa3');
    }, 1000);
  };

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
          
          <div className="bg-purple-600 text-white text-sm px-4 py-2 rounded-full inline-flex items-center mb-4">
            <span className="w-6 h-6 bg-white text-purple-600 rounded-full flex items-center justify-center text-xs font-bold mr-2">$</span>
            APP OFICIAL
            <span className="bg-purple-800 text-xs px-2 py-1 rounded-full ml-2">VIP</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-purple-500/20">
          <h1 className="text-2xl font-bold text-white mb-2 text-center">
            Ótimo! Agora, crie seu perfil atraente.
          </h1>
          
          <p className="text-gray-300 text-center mb-6 text-sm">
            Um bom perfil aumenta suas chances em 300%.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Descrição */}
            <div>
              <label className="block text-white font-medium mb-2">
                Escreva uma breve descrição sobre você:
              </label>
              <textarea
                placeholder="Ex: Sou um cara divertido, gosto de viajar e procuro uma mulher inteligente para boas conversas..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300 resize-none h-24"
                required
              />
            </div>

            {/* Upload de Fotos */}
            <div>
              <label className="block text-white font-medium mb-3">
                Adicione suas melhores fotos (Opcional):
              </label>
              <div className="grid grid-cols-3 gap-3">
                {fotos.map((foto, index) => (
                  <div key={index} className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(index, e)}
                      className="hidden"
                      id={`foto-${index}`}
                    />
                    <label
                      htmlFor={`foto-${index}`}
                      className="block w-full h-24 bg-gray-800 border-2 border-dashed border-purple-500 rounded-xl cursor-pointer hover:bg-gray-700 transition-colors duration-300 flex items-center justify-center"
                    >
                      {foto ? (
                        <img
                          src={foto}
                          alt={`Foto ${index + 1}`}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <div className="text-center">
                          <Camera className="text-purple-400 w-6 h-6 mx-auto mb-1" />
                          <span className="text-purple-400 text-xs">Foto {index + 1}</span>
                        </div>
                      )}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !descricao.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'ENTRANDO...' : 'ENTRAR NO APLICATIVO'}
            </button>
          </form>

          {/* Selo de Confiança */}
          <div className="mt-6 flex items-center justify-center">
            <div className="flex items-center space-x-2 text-gray-300 text-sm">
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span>Dados 100% protegidos e confidenciais</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Etapa2Perfil;