/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Compass, 
  Heart, 
  Activity, 
  Eye, 
  Shield, 
  Clock, 
  FileText, 
  Star, 
  Lock, 
  CheckCircle, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  Flame, 
  Wind, 
  Droplet, 
  Mountain, 
  Play, 
  Pause, 
  Fingerprint, 
  HelpCircle,
  TrendingUp,
  User,
  Calendar,
  LockKeyhole,
  CreditCard,
  Camera,
  Search,
  MessageCircle,
  Check,
  Brain,
  Sprout
} from 'lucide-react';

// Import images generated via image-generation tool
import heroPalmImage from './assets/images/palm_lines_illustrated_1782820473933.jpg';
import whatYouReceiveImage from './assets/images/ChatGPT Image 30 de jun. de 2026, 11_45_24.png';

// Interfaces for our custom data
interface PalmLineInfo {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  psychology: string;
  reveals: string[];
}

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    value: 'fogo' | 'terra' | 'ar' | 'agua';
    icon: any;
  }[];
}

interface TestimonialData {
  name: string;
  age: string;
  role: string;
  avatar: string;
  text: string;
  tag: string;
  time: string;
}

const testimonialsData: TestimonialData[] = [
  {
    name: "Helena Mendes",
    age: "32 anos",
    role: "Arquiteta • São Paulo - SP",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    text: "Confesso que achei que seria genérico, daqueles horóscopos de internet que servem pra qualquer um... Mas o nível de detalhe me assustou um pouco rs. O áudio marcou que eu passaria por uma transição drástica aos 29 anos e uma grande virada financeira aos 32. Foi bizarro porque eu pedi demissão de um cargo estável em agência aos 29 para empreender, e só agora aos 32 as coisas engrenaram de verdade. A análise da minha Linha do Destino descreveu exatamente a minha inquietude com a rotina.",
    tag: "Leitura Verificada",
    time: "Recebeu a leitura há 3 dias"
  },
  {
    name: "Gabriel Koche",
    age: "28 anos",
    role: "Dev de Software • Curitiba - PR",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    text: "Não sabia se realmente faria sentido pra mim, comprei meio desconfiado... mas o teste do elemento ar já tinha batido muito e decidi arriscar a completa. O que mais me surpreendeu foi o áudio de 20 minutos. É uma conversa super calma, sem misticismo exagerado, parece uma mentoria. Ele explicou sobre as ramificações na minha Linha do Coração e por que eu tenho essa mania boba de me fechar e racionalizar demais os sentimentos. Fez eu enxergar padrões que nem na terapia eu tinha clareza ainda.",
    tag: "Leitura Verificada",
    time: "Recebeu a leitura há 5 dias"
  },
  {
    name: "Viviane Silveira",
    age: "41 anos",
    role: "Psicóloga • Salvador - BA",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    text: "Comprei mais por curiosidade num domingo à noite e o PDF chegou super rápido no dia seguinte. Gente, a diagramação é impecável, mas o conteúdo é o que vale de verdade. Minha palma é cheia de linhas finas (mão de água) e sempre achei que fosse só 'bagunça' sem nexo. Eles decifraram cada sinal focado na minha vocação pra comunicação e cuidado. Me deu um estalo gigante sobre um projeto social que eu estava adiando por puro medo de não dar conta. É um acolhimento absurdo!",
    tag: "Leitura Verificada",
    time: "Recebeu a leitura há 1 dia"
  }
];

export default function App() {
  // Navigation is absent since navbar is forbidden. The page starts directly with the Hero.
  
  // Interactive Line Explorer State
  const [selectedLineId, setSelectedLineId] = useState<string>('');

  // Interactive Sphere Explorer State (Cinco Esferas Cruciais)
  const [expandedSphereId, setExpandedSphereId] = useState<string>('');

  // Interactive Quiz State
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<('fogo' | 'terra' | 'ar' | 'agua')[]>([]);
  const [quizResult, setQuizResult] = useState<'fogo' | 'terra' | 'ar' | 'agua' | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  // Audio Sample Player State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const synthNodesRef = useRef<any[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Palm lines definitions with a warm, emotional, and engaging tone
  const palmLines: PalmLineInfo[] = [
    {
      id: 'vida',
      name: 'Linha da Vida',
      scientificName: 'Sua energia vital e recomeços',
      description: 'Guarda a história de sua força interior, revelando como você reage aos desafios da vida, seus momentos de superação e as fases em que sua energia se renova por completo.',
      psychology: 'Esta linha mostra o quanto você consegue se reerguer diante das tempestades. Ela reflete sua capacidade de se adaptar, de encontrar paz no meio do caos e os instantes exatos em que você escolhe mudar de rumo para proteger sua felicidade.',
      reveals: [
        'Sua força interior natural para superar fases difíceis.',
        'Os momentos mais marcantes de mudança e renovação em sua jornada.',
        'Como recarregar suas energias para evitar o cansaço emocional e a sobrecarga.'
      ]
    },
    {
      id: 'cruz',
      name: 'Linha do Coração',
      scientificName: 'Sua forma de amar e sentir',
      description: 'Revela como você se conecta com o mundo, seus sentimentos mais guardados, sua capacidade de amar e a forma como lida com as expectativas nos relacionamentos.',
      psychology: 'Ela mostra como você cuida do seu coração e protege seus sentimentos. É o espelho do seu mundo afetivo, revelando se você tende a se doar demais, se tem medo de se machucar ou se busca conexões profundas e sinceras.',
      reveals: [
        'Como você expressa e recebe amor de forma verdadeira.',
        'Gatilhos emocionais do passado que podem estar travando seus relacionamentos hoje.',
        'O caminho para equilibrar sua entrega afetiva e manter seu coração em paz.'
      ]
    },
    {
      id: 'cabeca',
      name: 'Linha da Cabeça',
      scientificName: 'Seus pensamentos e decisões',
      description: 'Mostra como sua mente funciona, o ritmo dos seus pensamentos, sua forma de tomar decisões importantes e o equilíbrio entre a sua lógica e a sua intuição.',
      psychology: 'Esta linha reflete o seu estilo de pensar e planejar a vida. Ela revela se você é uma pessoa que pensa demais antes de agir, se confia na sua voz interior na hora do aperto ou se tem facilidade para criar soluções únicas quando tudo parece confuso.',
      reveals: [
        'Sua verdadeira aptidão mental: se você é mais analítico, criativo ou intuitivo.',
        'A raiz da ansiedade e da pressa mental que às vezes atrapalham seu sono.',
        'Como tomar decisões importantes com muito mais clareza, confiança e calma.'
      ]
    },
    {
      id: 'destino',
      name: 'Linha do Destino',
      scientificName: 'Sua vocação e caminhos de sucesso',
      description: 'Revela a busca pelo seu propósito, a sua relação com o trabalho, sua ambição natural e a facilidade ou desafio em atrair prosperidade e realização real.',
      psychology: 'Esta linha mostra a força da sua vontade de crescer. Ela desvenda a sua determinação para construir um caminho que faça sentido para a sua alma, vencendo as pressões externas para viver do que você realmente ama.',
      reveals: [
        'Fases de grandes viradas na carreira ou redirecionamento profissional.',
        'Períodos mais favoráveis para colher frutos financeiros e expandir seus projetos.',
        'O nível de confiança que você carrega para transformar seus sonhos em realidade palpável.'
      ]
    }
  ];

  // Quiz questions for Element Profile
  const questions: Question[] = [
    {
      id: 1,
      text: "Olhe para a mão que você mais usa. Como você percebe a proporção dos seus dedos em relação à palma?",
      options: [
        { text: "Uma mão mais cheinha, firme e quadrada, com os dedos mais curtinhos.", value: "terra", icon: Mountain },
        { text: "Uma mão quente, mais comprida, com os dedos curtos e cheios de energia.", value: "fogo", icon: Flame },
        { text: "Uma mão bem quadrada, mas com dedos bem longos, finos e elegantes.", value: "ar", icon: Wind },
        { text: "Uma mão delicada, mais oval e com dedos compridos e bem finos.", value: "agua", icon: Droplet }
      ]
    },
    {
      id: 2,
      text: "Quando você precisa tomar uma decisão muito importante na sua vida (como mudar de rumo ou de trabalho), o que fala mais alto dentro de você?",
      options: [
        { text: "Minha cabeça: preciso pensar em tudo com calma, planejar e ver se faz sentido lógico.", value: "ar", icon: Compass },
        { text: "Meu coração: sinto uma vontade urgente que queima no peito e sigo o meu impulso.", value: "fogo", icon: Sparkles },
        { text: "Minha intuição: preciso sentir uma paz profunda e aquela certeza que vem do fundo da alma.", value: "agua", icon: Eye },
        { text: "Minha segurança: preciso saber se é seguro, se vai dar estabilidade e proteger o meu futuro.", value: "terra", icon: Shield }
      ]
    },
    {
      id: 3,
      text: "Quando você perde o sono no meio da noite, qual é o tipo de pensamento que fica martelando na sua cabeça?",
      options: [
        { text: "A cabeça que não desliga, imaginando mil coisas que preciso resolver ou criar amanhã.", value: "ar", icon: Activity },
        { text: "Uma pressa de querer que as coisas aconteçam logo e a cobrança de ainda não ter chegado onde quero.", value: "fogo", icon: TrendingUp },
        { text: "Ficar revivendo conversas antigas, com medo de magoar alguém ou de acabar ficando sozinho(a).", value: "agua", icon: Heart },
        { text: "Preocupações com boletos, dinheiro e as obrigações pesadas do dia a dia.", value: "terra", icon: Clock }
      ]
    }
  ];

  const elementDetails = {
    fogo: {
      title: "Seu Elemento é o Fogo",
      description: "Você é aquela força viva que move e transforma tudo ao seu redor. Tem uma pressa bonita dentro do peito, uma paixão imensa por criar e uma necessidade profunda de viver a vida com total liberdade, sem ninguém ditando suas regras ou limitando seus passos. Suas mãos transmitem calor e mostram que você não veio ao mundo para viver de forma morna, mas sim para brilhar, inspirar e fazer acontecer.",
      traits: [
        "Uma coragem natural para assumir o controle quando as coisas apertam e todos hesitam",
        "Dificuldade imensa em lidar com rotinas sem graça ou pessoas lentas demais ao seu redor",
        "A mania de se cobrar ao extremo e se cansar por carregar o peso do mundo nas costas"
      ],
      guideline: "Na sua leitura completa, vamos entender como proteger essa sua chama linda para que ela continue iluminando seus caminhos sem virar cansaço ou ansiedade."
    },
    terra: {
      title: "Seu Elemento é a Terra",
      description: "Você é a segurança, a estrutura e o porto seguro de quem está à sua volta. Tem os pés firmes no chão, um bom senso prático admirável e um desejo profundo de construir uma vida estável, segura e confortável para você e para quem ama. Suas mãos firmes mostram que você valoriza a verdade, a lealdade e os compromissos reais, sendo aquela pessoa de ouro com quem todos sabem que podem contar.",
      traits: [
        "A calma e a lucidez para acalmar os outros nos momentos mais difíceis de tempestade",
        "Um apego grande às suas certezas e uma certa resistência quando a vida te força a mudar de planos",
        "A tendência de carregar as preocupações em silêncio para poupar quem você ama de se preocupar"
      ],
      guideline: "Na sua leitura completa, vamos ver como a sua história e seus caminhos mostram a hora exata de soltar o controle, relaxar os ombros e confiar mais no fluxo da vida."
    },
    ar: {
      title: "Seu Elemento é o Ar",
      description: "Sua mente é um universo brilhante que nunca para de funcionar nem por um segundo. Você tem uma curiosidade gigante pelo mundo, ama aprender coisas novas, conversar sobre assuntos profundos e entender o porquê de tudo ao seu redor. Seus dedos longos e elegantes mostram que você repara nos mínimos detalhes da vida e busca sempre a liberdade de expressar suas ideias sem nenhuma amarra.",
      traits: [
        "A facilidade única de encontrar soluções inteligentes quando ninguém mais consegue ver saída",
        "Uma mente tão ativa e veloz que às vezes pensa demais e acaba atrapalhando o próprio sono",
        "A sensação constante de se sentir incompreendido(a) ou sozinho(a) nos seus próprios pensamentos"
      ],
      guideline: "Na sua leitura completa, vamos decifrar como acalmar essa mente tão cheia de ideias para que você consiga tomar decisões importantes com o coração leve e em paz."
    },
    agua: {
      title: "Seu Elemento é a Água",
      description: "Você sente o mundo de uma forma infinitamente mais profunda do que a maioria das pessoas ao seu redor. Tem uma intuição fortíssima e uma sensibilidade rara, capaz de perceber a energia de um ambiente ou a tristeza escondida no olhar de alguém. Suas mãos delicadas e de linhas finas revelam um coração gigante, que transborda empatia e busca conexões sinceras, repletas de carinho e verdade.",
      traits: [
        "Uma intuição tão certeira que quase nunca falha quando você finalmente escolhe ouvir sua voz interior",
        "A facilidade de absorver as dores e as energias dos outros, saindo cansado(a) de lugares carregados",
        "O medo silencioso de se entregar demais nos relacionamentos e acabar saindo machucado(a)"
      ],
      guideline: "Na sua leitura completa, vamos te guiar sobre como criar um escudo de proteção para o seu coração, permitindo que você ame profundamente sem se esvaziar."
    }
  };

  const spheres = [
    {
      id: 'relacionamentos',
      question: '❤️ Como você vive seus relacionamentos?',
      description: 'Descubra como você costuma criar vínculos, demonstrar sentimentos, lidar com desafios emocionais e quais padrões tendem a se repetir em sua vida afetiva.'
    },
    {
      id: 'vocacao',
      question: '💼 Você está seguindo sua verdadeira vocação?',
      description: 'Sua leitura revela talentos naturais, formas de tomar decisões, potenciais profissionais e características que podem indicar caminhos mais alinhados ao seu perfil.'
    },
    {
      id: 'prosperidade',
      question: '💰 Qual é a sua relação com dinheiro e prosperidade?',
      description: 'Entenda como você lida com oportunidades, segurança financeira, crescimento e quais comportamentos podem influenciar sua relação com a prosperidade.'
    },
    {
      id: 'talentos',
      question: '🧠 Quais são seus talentos mais naturais?',
      description: 'Descubra características da sua personalidade, pontos fortes, habilidades que surgem naturalmente e aspectos que tornam sua forma de agir única.'
    },
    {
      id: 'trajetoria',
      question: '🔄 Quais mudanças marcaram ou ainda podem marcar sua trajetória?',
      description: 'Conheça os ciclos mais importantes da sua jornada, momentos de transformação e padrões que podem influenciar os próximos capítulos da sua vida.'
    }
  ];

  // Safe Web Audio API Deep Mystic drone sound synthesis
  const toggleAmbientSynth = () => {
    if (isPlaying) {
      // Stop
      setIsPlaying(false);
      setAudioProgress(0);
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      
      // Stop oscillators cleanly with ramp
      if (audioCtxRef.current) {
        try {
          synthNodesRef.current.forEach(node => {
            node.gainNode.gain.setValueAtTime(node.gainNode.gain.value, audioCtxRef.current!.currentTime);
            node.gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current!.currentTime + 0.5);
            setTimeout(() => {
              try { node.osc.stop(); } catch(e){}
            }, 600);
          });
          synthNodesRef.current = [];
        } catch(e) {}
      }
    } else {
      // Start Cozy Mystic Drone Synth (Safe parameters, soft volume, C# major / spiritual ambient pad)
      setIsPlaying(true);
      
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Frequencies for our mystical drone chords: G#2, C#3, D#3, G#3 (Spiritual pentatonic open pad)
        const freqs = [103.83, 138.59, 155.56, 207.65];
        
        // Master Gain
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.06, ctx.currentTime); // very quiet, soothing background
        masterGain.connect(ctx.destination);

        // Lowpass filter to muffle highs and make it sound ocean-like and rich
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);
        filter.Q.setValueAtTime(1, ctx.currentTime);
        filter.connect(masterGain);

        const nodesList: any[] = [];

        freqs.forEach((freq, idx) => {
          // Oscillator
          const osc = ctx.createOscillator();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle'; // Mix sine and soft triangle
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          
          // Detune slightly for lush chorus effect
          osc.detune.setValueAtTime((Math.random() - 0.5) * 8, ctx.currentTime);

          // Gain for this oscillator to do slow modulation LFO simulation
          const gainNode = ctx.createGain();
          gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
          
          osc.connect(gainNode);
          gainNode.connect(filter);
          
          osc.start(0);

          // Soft fade-in
          gainNode.gain.exponentialRampToValueAtTime(0.25 + (idx * 0.05), ctx.currentTime + 2.5);

          // Micro slow automation of frequencies and volume to keep the drone breathing
          const lfoInterval = setInterval(() => {
            if (ctx.state === 'suspended') return;
            try {
              const now = ctx.currentTime;
              gainNode.gain.linearRampToValueAtTime((0.15 + Math.random() * 0.2) * (1 / freqs.length), now + 3);
              osc.detune.linearRampToValueAtTime((Math.random() - 0.5) * 15, now + 3);
            } catch(e) {}
          }, 3500);

          nodesList.push({ osc, gainNode, lfoInterval });
        });

        synthNodesRef.current = nodesList;

      } catch (error) {
        console.warn("Web Audio API not fully initialized:", error);
      }

      // Progress animation
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            // Reset cleanly
            toggleAmbientSynth();
            return 0;
          }
          return prev + 1.25; // plays for ~80 ticks (roughly 20-30 seconds demo duration)
        });
      }, 300);
    }
  };

  // Cleanup synth on unmount
  useEffect(() => {
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      synthNodesRef.current.forEach(node => {
        try {
          clearInterval(node.lfoInterval);
          node.osc.stop();
        } catch(e){}
      });
    };
  }, []);

  // Handle quiz options clicked
  const handleQuizOption = (val: 'fogo' | 'terra' | 'ar' | 'agua') => {
    const updatedAnswers = [...answers, val];
    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      // Optional: keep question aligned to top
      setTimeout(() => {
        const el = document.getElementById('interactive-quiz-anchor');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    } else {
      // Calculate majority element
      setIsScanning(true);
      // Scroll to scanner starting top
      setTimeout(() => {
        const el = document.getElementById('interactive-quiz-anchor');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);

      setTimeout(() => {
        const counts = updatedAnswers.reduce((acc, current) => {
          acc[current] = (acc[current] || 0) + 1;
          return acc;
        }, { fogo: 0, terra: 0, ar: 0, agua: 0 });

        let maxVal = updatedAnswers[0];
        let maxCount = 0;
        
        Object.keys(counts).forEach(key => {
          if (counts[key as 'fogo' | 'terra' | 'ar' | 'agua'] > maxCount) {
            maxCount = counts[key as 'fogo' | 'terra' | 'ar' | 'agua'];
            maxVal = key as 'fogo' | 'terra' | 'ar' | 'agua';
          }
        });

        setQuizResult(maxVal);
        setIsScanning(false);

        // Scroll to the top of the loaded analysis section after layout settles
        setTimeout(() => {
          const el = document.getElementById('interactive-quiz-anchor');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 400);
      }, 2500); // Cinematic scan loading wait time
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeout(() => {
      const el = document.getElementById('interactive-quiz-anchor');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const restartQuiz = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    setQuizResult(null);
    setQuizStarted(false);
    setIsScanning(false);
    
    setTimeout(() => {
      const el = document.getElementById('interactive-quiz-anchor');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  // Scroll to offer anchor helper
  const scrollToOffer = () => {
    const el = document.getElementById('oferta-ancora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to the next section right after the quiz
  const scrollToNextSection = () => {
    const el = document.getElementById('depoimentos-quiz');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to explore lines detailed anchor
  const scrollToExploreLines = () => {
    const el = document.getElementById('explore-lines-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="landing-main-view" className="min-h-screen bg-purple-deep text-gray-200 font-sans selection:bg-gold-500/30 selection:text-gold-200 overflow-x-hidden relative">
      
      {/* Background Cinematic Lighting Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/15 rounded-full pointer-events-none filter blur-[100px] animate-pulse-slow"></div>
      <div className="absolute top-[20%] right-10 w-[450px] h-[450px] bg-indigo-950/20 rounded-full pointer-events-none filter blur-[120px] animation-delay-2000"></div>
      <div className="absolute top-[50%] left-[-100px] w-96 h-96 bg-purple-950/25 rounded-full pointer-events-none filter blur-[100px]"></div>
      <div className="absolute bottom-[10%] right-1/4 w-[500px] h-[500px] bg-violet-950/20 rounded-full pointer-events-none filter blur-[130px] animate-pulse-slow"></div>

      {/* Subtle Mystical Celestial Overlay decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_60%,#06020c_100%)] pointer-events-none"></div>

      {/* ========================================================= */}
      {/* 1. HERO SECTION (STARTS DIRECTLY, NO NAVBAR)              */}
      {/* ========================================================= */}
      <section id="hero" className="relative pt-6 md:pt-10 pb-2 sm:pb-4 px-4 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">

        {/* Cinematic Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white tracking-tight max-w-5xl leading-[1.2] mb-6"
        >
          E se tudo aquilo que você ainda não conseguiu entender sobre a sua vida...{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-400 to-amber-200 font-normal italic">
            já estivesse escrito nas suas mãos?
          </span>
        </motion.h1>

        {/* Subheadline with high emotional focus */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-base sm:text-xl text-stone-300 max-w-3xl font-sans font-light leading-relaxed mb-8"
        >
          Talvez você esteja procurando respostas no lugar errado. Cada mão carrega marcas únicas que podem revelar padrões sobre quem você é, como enfrenta desafios, como se relaciona e quais caminhos tende a seguir.
        </motion.p>

        {/* Intro Section below subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-2xl mx-auto mb-4 px-4 text-center"
        >
          <p className="text-sm sm:text-base font-serif text-gold-300 font-medium tracking-wide text-glow-gold">
            ✨ Sua jornada começa aqui. Descubra os primeiros sinais escondidos nas suas mãos.
          </p>
        </motion.div>

      </section>

      {/* ========================================================= */}
      {/* 2. INTERACTIVE PALM LINE MAPPING SECTION                   */}
      {/* ========================================================= */}
      <section id="mapeamento-linhas" className="pt-4 pb-4 sm:pb-6 px-4 max-w-7xl mx-auto scroll-mt-10 relative">
        <div className="absolute top-[10%] left-[-150px] w-96 h-96 bg-purple-700/10 rounded-full filter blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[-150px] w-96 h-96 bg-indigo-700/10 rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-tight leading-tight text-white mb-4">
            Você consegue encontrar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200 font-normal">
              essas linhas na sua mão?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-stone-300 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Observe a palma da mão que você mais usa e compare com a ilustração abaixo. Talvez você reconheça algumas delas imediatamente.
          </p>
        </div>

        {/* DESKTOP INTERACTIVE MAP (Perfect replica of the image) */}
        <div className="hidden lg:block relative w-full max-w-5xl mx-auto h-[580px] mb-12">
          {/* Subtle celestial circles in background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[500px] rounded-full border border-gold-400/10 animate-[spin_100s_linear_infinite]"></div>
            <div className="w-[450px] h-[450px] rounded-full border border-dashed border-gold-400/5 animate-[spin_140s_linear_infinite_reverse]"></div>
            <div className="w-[380px] h-[380px] rounded-full border border-gold-400/5"></div>
          </div>

          {/* Central Hand Image wrapper */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] aspect-[3/4] z-10">
            <div className="absolute inset-0 bg-gradient-to-t from-gold-500/15 via-purple-700/5 to-transparent rounded-full filter blur-xl opacity-80 pointer-events-none"></div>
            <img 
              id="image-interactive-lines-map-desktop"
              src={heroPalmImage} 
              alt="Ilustração das Linhas Principais" 
              className="w-full h-auto object-cover rounded-3xl opacity-90 border border-gold-300/10"
              referrerPolicy="no-referrer"
            />

            {/* Glowing active dots on hand */}
            {/* Heart Dot: top 38%, left 54% */}
            <div 
              style={{ top: '38%', left: '54%' }} 
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
              onMouseEnter={() => setHoveredLine('coracao')}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-gold-400 relative transition-all duration-300 ${hoveredLine === 'coracao' ? 'scale-150 bg-amber-400 shadow-[0_0_15px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-2 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            {/* Head Dot: top 47%, left 44% */}
            <div 
              style={{ top: '47%', left: '44%' }} 
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
              onMouseEnter={() => setHoveredLine('cabeca')}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-gold-400 relative transition-all duration-300 ${hoveredLine === 'cabeca' ? 'scale-150 bg-amber-400 shadow-[0_0_15px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-2 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            {/* Life Dot: top 65%, left 36% */}
            <div 
              style={{ top: '65%', left: '36%' }} 
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
              onMouseEnter={() => setHoveredLine('vida')}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-gold-400 relative transition-all duration-300 ${hoveredLine === 'vida' ? 'scale-150 bg-amber-400 shadow-[0_0_15px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-2 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            {/* Destiny Dot: top 56%, left 57% */}
            <div 
              style={{ top: '56%', left: '57%' }} 
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer"
              onMouseEnter={() => setHoveredLine('destino')}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-gold-400 relative transition-all duration-300 ${hoveredLine === 'destino' ? 'scale-150 bg-amber-400 shadow-[0_0_15px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-2 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>
          </div>

          {/* SVG Connector Lines Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Heart line: from left card right end (29, 28) to Heart Dot (51.52, 36.92) */}
            <line 
              x1="29" y1="28" x2="51.52" y2="36.92" 
              stroke={hoveredLine === 'coracao' ? '#fbbf24' : '#bca584'} 
              strokeWidth={hoveredLine === 'coracao' ? '0.6' : '0.25'} 
              className="transition-all duration-300"
              opacity={hoveredLine === 'coracao' ? '1' : '0.5'}
            />
            {/* Life line: from left card right end (29, 58) to Life Dot (44.68, 59.6) */}
            <line 
              x1="29" y1="58" x2="44.68" y2="59.6" 
              stroke={hoveredLine === 'vida' ? '#fbbf24' : '#bca584'} 
              strokeWidth={hoveredLine === 'vida' ? '0.6' : '0.25'} 
              className="transition-all duration-300"
              opacity={hoveredLine === 'vida' ? '1' : '0.5'}
            />
            {/* Head line: from right card left end (71, 32) to Head Dot (47.72, 44.48) */}
            <line 
              x1="71" y1="32" x2="47.72" y2="44.48" 
              stroke={hoveredLine === 'cabeca' ? '#fbbf24' : '#bca584'} 
              strokeWidth={hoveredLine === 'cabeca' ? '0.6' : '0.25'} 
              className="transition-all duration-300"
              opacity={hoveredLine === 'cabeca' ? '1' : '0.5'}
            />
            {/* Destiny line: from right card left end (71, 62) to Destiny Dot (52.66, 52.04) */}
            <line 
              x1="71" y1="62" x2="52.66" y2="52.04" 
              stroke={hoveredLine === 'destino' ? '#fbbf24' : '#bca584'} 
              strokeWidth={hoveredLine === 'destino' ? '0.6' : '0.25'} 
              className="transition-all duration-300"
              opacity={hoveredLine === 'destino' ? '1' : '0.5'}
            />
          </svg>

          {/* LEFT CARDS */}
          {/* Heart Line Card */}
          <div 
            style={{ left: '2%', top: '18%', width: '27%' }}
            className={`absolute z-30 transition-all duration-300 cursor-pointer ${hoveredLine === 'coracao' ? 'scale-[1.03]' : ''}`}
            onMouseEnter={() => setHoveredLine('coracao')}
            onMouseLeave={() => setHoveredLine(null)}
          >
            <div className={`flex items-start gap-4 p-4 rounded-xl glass-premium border transition-all duration-300 ${
              hoveredLine === 'coracao' ? 'border-amber-400 shadow-lg shadow-amber-500/10' : 'border-gold-300/10'
            }`}>
              <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 shadow-[0_0_15px_rgba(190,130,67,0.15)] group-hover:border-gold-400/60 transition-colors">
                <Heart className="w-4.5 h-4.5 text-gold-300" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider text-gold-400 block uppercase">Linha do</span>
                <h3 className="text-base font-serif font-bold text-gold-300 uppercase tracking-wide leading-none">Coração</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                  Relacionamentos, emoções e forma de amar.
                </p>
              </div>
            </div>
          </div>

          {/* Life Line Card */}
          <div 
            style={{ left: '2%', top: '48%', width: '27%' }}
            className={`absolute z-30 transition-all duration-300 cursor-pointer ${hoveredLine === 'vida' ? 'scale-[1.03]' : ''}`}
            onMouseEnter={() => setHoveredLine('vida')}
            onMouseLeave={() => setHoveredLine(null)}
          >
            <div className={`flex items-start gap-4 p-4 rounded-xl glass-premium border transition-all duration-300 ${
              hoveredLine === 'vida' ? 'border-amber-400 shadow-lg shadow-amber-500/10' : 'border-gold-300/10'
            }`}>
              <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 shadow-[0_0_15px_rgba(190,130,67,0.15)] group-hover:border-gold-400/60 transition-colors">
                <Sprout className="w-4.5 h-4.5 text-gold-300" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider text-gold-400 block uppercase">Linha da</span>
                <h3 className="text-base font-serif font-bold text-gold-300 uppercase tracking-wide leading-none">Vida</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                  Vitalidade, energia, mudanças e jornada de vida.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CARDS */}
          {/* Head Line Card */}
          <div 
            style={{ right: '2%', top: '22%', width: '27%' }}
            className={`absolute z-30 transition-all duration-300 cursor-pointer ${hoveredLine === 'cabeca' ? 'scale-[1.03]' : ''}`}
            onMouseEnter={() => setHoveredLine('cabeca')}
            onMouseLeave={() => setHoveredLine(null)}
          >
            <div className={`flex items-start gap-4 p-4 rounded-xl glass-premium border transition-all duration-300 ${
              hoveredLine === 'cabeca' ? 'border-amber-400 shadow-lg shadow-amber-500/10' : 'border-gold-300/10'
            }`}>
              <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 shadow-[0_0_15px_rgba(190,130,67,0.15)] group-hover:border-gold-400/60 transition-colors">
                <Brain className="w-4.5 h-4.5 text-gold-300" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider text-gold-400 block uppercase">Linha da</span>
                <h3 className="text-base font-serif font-bold text-gold-300 uppercase tracking-wide leading-none">Cabeça</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                  Pensamentos, decisões, mente e intuição.
                </p>
              </div>
            </div>
          </div>

          {/* Destiny Line Card */}
          <div 
            style={{ right: '2%', top: '52%', width: '27%' }}
            className={`absolute z-30 transition-all duration-300 cursor-pointer ${hoveredLine === 'destino' ? 'scale-[1.03]' : ''}`}
            onMouseEnter={() => setHoveredLine('destino')}
            onMouseLeave={() => setHoveredLine(null)}
          >
            <div className={`flex items-start gap-4 p-4 rounded-xl glass-premium border transition-all duration-300 ${
              hoveredLine === 'destino' ? 'border-amber-400 shadow-lg shadow-amber-500/10' : 'border-gold-300/10'
            }`}>
              <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 shadow-[0_0_15px_rgba(190,130,67,0.15)] group-hover:border-gold-400/60 transition-colors">
                <Star className="w-4.5 h-4.5 text-gold-300" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-wider text-gold-400 block uppercase">Linha do</span>
                <h3 className="text-base font-serif font-bold text-gold-300 uppercase tracking-wide leading-none">Destino</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                  Propósito, direção, carreira e caminhos que se abrem.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Desktop - Small bottom message with elegant divider */}
        <div className="hidden lg:block max-w-2xl mx-auto text-center space-y-6 mt-12 sm:mt-16 relative z-10 mb-16">
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto mb-2">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-gold-400/20 flex-grow"></div>
            <Eye className="w-5 h-5 text-gold-400/70" />
            <div className="h-[1px] bg-gradient-to-l from-transparent via-gold-400/40 to-gold-400/20 flex-grow"></div>
          </div>
          
          <p className="text-xs sm:text-sm text-stone-400 font-sans font-light leading-relaxed max-w-xl mx-auto">
            Cada mão possui um desenho único. Algumas linhas podem ser mais profundas, mais longas, mais curtas ou até mesmo diferentes da ilustração. É justamente essa combinação que torna cada leitura personalizada.
          </p>
        </div>

        {/* MOBILE RESPONSIVE MAP (Highly-interactive stacked equivalent) */}
        <div className="lg:hidden block space-y-8 max-w-xl mx-auto z-10 relative mb-12">
          
          {/* Central Hand Display with pulsing selector */}
          <div className="relative rounded-3xl overflow-hidden glass-premium shadow-2xl p-2 max-w-[300px] mx-auto border border-gold-300/15">
            <div className="absolute inset-0 bg-gradient-to-t from-gold-500/10 to-transparent pointer-events-none"></div>
            <img 
              id="image-interactive-lines-map-mobile"
              src={heroPalmImage} 
              alt="Ilustração das Linhas Principais" 
              className="w-full h-auto object-cover rounded-2xl opacity-90"
              referrerPolicy="no-referrer"
            />

            {/* Glowing active dots on mobile */}
            <div style={{ top: '38%', left: '54%' }} className="absolute -translate-x-1/2 -translate-y-1/2 z-30">
              <div className={`w-3 h-3 rounded-full bg-gold-400 relative transition-transform ${hoveredLine === 'coracao' ? 'scale-150 bg-amber-400 shadow-[0_0_12px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-1.5 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            <div style={{ top: '47%', left: '44%' }} className="absolute -translate-x-1/2 -translate-y-1/2 z-30">
              <div className={`w-3 h-3 rounded-full bg-gold-400 relative transition-transform ${hoveredLine === 'cabeca' ? 'scale-150 bg-amber-400 shadow-[0_0_12px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-1.5 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            <div style={{ top: '65%', left: '36%' }} className="absolute -translate-x-1/2 -translate-y-1/2 z-30">
              <div className={`w-3 h-3 rounded-full bg-gold-400 relative transition-transform ${hoveredLine === 'vida' ? 'scale-150 bg-amber-400 shadow-[0_0_12px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-1.5 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>

            <div style={{ top: '56%', left: '57%' }} className="absolute -translate-x-1/2 -translate-y-1/2 z-30">
              <div className={`w-3 h-3 rounded-full bg-gold-400 relative transition-transform ${hoveredLine === 'destino' ? 'scale-150 bg-amber-400 shadow-[0_0_12px_#f59e0b]' : ''}`}>
                <div className="absolute -inset-1.5 rounded-full bg-gold-400/20 animate-ping"></div>
              </div>
            </div>
          </div>

          {/* Mobile - Small bottom message with elegant divider */}
          <div className="max-w-xl mx-auto text-center space-y-5 px-4 relative z-10">
            <div className="flex items-center justify-center gap-4 max-w-xs mx-auto mb-1">
              <div className="h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-gold-400/20 flex-grow"></div>
              <Eye className="w-4.5 h-4.5 text-gold-400/70" />
              <div className="h-[1px] bg-gradient-to-l from-transparent via-gold-400/40 to-gold-400/20 flex-grow"></div>
            </div>
            
            <p className="text-xs text-stone-400 font-sans font-light leading-relaxed max-w-md mx-auto">
              Cada mão possui um desenho único. Algumas linhas podem ser mais profundas, mais longas, mais curtas ou até mesmo diferentes da ilustração. É justamente essa combinação que torna cada leitura personalizada.
            </p>
          </div>

          {/* Stacked Cards with tap interaction to toggle highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* CORAÇÃO */}
            <div 
              className={`flex items-start gap-3.5 p-4 rounded-xl glass-premium border transition-all duration-300 cursor-pointer ${
                hoveredLine === 'coracao' ? 'border-amber-400 bg-amber-500/5' : 'border-gold-300/10'
              }`}
              onClick={() => setHoveredLine(hoveredLine === 'coracao' ? null : 'coracao')}
            >
              <div className="w-9 h-9 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 text-gold-300">
                <Heart className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono tracking-wider text-gold-400 block uppercase">Linha do</span>
                <h3 className="text-sm font-serif font-bold text-gold-300 uppercase tracking-wide">Coração</h3>
                <p className="text-xs text-stone-300 font-light leading-snug">Relacionamentos, emoções e forma de amar.</p>
              </div>
            </div>

            {/* CABEÇA */}
            <div 
              className={`flex items-start gap-3.5 p-4 rounded-xl glass-premium border transition-all duration-300 cursor-pointer ${
                hoveredLine === 'cabeca' ? 'border-amber-400 bg-amber-500/5' : 'border-gold-300/10'
              }`}
              onClick={() => setHoveredLine(hoveredLine === 'cabeca' ? null : 'cabeca')}
            >
              <div className="w-9 h-9 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 text-gold-300">
                <Brain className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono tracking-wider text-gold-400 block uppercase">Linha da</span>
                <h3 className="text-sm font-serif font-bold text-gold-300 uppercase tracking-wide">Cabeça</h3>
                <p className="text-xs text-stone-300 font-light leading-snug">Pensamentos, decisões, mente e intuição.</p>
              </div>
            </div>

            {/* VIDA */}
            <div 
              className={`flex items-start gap-3.5 p-4 rounded-xl glass-premium border transition-all duration-300 cursor-pointer ${
                hoveredLine === 'vida' ? 'border-amber-400 bg-amber-500/5' : 'border-gold-300/10'
              }`}
              onClick={() => setHoveredLine(hoveredLine === 'vida' ? null : 'vida')}
            >
              <div className="w-9 h-9 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 text-gold-300">
                <Sprout className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono tracking-wider text-gold-400 block uppercase">Linha da</span>
                <h3 className="text-sm font-serif font-bold text-gold-300 uppercase tracking-wide">Vida</h3>
                <p className="text-xs text-stone-300 font-light leading-snug">Vitalidade, energia, mudanças e jornada de vida.</p>
              </div>
            </div>

            {/* DESTINO */}
            <div 
              className={`flex items-start gap-3.5 p-4 rounded-xl glass-premium border transition-all duration-300 cursor-pointer ${
                hoveredLine === 'destino' ? 'border-amber-400 bg-amber-500/5' : 'border-gold-300/10'
              }`}
              onClick={() => setHoveredLine(hoveredLine === 'destino' ? null : 'destino')}
            >
              <div className="w-9 h-9 rounded-full border border-gold-400/30 flex items-center justify-center flex-shrink-0 bg-purple-luxury/50 text-gold-300">
                <Star className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono tracking-wider text-gold-400 block uppercase">Linha do</span>
                <h3 className="text-sm font-serif font-bold text-gold-300 uppercase tracking-wide">Destino</h3>
                <p className="text-xs text-stone-300 font-light leading-snug">Propósito, direção, carreira e caminhos que se abrem.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* INTRODUÇÃO AO QUIZ (MIGRADA DO HERO)                      */}
      {/* ========================================================= */}
      <section className="pt-4 pb-4 px-4 max-w-2xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xs sm:text-sm text-stone-400 font-sans font-light mb-6 max-w-md mx-auto"
        >
          Antes de começar sua leitura completa, explore os primeiros sinais que podem revelar aspectos únicos da sua personalidade.
        </motion.p>

        {/* Mini Cards Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center max-w-md w-full mb-8 relative z-10 mx-auto px-4"
        >
          {/* CARD 1 */}
          <div
            id="descobrir-elemento-minicard"
            onClick={() => {
              const el = document.getElementById('interactive-quiz-anchor');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex flex-col justify-between text-left p-4 h-[170px] w-full rounded-2xl glass-premium hover:border-gold-300/40 hover:bg-purple-900/10 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(222,191,145,0.03)] hover:shadow-[0_0_20px_rgba(222,191,145,0.08)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gold-400/5 rounded-bl-full pointer-events-none group-hover:bg-gold-400/10 transition-colors"></div>
            <div className="flex gap-3 items-start">
              <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(239,68,68,0.2)] animate-pulse" role="img" aria-label="Fogo">🔥</span>
              <div className="space-y-1">
                <h4 className="text-sm font-serif font-medium text-white group-hover:text-gold-200 transition-colors">
                  Descobrir Meu Elemento
                </h4>
                <p className="text-xs text-stone-400 font-sans font-light leading-snug line-clamp-2">
                  Responda algumas perguntas rápidas e descubra qual dos quatro elementos representa sua personalidade.
                </p>
              </div>
            </div>
            <div className="mt-2">
              <span className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-purple-deep text-[11px] font-mono font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(190,130,67,0.3)] group-hover:shadow-[0_0_22px_rgba(222,191,145,0.6)] group-hover:scale-[1.03] animate-[pulse_2.5s_infinite]">
                Descobrir Meu Elemento <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* USER ENGAGEMENT: THE ELEMENT QUIZ CHASSIS                 */}
      {/* ========================================================= */}
      <section id="interactive-quiz-anchor" className="py-14 sm:py-18 px-4 max-w-5xl mx-auto scroll-mt-20">
        
        <div className="glass-premium rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,rgba(111,41,182,0.1),transparent)] border border-gold-300/15">
          <div className="absolute top-4 right-4 text-xs font-mono text-stone-500 hidden sm:block">TESTE DO SEU ELEMENTO</div>
          
          <AnimatePresence mode="wait">
            {!quizStarted ? (
              <motion.div 
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center max-w-2xl mx-auto py-4"
              >
                <div className="w-14 h-14 rounded-full bg-gold-400/15 border border-gold-400/30 flex items-center justify-center mx-auto mb-6">
                  <Fingerprint className="w-6 h-6 text-gold-300 animate-pulse" />
                </div>
                
                <h3 className="text-2xl sm:text-3.5xl font-serif text-white tracking-tight mb-4">
                  Qual elemento representa a sua personalidade?
                </h3>
                
                <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed mb-6">
                  Fogo, Terra, Ar ou Água. Cada elemento representa uma forma única de pensar, agir e enxergar o mundo. Descubra gratuitamente qual deles mais combina com você em menos de 30 segundos. Você pode se surpreender com o resultado.
                </p>

                {/* Micro discrete confirmation checklist */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8 text-[11px] sm:text-xs font-mono text-stone-400 tracking-wide">
                  <span className="flex items-center gap-1.5">
                    <span className="text-gold-400 font-bold">✓</span> Apenas 3 perguntas
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-gold-400 font-bold">✓</span> Resultado imediato
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-gold-400 font-bold">✓</span> Gratuito
                  </span>
                </div>

                <button
                  id="btn-start-element-quiz"
                  onClick={startQuiz}
                  className="px-10 py-4 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-purple-deep font-sans font-bold tracking-wider rounded-full hover:scale-[1.03] transition-all duration-300 text-xs sm:text-sm shadow-[0_10px_30px_rgba(190,130,67,0.25)] hover:shadow-[0_10px_40px_rgba(222,191,145,0.45)] relative flex items-center justify-center gap-2 cursor-pointer uppercase inline-flex animate-pulse-btn"
                >
                  <span>Descobrir Meu Elemento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : isScanning ? (
              <motion.div 
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-10 min-h-[300px]"
              >
                {/* Simulated high-tech holographic finger/hand scan */}
                <div className="relative mb-8 w-24 h-24 flex items-center justify-center bg-purple-950/40 rounded-full border border-gold-300/20 shadow-inner">
                  <Fingerprint className="w-12 h-12 text-gold-300 animate-pulse" />
                  
                  {/* Scanner moving beam effect */}
                  <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent animate-scanner-beam"></div>
                </div>

                <span className="text-xs font-mono text-gold-300 uppercase tracking-[0.2em] mb-2 animate-pulse">
                  Analisando canais de energia...
                </span>
                <span className="text-[11px] font-mono text-stone-500">
                  Aguarde a correspondência holográfica do elemento
                </span>
              </motion.div>
            ) : quizResult ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-4 text-center"
              >
                <div className="flex flex-col items-center max-w-2xl mx-auto">
                  
                  {/* Big iconic dynamic element visualizer */}
                  <div className="w-24 h-24 rounded-full bg-gold-400/10 border border-gold-400/35 flex items-center justify-center mb-6 relative shadow-glow">
                    {quizResult === 'fogo' && <Flame className="w-12 h-12 text-gold-300" />}
                    {quizResult === 'terra' && <Mountain className="w-12 h-12 text-gold-300" />}
                    {quizResult === 'ar' && <Wind className="w-12 h-12 text-gold-300" />}
                    {quizResult === 'agua' && <Droplet className="w-12 h-12 text-gold-300" />}
                  </div>

                  <h3 className="text-2.5xl sm:text-4xl font-serif text-white tracking-tight mb-2">
                    {elementDetails[quizResult].title}
                  </h3>
                  
                  <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed mb-8">
                    {elementDetails[quizResult].description}
                  </p>

                  <div className="w-full text-left bg-purple-luxury/30 border border-gold-300/10 rounded-2xl p-6 sm:p-8 mb-8 space-y-4">
                    <h4 className="text-xs font-mono text-gold-300 uppercase tracking-widest">// SEUS PADRÕES COMPORTAMENTAIS MAIS FORTES:</h4>
                    {elementDetails[quizResult].traits.map((tr, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400 px-0 shadow-glow flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-sans text-stone-300 font-light leading-relaxed">{tr}</span>
                      </div>
                    ))}
                    
                    <div className="h-px bg-gold-400/10 my-4" />
                    
                    <p className="text-xs font-mono text-purple-300/80 bg-purple-900/20 px-3 py-2 rounded inline-block">
                      {elementDetails[quizResult].guideline}
                    </p>
                  </div>

                </div>

                {/* Visual Separator & Spacing */}
                <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gold-400/15 text-center max-w-xl mx-auto">
                  <h5 className="text-xl sm:text-2xl font-serif text-gold-300 tracking-tight mb-4 text-glow-gold">
                    Isso é apenas o começo.
                  </h5>
                  <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed mb-3">
                    O elemento representa apenas uma parte da sua leitura.
                  </p>
                  <p className="text-stone-400 font-sans font-light text-xs sm:text-sm leading-relaxed mb-8">
                    A análise completa interpreta diversos outros sinais presentes nas suas mãos para revelar aspectos muito mais profundos sobre você.
                  </p>

                  {/* Minimalist locked/unlocked preview list */}
                  <div className="max-w-xs mx-auto mb-10 text-left bg-purple-950/40 rounded-2xl p-6 border border-gold-400/10 space-y-3.5 shadow-xl">
                    <div className="flex items-center gap-3 text-gold-300 text-sm font-sans font-medium">
                      <span className="text-emerald-500 font-bold text-base">✓</span>
                      <span>Elemento — Descoberto</span>
                    </div>
                    {[
                      "Linhas da Mão",
                      "Personalidade",
                      "Amor e Conexões",
                      "Carreira e Propósito",
                      "Dinheiro",
                      "Grandes Mudanças",
                      "Talentos Naturais",
                      "Padrões Emocionais"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-stone-500 text-sm font-sans">
                        <span className="text-stone-600 text-xs">🔒</span>
                        <span className="font-light text-stone-400">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Call to Actions */}
                  <div className="flex flex-col items-center gap-5 mt-8">
                    <button 
                      onClick={restartQuiz}
                      className="text-xs font-mono text-stone-400 hover:text-white transition-colors cursor-pointer"
                    >
                      ← Repetir análise rápida
                    </button>

                    <button
                      onClick={scrollToNextSection}
                      className="px-10 py-4 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-purple-deep font-sans font-bold tracking-wider rounded-full hover:scale-[1.03] transition-all duration-300 text-xs sm:text-sm shadow-[0_10px_30px_rgba(190,130,67,0.25)] hover:shadow-[0_10px_40px_rgba(222,191,145,0.45)] relative flex items-center justify-center gap-2 cursor-pointer uppercase inline-flex animate-pulse-btn text-center"
                    >
                      <span>Continuar Descobrindo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={scrollToOffer}
                      className="px-6 py-2.5 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 hover:text-gold-200 border border-gold-500/30 hover:border-gold-500/50 font-sans font-medium tracking-wide rounded-full text-xs sm:text-sm transition-all duration-300 shadow-[0_4px_12px_rgba(190,130,67,0.15)] hover:shadow-[0_4px_16px_rgba(190,130,67,0.25)] hover:scale-[1.02] cursor-pointer text-center inline-flex items-center gap-1.5 justify-center mt-2"
                    >
                      <span>✨ Quero Minha Leitura Agora!</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              // QUESTIONS PATHWAY
              <motion.div 
                key={currentQuestion}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono text-gold-400 tracking-wider">
                    PERGUNTA {currentQuestion + 1} DE {questions.length}
                  </span>
                  <div className="flex gap-1">
                    {questions.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`w-8 h-1 rounded ${idx <= currentQuestion ? 'bg-gold-400' : 'bg-purple-950'}`}
                      />
                    ))}
                  </div>
                </div>

                <h4 className="text-base sm:text-lg md:text-xl font-serif text-white leading-snug mb-5">
                  {questions[currentQuestion].text}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {questions[currentQuestion].options.map((opt, oIdx) => {
                    const OptIcon = opt.icon;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleQuizOption(opt.value)}
                        className="w-full text-left p-3 sm:p-3.5 rounded-xl border border-white/5 bg-purple-deep/40 hover:bg-gradient-to-r hover:from-purple-900/40 hover:to-purple-800/40 hover:border-gold-300/30 transition-all duration-300 flex items-center gap-3 cursor-pointer text-stone-300 hover:text-white"
                      >
                        <div className="w-8 h-8 rounded-lg bg-purple-950/80 flex items-center justify-center flex-shrink-0 border border-white/5">
                          <OptIcon className="w-4 h-4 text-gold-400" />
                        </div>
                        <span className="text-xs sm:text-[13px] font-sans font-light leading-snug">
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </section>

      {/* ========================================================= */}
      {/* SEÇÃO EXTRA — DEPOIMENTOS REALISTAS DO TESTE DO ELEMENTO   */}
      {/* ========================================================= */}
      <section id="depoimentos-quiz" className="scroll-mt-6 py-14 sm:py-18 px-4 bg-purple-deep/30 border-y border-gold-400/5 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight">
              Quem já descobriu seu elemento
            </h2>
            <div className="w-12 h-px bg-gold-400/40 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Depoimento 1 */}
            <div className="glass-premium rounded-2xl p-6 sm:p-8 relative border border-gold-300/10 hover:border-gold-300/20 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-gold-400">
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                </div>
                <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed italic mb-6">
                  "Confesso que fiz o teste do elemento por curiosidade, mas fiquei boba com o resultado. Meu elemento deu Água e tudo fez muito sentido! Explicou exatamente como eu absorvo a energia dos outros e por que me cobro tanto nos relacionamentos. Foi um abraço na alma."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-8 h-8 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-300 font-serif text-xs font-bold">
                  AC
                </div>
                <div>
                  <h4 className="text-sm font-serif font-medium text-white">Amanda Costa</h4>
                  <span className="text-[10px] font-mono text-stone-500 block">31 anos • Elemento Água</span>
                </div>
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="glass-premium rounded-2xl p-6 sm:p-8 relative border border-gold-300/10 hover:border-gold-300/20 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-gold-400">
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                  <Star className="w-4 h-4 fill-gold-400" />
                </div>
                <p className="text-stone-300 font-sans font-light text-sm sm:text-base leading-relaxed italic mb-6">
                  "Sempre fui um cara mais racional e pé no chão, e no meu teste deu o elemento Terra. A análise descreveu certinho o meu jeito de planejar a vida e o motivo de eu travar quando as coisas fogem do meu controle. Me deu uma clareza que eu não esperava."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-8 h-8 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-300 font-serif text-xs font-bold">
                  RS
                </div>
                <div>
                  <h4 className="text-sm font-serif font-medium text-white">Ricardo Santos</h4>
                  <span className="text-[10px] font-mono text-stone-500 block">35 anos • Elemento Terra</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SEÇÃO 2 — O QUE A LEITURA REVELA (COLLAPSIBLE SPHERES)     */}
      {/* ========================================================= */}
      <section id="revelas" className="pt-14 pb-6 sm:pt-18 sm:pb-8 px-4 bg-purple-luxury relative border-y border-gold-400/5 overflow-hidden">
        
        {/* Background glow in Section 2 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-900/10 rounded-full filter blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono tracking-[0.25em] uppercase text-gold-400 block mb-3">
              MAPA PESSOAL
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-snug">
              O que suas mãos podem revelar sobre você?
            </h2>
            <div className="w-12 h-0.5 bg-gold-400/40 mx-auto mt-5 mb-6"></div>
            <p className="text-stone-300 font-sans font-light sm:text-lg leading-relaxed">
              Sua leitura vai muito além das linhas principais. Cada detalhe da sua mão é analisado em conjunto para revelar padrões da sua personalidade, talentos naturais, relacionamentos, carreira, dinheiro e os caminhos que mais influenciam a sua vida.
            </p>
          </div>

          {/* Collapsible Cards List (Accordion Style) for Spheres */}
          <div className="max-w-4xl mx-auto space-y-4">
            {spheres.map((sphere) => {
              const isExpanded = expandedSphereId === sphere.id;
              return (
                <div 
                  key={sphere.id}
                  className={`glass-premium rounded-2xl border transition-all duration-300 overflow-hidden glow-gold group ${
                    isExpanded 
                      ? 'border-gold-300/30 bg-purple-luxury/80 shadow-[0_4px_30px_rgba(190,130,67,0.15)]' 
                      : 'border-gold-300/10 bg-purple-deep/40 hover:border-gold-300/20'
                  }`}
                >
                  {/* Header Row */}
                  <button
                    id={`btn-toggle-sphere-${sphere.id}`}
                    onClick={() => setExpandedSphereId(isExpanded ? '' : sphere.id)}
                    className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 cursor-pointer flex items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-base sm:text-xl font-serif font-medium text-white group-hover:text-gold-200 transition-colors">
                        {sphere.question}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {!isExpanded && (
                        <span className="hidden sm:inline text-xs font-mono text-stone-500 tracking-wider">
                          Clique para abrir
                        </span>
                      )}
                      <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isExpanded 
                          ? 'bg-gold-400/15 border-gold-400/40 text-gold-300 rotate-180' 
                          : 'bg-white/5 border-white/10 text-stone-400'
                      }`}>
                        <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                      </div>
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 sm:px-8 sm:pb-8 border-t border-gold-400/10 pt-6">
                          {/* Decisive concept description */}
                          <p className="text-stone-300 font-sans leading-relaxed text-sm sm:text-base font-light">
                            {sphere.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Action phrase and button leading to offer */}
          <div className="mt-10 text-center space-y-6">
            <p className="text-sm sm:text-base text-gold-300 font-serif font-medium tracking-wide max-w-xl mx-auto leading-relaxed text-glow-gold">
              ✨ É exatamente isso que você recebe na sua Leitura completa.
            </p>
            <div className="pt-2">
              <button
                onClick={scrollToOffer}
                className="px-10 py-4 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-purple-deep font-sans font-bold tracking-wider rounded-full hover:scale-[1.03] transition-all duration-300 text-xs sm:text-sm shadow-[0_10px_30px_rgba(190,130,67,0.25)] hover:shadow-[0_10px_40px_rgba(222,191,145,0.45)] relative flex items-center justify-center gap-2 cursor-pointer uppercase inline-flex animate-pulse-btn"
              >
                <span>✨ Quero minha leitura completa agora</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>



      {/* ========================================================= */}
      {/* SEÇÃO 3 — COMO FUNCIONA (ELEGANT TIME-LINE IN 4 STEPS)      */}
      {/* ========================================================= */}
      <section id="passos" className="pt-6 pb-14 sm:pt-8 sm:pb-18 px-4 max-w-7xl mx-auto overflow-hidden">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 animate-float-slow">
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-gold-400 block mb-3">
            COMO FUNCIONA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
            É simples. Em apenas 4 passos sua leitura estará com você.
          </h2>
          <div className="w-12 h-px bg-gold-400/40 mx-auto mt-4 mb-6"></div>
          <p className="text-stone-400 font-sans font-light sm:text-lg leading-relaxed">
            Todo o atendimento acontece pelo WhatsApp. Você será acompanhado por uma pessoa durante todo o processo e receberá sua leitura personalizada em até 24 horas.
          </p>
        </div>
 
        {/* Timeline Desktop Representation with gold tracer */}
        <div className="relative mt-16">
          {/* Subtle horizontal connecting border layout in desktop desktops */}
          <div className="absolute top-[40px] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400/15 to-transparent hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Step 1 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-2 text-6xl font-serif text-gold-400/5 font-bold select-none group-hover:text-gold-400/10 transition-colors duration-300">01</div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-deep to-purple-luxury border border-gold-400/30 flex items-center justify-center z-10 relative mb-6 glow-gold transition-all duration-300 group-hover:border-gold-400/60">
                <CreditCard className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-lg font-serif font-medium text-white mb-2 group-hover:text-gold-200 transition-colors duration-300">1. Faça Sua Compra</h3>
              <p className="text-stone-400 font-sans font-light text-sm leading-relaxed">
                Finalize sua compra com total segurança. Assim que o pagamento for confirmado, você será direcionado automaticamente para o nosso WhatsApp para iniciar sua leitura personalizada.
              </p>
            </div>
 
            {/* Step 2 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-2 text-6xl font-serif text-gold-400/5 font-bold select-none group-hover:text-gold-400/10 transition-colors duration-300">02</div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-deep to-purple-luxury border border-gold-400/30 flex items-center justify-center z-10 relative mb-6 glow-gold transition-all duration-300 group-hover:border-gold-400/60">
                <Camera className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-lg font-serif font-medium text-white mb-2 group-hover:text-gold-200 transition-colors duration-300">2. Envie as Fotos das Suas Mãos</h3>
              <p className="text-stone-400 font-sans font-light text-sm leading-relaxed">
                No WhatsApp, enviaremos instruções simples mostrando exatamente como fotografar suas mãos. Basta seguir o passo a passo e enviar as imagens.
              </p>
            </div>
 
            {/* Step 3 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-2 text-6xl font-serif text-gold-400/5 font-bold select-none group-hover:text-gold-400/10 transition-colors duration-300">03</div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-deep to-purple-luxury border border-gold-400/30 flex items-center justify-center z-10 relative mb-6 glow-gold transition-all duration-300 group-hover:border-gold-400/60">
                <Search className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-lg font-serif font-medium text-white mb-2 group-hover:text-gold-200 transition-colors duration-300">3. Fazemos Sua Análise</h3>
              <p className="text-stone-400 font-sans font-light text-sm leading-relaxed">
                Nossa equipe analisa cada detalhe das suas mãos de forma individual para criar uma leitura totalmente personalizada, feita especialmente para você.
              </p>
            </div>
 
            {/* Step 4 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-2 text-6xl font-serif text-gold-400/5 font-bold select-none group-hover:text-gold-400/10 transition-colors duration-300">04</div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-deep to-purple-luxury border border-gold-400/30 flex items-center justify-center z-10 relative mb-6 glow-gold transition-all duration-300 group-hover:border-gold-400/60">
                <MessageCircle className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-lg font-serif font-medium text-white mb-2 group-hover:text-gold-200 transition-colors duration-300">4. Receba Sua Leitura</h3>
              <p className="text-stone-400 font-sans font-light text-sm leading-relaxed">
                Em até 24 horas, você receberá diretamente no WhatsApp um PDF Premium personalizado e um áudio explicativo de até 20 minutos com a interpretação completa da sua leitura.
              </p>
            </div>
 
          </div>
        </div>

      </section>

      {/* ========================================================= */}
      {/* SEÇÃO — O QUE VOCÊ VAI RECEBER                            */}
      {/* ========================================================= */}
      <section id="oque-receber" className="py-14 sm:py-18 px-4 max-w-5xl mx-auto text-center relative z-10 border-t border-gold-400/10">
        <div className="max-w-3xl mx-auto mb-10">
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-gold-400 block mb-3">
            CONTEÚDO EXCLUSIVO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white tracking-tight leading-tight">
            O que você vai receber
          </h2>
          <div className="w-12 h-px bg-gold-400/40 mx-auto mt-4 mb-6"></div>
          <p className="text-stone-400 font-sans font-light sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Em até 24 horas, você receberá um material criado exclusivamente para você, reunindo as interpretações das suas mãos em um relatório ilustrado e um áudio explicativo que transforma cada descoberta em algo simples, claro e fácil de compreender.
          </p>
        </div>

        {/* Compact Badges above the image */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-200 text-[11px] sm:text-xs font-sans font-medium tracking-wide shadow-sm">
            <span>📖</span> Relatório Premium
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-200 text-[11px] sm:text-xs font-sans font-medium tracking-wide shadow-sm">
            <span>🎧</span> Áudio Personalizado
          </span>
        </div>

        {/* Mockup Image Display */}
        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden glass-premium p-1 sm:p-2 border border-gold-400/20 shadow-[0_0_30px_rgba(190,130,67,0.1)] hover:border-gold-400/30 hover:shadow-[0_0_40px_rgba(222,191,145,0.15)] transition-all duration-500">
          <img 
            src={whatYouReceiveImage} 
            alt="O que você vai receber" 
            className="w-full h-auto rounded-xl object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>



      {/* ========================================================= */}
      {/* SEÇÃO 5 — DEPOIMENTOS (EMOTIONAL & SYSTEM REALISTIC REVIEWS) */}
      {/* ========================================================= */}
      <section id="depoimentos" className="pt-14 pb-4 sm:pt-18 sm:pb-6 px-4 max-w-7xl mx-auto overflow-hidden">
        
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/5 border border-gold-400/20 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider text-gold-300 uppercase">
            ⭐ Avaliação média 4,9/5 baseada em leituras realizadas
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white tracking-tight leading-tight">
            Veja o que as pessoas descobriram depois de receber sua leitura
          </h2>
          <div className="w-12 h-px bg-gold-400/40 mx-auto mt-5 mb-6"></div>
          <p className="text-stone-400 font-sans font-light sm:text-lg leading-relaxed">
            Mais de 2.300 pessoas já exploraram os sinais escondidos em suas mãos. Estas são algumas das experiências compartilhadas por quem decidiu ir além da curiosidade.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-3xl mx-auto px-1 sm:px-12 select-none">
          {/* Main Slide Card with AnimatePresence */}
          <div className="relative overflow-hidden py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  const swipeThreshold = 50;
                  if (info.offset.x < -swipeThreshold) {
                    setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
                  } else if (info.offset.x > swipeThreshold) {
                    setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
                  }
                }}
                className="glass-premium rounded-2xl p-6 sm:p-8 flex flex-col justify-between glow-gold border border-gold-300/10 relative overflow-hidden cursor-grab active:cursor-grabbing group min-h-[300px]"
              >
                {/* Elegant background corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-400/5 to-transparent pointer-events-none" />
                
                <div>
                  {/* Header: User Profiling */}
                  <div className="flex items-center gap-4 mb-5 sm:mb-6">
                    <img 
                      src={testimonialsData[activeTestimonial].avatar} 
                      alt={testimonialsData[activeTestimonial].name} 
                      className="w-12 h-12 rounded-full border border-gold-300/25 object-cover shadow-[0_0_15px_rgba(222,191,145,0.1)]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-sm sm:text-base font-serif font-medium text-white leading-tight">
                          {testimonialsData[activeTestimonial].name}
                        </h4>
                        <span className="text-[10px] font-mono text-stone-500">
                          {testimonialsData[activeTestimonial].age}
                        </span>
                      </div>
                      <p className="text-[10px] sm:text-[11px] font-mono text-gold-300/70">
                        {testimonialsData[activeTestimonial].role}
                      </p>
                      
                      <div className="flex items-center gap-0.5 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <p className="text-stone-300 font-sans font-light text-xs sm:text-sm leading-relaxed italic pr-1">
                    "{testimonialsData[activeTestimonial].text}"
                  </p>
                </div>
                
                {/* Footer verification tag */}
                <div className="mt-6 sm:mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-stone-500">
                  <span className="text-gold-400/50 uppercase tracking-wider font-semibold">
                    {testimonialsData[activeTestimonial].tag}
                  </span>
                  <span>
                    {testimonialsData[activeTestimonial].time}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right Controls for Desktop */}
          <button
            onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)}
            className="absolute left-[-20px] sm:left-[-12px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-purple-deep/90 hover:bg-gold-500/20 text-gold-300 hover:text-white border border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg hidden sm:flex"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length)}
            className="absolute right-[-20px] sm:right-[-12px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-purple-deep/90 hover:bg-gold-500/20 text-gold-300 hover:text-white border border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg hidden sm:flex"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel indicator dots and mobile helpers */}
        <div className="flex flex-col items-center justify-center gap-4 mt-4">

          {/* Indicators & Mobile Arrow Controls */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)}
              className="w-8 h-8 rounded-full bg-purple-deep border border-gold-500/20 flex items-center justify-center text-gold-300 sm:hidden active:bg-gold-500/20 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx ? 'w-6 bg-gold-400' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Ir para slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length)}
              className="w-8 h-8 rounded-full bg-purple-deep border border-gold-500/20 flex items-center justify-center text-gold-300 sm:hidden active:bg-gold-500/20 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </section>

      {/* ========================================================= */}
      {/* SEÇÃO FINAL — OFERTA (PRECISE PLACE FOR BUTTON, ONLY HERE)  */}
      {/* ========================================================= */}
      <section id="oferta-ancora" className="pt-8 pb-18 sm:pt-10 sm:pb-22 px-4 bg-purple-deep relative overflow-hidden scroll-mt-6">
        
        {/* Soft yellow and purple glows to center eyes on the Pricing */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-950/20 rounded-full filter blur-[150px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gold-400/5 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Main Premium Card */}
          <div className="max-w-[700px] mx-auto rounded-[28px] p-8 sm:p-12 md:p-[48px] bg-purple-luxury/60 border border-gold-300/12 backdrop-blur-xl relative overflow-hidden shadow-[0_20px_50px_rgba(6,2,12,0.8),0_0_40px_rgba(139,92,246,0.04)]">
            
            {/* Subtle glow layer */}
            <div className="absolute inset-0 bg-gradient-to-b from-gold-400/2 via-transparent to-purple-900/5 pointer-events-none"></div>
            
            {/* 1. TOP BADGE / SELO */}
            <div className="mb-6 flex justify-center">
              <span className="inline-flex items-center text-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-gold-500/15 to-gold-400/10 border border-gold-400/30 text-gold-200 text-[11px] sm:text-xs font-sans font-medium tracking-wide shadow-[0_2px_12px_rgba(190,130,67,0.05)] max-w-full">
                ✨ Cada análise é feita manualmente, exclusivamente para as suas mãos.
              </span>
            </div>

            {/* Highlighted text block below badge and above title */}
            <div className="text-center mb-8 px-4 py-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/15 max-w-md mx-auto">
              <p className="text-xs sm:text-sm text-stone-200 font-sans font-light leading-relaxed">
                Por isso, atendemos um número limitado de pessoas por dia.
              </p>
              <p className="text-xs sm:text-sm text-amber-400 font-sans font-semibold mt-1">
                Restam apenas 7 vagas para iniciar sua análise hoje.
              </p>
            </div>

            {/* 2. TITLE & SUBTITLE */}
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white tracking-tight leading-tight mb-3">
                Sua leitura personalizada completa
              </h3>
              <p className="text-stone-300 font-sans font-light text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
                Uma interpretação completa criada para revelar sua personalidade, talentos, relacionamentos, carreira, dinheiro e os padrões que mais influenciam a sua trajetória.
              </p>
            </div>

            {/* 3. PREÇO */}
            <div className="flex flex-col items-center justify-center my-10 border-y border-gold-300/10 py-6">
              <span className="text-stone-400 text-xs sm:text-sm line-through tracking-wide mb-1">
                De R$ 297,90
              </span>
              <div className="flex items-baseline justify-center gap-2 sm:gap-3 flex-wrap">
                <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-sans text-glow-gold">
                  R$ 127,90
                </span>
                <span className="text-stone-300 text-sm sm:text-base font-sans font-medium">
                  ou 12x de R$ 12,74
                </span>
              </div>
            </div>

            {/* 4. BENEFÍCIOS LIST */}
            <div className="max-w-md mx-auto mb-10 space-y-3 text-left px-4">
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">✨</span>
                <span className="text-xs sm:text-sm font-sans font-light">Seu Mapa da Vida criado exclusivamente para você</span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">📖</span>
                <span className="text-xs sm:text-sm font-sans font-light">Relatório Premium ilustrado e fácil de entender</span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">🎧</span>
                <span className="text-xs sm:text-sm font-sans font-light">Áudio personalizado de até 20 minutos com a interpretação completa</span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">💬</span>
                <span className="text-xs sm:text-sm font-sans font-light">Atendimento individual pelo WhatsApp durante todo o processo</span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">⚡</span>
                <span className="text-xs sm:text-sm font-sans font-light">Receba tudo em até 24 horas</span>
              </div>
              <div className="flex items-start gap-3 text-stone-200">
                <span className="text-base flex-shrink-0">🔒</span>
                <span className="text-xs sm:text-sm font-sans font-light">Pagamento único, sem mensalidades</span>
              </div>
            </div>

            {/* 5. LUXURIOUS BUTTON */}
            <div className="w-full max-w-[92%] sm:max-w-[85%] mx-auto relative group mb-6 flex justify-center">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-amber-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
              
              <a 
                id="btn-purchase-palm-reading"
                href="https://go.perfectpay.com.br/PPU38CQDP4F" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 sm:py-5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-purple-deep font-sans font-bold tracking-wider rounded-full hover:scale-[1.03] transition-all duration-300 text-xs sm:text-sm md:text-base px-4 sm:px-8 relative flex items-center justify-center gap-2 cursor-pointer z-10 uppercase animate-pulse-btn text-center shadow-[0_10px_30px_rgba(190,130,67,0.25)] hover:shadow-[0_10px_40px_rgba(222,191,145,0.45)]"
              >
                <span>Quero Minha Leitura Personalizada</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>

            {/* Below Button text */}
            <div className="text-center mb-8">
              <p className="text-[11px] font-mono text-stone-400/80 italic">
                Você está a poucos minutos de descobrir uma nova forma de enxergar a si mesmo.
              </p>
            </div>

            {/* 6. TRUST & CONFIDENCE BAR */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-stone-400 text-[10px] sm:text-xs font-mono uppercase tracking-wider">
              <span>🔒 Pagamento seguro</span>
              <span className="text-gold-400/40">•</span>
              <span>Acesso imediato</span>
              <span className="text-gold-400/40">•</span>
              <span>Garantia de satisfação</span>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* FOOTER SECTION: MINIMALIST, HIGH-END BRANDING             */}
      {/* ========================================================= */}
      <footer id="footer" className="py-12 px-4 border-t border-white/5 bg-purple-deep text-center relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-stone-500 font-sans text-xs">
          
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-white font-serif text-sm tracking-wide font-medium">LEITURA DE MÃOS PREMIUM</span>
            <span>Estudos Morfológicos e Quirologia Integrativa.</span>
          </div>



          <div className="flex flex-col items-center md:items-end gap-1 font-mono text-[10px]">
            <span>© {new Date().getFullYear()} Leitura de Mãos Premium. Todos os direitos reservados.</span>
            <span>Desenhado para fins de autoconhecimento psíquico e existencial.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
