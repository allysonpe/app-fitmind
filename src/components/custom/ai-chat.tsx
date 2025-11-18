'use client';

import { useState, useRef, useEffect } from 'react';
import { AIMessage } from '@/lib/types';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { aiResponses } from '@/lib/workout-data';

export default function AIChat() {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: aiResponses.greeting,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('motivat') || lowerMessage.includes('cansad') || lowerMessage.includes('desistir')) {
      return aiResponses.motivation[Math.floor(Math.random() * aiResponses.motivation.length)];
    }

    if (lowerMessage.includes('dica') || lowerMessage.includes('conselho') || lowerMessage.includes('ajuda')) {
      return aiResponses.tips[Math.floor(Math.random() * aiResponses.tips.length)];
    }

    if (lowerMessage.includes('dieta') || lowerMessage.includes('comida') || lowerMessage.includes('comer') || lowerMessage.includes('alimenta')) {
      return "🥗 A nutrição representa 70% dos seus resultados! Foque em alimentos integrais, proteínas magras e carboidratos complexos. Posso te ajudar a criar um plano alimentar personalizado. Qual é seu objetivo?";
    }

    if (lowerMessage.includes('treino') || lowerMessage.includes('treinar') || lowerMessage.includes('exercício')) {
      return "💪 Ótima pergunta! Criei treinos personalizados para você baseados nos seus objetivos. Confira seu dashboard para a sessão de hoje. Lembre-se: consistência vence intensidade!";
    }

    if (lowerMessage.includes('descanso') || lowerMessage.includes('recupera') || lowerMessage.includes('dor')) {
      return "😌 A recuperação é tão importante quanto o treino! Certifique-se de dormir 7-9 horas, manter-se hidratado e tirar dias de descanso. Seus músculos crescem durante o repouso, não durante os treinos!";
    }

    if (lowerMessage.includes('peso') || lowerMessage.includes('emagrecer') || lowerMessage.includes('perder')) {
      return "🔥 Para perder peso de forma saudável, combine déficit calórico moderado (300-500 cal) com treino de força e cardio. Não corte calorias drasticamente! Seu metabolismo precisa de combustível. Vamos juntos nessa jornada!";
    }

    if (lowerMessage.includes('massa') || lowerMessage.includes('músculo') || lowerMessage.includes('hipertrofia')) {
      return "💪 Para ganhar massa muscular: 1) Superávit calórico de 300-500 cal, 2) Proteína 1.6-2.2g/kg, 3) Treino progressivo, 4) Sono de qualidade. Paciência e consistência são fundamentais!";
    }

    return "Estou aqui para te ajudar a alcançar seus objetivos fitness! Me pergunte sobre treinos, nutrição, motivação ou qualquer dúvida relacionada a fitness. Vamos ficar mais fortes juntos! 💪";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(input),
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 flex flex-col h-[600px]">
      {/* Header */}
      <div className="p-4 border-b border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-white flex items-center gap-2">
              FitMind AI Coach
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </h3>
            <p className="text-xs text-gray-400">Sempre aqui para te ajudar</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`p-2 rounded-full ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-cyan-500 to-blue-600'
                  : 'bg-gray-800'
              }`}
            >
              {message.role === 'user' ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-cyan-400" />
              )}
            </div>
            <div
              className={`max-w-[70%] p-3 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                  : 'bg-gray-800 text-gray-100'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
              <p className="text-xs opacity-60 mt-1" suppressHydrationWarning>
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="p-2 rounded-full bg-gray-800">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="bg-gray-800 p-3 rounded-2xl">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-cyan-500/30 bg-gray-900/50">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Pergunte qualquer coisa sobre fitness..."
            className="flex-1 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-cyan-500"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
