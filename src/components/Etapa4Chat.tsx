import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, Send, ArrowLeft } from 'lucide-react';

interface Etapa4ChatProps {
  onNext: () => void;
}

interface Message {
  id: number;
  text: string;
  time: string;
  isUser: boolean;
  isImage?: boolean;
}

const Etapa4Chat: React.FC<Etapa4ChatProps> = ({ onNext }) => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [userMessage, setUserMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<any>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('matchedProfile') || '{}');
    setMatchedProfile(profile);
    
    // Iniciar sequência de chat
    startChatSequence(profile.nome || 'Cristina');
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo'
    });
  };

  const addMessage = (text: string, isUser: boolean = false, isImage: boolean = false) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      time: getCurrentTime(),
      isUser,
      isImage
    };
    
    setMessages(prev => [...prev, newMessage]);
  };

  const showTypingIndicator = (duration: number = 2000) => {
    setIsTyping(true);
    return new Promise(resolve => {
      setTimeout(() => {
        setIsTyping(false);
        resolve(true);
      }, duration);
    });
  };

  const startChatSequence = async (nome: string) => {
    // Primeira mensagem
    await showTypingIndicator(2000);
    addMessage('Oi gato, estou online agr 😉');
    
    // Segunda mensagem após 6 segundos
    setTimeout(async () => {
      await showTypingIndicator(2000);
      addMessage('Devido às regras da plataforma, para que o chat seja liberado, eu preciso enviar um pix de R$150... Espero que você não me deixe na mão');
      
      // Notificação do sistema
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }, 6000);
    
    // Terceira mensagem após mais 4 segundos
    setTimeout(async () => {
      await showTypingIndicator(1000);
      addMessage('O valor foi enviado agora');
      
      // Comprovante (simulado)
      setTimeout(() => {
        addMessage('https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=400', false, true);
      }, 1000);
    }, 12000);
  };

  const handleSendMessage = () => {
    if (!userMessage.trim()) return;
    
    addMessage(userMessage, true);
    setUserMessage('');
    
    // Mostrar aviso
    setTimeout(() => {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 5000);
    }, 500);
  };

  const handleContinue = () => {
    onNext();
    navigate('/etapa5');
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header Fixo */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/etapa3')} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 text-center">
            <p className="text-white font-bold text-sm">
              🔥 MATCH EXCLUSIVO: {matchedProfile?.nome || 'Cristina'} está ONLINE AGORA e escolheu você para conversar! 💬
            </p>
          </div>
        </div>
      </div>

      {/* Notificação Toast */}
      {showNotification && (
        <div className="fixed top-20 left-4 right-4 bg-green-500 text-white p-3 rounded-lg shadow-lg z-50 animate-slide-down">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-2">
              <span className="text-green-500 text-sm">✓</span>
            </div>
            <span className="font-medium">Sua parceira liberou o chat!</span>
          </div>
        </div>
      )}

      {/* Área de Mensagens */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.isUser
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-white'
              }`}
            >
              {message.isImage ? (
                <img
                  src={message.text}
                  alt="Comprovante"
                  className="w-full rounded-lg"
                />
              ) : (
                <p className="text-sm">{message.text}</p>
              )}
              <p className="text-xs opacity-70 mt-1">{message.time}</p>
            </div>
          </div>
        ))}
        
        {/* Indicador de digitação */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-700 text-white px-4 py-2 rounded-2xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <p className="text-xs opacity-70 mt-1">{matchedProfile?.nome || 'Cristina'} está digitando...</p>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Aviso de Bloqueio */}
      {showWarning && (
        <div className="mx-4 mb-2 bg-red-500 text-white p-3 rounded-lg">
          <p className="text-sm font-medium">
            ATENÇÃO: O chat será liberado somente após o cadastro da sua chave PIX na plataforma.
          </p>
        </div>
      )}

      {/* Input de Mensagem */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Digite sua mensagem..."
            className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full transition-colors duration-300"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* CTA Fixo */}
      <div className="p-4 bg-gray-900 border-t border-gray-700">
        <button
          onClick={handleContinue}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] animate-pulse"
        >
          CADASTRAR CHAVE PIX E SACAR R$150,00
        </button>
      </div>
    </div>
  );
};

export default Etapa4Chat;