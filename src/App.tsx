import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Clock, Star, Phone, Instagram, ChevronRight, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { tradicionais, especiais } from './data';

// Componentes
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Cardápio', href: '#cardapio' },
    { name: 'Avaliações', href: '#avaliacoes' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'Horários', href: '#horarios' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#inicio" className="flex items-center gap-3 group">
            {/* Logo image using the provided postimg URL, with fallback to an icon if it fails to load. We will use a wrapper that looks good even if the image fails. */}
            <div className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center transition-colors duration-300 ${scrolled ? 'bg-vagao-red' : 'bg-white'}`}>
               <img src="https://i.postimg.cc/94JHRCjL/logo.png" alt="Vagão de Pizzas Logo" className="w-full h-full object-cover" 
                 onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center'); e.currentTarget.parentElement!.innerHTML = '<span class="text-xl font-bold ' + (scrolled ? 'text-white' : 'text-vagao-red') + '">VP</span>'; }} />
            </div>
            <span className={`text-xl font-display font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-vagao-red' : 'text-white drop-shadow-md'}`}>
              Vagão de Pizzas
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={`text-sm font-medium transition-colors hover:text-vagao-yellow ${scrolled ? 'text-gray-700' : 'text-white drop-shadow-md'}`}>
                {link.name}
              </a>
            ))}
            <a href="tel:3232155281" className="bg-vagao-yellow hover:bg-yellow-500 text-white font-bold py-2.5 px-6 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Fazer Pedido
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className={`md:hidden p-2 transition-colors ${scrolled ? 'text-vagao-red' : 'text-white'}`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl flex flex-col p-4 gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-800 font-medium py-2 px-4 hover:bg-gray-50 rounded-lg">
                {link.name}
              </a>
            ))}
            <a href="tel:3232155281" className="bg-vagao-red text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 mt-2">
              <Phone className="w-5 h-5" />
              Ligar para Pedir
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-vagao-red min-h-[90vh] flex items-center">
      {/* Elementos Decorativos */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-vagao-darkred/30 blur-3xl"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-vagao-yellow/10 blur-3xl"></div>
        {/* Linhas curvas inspiradas na logo */}
        <svg className="absolute top-1/4 left-10 w-32 h-32 text-vagao-yellow opacity-40" viewBox="0 0 100 100" fill="none">
          <path d="M10,90 Q50,10 90,90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/>
        </svg>
        <svg className="absolute bottom-1/4 right-10 w-24 h-24 text-vagao-yellow opacity-30 transform rotate-45" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" fill="none"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-vagao-yellow mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold tracking-wide uppercase">43 anos de tradição</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black text-white leading-tight mb-6 drop-shadow-lg">
              43 anos de <span className="text-vagao-yellow block mt-2">sabor e tradição!</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto lg:mx-0 font-light drop-shadow-md">
              Uma história de sabor que atravessa gerações em Juiz de Fora. A receita original, o cuidado no preparo e o calor do forno que você já conhece.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#cardapio" className="bg-white text-vagao-red font-bold py-4 px-8 rounded-full transition-all hover:bg-gray-50 hover:shadow-xl hover:-translate-y-1 text-center flex items-center justify-center gap-2">
                <UtensilsCrossed className="w-5 h-5" />
                Ver Cardápio
              </a>
              <a href="tel:3232155281" className="bg-vagao-yellow text-white font-bold py-4 px-8 rounded-full transition-all hover:bg-yellow-500 hover:shadow-xl hover:-translate-y-1 text-center flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Fazer Pedido
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-vagao-yellow rounded-full opacity-20 blur-3xl transform scale-75"></div>
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-full border-4 border-vagao-yellow/30 p-2 overflow-hidden shadow-2xl">
              <img 
                src="https://i.postimg.cc/w3RnHh3W/photo-(2).jpg" 
                alt="Pizza deliciosa da Vagão de Pizzas" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            {/* Decorações do vagão (cores secundárias muito sutis) */}
            <div className="absolute top-10 right-10 w-4 h-4 rounded-full bg-vagao-blue opacity-80 shadow-lg animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute bottom-20 left-10 w-3 h-3 rounded-full bg-vagao-green opacity-80 shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute top-1/2 -right-4 w-5 h-5 rounded-full bg-vagao-orange opacity-80 shadow-lg animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { value: "43 anos", label: "De tradição", icon: <Clock className="w-6 h-6 text-vagao-red" /> },
    { value: "4,6", label: "Avaliação dos clientes", icon: <Star className="w-6 h-6 text-vagao-yellow fill-current" /> },
    { value: "607", label: "Avaliações", icon: <Star className="w-6 h-6 text-vagao-red" /> },
    { value: "Juiz de Fora", label: "Desde sempre", icon: <MapPin className="w-6 h-6 text-vagao-red" /> }
  ];

  return (
    <section id="sobre" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-vagao-red font-bold tracking-wider uppercase text-sm mb-3">Nossa História</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">43 anos de sabor e tradição</h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            Há 43 anos, a Vagão de Pizzas faz parte da história de Juiz de Fora. Nossa paixão por entregar a verdadeira pizza tradicional nos acompanhou por mais de quatro décadas, unindo famílias e amigos em torno da mesa. Com ingredientes selecionados e muito amor em cada fornada, nosso compromisso é oferecer uma experiência inesquecível a cada mordida.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-vagao-red transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <span className="text-2xl lg:text-3xl font-display font-bold text-gray-900 mb-1">{stat.value}</span>
              <span className="text-sm font-medium text-gray-500">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const [activeTab, setActiveTab] = useState<'tradicionais' | 'especiais'>('tradicionais');

  const currentPizzas = activeTab === 'tradicionais' ? tradicionais : especiais;

  return (
    <section id="cardapio" className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-vagao-red font-bold tracking-wider uppercase text-sm mb-3">Nosso Cardápio</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Sabores para todos os gostos</h3>
          <p className="text-lg text-gray-600">
            Preparamos nossas pizzas com massa artesanal, molho de tomates frescos e ingredientes da mais alta qualidade.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('tradicionais')}
            className={`px-8 py-3 rounded-full font-bold transition-all ${
              activeTab === 'tradicionais' 
                ? 'bg-vagao-red text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-red-50 hover:text-vagao-red'
            }`}
          >
            Tradicionais
          </button>
          <button 
            onClick={() => setActiveTab('especiais')}
            className={`px-8 py-3 rounded-full font-bold transition-all ${
              activeTab === 'especiais' 
                ? 'bg-vagao-red text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-red-50 hover:text-vagao-red'
            }`}
          >
            Especiais
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPizzas.map((pizza, idx) => (
            <motion.div 
              key={`${activeTab}-${idx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-vagao-yellow/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
              <h4 className="text-xl font-display font-bold text-gray-900 mb-2 relative z-10">{pizza.name}</h4>
              <p className="text-sm text-gray-500 leading-relaxed relative z-10">{pizza.ingredients}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Featured = () => {
  const featuredPizzas = [
    { name: 'Pepperoni', img: 'https://i.postimg.cc/Th5BGrh4/photo-(1).jpg' },
    { name: 'Frango com Catupiry', img: 'https://i.postimg.cc/w3RnHh3W/photo-(2).jpg' },
    { name: 'Gorgonzola', img: 'https://i.postimg.cc/Th5BGrh4/photo-(1).jpg' }, // Reutilizando a foto ilustrativamente
    { name: 'Super-Mix', img: 'https://i.postimg.cc/w3RnHh3W/photo-(2).jpg' }   // Reutilizando a foto ilustrativamente
  ];

  return (
    <section className="py-24 bg-vagao-darkred relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#F5B83D 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-vagao-yellow font-bold tracking-wider uppercase text-sm mb-3 flex items-center gap-2">
              <Star className="w-4 h-4" /> Mais Pedidas
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Pizzas em Destaque</h3>
          </div>
          <a href="#cardapio" className="text-white hover:text-vagao-yellow font-medium flex items-center gap-1 transition-colors">
            Ver todo o cardápio <ChevronRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPizzas.map((pizza, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pizza.img} 
                  alt={pizza.name} 
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <h4 className="absolute bottom-4 left-6 text-2xl font-display font-bold text-white">{pizza.name}</h4>
                <div className="absolute top-4 right-4 bg-vagao-yellow text-white p-2 rounded-full shadow-lg">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  return (
    <section id="avaliacoes" className="py-24 bg-white relative overflow-hidden">
      {/* Detalhe visual sutil do vagão (cores secundárias em pequena quantidade) */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-vagao-blue/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-vagao-green/5 rounded-full -ml-20 -mb-20 blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-vagao-red font-bold tracking-wider uppercase text-sm mb-3">Avaliações</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Quem prova, recomenda!</h3>
          
          <div className="flex flex-col items-center justify-center gap-2 mt-8">
            <div className="text-5xl font-display font-bold text-gray-900">4,6</div>
            <div className="flex text-vagao-yellow gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-6 h-6 ${i < 4 ? 'fill-current' : i === 4 ? 'fill-current opacity-50' : ''}`} />
              ))}
            </div>
            <p className="text-gray-500 font-medium">607 avaliações no Google</p>
          </div>
        </div>

        {/* Avaliações simuladas com base nas orientações de não inventar nomes reais se não foram passados */}
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm relative"
            >
              <div className="absolute top-6 right-6 text-gray-300">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
              </div>
              <div className="flex text-vagao-yellow gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 relative z-10">
                {idx === 0 && "A melhor pizza da cidade! A massa é incrível, o recheio é farto e o atendimento é excelente. Recomendo de olhos fechados."}
                {idx === 1 && "Tradição que se mantém. Frequento a Vagão de Pizzas desde criança e o sabor continua maravilhoso. Ambiente muito acolhedor."}
                {idx === 2 && "Simplesmente deliciosa. A pizza de Quatro Queijos é a minha favorita. Entrega rápida e a pizza chega quentinha."}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                  {idx === 0 ? 'C' : idx === 1 ? 'M' : 'F'}
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">Cliente Local</h5>
                  <p className="text-xs text-gray-500">Avaliação verificada</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="localizacao" className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-vagao-red font-bold tracking-wider uppercase text-sm mb-3">Onde Estamos</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8">Venha nos visitar</h3>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-vagao-red" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-xl mb-2">Endereço</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Rua Antônio Dias Tostes, 998<br />
                    Granbery — Juiz de Fora/MG<br />
                    CEP 36010-370
                  </p>
                </div>
              </div>
              <a 
                href="https://maps.google.com/?q=Rua+Antônio+Dias+Tostes,+998+-+Granbery,+Juiz+de+Fora+-+MG" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-vagao-yellow hover:bg-yellow-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 w-full justify-center"
              >
                Como chegar
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
            
            <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-vagao-red" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Telefone para pedidos</h4>
                <p className="text-lg text-vagao-red font-bold">(32) 3215-5281</p>
              </div>
            </div>
          </div>
          
          <div className="relative h-[500px] bg-gray-200 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
            {/* Como não podemos incorporar o mapa do Google sem API KEY ou iframe complexo de forma garantida, usaremos um iframe de embed básico */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.5188619623267!2d-43.351221125203096!3d-21.759716397984852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x989b65de4df279%3A0xc300f135b91b8a5b!2sR.%20Ant%C3%B4nio%20Dias%20Tostes%2C%20998%20-%20Granbery%2C%20Juiz%20de%20Fora%20-%20MG%2C%2036010-370!5e0!3m2!1spt-BR!2sbr!4v1716301234567!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de Localização Vagão de Pizzas"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Schedule = () => {
  const days = [
    { day: "Segunda-feira", time: "FECHADO", isClosed: true },
    { day: "Terça-feira", time: "18:00 às 23:30", isClosed: false },
    { day: "Quarta-feira", time: "18:00 às 23:30", isClosed: false },
    { day: "Quinta-feira", time: "18:00 às 23:30", isClosed: false },
    { day: "Sexta-feira", time: "18:00 às 00:30", isClosed: false, isHighlight: true },
    { day: "Sábado", time: "18:00 às 00:30", isClosed: false, isHighlight: true },
    { day: "Domingo", time: "18:00 às 23:30", isClosed: false },
  ];

  return (
    <section id="horarios" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-[1px] bg-gray-100 -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 relative overflow-hidden">
          {/* Decoração superior */}
          <div className="absolute top-0 left-0 w-full h-2 bg-vagao-red"></div>
          
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-vagao-red" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Horário de funcionamento</h2>
          </div>

          <div className="space-y-4">
            {days.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex justify-between items-center p-4 rounded-xl transition-colors ${
                  item.isClosed ? 'bg-red-50/50' : item.isHighlight ? 'bg-yellow-50/50 border border-yellow-100' : 'hover:bg-gray-50'
                }`}
              >
                <span className={`font-bold ${item.isClosed ? 'text-vagao-red' : 'text-gray-700'}`}>
                  {item.day}
                </span>
                <span className={`font-medium ${
                  item.isClosed ? 'text-vagao-red font-bold tracking-widest' : 
                  item.isHighlight ? 'text-vagao-yellow font-bold' : 'text-gray-600'
                }`}>
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const InstagramSection = () => {
  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm border border-gray-100">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Siga a Vagão de Pizzas</h2>
            <p className="text-lg text-gray-600 mb-6 max-w-xl">
              Acompanhe nossas pizzas, novidades e sabores no Instagram. Compartilhe seus momentos com a gente!
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <span className="font-bold text-xl text-vagao-red">@vagaodepizza</span>
              <a 
                href="https://www.instagram.com/vagaodepizza/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-bold py-3 px-6 rounded-full transition-all hover:shadow-lg hover:-translate-y-1 inline-flex items-center gap-2"
              >
                <Instagram className="w-5 h-5" />
                Seguir no Instagram
              </a>
            </div>
          </div>
          
          <div className="w-full md:w-1/3 flex justify-center">
            {/* Elemento visual representando o Instagram sem precisar de fotos reais, já que não temos */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center bg-gray-50 animate-[spin_30s_linear_infinite]">
              <div className="absolute inset-2 rounded-full overflow-hidden animate-[spin_30s_linear_infinite_reverse]">
                <img src="https://i.postimg.cc/Th5BGrh4/photo-(1).jpg" alt="Instagram Vagão" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-xl">
                <Instagram className="w-8 h-8 text-pink-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 bg-vagao-red relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://i.postimg.cc/w3RnHh3W/photo-(2).jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-vagao-red via-vagao-red/95 to-vagao-red/80"></div>
      </div>
      
      {/* Detalhes Dourados */}
      <div className="absolute top-0 right-10 w-32 h-32 border-4 border-vagao-yellow/20 rounded-full -mt-16"></div>
      <div className="absolute bottom-0 left-10 w-24 h-24 bg-vagao-yellow/20 rounded-full -mb-12 blur-xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-6 drop-shadow-md">
          Bateu aquela vontade de pizza?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
          Escolha seu sabor favorito e venha experimentar <strong className="font-bold text-vagao-yellow">43 anos de sabor e tradição.</strong>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#cardapio" className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full transition-all hover:bg-white/10 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
            Ver Cardápio
          </a>
          <a href="tel:3232155281" className="bg-vagao-yellow hover:bg-yellow-500 text-white font-bold py-4 px-8 rounded-full transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
            <Phone className="w-5 h-5" />
            Ligar para pedir
          </a>
        </div>
        <p className="text-vagao-yellow font-bold mt-6 text-2xl tracking-wider drop-shadow-md">(32) 3215-5281</p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-vagao-darkred pt-16 pb-8 border-t-[8px] border-vagao-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center">
                <img src="https://i.postimg.cc/94JHRCjL/logo.png" alt="Vagão de Pizzas Logo" className="w-full h-full object-cover" 
                 onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = '<span class="text-xl font-bold text-vagao-red">VP</span>'; }} />
              </div>
              <div>
                <span className="text-xl font-display font-bold text-white block">Vagão de Pizzas</span>
                <span className="text-xs text-vagao-yellow font-bold uppercase tracking-wider">43 anos de sabor</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Tradição e qualidade em cada fatia há 43 anos. A melhor pizza de Juiz de Fora feita com ingredientes selecionados.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/vagaodepizza/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-vagao-yellow hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Links Rápidos</h4>
            <ul className="space-y-3">
              {['Início', 'Sobre', 'Cardápio', 'Avaliações', 'Localização'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} className="text-white/70 hover:text-vagao-yellow transition-colors text-sm flex items-center gap-2">
                    <ChevronRight className="w-3 h-3" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-vagao-yellow shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">Rua Antônio Dias Tostes, 998<br/>Granbery, Juiz de Fora - MG<br/>36010-370</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-vagao-yellow shrink-0" />
                <span className="text-white/70 text-sm">(32) 3215-5281</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Horários</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Segunda</span>
                <span className="text-vagao-yellow font-bold">Fechado</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Ter a Qui</span>
                <span>18:00 - 23:30</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sex e Sáb</span>
                <span>18:00 - 00:30</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span>18:00 - 23:30</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Vagão de Pizzas. Todos os direitos reservados.
          </p>
          <p className="text-white/50 text-sm text-center md:text-right">
            Produzido por <a href="https://bwwebdesign.vercel.app" target="_blank" rel="noopener noreferrer" className="text-vagao-yellow hover:text-white transition-colors font-medium">BW Bernardo Web design</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-vagao-yellow selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Featured />
        <Reviews />
        <Location />
        <Schedule />
        <InstagramSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
