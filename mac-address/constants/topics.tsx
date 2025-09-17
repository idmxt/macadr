import React, { useState, useEffect, useCallback } from 'react';
import type { Topic } from '../types';

// Helper Components for Slides
const SlideTitle: React.FC<{ children: React.ReactNode; small?: boolean }> = ({ children, small }) => (
    <h1 className={`${small ? 'text-3xl' : 'text-4xl'} font-bold text-gray-900 dark:text-white mb-6 text-center`}>{children}</h1>
);

const SlideText: React.FC<{ children: React.ReactNode; align?: 'left' | 'center' | 'right' }> = ({ children, align = 'center' }) => (
    <p className={`text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto text-${align}`}>{children}</p>
);

const SlideList: React.FC<{ items: string[] | React.ReactNode[] }> = ({ items }) => (
    <ul className="list-disc text-left mx-auto max-w-3xl text-lg space-y-3 pl-6 text-gray-700 dark:text-gray-300">
        {items.map((item, index) =>
            typeof item === 'string'
                ? <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
                : <li key={index}>{item}</li>
        )}
    </ul>
);

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-800 text-white font-mono rounded-lg p-4 text-left text-sm max-w-2xl mx-auto my-4 overflow-x-auto">
        <code>{children}</code>
    </pre>
);

const Diagram: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => (
    <div className="my-6 max-w-3xl mx-auto p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800/50">
        {title && <h3 className="text-lg font-semibold text-center mb-4">{title}</h3>}
        <div className="font-mono text-center leading-relaxed whitespace-pre-wrap">
            {children}
        </div>
    </div>
);


// Speed Control for Animations
type AnimationSpeed = 'slow' | 'medium' | 'fast';
const animationSpeeds: Record<AnimationSpeed, number> = {
  slow: 2000,
  medium: 1200,
  fast: 700,
};

interface SpeedControlProps {
  speed: AnimationSpeed;
  setSpeed: (speed: AnimationSpeed) => void;
}

const SpeedControl: React.FC<SpeedControlProps> = ({ speed, setSpeed }) => (
    <div className="flex justify-center items-center space-x-2 mt-3">
      <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Жылдамдық:</span>
      {(['slow', 'medium', 'fast'] as AnimationSpeed[]).map(s => (
        <button
          key={s}
          onClick={() => setSpeed(s)}
          className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${
            speed === s
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500'
          }`}
        >
          {s === 'slow' ? 'Баяу' : s === 'medium' ? 'Орташа' : 'Жылдам'}
        </button>
      ))}
    </div>
);

// Interactive Quiz Component
interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

interface QuizProps {
  questions: QuizQuestion[];
  title: string;
}

const Quiz: React.FC<QuizProps> = ({ questions, title }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    if (selectedAnswer === currentQuestion.correctAnswerIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleRestart = () => {
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setScore(0);
  }

  if (currentQuestionIndex >= questions.length) {
      return (
          <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">{title} - Нәтиже</h2>
              <p className="text-xl mb-6">Сіздің нәтижеңіз: {score} / {questions.length}</p>
              <button
                onClick={handleRestart}
                className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow hover:bg-indigo-700 transition-colors"
              >
                Қайта бастау
              </button>
          </div>
      )
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">{title}</h2>
      <p className="text-md text-gray-600 dark:text-gray-400 mb-6">Сұрақ {currentQuestionIndex + 1} / {questions.length}</p>

      <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg mb-6">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">{currentQuestion.question}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option, index) => {
          const isCorrect = index === currentQuestion.correctAnswerIndex;
          const isSelected = selectedAnswer === index;

          let buttonClass = "p-4 rounded-lg text-left transition-all duration-200 border-2";
          
          if (showResult) {
              if (isCorrect) {
                  buttonClass += " bg-green-100 border-green-500 text-green-800 dark:bg-green-900/50 dark:border-green-500 dark:text-green-300";
              } else if (isSelected && !isCorrect) {
                  buttonClass += " bg-red-100 border-red-500 text-red-800 dark:bg-red-900/50 dark:border-red-500 dark:text-red-300";
              } else {
                  buttonClass += " bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 opacity-70";
              }
          } else {
              if (isSelected) {
                  buttonClass += " bg-blue-100 border-blue-500 ring-2 ring-blue-400 dark:bg-blue-900/50 dark:border-blue-500";
              } else {
                  buttonClass += " bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50";
              }
          }
          
          return (
            <button key={index} onClick={() => handleAnswerSelect(index)} disabled={showResult} className={buttonClass}>
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        {showResult ? (
          <button onClick={handleNextQuestion} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition-colors">
            {currentQuestionIndex === questions.length -1 ? 'Нәтижені көру' : 'Келесі сұрақ'}
          </button>
        ) : (
          <button onClick={handleCheckAnswer} disabled={selectedAnswer === null} className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-md shadow hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
            Тексеру
          </button>
        )}
      </div>
    </div>
  );
};

const MacAddressDecoder: React.FC = () => {
    const [macAddress, setMacAddress] = useState('40:A3:CC:8F:B1:0A');
    const [result, setResult] = useState('');

    const ouiData: Record<string, string> = {
        '000393': 'Apple, Inc.', '000502': 'Apple, Inc.', '00A040': 'Apple, Inc.', '40A3CC': 'Apple, Inc.', 'F8:4D:89': 'Apple, Inc.',
        '001B63': 'Cisco Systems, Inc', '00A38E': 'Cisco Systems, Inc', 'D4A02A': 'Cisco Systems, Inc', '00000C': 'Cisco Systems, Inc',
        '98FA9B': 'Intel Corporation', 'A0369F': 'Intel Corporation', 'BCE145': 'Intel Corporation',
        '001422': 'Dell Inc.', 'A4BADB': 'Dell Inc.',
        '001C23': 'Hewlett Packard', '3CD92B': 'Hewlett Packard',
        '00E04C': 'Realtek Semiconductor Corp.',
        'B4AE2B': 'Samsung Electronics Co.,Ltd',
    };

    const handleDecode = useCallback(() => {
        const cleanedMac = macAddress.replace(/[:.-]/g, '').toUpperCase();
        if (cleanedMac.length < 6) {
            setResult('Жарамсыз MAC мекенжайы.');
            return;
        }
        const oui = cleanedMac.substring(0, 6);
        const vendor = ouiData[oui] || 'Өндіруші белгісіз';
        setResult(`Өндіруші (OUI: ${oui}): ${vendor}`);
    }, [macAddress]);

    useEffect(() => {
        handleDecode(); // Decode on initial load
    }, [handleDecode]);

    return (
        <div className="w-full max-w-xl mx-auto mt-4 p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg">
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                    type="text"
                    value={macAddress}
                    onChange={(e) => setMacAddress(e.target.value)}
                    className="flex-grow p-2 border rounded-md font-mono w-full dark:bg-gray-700 dark:border-gray-500"
                    placeholder="MAC-мекенжайды енгізіңіз"
                />
                <button
                    onClick={handleDecode}
                    className="w-full sm:w-auto px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-semibold"
                >
                    Анықтау
                </button>
            </div>
            {result && (
                <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-md text-center font-semibold">
                    {result}
                </div>
            )}
        </div>
    );
};

const arpSteps = [
    "Бастау үшін 'Бастау' түймесін басыңыз.", // 0
    "PC A (192.168.1.10) PC B-ге (192.168.1.20) деректер жібергісі келеді.", // 1
    "PC A ARP кэшін тексереді... PC B-ге жазба жоқ.", // 2
    "PC A ARP сұранысын (Broadcast) жібереді: '192.168.1.20 кімде?'", // 3
    "Коммутатор сұранысты барлық порттарға көшіріп жібереді (PC B, PC C).", // 4
    "PC C сұранысты қабылдайды, бірақ IP өзінікі емес болғандықтан, елемейді.", // 5
    "PC B сұранысты қабылдайды, IP өзінікі екенін көреді.", // 6
    "PC B ARP жауабын (Unicast) тікелей PC A-ға жібереді: '192.168.1.20 менде, MAC: 0B:..'", // 7
    "PC A жауапты қабылдап, ARP кэшін жаңартады.", // 8
    "Енді PC A деректерді тікелей PC B-ге жібере алады!", // 9
    "Процесс аяқталды." // 10
];
const maxArpStep = arpSteps.length - 1;

const ArpSimulator: React.FC = () => {
    const [step, setStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState<AnimationSpeed>('medium');
    const [arpCache, setArpCache] = useState<Record<string, string>>({});

    const handleReset = useCallback(() => {
        setIsPlaying(false);
        setStep(0);
        setArpCache({});
    }, []);

    useEffect(() => {
        let timer: number;
        if (isPlaying && step < maxArpStep) {
            timer = window.setTimeout(() => {
                if (step === 8) {
                    setArpCache({ '192.168.1.20': '0B:1B:2C:3D:4E:5F' });
                }
                setStep(s => s + 1);
            }, animationSpeeds[speed]);
        } else if (step >= maxArpStep) {
            setIsPlaying(false);
        }
        return () => clearTimeout(timer);
    }, [isPlaying, step, speed]);
    
    const getPacketStyle = () => {
        let style: React.CSSProperties = { opacity: 0, transition: `all ${animationSpeeds[speed]}ms ease-in-out` };
        switch(step) {
            case 3: style = {...style, opacity: 1, top: '25%', left: '15%' }; break;
            case 4: style = {...style, opacity: 1, top: '50%', left: '48%' }; break;
            case 7: style = {...style, opacity: 1, top: '75%', left: '85%'}; break;
            case 8: style = {...style, opacity: 1, top: '25%', left: '15%'}; break;
            case 9: style = {...style, opacity: 1, top: '25%', left: '15%'}; break;
            case 10: style = {...style, opacity: 1, top: '75%', left: '85%'}; break;
        }
        return style;
    };
    
    const Packet = () => {
        if (step < 3 || step > 10) return null;
        const isRequest = step >= 3 && step <=6;
        const isReply = step === 7 || step === 8;
        const isData = step >= 9;

        let text = '';
        let color = 'bg-gray-400';
        if (isRequest) { text = 'ARP Request'; color = 'bg-yellow-500'; }
        if (isReply) { text = 'ARP Reply'; color = 'bg-green-500'; }
        if (isData) { text = 'Data'; color = 'bg-blue-500';}
        
        return <div className={`absolute p-2 rounded-lg text-white font-bold text-sm shadow-xl z-20 ${color}`} style={getPacketStyle()}>{text}</div>
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="relative h-96 bg-gray-100 dark:bg-gray-800 rounded-lg p-4 border-2 border-gray-300 dark:border-gray-600 mb-4 overflow-hidden">
                {/* Devices */}
                <div className="absolute top-[25%] left-[10%] text-center -translate-x-1/2 -translate-y-1/2">
                    <div className="text-4xl">💻</div>
                    <b>PC A</b><br/><span className="text-xs font-mono">192.168.1.10</span>
                </div>
                <div className="absolute top-1/2 left-1/2 text-center -translate-x-1/2 -translate-y-1/2">
                    <div className="text-4xl">🎛️</div>
                    <b>Switch</b>
                </div>
                 <div className="absolute top-[75%] left-[90%] text-center -translate-x-1/2 -translate-y-1/2">
                    <div className="text-4xl">💻</div>
                    <b>PC B</b><br/><span className="text-xs font-mono">192.168.1.20</span>
                </div>
                <div className="absolute top-[25%] left-[90%] text-center -translate-x-1/2 -translate-y-1/2">
                    <div className="text-4xl">💻</div>
                    <b>PC C</b><br/><span className="text-xs font-mono">192.168.1.30</span>
                </div>
                {/* Lines */}
                <svg className="absolute top-0 left-0 w-full h-full z-0"><g className="text-gray-400">
                    <line x1="10%" y1="25%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="2" />
                    <line x1="50%" y1="50%" x2="90%" y2="75%" stroke="currentColor" strokeWidth="2" />
                    <line x1="50%" y1="50%" x2="90%" y2="25%" stroke="currentColor" strokeWidth="2" />
                </g></svg>
                <Packet />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="h-24 md:h-full text-center flex items-center justify-center p-2 bg-gray-200 dark:bg-gray-700 rounded-md">
                    <p className="font-semibold">{arpSteps[step]}</p>
                </div>
                <div className="bg-gray-200 dark:bg-gray-700 rounded-md p-2">
                    <h4 className="font-bold text-center">PC A ARP Кэші</h4>
                    <div className="font-mono text-sm bg-black text-white p-2 rounded mt-1 h-16 overflow-y-auto">
                        {Object.keys(arpCache).length === 0 ? '> arp -a\nNo entries found.' : 
                            Object.entries(arpCache).map(([ip, mac]) => (
                                <p key={ip}>{ip} --- {mac}</p>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <div className="flex justify-center space-x-4">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 font-semibold w-32" disabled={step >= maxArpStep}>
                        {isPlaying ? 'Кідірту' : (step > 0 && step < maxArpStep ? 'Жалғастыру' : 'Бастау')}
                    </button>
                    <button onClick={handleReset} className="px-5 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-semibold w-32">
                        Қайта орнату
                    </button>
                </div>
                <SpeedControl speed={speed} setSpeed={setSpeed} />
            </div>
        </div>
    );
};


export const TOPICS: Topic[] = [
    // Section 1: Introduction
    {
        id: 'title',
        title: 'Кіріспе',
        content: (
            <>
                <SlideTitle>MAC-адрес және ARP Протоколы</SlideTitle>
                <SlideText>Жергілікті желідегі деректерді тасымалдау негіздері.</SlideText>
                <div className="mt-8 text-lg text-gray-600 dark:text-gray-400">Оқуды бастау үшін "Келесі" түймесін басыңыз.</div>
            </>
        ),
    },
    {
        id: 'agenda',
        title: 'Бүгінгі тақырыптар',
        content: (
            <>
                <SlideTitle small>Оқу жоспары</SlideTitle>
                <SlideList items={[
                    "<b>Желі негіздері:</b> Компьютерлік желі деген не?",
                    "<b>Екі мекенжай:</b> MAC және IP мекенжайларының айырмашылығы.",
                    "<b>MAC-мекенжай:</b> Оның құрылымы, маңызы және түрлері.",
                    "<b>ARP Протоколы:</b> IP-ді MAC-қа түрлендіру сиқыры.",
                    "<b>Қауіпсіздік:</b> ARP-спуфинг және одан қорғану.",
                    "<b>Практика:</b> Интерактивті симуляциялар мен тесттер."
                ]} />
            </>
        )
    },
    {
        id: 'what-is-network',
        title: 'Компьютерлік желі',
        content: (
            <>
                <SlideTitle small>Компьютерлік желі деген не?</SlideTitle>
                <SlideText>
                    Компьютерлік желі — бұл ресурстармен (файлдар, принтерлер) және ақпаратпен алмасу үшін бір-бірімен байланысқан компьютерлер мен басқа құрылғылардың жиынтығы.
                </SlideText>
                <Diagram>
                    💻  --- (Кабель/Wi-Fi) --- 💻 --- (Кабель/Wi-Fi) --- 🖨️
                </Diagram>
                <SlideText>Байланыстың жұмыс істеуі үшін әр құрылғының бірегей идентификаторы болуы керек.</SlideText>
            </>
        )
    },
     {
        id: 'osi-model',
        title: 'OSI моделі',
        content: (
            <>
                <SlideTitle small>Желілік модель (жеңілдетілген)</SlideTitle>
                <SlideText>Желілік байланыс бірнеше деңгейге бөлінеді. Біз үшін ең маңыздысы - 2-ші және 3-ші деңгейлер:</SlideText>
                <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mt-6 text-left">
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border-2 border-blue-400">
                        <h3 className="font-bold text-xl mb-2">3-деңгей: Желілік (Network Layer)</h3>
                        <p>Глобалдық адресацияға жауапты. Құрылғының интернеттегі орнын анықтайды.</p>
                        <p className="mt-2 font-semibold">Негізгі технология: <b>IP-адрес</b></p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border-2 border-green-400">
                        <h3 className="font-bold text-xl mb-2">2-деңгей: Арналық (Data Link Layer)</h3>
                         <p>Бір жергілікті желі ішіндегі құрылғылар арасындағы байланысқа жауапты.</p>
                         <p className="mt-2 font-semibold">Негізгі технология: <b>MAC-адрес</b></p>
                    </div>
                </div>
            </>
        )
    },
    {
        id: 'mac-vs-ip-analogy',
        title: 'Аналогия: Аты және Мекенжайы',
        content: (
            <>
                <SlideTitle small>Аналогия: Адам және оның мекенжайы</SlideTitle>
                <SlideText>IP және MAC мекенжайларын жақсырақ түсіну үшін мынадай аналогияны қарастырайық:</SlideText>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-6 text-left">
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border-l-4 border-blue-500">
                        <h3 className="font-bold text-xl mb-2">MAC-адрес (Кім?)</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Адамның <b>аты-жөні мен ЖСН</b> сияқты.</li>
                            <li><b>Өзгермейді</b>, бірегей, туылғаннан беріледі.</li>
                            <li>Құрылғының өзіне "мәңгілікке" бекітілген.</li>
                            <li className="font-mono bg-gray-200 dark:bg-gray-700 p-1 rounded inline-block">0A:1B:2C:3D:4E:5F</li>
                        </ul>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border-l-4 border-green-500">
                        <h3 className="font-bold text-xl mb-2">IP-адрес (Қайда?)</h3>
                         <ul className="list-disc pl-5 space-y-2">
                            <li>Адамның <b>тұрғылықты мекенжайы</b> сияқты.</li>
                            <li><b>Өзгеріп тұруы мүмкін</b> (басқа қалаға көшкендей).</li>
                            <li>Құрылғы қай желіге қосылғанына байланысты.</li>
                            <li className="font-mono bg-gray-200 dark:bg-gray-700 p-1 rounded inline-block">192.168.1.101</li>
                        </ul>
                    </div>
                </div>
                <p className="mt-6 font-semibold text-lg max-w-3xl mx-auto">Қорытынды: Хатты (деректерді) дұрыс адамға (құрылғыға) дұрыс мекенжайға жеткізу үшін екеуі де қажет!</p>
            </>
        )
    },
    // Section 2: MAC Address Deep Dive
    {
        id: 'what-is-mac',
        title: 'MAC деген не?',
        content: (
            <>
                <SlideTitle small>MAC-мекенжай деген не?</SlideTitle>
                <SlideText align="left" >
                    <b>MAC (Media Access Control)</b> мекенжайы — бұл желілік құрылғының (желілік карта, Wi-Fi адаптері) бірегей идентификаторы. Оны "физикалық" немесе "аппараттық" мекенжай деп те атайды, себебі ол құрылғыны жасаған зауытта тағайындалады.
                </SlideText>
                <SlideList items={[
                    "<b>Ұзындығы:</b> 48 бит (6 байт)",
                    "<b>Көрсетілуі:</b> Он алтылық форматта (Hexadecimal)",
                    "<b>Мысалдар:</b> 0A:1B:2C:3D:4E:5F, 0a-1b-2c-3d-4e-5f, 0a1b.2c3d.4e5f"
                ]} />
            </>
        )
    },
    {
        id: 'hex-refresher',
        title: 'Он алтылық санау жүйесі',
        content: (
            <>
                <SlideTitle small>Қысқаша еске салу: Он алтылық жүйе</SlideTitle>
                <SlideText>
                    Біз күнделікті 10 цифрдан (0-9) тұратын ондық жүйені қолданамыз. Компьютерлер екілік жүйені (0, 1) қолданады. MAC-мекенжайлар ықшамдылық үшін 16 таңбадан тұратын он алтылық жүйеде жазылады.
                </SlideText>
                <div className="font-mono text-2xl my-4 p-4 bg-gray-200 dark:bg-gray-700 rounded-lg inline-block">
                    0 1 2 3 4 5 6 7 8 9 <span className="text-indigo-500">A B C D E F</span>
                </div>
                <SlideText>
                    Мұнда A=10, B=11, C=12, D=13, E=14, F=15.
                </SlideText>
            </>
        )
    },
    {
        id: 'mac-structure',
        title: 'MAC құрылымы',
        content: (
            <>
                <SlideTitle small>MAC-адрестің құрылымы</SlideTitle>
                <SlideText>MAC-адрес кездейсоқ сандар жиынтығы емес. Ол екі негізгі бөліктен тұрады:</SlideText>
                <div className="font-mono text-2xl my-4 p-4 bg-gray-200 dark:bg-gray-700 rounded-lg inline-block">
                    <span className="text-red-600 dark:text-red-400">40:A3:CC</span>:<span className="text-blue-600 dark:text-blue-400">8F:B1:0A</span>
                </div>
                <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
                     <div className="p-4">
                        <h3 className="font-bold text-red-600 dark:text-red-400">OUI (Organizationally Unique Identifier)</h3>
                        <p>Алғашқы 3 байт (24 бит). Өндіруші компанияны анықтайды (мысалы, Apple, Intel). IEEE ұйымы тағайындайды.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-blue-600 dark:text-blue-400">NIC идентификаторы</h3>
                        <p>Соңғы 3 байт (24 бит). Өндіруші өз құрылғыларына тағайындайтын бірегей нөмір.</p>
                    </div>
                </div>
                <MacAddressDecoder />
            </>
        )
    },
    {
        id: 'mac-types',
        title: 'MAC мекенжай түрлері',
        content: (
            <>
                <SlideTitle small>Unicast, Multicast, Broadcast</SlideTitle>
                <SlideText>Жіберу тәсіліне қарай MAC мекенжайлар 3 түрге бөлінеді:</SlideText>
                 <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto mt-6 text-center">
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Unicast</h3>
                        <p>Бір құрылғыдан екінші бір құрылғыға. Мысалы, <b>0A:..</b></p>
                        <p className="text-3xl mt-2">💻 ➡️ 💻</p>
                    </div>
                     <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Multicast</h3>
                        <p>Бір құрылғыдан топқа. Мысалы, <b>01:00:5E:..</b></p>
                        <p className="text-3xl mt-2">📢 ➡️ (💻, 📱, 🖨️)</p>
                    </div>
                     <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Broadcast</h3>
                        <p>Бір құрылғыдан желідегі барлық құрылғыға. MAC: <b>FF:FF:FF:FF:FF:FF</b></p>
                        <p className="text-3xl mt-2">📣 ➡️ 🌐</p>
                    </div>
                </div>
            </>
        )
    },
    {
        id: 'find-mac-win',
        title: 'MAC табу (Windows)',
        content: (
            <>
                <SlideTitle small>Windows-та MAC-мекенжайды қалай табуға болады?</SlideTitle>
                <SlideText>Командалық жолды (Command Prompt) ашып, `ipconfig /all` командасын теріңіз.</SlideText>
                <CodeBlock>
                    C:\Users\User&gt;ipconfig /all
                    <br/><br/>
                    Ethernet adapter Ethernet:
                    <br/>
                    &nbsp;&nbsp;...<br/>
                    &nbsp;&nbsp;Description . . . . . . . . . : Realtek PCIe GbE Family Controller<br/>
                    &nbsp;&nbsp;Physical Address. . . . . . . : <span className="bg-yellow-400 text-black">3C-D9-2B-9A-F1-E8</span>
                </CodeBlock>
                 <SlideText>"Physical Address" деп көрсетілген жол сіздің MAC-мекенжайыңыз болып табылады.</SlideText>
            </>
        )
    },
     {
        id: 'find-mac-nix',
        title: 'MAC табу (macOS/Linux)',
        content: (
            <>
                <SlideTitle small>macOS/Linux-та MAC-мекенжайды қалай табуға болады?</SlideTitle>
                <SlideText>Терминалды ашып, `ifconfig` немесе `ip addr` командасын теріңіз.</SlideText>
                <CodeBlock>
                    $ ifconfig
                    <br/><br/>
                    en0: flags=8863&lt;UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST&gt; mtu 1500
                    <br/>
                    &nbsp;&nbsp;options=400&lt;CHANNEL_IO&gt;<br/>
                    &nbsp;&nbsp;ether <span className="bg-yellow-400 text-black">f8:4d:89:a1:b2:c3</span>
                    <br/>
                    &nbsp;&nbsp;inet 192.168.1.15 netmask 0xffffff00 broadcast 192.168.1.255
                </CodeBlock>
                 <SlideText>"ether" сөзінен кейін көрсетілген мән сіздің MAC-мекенжайыңыз болып табылады.</SlideText>
            </>
        )
    },
    {
        id: 'mac-spoofing',
        title: 'MAC-спуфинг',
        content: (
            <>
                <SlideTitle small>MAC-спуфинг деген не?</SlideTitle>
                <SlideText>
                    MAC-спуфинг — бұл желілік құрылғының MAC-мекенжайын бағдарламалық түрде уақытша өзгерту процесі. Бұл зауыттық мекенжайды өзгертпейді, тек операциялық жүйеге басқа мекенжайды қолдануды "бұйырады".
                </SlideText>
                 <SlideList items={[
                    "<b>Заңды мақсаттар:</b> Желілік шектеулерді айналып өту (мысалы, белгілі бір MAC-қа рұқсат етілген қоғамдық Wi-Fi), құпиялылықты арттыру.",
                    "<b>Заңсыз мақсаттар:</b> Басқа құрылғының атынан әрекет ету, желілік шабуылдар жасау."
                ]}/>
            </>
        )
    },
    { 
        id: 'mac-quiz', 
        title: 'Тест: MAC', 
        content: <Quiz title="Бекіту тесті: MAC-мекенжай" questions={[
            { question: "MAC-мекенжай неше биттен тұрады?", options: ["32 бит", "48 бит", "64 бит", "128 бит"], correctAnswerIndex: 1 },
            { question: "Желілік картаны өндірушіні MAC мекенжайдың қай бөлігінен білуге болады?", options: ["Алғашқы 3 байт (OUI)", "Соңғы 3 байт", "Ортадағы 2 байт", "MAC-адрестен білу мүмкін емес"], correctAnswerIndex: 0 },
            { question: "FF:FF:FF:FF:FF:FF мекенжайы қандай мақсатта қолданылады?", options: ["Unicast", "Multicast", "Broadcast", "Кез келгені"], correctAnswerIndex: 2 }
        ]} /> 
    },
    // Section 3: ARP Deep Dive
    {
        id: 'arp-problem',
        title: 'ARP не үшін керек?',
        content: (
            <>
                <SlideTitle small>ARP қандай мәселені шешеді?</SlideTitle>
                <SlideText>Компьютер деректерді басқа компьютерге жібергісі келгенде, ол IP-мекенжайды біледі. Бірақ жергілікті желідегі коммутатор (switch) IP-мен жұмыс істемейді, ол тек MAC-мекенжайларды түсінеді.</SlideText>
                <div className="max-w-md mx-auto my-4 p-4 border-4 border-dashed border-red-500 rounded-lg bg-red-50 dark:bg-red-900/30">
                    <h3 className="font-bold text-lg mb-2">Ethernet Кадры:</h3>
                    <p>Source MAC: 0A:1B:2C:.. (Менікі)</p>
                    <p className="flex items-center">Destination MAC: <span className="text-4xl ml-2">❓</span> (Белгісіз!)</p>
                    <hr className="my-2"/>
                     <p>Source IP: 192.168.1.10</p>
                     <p>Destination IP: 192.168.1.20</p>
                </div>
                <SlideText><b>Мәселе:</b> IP-мекенжайы `192.168.1.20` болатын құрылғының MAC-мекенжайын қалай табуға болады? <br/><b>Шешім:</b> ARP протоколы!</SlideText>
            </>
        )
    },
    {
        id: 'arp-intro',
        title: 'ARP деген не?',
        content: (
            <>
                <SlideTitle small>ARP: Жергілікті желінің "анықтамалығы"</SlideTitle>
                <SlideText>
                    <b>ARP (Address Resolution Protocol)</b> — бұл 3-деңгейдегі (IP) мекенжайды 2-деңгейдегі (MAC) мекенжайға сәйкестендіретін протокол.
                </SlideText>
                <Diagram>
                    (Мен: 192.168.1.10) -- "192.168.1.20-ның MAC-адресі қандай?" --> Желі
                </Diagram>
                <SlideText>Ол жергілікті желідегі "анықтамалық қызмет" сияқты жұмыс істейді, IP-мекенжайды "айтып", оның MAC-мекенжайын "сұрайды".</SlideText>
            </>
        )
    },
    {
        id: 'arp-request',
        title: 'ARP Сұранысы',
        content: (
            <>
                <SlideTitle small>ARP Сұранысы (ARP Request)</SlideTitle>
                <SlideText>
                    Егер компьютерге белгілі бір IP-дің MAC-адресі қажет болса, ол желіге <b>ARP сұранысын</b> жібереді.
                </SlideText>
                <SlideList items={[
                    "<b>Түрі:</b> Broadcast (Жарнамалық)",
                    "<b>Мақсатты MAC:</b> FF:FF:FF:FF:FF:FF (Барлығына!)",
                    "<b>Мазмұны:</b> 'Кімде 192.168.1.20 IP мекенжайы бар? 192.168.1.10-ға хабарласыңыз.'"
                ]} />
                <SlideText>Бұл хабарламаны коммутатор жергілікті желідегі барлық құрылғыларға таратады.</SlideText>
            </>
        )
    },
     {
        id: 'arp-reply',
        title: 'ARP Жауабы',
        content: (
            <>
                <SlideTitle small>ARP Жауабы (ARP Reply)</SlideTitle>
                <SlideText>
                    Желідегі әр құрылғы ARP сұранысын қабылдайды. Бірақ оған тек сұратылған IP мекенжайдың иесі ғана жауап береді.
                </SlideText>
                <SlideList items={[
                    "<b>Түрі:</b> Unicast (Жеке)",
                    "<b>Мақсатты MAC:</b> Сұраныс жіберген құрылғының MAC-адресі",
                    "<b>Мазмұны:</b> '192.168.1.20 менде. Менің MAC-адресім: 0B:1B:2C:3D:4E:5F.'"
                ]} />
                <SlideText>Бұл жауап тікелей сұраныс жасаған компьютерге жіберіледі.</SlideText>
            </>
        )
    },
    {
        id: 'arp-simulation',
        title: 'ARP Симуляциясы',
        content: (
            <>
                <SlideTitle small>ARP Жұмыс Процесі: Симуляция</SlideTitle>
                <SlideText>Төмендегі интерактивті симуляция арқылы ARP-тың қалай жұмыс істейтінін көрейік.</SlideText>
                <ArpSimulator />
            </>
        )
    },
    {
        id: 'arp-cache',
        title: 'ARP кэші',
        content: (
            <>
                <SlideTitle small>ARP Кэші</SlideTitle>
                <SlideText>Компьютер әр пакетті жіберген сайын ARP сұранысын қайта-қайта жібермеу үшін, ол тапқан IP-MAC сәйкестіктерін уақытша жадыда сақтайды. Бұл 'ARP кэші' немесе 'ARP кестесі' деп аталады.</SlideText>
                <CodeBlock>
                    &gt; arp -a
                    <br/><br/>
                    Interface: 192.168.1.10 --- 0x1
                    <br/>
                    &nbsp;&nbsp;Internet Address &nbsp;&nbsp;&nbsp; Physical Address &nbsp;&nbsp;&nbsp; Type
                    <br/>
                    &nbsp;&nbsp;192.168.1.1 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1A-2B-3C-4D-5E-6F &nbsp;&nbsp;dynamic
                    <br/>
                    &nbsp;&nbsp;192.168.1.20 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 0B-1B-2C-3D-4E-5F &nbsp;&nbsp;dynamic
                </CodeBlock>
                <SlideList items={[
                    "<b>Тиімділік:</b> Желідегі артық сұраныстарды азайтып, процесті жылдамдатады.",
                    "<b>Уақытша:</b> Жазбалар белгілі бір уақыттан кейін (бірнеше минут) ескіргендіктен өшіріліп отырады.",
                    "<b>Түрлері:</b> Динамикалық (ARP арқылы автоматты түрде алынған) және Статикалық (қолмен енгізілген)."
                ]}/>
            </>
        )
    },
    {
        id: 'gratuitous-arp',
        title: 'Gratuitous ARP',
        content: (
            <>
                <SlideTitle small>Gratuitous ARP (Ерікті ARP)</SlideTitle>
                <SlideText>
                    Бұл - құрылғының өзінің IP-мекенжайы туралы ARP сұранысын жіберуі. Бұл жауапты қажет етпейтін ерекше ARP хабарламасы.
                </SlideText>
                <SlideText align="left"><b>Мақсаттары:</b></SlideText>
                <SlideList items={[
                    "<b>IP мекенжайды жариялау:</b> Құрылғы желіге жаңадан қосылғанда немесе IP мекенжайын өзгерткенде, ол барлық құрылғыларға өзінің жаңа IP-MAC сәйкестігін хабарлайды. Бұл басқа құрылғылардың ARP кэшін жаңартуға көмектеседі.",
                    "<b>IP қайталануын анықтау:</b> Құрылғы IP мекенжайды алмас бұрын, сол IP туралы ARP сұранысын жібереді. Егер басқа құрылғыдан жауап келсе, бұл IP-дің бос емес екенін білдіреді."
                ]} />
            </>
        )
    },
    {
        id: 'rarp-inarp',
        title: 'RARP / InARP',
        content: (
            <>
                <SlideTitle small>Сирек қолданылатын түрлері: RARP және InARP</SlideTitle>
                <SlideText>ARP-тың кері бағытта жұмыс істейтін нұсқалары да бар, бірақ олар қазіргі заманауи желілерде сирек қолданылады.</SlideText>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-6 text-left">
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">RARP (Reverse ARP)</h3>
                        <p>Құрылғы өзінің MAC-мекенжайын біледі, бірақ IP-мекенжайын білмейді. RARP серверіне сұраныс жіберіп, өзіне IP мекенжай алады. Қазір оның орнын BOOTP және DHCP протоколдары басқан.</p>
                    </div>
                     <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">InARP (Inverse ARP)</h3>
                        <p>Frame Relay сияқты желілерде қолданылады. Құрылғы басқа құрылғының MAC-адресін (DLCI) біледі де, оның IP-мекенжайын сұрайды.</p>
                    </div>
                </div>
            </>
        )
    },
     { 
        id: 'arp-quiz', 
        title: 'Тест: ARP', 
        content: <Quiz title="Бекіту тесті: ARP Протоколы" questions={[
            { question: "`192.168.1.25` IP мекенжайының MAC мекенжайын табу үшін қандай протокол қолданылады?", options: ["DHCP", "DNS", "ARP", "HTTP"], correctAnswerIndex: 2 },
            { question: "ARP сұранысы желіге қалай жіберіледі?", options: ["Unicast", "Multicast", "Broadcast", "Anycast"], correctAnswerIndex: 2 },
            { question: "ARP жауабын кім жібереді?", options: ["Желідегі барлық құрылғылар", "Коммутатор (Switch)", "Тек сұратылған IP иесі", "Роутер"], correctAnswerIndex: 2 },
            { question: "Gratuitous ARP не үшін қолданылады?", options: ["Файлдарды жіберу үшін", "IP қайталануын анықтау үшін", "Интернетке шығу үшін", "DNS серверді табу үшін"], correctAnswerIndex: 1 }
        ]} /> 
    },
    // Section 4: ARP Security
     {
        id: 'arp-security-intro',
        title: 'ARP Қауіпсіздігі',
        content: (
             <>
                <SlideTitle small>ARP Протоколының әлсіздігі</SlideTitle>
                <SlideText>ARP протоколы 1982 жылы жасалған кезде, желілер негізінен сенімді орта саналған. Сондықтан, ARP-тың маңызды бір кемшілігі бар:</SlideText>
                <div className="max-w-xl mx-auto my-6 p-6 border-2 border-red-500 rounded-lg bg-red-50 dark:bg-red-900/30 text-center">
                    <p className="text-2xl font-bold">ARP-та ешқандай аутентификация жоқ.</p>
                    <p className="mt-2 text-lg">Кез келген құрылғы желіге кез келген ARP жауабын жібере алады, және басқа құрылғылар оған сенеді.</p>
                </div>
                <SlideText>Бұл осалдық <b>ARP-спуфинг</b> деп аталатын шабуылға жол ашады.</SlideText>
             </>
        )
    },
    {
        id: 'arp-spoofing',
        title: 'ARP-спуфинг',
        content: (
             <>
                <SlideTitle small>ARP-спуфинг (ARP-улану)</SlideTitle>
                <SlideText>ARP-спуфинг — бұл хакердің желіге жалған ARP жауаптарын жіберу арқылы трафикті өзіне бұру әрекеті. Ол өзін басқа құрылғы (мысалы, роутер) ретінде таныстырады.</SlideText>
                <Diagram title="Шабуыл сценарийі">
                    <div className="text-left">
                        <p>1. <b>PC A</b> роутерге (192.168.1.1) сұраныс жібереді: "192.168.1.1-дің MAC-ы қандай?"</p>
                        <p>2. <b>Роутер</b> жауап береді: "Менің MAC-ым: AA:AA:AA:..."</p>
                        <p className="text-red-500">3. <b>Хакер 👨‍💻</b> жалған жауап жібереді: "192.168.1.1-дің MAC-ы менікі (HH:HH:HH:...)"</p>
                        <p>4. <b>PC A</b> соңғы жауапқа сеніп, ARP кэшін "улайды".</p>
                    </div>
                </Diagram>
             </>
        )
    },
    {
        id: 'mitm-attack',
        title: 'Man-in-the-Middle',
        content: (
            <>
                <SlideTitle small>Нәтижесі: Man-in-the-Middle шабуылы</SlideTitle>
                <SlideText>
                    ARP кэшін сәтті "улағаннан" кейін, хакер құрбан мен роутердің ортасында отырады. Құрбанның барлық интернет трафигі алдымен хакер арқылы өтеді.
                </SlideText>
                 <Diagram title="Трафик ағыны">
                    <p><b>Қалыпты жағдай:</b></p>
                    <p>💻 (Сіз) &lt;---&gt; 🌐 (Интернет)</p>
                    <br/>
                    <p><b>Шабуылдан кейін:</b></p>
                    <p>💻 (Сіз) &lt;---&gt; 👨‍💻 (Хакер) &lt;---&gt; 🌐 (Интернет)</p>
                </Diagram>
                <SlideText>Бұл хакерге парольдерді, банк карта деректерін және басқа да құпия ақпаратты ұрлауға мүмкіндік береді.</SlideText>
            </>
        )
    },
     {
        id: 'arp-spoofing-detection',
        title: 'ARP-спуфингті анықтау',
        content: (
            <>
                <SlideTitle small>ARP-спуфингті қалай анықтауға болады?</SlideTitle>
                <SlideText>Шабуылды анықтаудың бірнеше жолы бар:</SlideText>
                <SlideList items={[
                    "<b>ARP кэшін тексеру:</b> `arp -a` командасын бірнеше рет орындап, бір IP мекенжайға бірнеше әртүрлі MAC мекенжайының сәйкес келуін тексеру. Әсіресе, шлюздің (gateway) MAC мекенжайына назар аударыңыз.",
                    "<b>Арнайы бағдарламалар:</b> Wireshark сияқты трафик талдағыштары арқылы ARP пакеттерін бақылау. Arpwatch сияқты құралдар ARP кэшіндегі өзгерістер туралы хабарлама береді.",
                    "<b>Желідегі баяулау:</b> Трафиктің қосымша құрылғы арқылы өтуіне байланысты интернет жылдамдығының кенеттен төмендеуі."
                ]} />
            </>
        )
    },
    {
        id: 'arp-spoofing-prevention',
        title: 'ARP-спуфингтен қорғану',
        content: (
            <>
                <SlideTitle small>ARP-спуфингтен қалай қорғануға болады?</SlideTitle>
                <SlideText>Шабуылдың алдын алу үшін келесі әдістер қолданылады:</SlideText>
                 <SlideList items={[
                    "<b>Статикалық ARP жазбалары:</b> Маңызды құрылғылар (мысалы, роутер) үшін IP-MAC сәйкестігін ARP кэшіне қолмен енгізу. Бұл олардың динамикалық түрде өзгеруіне жол бермейді, бірақ басқаруы қиын.",
                    "<b>Dynamic ARP Inspection (DAI):</b> Бұл кәсіби коммутаторларда (managed switches) болатын функция. Ол DHCP Snooping кестесіне сүйеніп, тек сенімді ARP пакеттерін ғана өткізеді, жалғандарын бұғаттайды.",
                    "<b>Желіні сегменттеу (VLAN):</b> Желіні кішігірім логикалық топтарға бөлу арқылы шабуылдың таралу аймағын шектеу."
                ]}/>
            </>
        )
    },
    // Section 5: Putting It All Together
    {
        id: 'full-flow-lan',
        title: 'Жалпы процесс (LAN)',
        content: (
            <>
                <SlideTitle small>Жергілікті желідегі байланыс процесі</SlideTitle>
                <SlideText>PC A (192.168.1.10) PC B-ге (192.168.1.20) деректерді қалай жіберетінін қарастырайық:</SlideText>
                <SlideList items={[
                    "<b>1.</b> PC A ARP кэшін тексереді: `192.168.1.20` бар ма?",
                    "<b>2.</b> Жоқ болса, PC A ARP сұранысын (Broadcast) жібереді.",
                    "<b>3.</b> PC B ARP жауабын (Unicast) жібереді.",
                    "<b>4.</b> PC A ARP кэшін жаңартады: `192.168.1.20 -> 0B:1B:...`",
                    "<b>5.</b> PC A Ethernet кадрын жасайды:",
                    "   - Source MAC: AA:AA:...",
                    "   - Destination MAC: 0B:1B:...",
                    "   - Source IP: 192.168.1.10",
                    "   - Destination IP: 192.168.1.20",
                    "<b>6.</b> Коммутатор кадрды PC B-ның портына бағыттайды."
                ]} />
            </>
        )
    },
     {
        id: 'full-flow-wan',
        title: 'Интернетке шығу',
        content: (
            <>
                <SlideTitle small>Интернетпен байланыс қалай жұмыс істейді?</SlideTitle>
                <SlideText>
                    Егер PC A (192.168.1.10) Google-дың серверіне (8.8.8.8) деректер жібергісі келсе, ол пакетті тікелей жібере алмайды, себебі Google басқа желіде. Ол пакетті <b>әдепкі шлюзге (default gateway)</b>, яғни роутерге жіберуі керек.
                </SlideText>
                 <Diagram>
                    💻 (PC A) ---&gt; 🚪 (Роутер) ---&gt; ☁️ (Интернет) ---&gt; 🌐 (Google)
                </Diagram>
                 <SlideText>Бұл жағдайда ARP кімнің MAC-адресін іздейді?</SlideText>
            </>
        )
    },
    {
        id: 'gateway-arp',
        title: 'Шлюз және ARP',
        content: (
            <>
                <SlideTitle small>ARP және Әдепкі Шлюз (Default Gateway)</SlideTitle>
                <SlideText>
                    Сыртқы желіге пакет жіберу үшін компьютер роутердің MAC мекенжайын білуі керек.
                </SlideText>
                <SlideList items={[
                    "<b>1.</b> PC A ARP кэшін тексереді: роутердің IP-сі (192.168.1.1) бар ма?",
                    "<b>2.</b> Жоқ болса, PC A ARP сұранысын жібереді: '192.168.1.1 кімде?'",
                    "<b>3.</b> Роутер ARP жауабын жібереді.",
                    "<b>4.</b> PC A Ethernet кадрын жасайды:",
                    "   - Source MAC: PC A-ның MAC-ы",
                    "   - <b>Destination MAC: Роутердің MAC-ы</b>",
                    "   - Source IP: PC A-ның IP-сі",
                    "   - <b>Destination IP: Google-дың IP-сі (8.8.8.8)</b>",
                    "<b>5.</b> Роутер пакетті алып, оны интернетке бағыттайды."
                ]} />
                <SlideText>Маңызды: IP мекенжайы соңғы нүктеге дейін сақталады, ал MAC мекенжайы әр желілік секірісте (hop) өзгереді.</SlideText>
            </>
        )
    },
    { 
        id: 'final-quiz', 
        title: 'Қорытынды тест', 
        content: <Quiz title="Қорытынды тест" questions={[
            { question: "Коммутатор (switch) деректерді қай мекенжай бойынша бағыттайды?", options: ["IP-мекенжай", "Порт нөмірі", "MAC-мекенжай", "URL"], correctAnswerIndex: 2 },
            { question: "ARP сұранысының мақсатты MAC мекенжайы қандай болады?", options: ["00:00:00:00:00:00", "FF:FF:FF:FF:FF:FF", "Компьютердің MAC-ы", "Шлюздің MAC-ы"], correctAnswerIndex: 1 },
            { question: "Компьютер интернеттегі сайтқа пакет жібергенде, Ethernet кадрының мақсатты MAC-адресі кімдікі болады?", options: ["Сайт серверінікі", "DNS сервердікі", "Әдепкі шлюздікі (роутердікі)", "Өзінікі"], correctAnswerIndex: 2 },
            { question: "ARP-спуфинг шабуылының негізгі мақсаты не?", options: ["Желіні істен шығару", "Трафикті ұрлап, тыңдау (MITM)", "Файлдарды шифрлау", "Вирус тарату"], correctAnswerIndex: 1 },
            { question: "Windows-та ARP кэшін көру үшін қандай команда қолданылады?", options: ["ipconfig /all", "arp -a", "netstat -r", "ping"], correctAnswerIndex: 1 },
            { question: "MAC мекенжайы қай желілік деңгейде жұмыс істейді?", options: ["Физикалық (1)", "Арналық (2)", "Желілік (3)", "Көліктік (4)"], correctAnswerIndex: 1 },
            { question: "Желіге жаңадан қосылған құрылғы өзінің IP-MAC сәйкестігін хабарлау үшін не жібереді?", options: ["ARP Reply", "RARP Request", "DHCP Discover", "Gratuitous ARP"], correctAnswerIndex: 3 },
            { question: "ARP-спуфингтен қорғанудың ең тиімді әдісі (кәсіби желілерде)?", options: ["Антивирус орнату", "Статикалық ARP жазбалары", "Firewall қосу", "Dynamic ARP Inspection (DAI)"], correctAnswerIndex: 3 }
        ]} /> 
    },
    {
        id: 'end',
        title: 'Қорытынды',
        content: (
            <>
                <SlideTitle>Қорытынды</SlideTitle>
                <SlideText>
                   MAC мекенжайы мен ARP протоколы — жергілікті желілердің іргетасы. Олар IP-мекенжайлар (логикалық, "қайда") мен физикалық құрылғылар (аппараттық, "кім") арасындағы маңызды көпірді құрайды, деректердің дұрыс құрылғыға жетуін қамтамасыз етеді.
                </SlideText>
                 <div className="mt-8 text-lg text-gray-600 dark:text-gray-400">
                    Оқулық аяқталды. Назарларыңызға рақмет!
                </div>
            </>
        ),
    },
];
