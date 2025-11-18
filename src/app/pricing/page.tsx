'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Check, 
  Crown, 
  Zap, 
  Star,
  ArrowLeft,
  CreditCard,
  Shield
} from 'lucide-react';

export default function PricingPage() {
  const router = useRouter();
  const { user, updatePaymentStatus } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly' | 'yearly'>('quarterly');
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = [
    {
      id: 'monthly' as const,
      name: 'Mensal',
      price: 'R$ 49,90',
      period: '/mês',
      totalPrice: 'R$ 49,90',
      savings: null,
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Treinos personalizados ilimitados',
        'Planos nutricionais com IA',
        'Coach IA 24/7',
        'Vídeos 3D dos exercícios',
        'Rastreamento de progresso',
        'Suporte prioritário'
      ]
    },
    {
      id: 'quarterly' as const,
      name: 'Trimestral',
      price: 'R$ 39,90',
      period: '/mês',
      totalPrice: 'R$ 119,70 (3 meses)',
      savings: 'Economize 20%',
      icon: Star,
      color: 'from-cyan-500 to-blue-600',
      popular: true,
      features: [
        'Tudo do plano mensal',
        '20% de desconto',
        'Análises avançadas de progresso',
        'Planos de treino exclusivos',
        'Receitas personalizadas',
        'Acesso antecipado a novos recursos'
      ]
    },
    {
      id: 'yearly' as const,
      name: 'Anual',
      price: 'R$ 29,90',
      period: '/mês',
      totalPrice: 'R$ 358,80 (12 meses)',
      savings: 'Economize 40%',
      icon: Crown,
      color: 'from-yellow-500 to-orange-500',
      features: [
        'Tudo do plano trimestral',
        '40% de desconto',
        'Consultoria mensal com especialista',
        'Planos de treino VIP',
        'Grupo exclusivo de membros',
        'Garantia de satisfação 30 dias'
      ]
    }
  ];

  const handleSubscribe = async (planId: 'monthly' | 'quarterly' | 'yearly') => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsProcessing(true);

    // Simular processamento de pagamento (em produção, integrar com gateway real)
    setTimeout(() => {
      // Atualizar status de pagamento do usuário
      updatePaymentStatus(planId);
      
      // Mostrar mensagem de sucesso
      alert(`🎉 Pagamento processado com sucesso! Bem-vindo ao FitMind AI Premium!`);
      
      // Redirecionar para dashboard
      router.push('/');
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-cyan-500/30 bg-gradient-to-r from-gray-900 to-black">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => router.back()}
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                FitMind AI
              </h1>
            </div>
            <div className="w-20" /> {/* Spacer for alignment */}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Oferta de Lançamento
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu Plano Premium
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transforme seu corpo com o poder da Inteligência Artificial. 
            Personal trainer e nutricionista 24/7 no seu bolso.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative overflow-hidden transition-all hover:scale-105 ${
                plan.popular
                  ? 'border-cyan-500 shadow-2xl shadow-cyan-500/20'
                  : 'border-gray-800'
              } ${
                selectedPlan === plan.id
                  ? 'ring-2 ring-cyan-500'
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  MAIS POPULAR
                </div>
              )}

              <div className="p-6">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${plan.color} mb-4`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  {plan.savings && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mb-2">
                      {plan.savings}
                    </Badge>
                  )}
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{plan.totalPrice}</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isProcessing}
                  className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-6`}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  {isProcessing ? 'Processando...' : 'Assinar Agora'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6 text-center">
              <Shield className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Pagamento Seguro</h3>
              <p className="text-gray-400 text-sm">Criptografia SSL de ponta a ponta</p>
            </Card>
            <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6 text-center">
              <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Garantia 30 Dias</h3>
              <p className="text-gray-400 text-sm">Satisfação garantida ou seu dinheiro de volta</p>
            </Card>
            <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6 text-center">
              <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Suporte 24/7</h3>
              <p className="text-gray-400 text-sm">Equipe sempre disponível para ajudar</p>
            </Card>
          </div>

          {/* FAQ Section */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-8">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Perguntas Frequentes</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-white font-semibold mb-2">Posso cancelar a qualquer momento?</h3>
                <p className="text-gray-400 text-sm">
                  Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Quais formas de pagamento são aceitas?</h3>
                <p className="text-gray-400 text-sm">
                  Aceitamos cartão de crédito, débito, PIX e boleto bancário.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">O app funciona offline?</h3>
                <p className="text-gray-400 text-sm">
                  Sim! Você pode baixar seus treinos e acessá-los offline quando necessário.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Posso mudar de plano depois?</h3>
                <p className="text-gray-400 text-sm">
                  Claro! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.
                </p>
              </div>
            </div>
          </Card>

          {/* Final CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">
              Ainda tem dúvidas? Entre em contato conosco
            </p>
            <Button
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
            >
              Falar com Suporte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
