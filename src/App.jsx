  import React from 'react';

  // === ДАННЫЕ ===
  const card = [
    { 
      iconImg: '/icons/GitPullRequest.svg',
      title: 'Публикация вакансий и источники',
      text: 'Публикация вакансий и источники: интеграции с HeadHunter / LinkedIn — кандидаты автоматически попадают в систему, вакансии можно размещать на внешних площадках.',
      img: '/images/unsplash_uIH_I26YOjU.png'
    },
    { 
      iconImg: '/icons/Button.svg',
      title: 'Подбор и рекрутмент',
      text: 'Подбор и рекрутмент (CRM): сбор кандидатов в единую воронку, работа со статусами, комментариями и задачами по кандидатам.'
    },
    { 
      iconImg: '/icons/Cor.svg',
      title: 'Карьерная страница компании',
      text: 'Карьерная страница компании: создание сайта компании/вакансий для прямого отклика кандидатов и собственного потока заявок.'
    },
    { 
      iconImg: '/icons/vbn.svg',
      title: 'Онбординг и адаптация',
      text: 'Онбординг и адаптация: чек-листы, задачи, роли, контроль прохождения испытательного срока и прогресса новичка.'
    },
    { 
      iconImg: '/icons/asd.svg',
      title: 'Оценка 360',
      text: 'Оценка 360: сбор обратной связи, отчёты по компетенциям, динамика развития и зоны роста по сотрудникам/командам.'
    },
    { 
      iconImg: '/icons/MessageSquare.svg',
      title: '1:1 и Performance review',
      text: '1:1 и Performance review: регулярные встречи руководителя и сотрудника, фиксация договорённостей, итоговые ревью по периодам.'
    },
    { 
      iconImg: '/icons/qwe.svg',
      title: 'Компетенции и матрицы навыков',
      text: 'Компетенции и матрицы навыков: настройка компетенций по ролям, оценка “как есть” и план развития “как нужно”.'
    },
    { 
      iconImg: '/icons/Target.svg',
      title: 'Цели (KPI)',
      text: 'Цели (KPI): постановка целей сотрудникам и командам, трекинг прогресса, связка целей с развитием и ревью.'
    },
    { 
      iconImg: '/icons/BookOpen.svg',
      title: 'Обучение и курсы (LMS)',
      text: 'Обучение и курсы (LMS): создание внутренних курсов, материалов и тестов, автоматическая проверка и фиксация результатов.'
    },
    { 
      iconImg: '/icons/rty.svg',
      title: 'Оргструктура и команда',
      text: 'Оргструктура и команда: орг-структура компании, роли, команды, зоны ответственности и прозрачность управления.'
    },
    { 
      iconImg: '/icons/uio.svg',
      title: 'Пространство компании',
      text: 'Пространство компании: единая среда для сотрудников и руководителей — процессы, обучение, цели, оценки, история развития в одном месте.'
    },
  ];

  const reviewsData = [
    {
      name: "Марат Абдуллаев",
      role: "Head of Engineering, TechFlow",
      image: "/images/image 1.png", 
      title: "Business.talim помог нам навести",
      text: "порядок в оценке команды из 40+ разработчиков. Теперь я вижу реальные компетенции каждого сотрудника и могу планировать развитие на основе данных, а не интуиции."
    },
    {
      name: "Диана Нурланова",
      role: "HR Director, AALDO Group",
      image: "/images/umit-s889jHYei5s-unsplash 1.png",
      title: "Раньше закрытие одной вакансии занимало 3-4 недели.",
      text: "С talim мы сократили время до 10 дней благодаря автоматизации подбора и умной фильтрации кандидатов. Рекомендую!"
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

  // === ССЫЛКА ДЛЯ ПЕРЕХОДА ===
  const AUTH_URL = "https://sso.tal.im/realms/master/protocol/openid-connect/auth?client_id=talim-react-admin&redirect_uri=https%3A%2F%2Ftest-business.tal.im%2Fhome&state=c1096d16-3773-4a4f-b9c5-91f9d7e571e1&response_mode=fragment&response_type=code&scope=openid&nonce=5a84e827-9628-4fe7-adfd-68143a4dc028&code_challenge=nZdhNE2kkJm2tpx0r9C5tzmh1PayySQBTtF2pq1dX-U&code_challenge_method=S256";

  export const Hero = () => {
    
    // Функция для редиректа
    const handleRedirect = () => {
      window.location.href = AUTH_URL;
    };

    return (
      <>
        <div
          className="relative w-full min-h-screen overflow-hidden"
          style={{
            background: 'linear-gradient(45deg, #5706AE 10%, #8265C6 57%, #F0FFF1 100%)',
          }}
        >
          {/* ================= NAVBAR ================= */}
          <nav className="relative z-10 w-full h-[96px] flex items-center">
            <div
              className="font-ubuntu text-white"
              style={{
                marginLeft: '150px', 
                fontSize: '36px',
                fontWeight: 1000,
              }}
            >
              talim
            </div>

            <div
              className="flex items-center font-ubuntu ml-auto"
              style={{
                marginRight: '120px', 
                gap: '50px',
                fontSize: '18px',
                fontWeight: 400,
                color: 'rgba(255,255,255,0.9)',
              }}
            >
              <a href="#" className="hover:text-white transition">О сервисе</a>
              <a href="#" className="hover:text-white transition">Проблема</a>
              <a href="#" className="hover:text-white transition">Что получаете</a>
              <a href="#" className="hover:text-white transition">Отзывы</a>

              {/* BUTTON 1: NAVBAR */}
              <button
                onClick={handleRedirect}
                className="font-ubuntu text-white bg-[#9333EA] hover:bg-[#2F2F31] transition-colors duration-200 cursor-pointer"
                style={{
                  padding: '10px 39px',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: 400,
                }}
              >
                Получить доступ
              </button>
            </div>
          </nav>
          
          {/* ================= BACKGROUND LINES (Верхние) ================= */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div className="absolute top-[3%] flex opacity-30">
                  <div
                  className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg]"
                  style={{ marginLeft: '240px' }}
                  />
                  <div
                  className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg]"
                  style={{ marginLeft: '350px' }}
                  />
              </div>
          </div>

          {/* HERO */}
          <div className="relative z-10 w-full mt-[120px]">
            <div
              className="flex flex-col gap-6 font-ubuntu"
              style={{ marginLeft: '150px', maxWidth: '630px' }} 
            >
              <h1 className="text-white text-[54px] leading-[70px] font-bold">
                Единая платформа для управления командой
              </h1>

              <p className="text-white/90 text-[18px] leading-[28px]">
                Business.talim - платформа для автоматизации HR-процессов, оценки
                компетенций и развития сотрудников, обучения команд. Всё, что
                нужно вашей команде, в одном месте.
              </p>

              {/* BUTTON 2: HERO BANNER */}
              <button
                onClick={handleRedirect}
                className="font-ubuntu text-white bg-[#9333EA] hover:bg-[#2F2F31] transition-colors duration-200 cursor-pointer"
                style={{
                  marginTop: '24px',
                  padding: '9px 43px',
                  borderRadius: '8px',
                  fontSize: '19px',
                  fontWeight: 600,
                  width: 'fit-content',
                }}
              >
                Получить доступ
              </button>
            </div>
          </div>

          <div className="absolute left-[890px] top-0 h-[110%] pointer-events-none">
            <img
              src="/images/girl.png"
              alt="girl"
              className="h-full w-auto object-contain scale-130"
            />
          </div>

          <div
            className="absolute bottom-[-620px] left-1/2 -translate-x-1/2 w-[2500px] h-[700px] bg-[#F0FFF1]"
            style={{ borderRadius: '100% 100% 0 0' }}
          />
        </div>

        {/* ================= SECTION: ПРОБЛЕМЫ ================= */}
        <section
          className="relative w-full bg-[#F0FFF1] py-32 overflow-hidden"
          style={{ paddingLeft: '80px', paddingRight: '80px' }}
        >
          {/* ===== ФОН (ЦИЛИНДРЫ) ===== */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div
              className="absolute w-[183px] h-[620px] rounded-[150px]"
              style={{
                background: 'linear-gradient(to bottom, rgba(94,20,177,0.05), transparent)',
                transform: 'rotate(-40deg)',
                top: '-80px',
                left: '1px',
              }}
            />
            <div
              className="absolute w-[183px] h-[620px] rounded-[150px]"
              style={{
                background: 'linear-gradient(to bottom, rgba(94,20,177,0.04), transparent)',
                transform: 'rotate(-40deg)',
                top: '40px',
                left: '48%',
              }}
            />
            <div
              className="absolute w-[183px] h-[620px] rounded-[150px]"
              style={{
                background: 'linear-gradient(to bottom, rgba(94,20,177,0.035), transparent)',
                transform: 'rotate(-40deg)',
                top: '220px',
                right: '-80px',
              }}
            />
            <div
              className="absolute w-[183px] h-[620px] rounded-[150px]"
              style={{
                background: 'linear-gradient(to bottom, rgba(94,20,177,0.03), transparent)',
                transform: 'rotate(-40deg)',
                bottom: '-220px',
                left: '-1%',
              }}
            />
            <div
              className="absolute w-[183px] h-[620px] rounded-[150px]"
              style={{
                background: 'linear-gradient(to bottom, rgba(94,20,177,0.035), transparent)',
                transform: 'rotate(-35deg)',
                top: '800px',
                right: '-80px',
              }}
            />
          </div>

          {/* ===== КОНТЕНТ ===== */}
          <div className="relative z-10 max-w-[1440px] mx-auto pt-[120px]">
            {/* Заголовок + описание */}
            <div className="flex justify-between items-start mb-24">
              <h2
                className="font-enthalpy uppercase text-[#1A1A1A]"
                style={{
                  fontSize: '78px',
                  lineHeight: '1.0',
                  maxWidth: '700px',
                  marginLeft: '85px',
                }}
              >
                Что мешает росту <br /> команды
              </h2>
              <p
                className="font-inter text-[#2F2F31]"
                style={{
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '26px',
                  maxWidth: '520px',
                  textAlign: 'left',
                }}
              >
                Большинство компаний сталкиваются с одними и теми же
                вызовами в управлении персоналом
              </p>
            </div>

            {/* Карточки */}
            <div className="flex justify-start gap-[21px] items-start pt-10 ml-[85px]">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="
                    w-[305px] h-[494px]
                    bg-transparent 
                    border-2 border-[#B9B3DC] 
                    rounded-[8px]
                    p-[24px]
                    flex flex-col
                    backdrop-blur-[8px] 
                    transition-all duration-300 ease-out
                    hover:-translate-y-6
                    hover:shadow-[0_20px_40px_rgba(185,179,220,0.2)]
                  "
                >
                  <span
                    className="text-[#5604AD] text-[68px] leading-none mb-[60px] block font-inter"
                    style={{ fontWeight: 400 }}
                  >
                    {card.id}
                  </span>

                  <h3
                    className="text-[#1A1A1A] text-[30px] leading-[1.15] mb-6 font-inter whitespace-pre-line"
                    style={{ fontWeight: 500 }}
                  >
                    {card.title}
                  </h3>

                  <p
                    className="text-[#7A7A7A] text-[18px] leading-[1.45] font-inter"
                    style={{ fontWeight: 400 }}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION: КАРУСЕЛЬ (Все для команды) ================= */}
        <section className="py-32 bg-[#F0FFF1] overflow-hidden">
          {/* Заголовок */}
          <div
            className="mb-16 max-w-[1440px] mx-auto"
            style={{
              paddingLeft: '120px',
              marginTop: '-40px',
            }}
          >
            <h2 className="font-enthalpy text-[76px] uppercase text-[#1A1A1A] leading-none">
              Все для команды в одном месте
            </h2>
          </div>

          {/* Карусель */}
          <div className="flex overflow-hidden no-scrollbar pl-[85px]">
            <div className="animate-infinite-scroll flex gap-8">
              {[...allFeaturesData, ...allFeaturesData].map((item, idx) => (
                <div
                  key={idx}
                  className="
                    relative w-[628px] h-[440px]
                    rounded-[28px]
                    overflow-hidden
                    flex-shrink-0
                    group
                  "
                >
                  {/* PNG / IMAGE — НА ВЕСЬ КОНТЕЙНЕР */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="
                      absolute inset-0
                      w-full h-full
                      object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                    "
                  />

                  {/* Затемнение */}
                  <div className="absolute inset-0 bg-black/40" />

                  {/* Заголовок */}
                  <div className="relative z-10 p-10">
                    <h3 className="text-white text-[32px] font-inter font-semibold leading-tight max-w-[360px]">
                      {item.title}
                    </h3>
                  </div>

                  {/* НИЖНЯЯ СТЕКЛЯННАЯ ПЛАШКА */}
                  {idx % allFeaturesData.length !== 0 && item.text && (
                    <div
                      className="
                        absolute bottom-0 left-0 w-full
                        bg-white/15 backdrop-blur-md
                        px-8 py-10
                        rounded-b-[28px]
                      "
                    >
                      <p className="text-white/90 text-[16px] leading-relaxed font-inter font-extralight max-w-[520px]">
                        {item.text}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION: CALL TO ACTION (Цилиндры) ================= */}
        <section className="w-full bg-white flex justify-center py-0 overflow-hidden">
          <div
            className="relative w-full max-w-[1920px] h-[850px] overflow-hidden"
            style={{ backgroundColor: '#5603AD' }}
          >
            {/* ===== ЦИЛИНДРЫ (ФОН) ===== */}
            <div className="absolute inset-0 pointer-events-none z-0">
              {/* Левый цилиндр */}
              <div
                className="absolute w-[200px] h-[680px] rounded-[160px]"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(104,27,179), rgba(189,188,251,0))',
                  transform: 'rotate(-37deg)',
                  top: '-80px',
                  left: '-60px',
                }}
              />
              {/* Правый цилиндр */}
              <div
                className="absolute w-[200px] h-[750px] rounded-[160px]"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(189,188,251,0.1), rgba(189,188,251,0))',
                  transform: 'rotate(-40deg)',
                  bottom: '-60px',
                  right: '-70px',
                }}
              />
            </div>

            {/* ===== Верхняя глубокая волна ===== */}
            <svg
              viewBox="0 0 1920 260"
              preserveAspectRatio="none"
              className="absolute top-0 left-0 w-full h-[260px] z-10"
            >
              <path d="M0,0 H1920 V90 Q960,300 0,90 Z" fill="#F0FFF1" />
            </svg>

            {/* ===== Нижняя глубокая волна ===== */}
            <svg
              viewBox="0 0 1920 260"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full h-[260px] z-10"
            >
              <path d="M0,260 H1920 V170 Q960,-40 0,170 Z" fill="#ffffff" />
            </svg>

            {/* ===== Контент ===== */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-4">
              <div className="mb-8 px-6 py-2 rounded-full bg-white/15 text-sm font-inter">
                Бесплатный доступ на 14 дней
              </div>

              <h1 className="text-[52px] leading-tight font-enthalpy uppercase mb-6">
                Начните управление командой <br /> уже сегодня
              </h1>

              <p className="text-white/80 text-lg mb-10 font-inter">
                Найм, адаптация, оценка и развитие сотрудников <br />
                в <span className="text-white font-medium">business.talim</span>
              </p>

              {/* BUTTON 3: CALL TO ACTION */}
              <button 
                onClick={handleRedirect}
                className="w-[220px] h-[52px] bg-white text-[#5B0DB8] rounded-xl font-semibold font-inter transition hover:scale-105 cursor-pointer"
              >
                Получить доступ
              </button>
            </div>
          </div>
        </section>

        {/* ================= SECTION: ОТЗЫВЫ ================= */}
        <section className="py-32 bg-white overflow-hidden">
          {/* Заголовок секции */}
          <div className="px-8 md:px-20 mb-20 max-w-[1440px] mx-auto flex justify-between items-center">
            <h2 className="font-enthalpy text-[80px] uppercase text-[#1A1A1A] leading-none tracking-tight">
              Отзывы
            </h2>
            <p className="text-[#7A7A7A] max-w-[320px] text-[16px] font-inter leading-tight">
              Что говорят компании, которые уже трансформировали свои процессы
            </p>
          </div>

          {/* Обертка для анимации */}
          <div className="reviews-overflow-container">
            {/* Используем быстрый класс animate-reviews */}
            <div className="animate-reviews gap-8 no-scrollbar px-8 md:px-20">
              
              {/* Удваиваем массив reviewsData для бесконечного эффекта */}
              {[...reviewsData, ...reviewsData].map((r, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 flex items-center bg-white border-2 border-[#C1B3E3] rounded-[40px] p-8"
                  style={{ width: '1058px', height: '515px' }}
                >
                  {/* Левая часть: Фото и подпись */}
                  <div className="flex flex-col items-center w-[300px] mr-8 flex-shrink-0">
                    <div className="w-[280px] h-[320px] rounded-[30px] overflow-hidden mb-6">
                      <img
                        src={r.image}
                        alt={r.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left w-full pl-4 whitespace-normal">
                      <div className="text-[22px] font-bold text-[#1A1A1A] font-inter">
                        {r.name}
                      </div>
                      <div className="text-[14px] text-[#9CA3AF] font-inter mt-1">
                        {r.role}
                      </div>
                    </div>
                  </div>

                  {/* Правая часть: Контент с текстом */}
                  <div className="flex-1 h-full border-2 border-[#C1B3E3] rounded-[32px] p-12 relative flex flex-col justify-center whitespace-normal">
                    
                    {/* Декоративные круги в углу */}
                    <div className="absolute top-0 right-0 overflow-hidden w-64 h-64 pointer-events-none opacity-40">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute border border-[#5604AD] rounded-full"
                          style={{
                            width: `${(i + 1) * 80}px`,
                            height: `${(i + 1) * 80}px`,
                            top: '-40px',
                            right: '-40px',
                            opacity: 1 - i * 0.15,
                          }}
                        />
                      ))}
                    </div>

                    {/* Иконка кавычек */}
                    <div className="absolute top-12 right-12 z-10 pointer-events-none">
                      <img
                        src="/images/Vector.png" 
                        alt="quotes"
                        className="w-[68px] h-auto opacity-80"
                      />
                    </div>

                    <h3 className="text-[32px] font-bold leading-tight text-[#1A1A1A] font-inter mb-6 pr-10">
                      {r.title}
                    </h3>
                    <p className="text-[18px] text-[#4B5563] leading-relaxed font-inter font-light">
                      {r.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION: О СЕРВИСЕ ================= */}
        <section className="bg-white font-inter pt-[120px]">
          <div className="px-[110px]">
            {/* Заголовок */}
            <div className="flex justify-between items-start">
              <h2 className="font-enthalpy text-[86px] uppercase leading-[0.85] tracking-tight text-[#1A1A1A]">
                О сервисе
              </h2>
              <div className="max-w-[520px] text-[18px] leading-relaxed mt-6 text-[#334155]">
                <p className="font-normal mb-4">
                  Business.talim - сервис для управления командой в одной
                  платформе: от найма и адаптации до оценки, развития и
                  обучения сотрудников. 
                </p>
                <p className="font-normal">
                  Он объединяет ключевые HR-процессы и инструменты
                  руководителя, чтобы команда росла управляемо, а
                  решения принимались на данных, а не “на ощущениях”.
                </p>
              </div>
            </div>

            {/* Сетка карточек */}
            <div className="mt-[80px]">
              <div
                className="grid"
                style={{
                  gridTemplateColumns: '280px 280px 280px 280px',
                  gridTemplateRows: 'repeat(3, 460px)',
                  gap: '40px',
                }}
              >
                {/* БОЛЬШАЯ КАРТОЧКА */}
                <div
                  style={{ 
                    gridColumn: '1 / 2',
                    gridRow: '1 / 3'
                  }}
                  className="
                    group
                    border-2 border-[#6B23B7]
                    rounded-[10px]
                    px-4 py-8
                    flex flex-col
                    bg-white
                    transition-all duration-300
                    hover:bg-[#6B23B7]
                    overflow-hidden
                  "
                >
                  {/* КОНТЕНТ */}
                  <div className="flex-1">
                    {/* ИКОНКА */}
                    <div
                      className="
                        w-10 h-10
                        rounded-md
                        bg-[#F4F4F5]
                        flex items-center justify-center
                        mb-8
                        transition-colors duration-300
                        group-hover:bg-[#4E148F]
                      "
                    >
                      <img src={card[0].iconImg} alt="" />
                    </div>

                    {/* ТЕКСТОВЫЙ БЛОК */}
                    <div className="mt-22">
                      <h3
                        className="
                          text-[30px]
                          font-bold
                          leading-tight
                          mb-6
                          text-[#1A1A1A]
                          transition-colors duration-300
                          group-hover:text-white
                        "
                      >
                        {card[0].title}
                      </h3>

                      <p
                        className="
                          text-[18px]
                          leading-relaxed
                          text-[#9CA3AF]
                          transition-colors duration-300
                          group-hover:text-[#E5D9F5]
                        "
                      >
                        {card[0].text}
                      </p>
                    </div>
                  </div>

                  {/* ИЗОБРАЖЕНИЕ */}
                  <img
                    src={card[0].img}
                    alt=""
                    className="
                      w-full
                      h-[240px]
                      object-cover
                      rounded-[10px]
                      mt-8
                    "
                  />
                </div>

                {/* МАЛЕНЬКИЕ КАРТОЧКИ */}
                {card.slice(1).map((item, idx) => (
                  <div
                    key={idx}
                    className="
                      group border-2 border-[#6B23B7] rounded-[16px]
                      px-4 py-8
                      flex flex-col bg-white
                      transition-all duration-300
                      hover:bg-[#6B23B7]
                    "
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#F4F4F5] flex items-center justify-center mb-4 group-hover:bg-[#4E148F]">
                      <img src={item.iconImg} alt="" />
                    </div>
                    <h3 className="text-[30px] font-bold leading-tight mb-3 text-[#1A1A1A] group-hover:text-white">
                      {item.title}
                    </h3>
                    <p className="text-[18px] text-[#9CA3AF] leading-relaxed group-hover:text-[#E5D9F5]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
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
                <div className="flex gap-5 items-center opacity-80">
                  <a href="#" className="hover:opacity-100 transition">
                    <img src="/images/Instagram.png" alt="Instagram" className="w-6 h-6" />
                  </a>
                  <a href="#" className="hover:opacity-100 transition">
                    <img src="/images/telegram.png" alt="Telegram" className="w-6 h-6" />
                  </a>
                  <a href="#" className="hover:opacity-100 transition">
                    <img src="/images/Linkedin.png" alt="LinkedIn" className="w-6 h-6" />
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
      </>
    );
  };

  export default Hero;