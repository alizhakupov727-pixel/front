import React from 'react';
const cards = [
    { 
      iconImg: '/icons/GitPullRequest.svg',
      title: 'Публикация вакансий и источники',
      text: 'Интеграции с HeadHunter / LinkedIn — кандидаты автоматически попадают в систему, вакансии можно размещать на внешних площадках.',
      img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600'
    },
    { 
      iconImg: '/icons/Button.svg',
      title: 'Подбор и рекрутмент',
      text: 'CRM: сбор кандидатов в единую воронку, работа со статусами, комментариями и задачами.'
    },
    { 
      iconImg: '/icons/Cor.svg',
      title: 'Карьерная страница компании',
      text: 'Создание сайта вакансий для прямого отклика и собственного потока заявок.'
    },
    { 
      iconImg: '/icons/vbn.svg',
      title: 'Онбординг и адаптация',
      text: 'Чек-листы, задачи, роли, контроль прохождения испытательного срока.'
    },
    { 
      iconImg: '/icons/asd.svg',
      title: 'Оценка 360',
      text: 'Сбор обратной связи, отчёты по компетенциям, динамика развития и зоны роста.'
    },
    { 
      iconImg: '/icons/MessageSquare.svg',
      title: '1:1 и Performance review',
      text: 'Регулярные встречи, фиксация договорённостей, итоговые ревью.'
    },
    { 
      iconImg: '/icons/qwe.svg',
      title: 'Компетенции и матрицы навыков',
      text: 'Настройка ролей, оценка текущего уровня и план развития.'
    },
    { 
      iconImg: '/icons/kpi.svg',
      title: 'Цели (KPI)',
      text: 'Постановка целей, трекинг прогресса и связь с развитием.'
    },
    { 
      iconImg: '/icons/Target.svg',
      title: 'Обучение и курсы (LMS)',
      text: 'Создание внутренних курсов и тестов, автоматическая проверка.'
    },
    { 
      iconImg: '/icons/rty.svg',
      title: 'Оргструктура и команда',
      text: 'Роли, команды, зоны ответственности и прозрачность управления.'
    },
    { 
      iconImg: '/icons/uio.svg',
      title: 'Пространство компании',
      text: 'Единая среда: процессы, обучение и история развития.'
    },
  ];
// --- ДАННЫЕ (Data) ---
const allFeaturesData = [
  { 
    title: "База кандидатов и сотрудников", 
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Оценка 360° и Performance Review", 
    text: "Единая база с верифицированными навыками, автоматической фильтрацией и поиском. Находите нужного специалиста за секунды, а не дни", 
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Управление командами", 
    text: "Просматривайте профили, навыки и цели сотрудников. Формируйте проектные команды и оптимально распределяйте ресурсы.", 
    img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Система развития и целей", 
    text: "Индивидуальные планы развития, дорожные карты компетенций, отслеживание прогресса. Мотивируйте команду расти вместе с компанией.", 
    img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Умный подбор персонала", 
    text: "Автоматическое создание вакансий, Al-подбор кандидатов по компетенциям, канбан-доска для отслеживания воронки найма.", 
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Документооборот", 
    text: "Создавайте заявки и документы с согласованием и электронными подписями. Настраивайте маршруты утверждения по ролям.", 
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    title: "Корпоративное обучение", 
    text: "Создание внутренних курсов, материалов и тестов, автоматическая проверка и фиксация результатов.", 
    img: "https://images.unsplash.com/photo-1524178232363-1fb280714553?auto=format&fit=crop&w=800&q=80" 
  },
];

const reviewsData = [
  {
    id: 1,
    title: "Business.talim помог нам навести порядок",
    text: "в оценке команды из 40+ разработчиков. Теперь я вижу реальные компетенции каждого сотрудника и могу планировать развитие на основе данных, а не интуиции. Это полностью изменило наш подход к грейдированию.",
    name: "Марат Абдуллаев",
    role: "Head of Engineering, TechFlow",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Закрытие вакансий стало в 3 раза быстрее",
    text: "С talim мы сократили время найма до 10 дней благодаря автоматизации подбора и умной валидации кандидатов. Теперь процесс прозрачен для всех участников, а Al помогает отсеивать нерелевантных сразу.",
    name: "Диана Нурланова",
    role: "HR Director, AALDO Group",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
];

// --- КОМПОНЕНТЫ ---

const ProblemSection = () => {
  const cards = [
    { id: "01", title: "Теряете недели на поиск", desc: "Рекрутеры вручную просматривают сотни резюме, проводят скрининги и теряют таланты в хаосе заявок." },
    { id: "02", title: "Не знаете навыки команды", desc: "Руководители тратят часы на 1-1 интервью, но не видят полную картину компетенций и пробелов." },
    { id: "03", title: "Хаотичное обучение", desc: "Нет единой платформы: сотрудники учатся бессистемно, цели не отслеживаются, а прогресс незаметен." },
    { id: "04", title: "Развитие на паузе", desc: "Отсутствует система постановки целей и формирования индивидуальных планов развития (ИПР) для роста сотрудников." },
  ];

  return (
    <section className="bg-[#F0FFF1] py-32 px-8 md:px-20">

      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-6">
          <h2 className="text-4xl md:text-[56px] font-normal uppercase leading-[1.0] font-enthalpy text-[#1A1A1A] max-w-2xl">
            Что мешает росту команды
          </h2>
          <p className="text-gray-600 max-w-[350px] text-sm font-medium font-inter">
            Большинство компаний сталкиваются с одними и теми же вызовами в управлении персоналом
          </p>
        </div>

        <div className="flex flex-wrap justify-center lg:justify-between gap-[10px] items-start">
          {cards.map((card, index) => (
            <div
              key={card.id}
              style={{ width: '305px', height: '494px' }}
              className={`group border border-[#5604AD]/20 rounded-[8px] p-[24px] flex flex-col transition-all duration-300 hover:border-[#5604AD] hover:bg-white/50 ${(index === 1 || index === 3) ? 'mt-16' : 'mt-0'}`}
            >
              <span className="text-[#5604AD] text-[48px] font-bold leading-none mb-12 block font-inter">{card.id}</span>
              <h3 className="text-[30px] font-bold text-[#1A1A1A] leading-[1.1] mb-6 font-inter">{card.title}</h3>
              <p className="text-gray-500 text-[18px] leading-[1.4] font-medium font-inter">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturesCarousel = () => (
  <section className="py-32 bg-[#F0FFF1] overflow-hidden">

    <div className="px-8 md:px-20 mb-16 max-w-[1440px] mx-auto">
      <h2 className="font-enthalpy text-4xl md:text-[56px] uppercase text-[#1A1A1A] leading-none">
        Все для команды в одном месте
      </h2>
    </div>
    
    <div className="flex gap-8 overflow-x-auto px-8 md:px-20 pb-16 no-scrollbar scroll-smooth">
      {allFeaturesData.map((item, idx) => (
        <div 
          key={idx} 
          style={{ width: '628px', height: '440px' }} 
          className="relative rounded-[28px] overflow-hidden flex-shrink-0 shadow-lg group transition-all duration-500"
        >
          <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-500"></div>
          <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
            <h3 className="text-2xl md:text-[32px] font-bold text-white font-inter">{item.title}</h3>
            {item.text && (
              <div className="p-6 bg-white/10 backdrop-blur-xl rounded-[20px] border border-white/20 text-white shadow-xl max-w-[90%] transition-all group-hover:translate-y-[-5px]">
                <p className="text-[16px] leading-relaxed font-medium font-inter">{item.text}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="w-full bg-white flex justify-center py-20">

    <div className="relative overflow-hidden" style={{ width: '1600px', height: '668px', backgroundColor: '#5604AD' }}>
      <svg viewBox="0 0 1600 200" preserveAspectRatio="none" className="absolute top-0 left-0 w-full h-[200px] z-10">
        <path d="M0,0 H1600 V60 Q800,180 0,60 Z" fill="#F0FFF1" />
      </svg>
      <svg viewBox="0 0 1600 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[120px] z-10">
        <path d="M0,200 H1600 V170 Q800,80 0,170 Z" fill="#ffffff" />
      </svg>
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white pt-[20px]">
        <div className="px-5 py-2 rounded-full bg-white/15 text-sm mb-10 font-inter">Бесплатный доступ на 14 дней</div>
        <h1 className="text-[48px] font-enthalpy uppercase m-0 leading-tight">Начните управление командой <br /> уже сегодня</h1>
        <p className="mt-4 text-white/70 font-inter">Найм, адаптация и развитие в <span className="font-semibold text-white">business.talim</span></p>
        <button className="mt-12 w-[217px] h-[48px] bg-white text-[#5604AD] rounded-xl font-bold font-inter transition-transform hover:scale-105">
          Получить доступ
        </button>
      </div>
    </div>
    

  </section>
);



const TestimonialsScroll = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      {/* Заголовок секции */}
      <div className="px-8 md:px-20 mb-16 max-w-[1440px] mx-auto flex justify-between items-end">
        <h2 className="font-enthalpy text-4xl md:text-[56px] uppercase text-[#1A1A1A] leading-[1.2]">
          Отзывы
        </h2>
        <p className="text-gray-500 max-w-[300px] text-sm font-medium font-inter text-right">
          Что говорят компании, которые уже трансформировали свои процессы
        </p>
      </div>

      {/* Лента скролла */}
      <div className="flex gap-10 overflow-x-auto px-8 md:px-20 pb-16 no-scrollbar scroll-smooth">
        {reviewsData.map((r, idx) => (
          /* 🔥 ВНЕШНИЙ КОНТУР 1058x515 */
          <div
            key={idx}
            style={{
              width: '1058px',
              height: '515px',
              borderColor: '#C1B3E3',
            }}
            className="flex-shrink-0 flex items-center justify-between bg-white relative border rounded-[40px] px-12 py-10"
          >
            {/* Левая часть (фото + имя) */}
            <div className="flex flex-col w-[286px] h-[454px] justify-start">
              <div className="w-[286px] h-[294px] rounded-[24px] overflow-hidden mb-6 shadow-sm">
                <img
                  src={r.image}
                  alt={r.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pl-1">
                <div className="text-[24px] font-bold text-[#111827] font-inter leading-tight">
                  {r.name}
                </div>
                <div className="text-[14px] text-[#9CA3AF] uppercase mt-2 tracking-widest font-semibold font-inter">
                  {r.role}
                </div>
              </div>
            </div>

            {/* Правый блок с текстом */}
            <div
              style={{
                width: '536px',
                height: '454px',
                borderColor: '#C1B3E3',
                borderWidth: '1px',
              }}
              className="relative rounded-[32px] p-12 flex flex-col justify-center bg-white"
            >
              {/* Кавычки и круги */}
              <div className="absolute top-10 right-10 opacity-10 pointer-events-none">
                <svg width="140" height="140" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="30"
                    stroke="#5604AD"
                    fill="none"
                    strokeWidth="0.5"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#5604AD"
                    fill="none"
                    strokeWidth="0.5"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-5xl font-serif text-[#5604AD]">
                  “
                </span>
              </div>

              <h3 className="text-[30px] font-bold leading-[1.2] mb-6 text-[#111827] font-inter">
                {r.title}
              </h3>

              <p className="text-[18px] text-[#4B5563] leading-relaxed font-light font-inter">
                {r.text}
              </p>
            </div>
          </div>
        ))}

        {/* Отступ в конце скролла */}
        <div className="w-[1px] flex-shrink-0 pr-20"></div>
      </div>
    </section>
  );
};
const AboutServiceSection = () => {
  const cards = [
    { 
      icon: '🔗',
      title: 'Публикация вакансий и источники',
      text: 'Интеграции с HeadHunter / LinkedIn — кандидаты автоматически попадают в систему, вакансии можно размещать на внешних площадках.',
      img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600'
    },
    { icon: '👤', title: 'Подбор и рекрутмент', text: 'CRM: сбор кандидатов в единую воронку, работа со статусами, комментариями и задачами.' },
    { icon: '💼', title: 'Карьерная страница компании', text: 'Создание сайта вакансий для прямого отклика и собственного потока заявок.' },
    { icon: '📋', title: 'Онбординг и адаптация', text: 'Чек-листы, задачи, роли, контроль прохождения испытательного срока.' },
    { icon: '💬', title: 'Оценка 360', text: 'Сбор обратной связи, отчёты по компетенциям, динамика развития и зоны роста.' },
    { icon: '🚩', title: '1:1 и Performance review', text: 'Регулярные встречи, фиксация договорённостей, итоговые ревью по периодам.' },
    { icon: '📊', title: 'Компетенции и матрицы навыков', text: 'Настройка ролей, оценка "как есть" и план развития "как нужно".' },
    { icon: '🎯', title: 'Цели (KPI)', text: 'Постановка целей, трекинг прогресса, связка целей с развитием и ревью.' },
    { icon: '📖', title: 'Обучение и курсы (LMS)', text: 'Создание внутренних курсов и тестов, автоматическая проверка результатов.' },
    { icon: '👥', title: 'Оргструктура и команда', text: 'Роли, команды, зоны ответственности и прозрачность управления.' },
    { icon: '🏢', title: 'Пространство компании', text: 'Единая среда: процессы, обучение и история развития в одном месте.' },
  ];

  return (
    <section className="bg-white font-inter pt-[120px]">
      <div className="px-[158px]">
        
        <div className="flex justify-between items-start">
          <h2 className="font-enthalpy text-[86px] font-black uppercase leading-[0.85] tracking-tight text-gray-900">
            О СЕРВИСЕ
          </h2>
          <div className="max-w-[480px] text-[15px] leading-relaxed mt-6">
            <p className="font-semibold mb-4 text-gray-800">
              Business.talim - сервис для управления командой в одной платформе: от найма и адаптации до оценки и обучения.
            </p>
            <p className="text-gray-500">
              Он объединяет ключевые HR-процессы, чтобы команда росла управляемо, а решения принимались на данных.
            </p>
          </div>
        </div>

        <div className="mt-[219px]">
          <div
            className="grid"
            style={{
              gridTemplateColumns: 'repeat(4, 274px)',
              gridTemplateRows: 'repeat(3, 388px)',
              gap: '52px'
            }}
          >
            {/* Большая карточка */}
            <div
              style={{ gridColumn: '1 / 2', gridRow: '1 / 3' }}
              className="border border-purple-200 rounded-[10px] p-8 flex flex-col justify-between bg-white shadow-sm"
            >
              <div>
                <div className="w-10 h-10 rounded-md bg-gray-50 flex items-center justify-center mb-6">
                  <span className="text-xl opacity-70">{cards[0].icon}</span>
                </div>

                <h3 className="text-[30px] font-bold leading-tight mb-4 text-gray-900">
                  {cards[0].title}
                </h3>

                <p className="text-[18px] text-gray-400 leading-relaxed">
                  {cards[0].text}
                </p>
              </div>

              <img
                src={cards[0].img}
                className="w-full h-[260px] object-cover rounded-[10px]"
                alt="recruitment"
              />
            </div>

            {/* Маленькие карточки */}
            {cards.slice(1).map((card, idx) => (
              <div
                key={idx}
                className="border border-purple-200 rounded-[10px] p-6 flex flex-col bg-white shadow-sm"
              >
                <div className="w-10 h-10 rounded-md bg-gray-50 flex items-center justify-center text-lg mb-4 opacity-70">
                  {card.icon}
                </div>

                <h3 className="text-[30px] font-bold leading-tight mb-3 text-gray-900">
                  {card.title}
                </h3>

                <p className="text-[18px] text-gray-400 leading-relaxed">
                  {card.text}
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
      {/* Изгиб сверху */}
      <div className="absolute top-0 left-0 w-full h-24 bg-white rounded-b-[100%] scale-x-110"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* О продукте */}
        <div className="flex flex-col gap-6">
          <h4 className="font-bold text-lg">О продукте</h4>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
            Платформа для управления талантами, оценки компетенций и автоматизации HR-процессов.
          </p>

          <div className="mt-4">
            <span className="block text-gray-500 mb-4 text-xs uppercase tracking-widest">
              Соцсети
            </span>

            {/* ИКОНКИ */}
            <div className="flex gap-5 items-center opacity-80">
              <a href="#" className="hover:opacity-100 transition">
                <img src="/icons/instagram.png" alt="Instagram" className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-100 transition">
                <img src="/icons/telegram.png" alt="Telegram" className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-100 transition">
                <img src="/icons/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Продукт */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Продукт</h4>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition">Возможности</a>
            <a href="#" className="hover:text-white transition">Отзывы</a>
            <a href="#" className="hover:text-white transition">О сервисе</a>
            <a href="#" className="hover:text-white transition">FAQ</a>
          </nav>
        </div>

        {/* Ресурсы */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Ресурсы</h4>
          <nav className="flex flex-col gap-3 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition">Блог</a>
            <a href="#" className="hover:text-white transition">Документация</a>
            <a href="#" className="hover:text-white transition">API</a>
            <a href="#" className="hover:text-white transition">Поддержка</a>
          </nav>
        </div>

        {/* Контакты */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Контакты</h4>
          <div className="text-sm text-gray-400 flex flex-col gap-3">
            <a href="mailto:hello@business.talim" className="hover:text-white transition">
              hello@business.talim
            </a>
            <a href="tel:+7XXX-XXX-XX-XX" className="hover:text-white transition">
              +7 (XXX) XXX-XX-XX
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-[0.3em]">
        © 2026 talim business. all rights reserved.
      </div>
    </footer>
  );
};

// components/BackgroundCylinders.jsx
const BackgroundCylinders = ({ variant = "light" }) => {
  const base =
    "absolute rounded-full blur-[100px] opacity-20 pointer-events-none";

  const gradients = {
    light: "linear-gradient(180deg, #ffffff 0%, #dfffe4 100%)",
    purple: "linear-gradient(180deg, #7C3AED 0%, #C4B5FD 100%)",
  };

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {/* Левый цилиндр */}
      <div
        className={`${base} w-[260px] h-[900px] -left-[120px] top-[-100px] rotate-[35deg]`}
        style={{ background: gradients[variant] }}
      />

      {/* Правый цилиндр */}
      <div
        className={`${base} w-[240px] h-[800px] -right-[100px] top-[120px] rotate-[35deg]`}
        style={{ background: gradients[variant] }}
      />
    </div>
  );
};




const LandingPage = () => {
  return (
    <main className="bg-[#F0FFF1]">

      <section className="relative min-h-[850px] overflow-hidden flex flex-col">
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(45deg, #5604AD 0%, #ffffff 100%)",
            clipPath: "ellipse(150% 100% at 50% 0%)"
          }}
        />

        <nav className="relative z-30 flex items-center justify-between py-8 px-8 md:px-20 max-w-[1440px] mx-auto w-full">
          <div className="text-white text-3xl font-black tracking-tighter font-inter">talim</div>
          <div className="hidden md:flex items-center gap-10 text-white/90 text-sm font-semibold font-inter">
            <a href="#" className="hover:text-white transition">Сервис</a>
            <a href="#" className="hover:text-white transition">Решения</a>
            <a href="#" className="hover:text-white transition">Отзывы</a>
          </div>
          <button className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-7 py-3 rounded-xl font-bold text-sm transition shadow-lg font-inter">
            Получить доступ
          </button>
        </nav>

        <div className="relative z-20 flex-grow max-w-[1440px] mx-auto px-8 md:px-20 grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="space-y-8">
            <h1 className="text-[40px] md:text-[54px] font-[900] uppercase leading-[1.05] tracking-tighter text-white font-inter">
              Единая платформа для управления командой
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-lg font-inter leading-relaxed">
              Business.talim — платформа для автоматизации HR-процессов, оценки компетенций и обучения команд. Всё в одном месте.
            </p>
            <button className="bg-[#A855F7] hover:bg-[#9333EA] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl transition hover:scale-105 font-inter uppercase">
              Получить доступ
            </button>
          </div>
          <div className="hidden lg:flex justify-end pt-10">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
              alt="UI Preview" 
              className="w-[85%] object-contain rounded-[32px] shadow-2xl" 
            />
          </div>
        </div>

        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[220px] z-10 pointer-events-none">
          <path d="M0,60 Q720,260 1440,60 L1440,220 L0,220 Z" fill="#F0FFF1" />
        </svg>
      </section>

      <ProblemSection />
      <FeaturesCarousel />
      <FinalCTASection />
      <TestimonialsScroll />
      <AboutServiceSection />
      <AboutServiceSection />
      <Footer />
    </main>
  );
};

export default LandingPage;