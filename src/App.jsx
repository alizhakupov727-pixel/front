import { Star } from "lucide-react";
import React, { useRef, useState } from 'react';



const card = [
    { 
      iconImg: '/icons/GitPullRequest.svg',
      title: 'Публикация вакансий и источники',
      text: 'Публикация вакансий и источники: интеграции с HeadHunter / LinkedIn — кандидаты автоматически попадают в систему, вакансии можно размещать на внешних площадках.',
      img: '/images/unsplash_uIH_I26YOjU.png'
    },
    { 
      iconImg: '/icons/button.svg',
      title: 'Подбор и рекрутмент',
      text: 'Подбор и рекрутмент (CRM): сбор кандидатов в единую воронку, работа со статусами, комментариями и задачами по кандидатам.'
    },
    { 
      iconImg: '/icons/Cor.svg',
      title: 'Карьерная страница компании',
      text: 'Карьерная страница компании: создание сайта компании/вакансий для прямого отклика кандидатов и собственного потока заявок.'
    },
    { 
      iconImg: '/icons/vbn.svg',
      title: 'Онбординг и адаптация',
      text: 'Онбординг и адаптация: чек-листы, задачи, роли, контроль прохождения испытательного срока и прогресса новичка.'
    },
    { 
      iconImg: '/icons/asd.svg',
      title: 'Оценка 360',
      text: 'Оценка 360: сбор обратной связи, отчёты по компетенциям, динамика развития и зоны роста по сотрудникам/командам.'
    },
    { 
      iconImg: '/icons/MessageSquare.svg',
      title: '1:1 и Performance review',
      text: '1:1 и Performance review: регулярные встречи руководителя и сотрудника, фиксация договорённостей, итоговые ревью по периодам.'
    },
    { 
      iconImg: '/icons/qwe.svg',
      title: 'Компетенции и матрицы навыков',
      text: 'Компетенции и матрицы навыков: настройка компетенций по ролям, оценка “как есть” и план развития “как нужно”.'
    },
    { 
      iconImg: '/icons/Target.svg',
      title: 'Цели (KPI)',
      text: 'Цели (KPI): постановка целей сотрудникам и командам, трекинг прогресса, связка целей с развитием и ревью.'
    },
    { 
      iconImg: '/icons/BookOpen.svg',
      title: 'Обучение и курсы (LMS)',
      text: 'Обучение и курсы (LMS): создание внутренних курсов, материалов и тестов, автоматическая проверка и фиксация результатов.'
    },
    { 
      iconImg: '/icons/rty.svg',
      title: 'Оргструктура и команда',
      text: 'Оргструктура и команда: орг-структура компании, роли, команды, зоны ответственности и прозрачность управления.'
    },
    { 
      iconImg: '/icons/uio.svg',
      title: 'Пространство компании',
      text: 'Пространство компании: единая среда для сотрудников и руководителей — процессы, обучение, цели, оценки, история развития в одном месте.'
    },
  ];

const reviewsData = [
  {
    name: "Марат Абдуллаев",
    role: "Head of Engineering, TechFlow",
    title: "Business.talim помог нам навести",
    text: "порядок в оценке команды из 40+ разработчиков. Теперь я вижу реальные компетенции каждого сотрудника и могу планировать развитие на основе данных, а не интуиции.",
    imageDesktop: "/images/image 1.png",
    imageMobile: "/images/otz.png",
    photoStyles: "left-[-20px] bottom-0 w-[180px] z-30" 
  },
  {
    name: "Диана Нурланова",
    role: "HR Director, AALDO Group",
    title: "Раньше закрытие одной вакансии занимало 3–4 недели.",
    text: "С talim мы сократили время до 10 дней благодаря автоматизации подбора и умной фильтрации кандидатов. Рекомендую!",
    imageDesktop: "/images/umit-s889jHYei5s-unsplash 1.png",
    imageMobile: "/images/otz2.png",
    photoStyles: "left-[-20px] bottom-[-10px] w-[150px] z-30" 
  }
];

  const cards = [
    { 
      id: "01", 
      title: "Теряете недели на поиск кандидатов", 
      desc: "Рекрутеры вручную просматривают сотни резюме, проводят скрининги и теряют талантливых специалистов в хаосе заявок." 
    },
    { 
      id: "02", 
      title: "Не знаете\nреальные\nнавыки\nкоманды", 
      desc: "Руководители тратят часы на 1-1 интервью, но всё равно не видят полную картину компетенций и пробелов в команде." 
    },
    { 
      id: "03", 
      title: "Обучение команды", 
      desc: "Нет единой платформы для развития: сотрудники учатся хаотично, цели не отслеживаются, а руководители не понимают, кто чему научился и на каком уровне находится команда." 
    },
    { 
      id: "04", 
      title: "Развитие команды на паузе", 
      desc: "Нет системы для постановки целей, отслеживания прогресса и формирования индивидуальных планов развития сотрудников." 
    },
  ];

  const allFeaturesData = [
    {
      title: "База кандидатов и сотрудников",
      img: "/images/candidates.png",
    },
    {
      title: "Оценка 360° и Performance Review",
      text: "Единая база с верифицированными навыками, автоматической фильтрацией и поиском. Находите нужного специалиста за секунды, а не дни.",
      img: "/images/review.png",
    },
    {
      title: "Управление командами",
      text: "Просматривайте профили, навыки и цели сотрудников. Формируйте проектные команды и оптимально распределяйте ресурсы.",
      img: "/images/team.png",
    },
    {
      title: "Система развития и целей",
      text: "Индивидуальные планы развития, дорожные карты компетенций, отслеживание прогресса. Мотивируйте команду расти вместе с компанией.",
      img: "/images/growth.png",
    },
    {
      title: "Умный подбор персонала",
      text: "Автоматическое создание вакансий, AI-подбор кандидатов по компетенциям, канбан-доска для отслеживания воронки найма. Закрывайте позиции в 3 раза быстрее.",
      img: "/images/recruitment.png",
    },
    {
      title: "Документооборот",
      text: "Создавайте заявки и документы с согласованием и электронными подписями. Настраивайте маршруты утверждения по ролям, фиксируйте историю изменений и статус на каждом этапе. Все документы, комментарии и решения - в одном месте, без потерь и ручной рутины.",
      img: "/images/documents.png",
    },
    {
      title: "Корпоративное обучение",
      text: "Создание внутренних курсов, материалов и тестов, автоматическая проверка и фиксация результатов.",
      img: "/images/education.png",
    },
  ];

  const AUTH_URL = "https://sso.tal.im/realms/master/protocol/openid-connect/auth?client_id=talim-react-admin&redirect_uri=https%3A%2F%2Ftest-business.tal.im%2Fhome&state=c1096d16-3773-4a4f-b9c5-91f9d7e571e1&response_mode=fragment&response_type=code&scope=openid&nonce=5a84e827-9628-4fe7-adfd-68143a4dc028&code_challenge=nZdhNE2kkJm2tpx0r9C5tzmh1PayySQBTtF2pq1dX-U&code_challenge_method=S256";



const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleRedirect = () => {
    window.location.href = AUTH_URL;
  };

  const navLinks = [
    { name: 'О сервисе', href: '#about' },
    { name: 'Проблема', href: '#problem' },
    { name: 'Что получаете', href: '#features' },
    { name: 'Отзывы', href: '#reviews' },
  ];

  return (
    <section
      className="relative w-full overflow-hidden min-h-[420px] md:min-h-[900px]"
      style={{
        background: "linear-gradient(45deg, #5706AE 10%, #8265C6 57%, #F0FFF1 100%)",
      }}
    >
      <div className="relative max-w-[1440px] mx-auto h-full">
        <nav className="relative z-[100] h-[64px] md:h-[96px] flex items-center justify-between px-[16px] md:px-[100px]">
          <div className="font-ubuntu text-white text-[24px] md:text-[36px] font-extrabold">
            talim
          </div>

          <div className="hidden md:flex items-center gap-[20px] font-inter text-[18px] text-white/90">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition">
                {link.name}
              </a>
            ))}
            <button
              onClick={handleRedirect}
              className="ml-[20px] bg-[#9333EA] hover:bg-[#2F2F31] transition px-[39px] py-[9px] rounded-[8px] text-white"
            >
              Получить доступ
            </button>
          </div>

          <button 
            className="md:hidden text-white p-2 z-[110]" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>

          <div className={`
            fixed inset-0 bg-[#5706AE] z-[105] flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden
            ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-white text-[28px] font-inter font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="relative z-40 px-[16px] md:px-[100px] pt-[30px] md:pt-[120px]">
          <div className="max-w-[650px] w-full md:w-auto relative">
            <h1 className="font-inter font-bold text-white text-[20px] min-[359px]:text-[24px] md:text-[54px] leading-tight max-w-[85%] md:max-w-none">
              Единая платформа для <br className="max-[610px]:block hidden" /> управления командой
            </h1>
            <p className="font-inter text-white/90 text-[11px] min-[359px]:text-[12px] md:text-[18px] mt-3 md:mt-5 leading-relaxed max-w-[75%] md:max-w-none">
              Business.talim - платформа для автоматизации HR-процессов, оценки 
              компетенций и развития сотрудников, обучения команд. Всё, что 
              нужно вашей команде, в одном месте.
            </p>
            <button
              onClick={handleRedirect}
              className="relative z-50 mt-6 md:mt-10 px-[12px] py-[6px] min-[359px]:px-[15px] min-[359px]:py-[8px] md:px-[43px] md:py-[12px] bg-[#9333EA] hover:bg-[#7E22CE] text-white text-[14px] min-[359px]:text-[16px] md:text-[20px] font-bold rounded-[8px] shadow-lg transition"
            >
              Получить доступ
            </button>
          </div>
        </div>

        <div className="
        absolute z-20 
        right-[-15px] md:right-[-50px] 
        
        md:top-[90px] 
        top-[40px] 
        max-[460px]:top-[100px]  
        max-[430px]:top-[100px]  

        max-[430px]:right-[-20px]   
        max-[400px]:right-[-30px]   
      ">
        <img
          src="/images/girl.png"
          alt="girl"
          className="
            h-auto select-none pointer-events-none
            /* Размер (Width) */
            md:w-[700px]           
            w-[300px]              
            max-[460px]:w-[230px]  
            max-[430px]:w-[230px]  
          "
        />
      </div>

        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute top-[40px] left-[200px] w-[180px] h-[650px] bg-gradient-to-b from-white/30 to-transparent rounded-[100px] rotate-[-40deg] opacity-30" />
          <div className="absolute top-[40px] left-[760px] w-[180px] h-[650px] bg-gradient-to-b from-white/30 to-transparent rounded-[100px] rotate-[-40deg] opacity-20" />
        </div>
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 bg-[#F0FFF1] z-30 bottom-[-485px] min-[359px]:bottom-[-460px] md:bottom-[-620px] w-[1200px] md:w-[2500px] h-[520px] md:h-[700px]"
        style={{ borderRadius: '100% 100% 0 0' }}
      />
    </section>
  );
};


const Problem = () => {
  return (

    <section className="relative w-full py-20 md:py-32 bg-[#F0FFF1] min-h-[900px]">

  <div className="absolute inset-0 pointer-events-none z-0 hidden md:block">

    <div className="absolute w-[180px] h-[620px] rounded-[150px] rotate-[-40deg]
                    bg-gradient-to-b from-[#5E14B1]/5 to-transparent
                    top-[-80px] left-[5%]" />
    <div className="absolute w-[180px] h-[620px] rounded-[150px] rotate-[-40deg]
                    bg-gradient-to-b from-[#5E14B1]/4 to-transparent
                    top-[40px] left-[48%]" />
    <div className="absolute w-[180px] h-[620px] rounded-[150px] rotate-[-40deg]
                    bg-gradient-to-b from-[#5E14B1]/3 to-transparent
                    top-[220px] right-[-5%]" />
    <div className="absolute w-[180px] h-[620px] rounded-[150px] rotate-[-40deg]
                    bg-gradient-to-b from-[#5E14B1]/3 to-transparent
                    bottom-[-220px] left-[0%]" />
  </div>

  <div className="relative z-10 max-w-[1440px] mx-auto px-2 sm:px-4 md:px-20">


    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
      <h2
        className="
          font-enthalpy uppercase text-[#1A1A1A]
          text-[clamp(48px,6vw,78px)]
          leading-[1.0]
          max-w-[720px]
        "
      >
        Что мешает росту <br /> команды
      </h2>

      <p
      className="
        font-inter text-[#62717C]
        text-[18px] leading-[1.5]
        max-w-[520px]
        font-normal
        ml-3
      "
    >
        Большинство компаний сталкиваются с одними и теми же
        вызовами в управлении персоналом
      </p>


    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
        key={card.id}
        className="
         w-full sm:w-full
          min-h-[370px] sm:min-h-[460px]
          mx-0 sm:mx-auto
        bg-transparent
        border-2 border-[#B9B3DC]
        rounded-[8px]
        p-5 sm:p-6
        flex flex-col

        transition-all duration-300
        md:hover:-translate-y-4
        md:hover:shadow-[0_20px_40px_rgba(185,179,220,0.2)]
      "

      >

          <span className="font-inter text-[#5604AD] text-[64px] leading-none mb-12">
            {card.id}
          </span>

          <h3
          className="
            font-inter text-[#1A1A1A]
            text-[22px] sm:text-[24px] lg:text-[28px]
            leading-[1.35] lg:leading-[1.15]
            mb-5
            font-medium
          "
        >
            {card.title}
          </h3>

          <p className="font-inter text-[#7A7A7A] text-[18px] leading-[1.45] mt-auto">
            {card.desc}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>

    );
}

const Karusel = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="relative py-32 bg-[#F0FFF1] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[120px] mb-20">
        <h2 className="font-enthalpy uppercase text-[#1A1A1A] text-[clamp(48px,6vw,76px)] leading-[1.0]">
          Все для команды в одном месте
        </h2>
      </div>

      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`carousel-overflow-container no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <div className={`flex gap-8 w-max px-4 md:px-[85px] ${isDragging ? 'pause-animation' : 'md:animate-infinite-scroll'}`}>
          {/* Тройной массив для бесконечного цикла */}
          {[...allFeaturesData, ...allFeaturesData, ...allFeaturesData].map((item, idx) => (
            <div
              key={idx}
              className="relative w-[85vw] h-[420px] sm:w-[360px] sm:h-[400px] md:w-[628px] md:h-[440px] rounded-[28px] overflow-hidden flex-shrink-0 group select-none"
            >
              <img
                src={item.img}
                alt={item.title}
                draggable="false"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent pointer-events-none" />
              <div className="relative z-10 p-6 md:p-10 pointer-events-none">
                <h3 className="font-inter font-semibold text-white text-[22px] sm:text-[26px] md:text-[32px] leading-[1.25] max-w-[90%] md:max-w-[360px]">
                  {item.title}
                </h3>
              </div>
              {item.text && (
                <div className="absolute bottom-0 left-0 w-full bg-white/30 backdrop-blur-md px-6 py-8 md:px-8 md:py-10 rounded-b-[28px] pointer-events-none">
                  <p className="font-inter text-white/90 text-[14px] md:text-[16px] leading-relaxed font-light max-w-[520px]">
                    {item.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Start = () => {
  const handleRedirect = () => {
    window.open(AUTH_URL);
  };

  return (
    <section className="w-full bg-white flex justify-center py-0 overflow-hidden">
      <div
        className="
          relative w-full max-w-[1920px]
          h-[520px] sm:h-[600px] md:h-[850px]
          overflow-hidden
        "

        style={{ backgroundColor: '#5603AD' }}
      >
        <div className="absolute inset-0 pointer-events-none z-0 hidden md:block">
          <div
            className="absolute w-[200px] h-[680px] rounded-[160px] opacity-50"
            style={{
              background: 'linear-gradient(to bottom, rgba(104,27,179), rgba(189,188,251,0))',
              transform: 'rotate(-37deg)',
              top: '-80px',
              left: '-60px',
            }}
          />
          <div
            className="absolute w-[200px] h-[750px] rounded-[160px] opacity-20"
            style={{
              background: 'linear-gradient(to bottom, rgba(189,188,251,0.5), rgba(189,188,251,0))',
              transform: 'rotate(-40deg)',
              bottom: '-60px',
              right: '-70px',
            }}
          />
        </div>

        <svg
          viewBox="0 0 1920 260"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 w-full h-[120px] sm:h-[150px] md:h-[260px] z-10"
        >
          <path d="M0,0 H1920 V90 Q960,300 0,90 Z" fill="#F0FFF1" />
        </svg>

        <svg
          viewBox="0 0 1920 260"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[120px] sm:h-[150px] md:h-[260px] z-10"
        >
          <path d="M0,260 H1920 V170 Q960,-40 0,170 Z" fill="#ffffff" />
        </svg>

        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <div className="mb-6 px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium">
            Бесплатный доступ на 14 дней
          </div>

          <h1 className="
          font-enthalpy
          uppercase
          text-[22px] sm:text-[26px] md:text-[52px]
          leading-tight
          mb-6
          max-w-4xl
        ">

            Начните управление командой <br className="hidden md:block" /> уже сегодня
          </h1>

          <p className="text-white/80 text-[14px] sm:text-[15px] md:text-lg mb-10 max-w-2xl">
            Найм, адаптация, оценка и развитие сотрудников <br className="hidden md:block" />
            в <span className="text-white font-semibold underline decoration-purple-400">business.talim</span>
          </p>

          <button 
          onClick={handleRedirect}
          className="
            w-full
            max-w-[200px] sm:max-w-[220px] md:max-w-[240px]
            h-[44px] sm:h-[48px] md:h-[56px]
            text-[15px] sm:text-[16px] md:text-lg
            bg-white
            text-[#5603AD]
            rounded-xl
            font-bold
            transition-all
            hover:bg-purple-50
            active:scale-95
            shadow-lg
            cursor-pointer
          "
        >
          Получить доступ
        </button>

        </div>
      </div>
    </section>
  );
};


const ReviewCard = ({ r, isDragging }) => {
  return (
    <div
      className="
        relative
        flex-shrink-0
        w-[280px] md:w-[1058px]
        min-h-[520px] md:h-[515px] 
        bg-white
        border border-[#C1B3E3]
        rounded-[12px] md:rounded-[40px]
        p-4 md:p-8
        flex flex-col md:flex-row
        overflow-hidden
        select-none
        snap-center
      "
    >
      {/* Декоративные круги */}
      <div className="absolute top-0 right-0 w-[140px] h-[140px] md:w-[250px] md:h-[250px] overflow-hidden pointer-events-none z-0">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-[#5604AD] rounded-full"
            style={{
              width: `${(i + 1) * 40}px`,
              height: `${(i + 1) * 40}px`,
              top: '-20px',
              right: '-20px',
              opacity: 0.1,
            }}
          />
        ))}
      </div>

      {/* Левая часть (Фото на десктопе) */}
      <div className="hidden md:flex flex-col w-[300px] flex-shrink-0 z-10 pointer-events-none">
        <div className="w-[300px] h-[360px] rounded-[32px] overflow-hidden">
          <img
            src={r.imageDesktop}
            alt={r.name}
            draggable="false"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-6 pl-2">
          <div className="text-[22px] font-bold text-[#1A1A1A]">{r.name}</div>
          <div className="text-[14px] text-[#9CA3AF] mt-1">{r.role}</div>
        </div>
      </div>

      {/* Правая часть (Текст отзыва) */}
      <div
        className="
          relative
          z-20
          w-full
          md:max-w-[550px]
          md:ml-auto
          border border-[#C1B3E3]
          rounded-[8px] md:rounded-[32px]
          p-5 pb-28 md:p-12
          flex flex-col
          bg-white/50 backdrop-blur-[1px] md:bg-transparent
          pointer-events-none
        "
      >
        <img
          src="/images/Vector.png"
          alt="quotes"
          draggable="false"
          className="absolute top-4 right-4 w-[32px] md:w-[56px] opacity-90"
        />

        <h3 className="text-[20px] md:text-[32px] font-bold text-[#111827] leading-tight mb-3 pr-8">
          {r.title}
        </h3>

        <p className="text-[14px] md:text-[18px] text-[#4B5563] leading-relaxed">
          {r.text}
        </p>
      </div>

      {/* Мобильная версия (Фото и имя) */}
      <div className="md:hidden pointer-events-none">
        <div className={`absolute ${r.photoStyles ? r.photoStyles.replace('z-10', 'z-30') : 'bottom-0 left-0'}`}>
          <img
            src={r.imageMobile}
            alt={r.name}
            draggable="false"
            className="w-full h-auto object-contain"
          />
        </div>
        
        <div className="relative z-40 text-right mt-6 pr-2">
          <div className="text-[16px] font-bold text-[#111827] leading-tight">
            {r.name}
          </div>
          <div className="text-[12px] text-[#6B7280] mt-1">
            {r.role}
          </div>
        </div>
      </div>
    </div>
  );
};

const Otz = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden z-10">
      <div className="px-4 md:px-20 mb-14 md:mb-20 max-w-[1440px] mx-auto flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <h2 className="font-enthalpy uppercase text-[42px] md:text-[80px] leading-none">
          Отзывы
        </h2>
        <p className="text-[#7A7A7A] text-[14px] md:text-[16px] max-w-[320px] md:text-right">
          Что говорят компании, которые уже трансформировали свои процессы
        </p>
      </div>

      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`reviews-overflow-container no-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <div className={`flex gap-6 md:gap-8 w-max px-4 md:px-20 ${isDragging ? 'pause-animation' : 'md:animate-reviews'}`}>
          {[...reviewsData, ...reviewsData, ...reviewsData].map((r, idx) => (
            <div key={idx} className="flex-shrink-0 select-none">
              <ReviewCard r={r} isDragging={isDragging} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};




const Service = ({ cards }) => {
  return (
    <section className="bg-white font-inter pt-20 md:pt-[120px] pb-20">
      <div className="px-6 md:px-[110px] max-w-[1440px] mx-auto">
        
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          <h2 className="font-enthalpy text-5xl md:text-[86px] uppercase leading-[0.85] tracking-tight text-[#1A1A1A]">
            О сервисе
          </h2>

          <div className="max-w-[520px] text-base md:text-[18px] leading-relaxed text-[#334155]">
            <p className="mb-4">
              Business.talim — сервис для управления командой в одной
              платформе: от найма и адаптации до оценки, развития и
              обучения сотрудников.
            </p>
            <p>
              Он объединяет ключевые HR-процессы и инструменты
              руководителя, чтобы команда росла управляемо, а
              решения принимались на данных, а не «на ощущениях».
            </p>
          </div>
        </div>

        <div className="mt-12 md:mt-[80px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-[40px]">
            
            <div
              className="lg:col-span-1 lg:row-span-2 group border-2 border-[#6B23B7] rounded-[16px] px-6 py-8 flex flex-col bg-white transition-all duration-300 hover:bg-[#6B23B7] overflow-hidden"
            >
              <div className="flex-1">
                <div>
                  <img src={card[0].iconImg} alt="" className="w-6 h-6" />
                </div>

                <h3 className="text-2xl md:text-[30px] font-bold leading-tight mb-6 text-[#1A1A1A] group-hover:text-white">
                  {card[0].title}
                </h3>

                <p className="text-base md:text-[18px] leading-relaxed text-[#9CA3AF] group-hover:text-[#E5D9F5]">
                  {card[0].text}
                </p>
              </div>

              {card[0].img && (
                <img
                  src={card[0].img}
                  alt=""
                  className="w-full h-[200px] md:h-[240px] object-cover rounded-[10px] mt-8 transition-transform group-hover:scale-105"
                />
              )}
            </div>

            {card.slice(1).map((item, idx) => (
              <div
                key={idx}
                className="group border-2 border-[#6B23B7] rounded-[16px] px-6 py-8 flex flex-col bg-white transition-all duration-300 hover:bg-[#6B23B7] min-h-[300px]"
              >
                <div
                className="
                  w-12 h-12 rounded-xl
                  bg-[#F4F4F5]
                  flex items-center justify-center
                  mb-6
                  transition-colors
                  group-hover:bg-[#4E148F]
                "
              >
                <img
                  src={item.iconImg}
                  alt=""
                  className="w-6 h-6 group-hover:invert"
                />
              </div>


                <h3 className="text-2xl md:text-[28px] font-bold leading-tight mb-4 text-[#1A1A1A] group-hover:text-white">
                  {item.title}
                </h3>

                <p className="text-base md:text-[17px] text-[#9CA3AF] leading-relaxed group-hover:text-[#E5D9F5]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#111] text-white pt-32 pb-16 px-8 md:px-[10%] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-24 bg-white rounded-b-[100%] scale-x-110"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        <div className="flex flex-col gap-6">
          <h4 className="font-bold text-lg">О продукте</h4>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
            Платформа для управления талантами, оценки компетенций и автоматизации HR-процессов.
          </p>

          <div className="mt-4">
            <span className="block text-gray-500 mb-4 text-xs uppercase tracking-widest">
              Соцсети
            </span>
            <div className="flex gap-5 items-center opacity-80">
              <a href="#" className="hover:opacity-100 transition-opacity">
                <img src="/images/Instagram.png" alt="Instagram" className="w-6 h-6 object-contain" />
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                <img src="/images/telegram.png" alt="Telegram" className="w-6 h-6 object-contain" />
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                <img src="/images/Linkedin.png" alt="LinkedIn" className="w-6 h-6 object-contain" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Продукт</h4>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Возможности</a>
            <a href="#" className="hover:text-white transition-colors">Отзывы</a>
            <a href="#" className="hover:text-white transition-colors">О сервисе</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Ресурсы</h4>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Блог</a>
            <a href="#" className="hover:text-white transition-colors">Документация</a>
            <a href="#" className="hover:text-white transition-colors">API</a>
            <a href="#" className="hover:text-white transition-colors">Поддержка</a>
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Контакты</h4>
          <div className="text-sm text-gray-400 flex flex-col gap-3">
            <a href="mailto:hello@business.talim" className="hover:text-white transition-colors">
              hello@business.talim
            </a>
            <a href="tel:+70000000000" className="hover:text-white transition-colors">
              +7 (XXX) XXX-XX-XX
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-[0.3em]">
        © {new Date().getFullYear()} talim business. all rights reserved.
      </div>
    </footer>
  );
};


export default function Home() {
  return (
    <>
      <Hero />
      {/* <img
        src="/images/girl.png"
        className="absolute right-[-60px] top-[-20px] z-0"
      /> */}
      <Problem />
      <Karusel />
      <Start />
      <Otz />
      <Service />
      <Footer />
    </>
  );
}
