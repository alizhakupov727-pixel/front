import React from 'react';
const cards = [
    { id: "01", title: "Теряете недели на поиск", desc: "Рекрутеры вручную просматривают сотни резюме, проводят скрининги и теряют таланты в хаосе заявок." },
    { id: "02", title: "Не знаете навыки команды", desc: "Руководители тратят часы на 1-1 интервью, но не видят полную картину компетенций и пробелов." },
    { id: "03", title: "Хаотичное обучение", desc: "Нет единой платформы: сотрудники учатся бессистемно, цели не отслеживаются, а прогресс незаметен." },
    { id: "04", title: "Развитие на паузе", desc: "Отсутствует система постановки целей и формирования индивидуальных планов развития (ИПР) для роста сотрудников." },
  ];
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
export const Hero = () => {
  return (
    <>
      <div
        className="relative w-full min-h-screen overflow-hidden"
        style={{
          background:
            'linear-gradient(45deg, #5706AE 10%, #8265C6 57%, #F0FFF1 100%)',
        }}
      >
        {/* ================= NAVBAR ================= */}
        <nav className="relative z-10 w-full h-[96px] flex items-center">
          <div
            className="font-ubuntu text-white"
            style={{
              marginLeft: '161px',
              fontSize: '36px',
              fontWeight: 700,
            }}
          >
            talim
          </div>

          <div
            className="flex items-center font-ubuntu"
            style={{
              marginLeft: '420px',
              gap: '40px',
              fontSize: '18px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            <a href="#" className="hover:text-white transition">О сервисе</a>
            <a href="#" className="hover:text-white transition">Проблема</a>
            <a href="#" className="hover:text-white transition">Что получаете</a>
            <a href="#" className="hover:text-white transition">Отзывы</a>

            <button
              className="font-ubuntu text-white bg-[#9333EA] hover:bg-[#2F2F31] transition-colors duration-200"
              style={{
                marginLeft: '20px',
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
        {/* ================= BACKGROUND LINES ================= */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[3%] flex opacity-30">
          <div
            className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg]"
            style={{ marginLeft: '250px' }}
          />
          <div
            className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg]"
            style={{ marginLeft: '380px' }}
          />
        </div>
      </div>
        {/* HERO */}
        <div className="relative z-10 w-full mt-[120px]">
          <div
            className="flex flex-col gap-6 font-ubuntu"
            style={{ marginLeft: '161px', maxWidth: '630px' }}
          >
            <h1 className="text-white text-[54px] leading-[70px] font-bold">
              Единая платформа для управления командой
            </h1>

            <p className="text-white/90 text-[18px] leading-[28px]">
              Business.talim - платформа для автоматизации HR-процессов, оценки
              компетенций и развития сотрудников, обучения команд. Всё, что
              нужно вашей команде, в одном месте.
            </p>

            <button
              className="font-ubuntu text-white bg-[#9333EA] hover:bg-[#2F2F31] transition-colors duration-200"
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
          className="absolute bottom-[-620px] left-1/2 -translate-x-1/2 w-[2500px] h-[700px] bg-[#EEFCF0]
"
          style={{ borderRadius: '100% 100% 0 0' }}
        />
      </div>
      <section className="bg-[#F0FFF1] py-32" style={{ paddingLeft: '164px', paddingRight: '164px' }}>
  <div className="max-w-[1440px] mx-auto">
    
        {/* Заголовок и описание */}
        <div className="flex justify-between items-start mb-24">
      {/* ЗАГОЛОВОК */}
      <h2
        className="
          font-enthalpy 
          uppercase 
          text-[#1A1A1A]
        "
        style={{
          fontSize: '78px',
          lineHeight: '1.0',
          maxWidth: '700px',
        }}
      >
        Что мешает росту 
        команды
      </h2>

      {/* ОПИСАНИЕ СПРАВА */}
      <p
        className="font-inter text-[#2F2F31]"
        style={{
          fontSize: '18px',
          fontWeight: 300,      // ТОНКИЙ (важно)
          lineHeight: '26px',
          maxWidth: '520px',    // ВЫТЯГИВАЕТ текст
        }}
      >
        Большинство компаний сталкиваются с одними и теми же вызовами
        в управлении персоналом
      </p>

    </div>


    <div className="flex justify-center lg:justify-start gap-[21px] items-start pt-10">
  {cards.map((card) => (
    <div
        key={card.id}
        className="
          w-[305px] h-[494px]
          bg-[#EEFCF0]
          border border-[#5604AD]
          rounded-[8px]
          p-[24px]
          flex flex-col
        "
      >

      {/* ID — 68px */}
      <span className="text-[#5604AD] text-[68px] leading-none mb-8 block font-inter font-bold">
        {card.id}
      </span>

      {/* Заголовок — 30px, чуть толще */}
      <h3 className="text-[#1A1A1A] text-[30px] leading-[1.15] mb-6 font-inter font-semibold">
        {card.title}
      </h3>

      {/* Описание — 18px, чуть толще */}
      <p className="text-[#7A7A7A] text-[18px] leading-[1.45] font-inter font-medium">
        {card.desc}
      </p>
    </div>
  ))}
</div>


  </div>
</section>
          <section className="py-32 bg-[#F0FFF1] overflow-hidden">
        <div className="px-8 md:px-20 mb-16 max-w-[1440px] mx-auto">
          <h2 className="font-enthalpy text-4xl md:text-[56px] uppercase text-[#1A1A1A] leading-none">
            Все для команды в одном месте
          </h2>
        </div>
    {/*карусель*/}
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

      {/* ================= SECOND SECTION ================= */}
      <section className="relative w-full min-h-screen bg-[#EEFCF0] overflow-hidden">
  <div className="absolute inset-0 pointer-events-none">

    {/* левый верх */}
    <div
      className="absolute w-[183px] h-[620px] rounded-[150px]"
      style={{
        background: 'linear-gradient(to bottom, rgba(94,20,177,0.12), transparent)',
        transform: 'rotate(-35deg)',
        top: '-60px',
        left: '-10px',
      }}
    />

    {/* центр */}
    <div
      className="absolute w-[183px] h-[620px] rounded-[150px]"
      style={{
        background: 'linear-gradient(to bottom, rgba(94,20,177,0.10), transparent)',
        transform: 'rotate(-35deg)',
        top: '50px',
        left: '42%',
      }}
    />

    {/* правый */}
    <div
      className="absolute w-[183px] h-[620px] rounded-[150px]"
      style={{
        background: 'linear-gradient(to bottom, rgba(94,20,177,0.08), transparent)',
        transform: 'rotate(-35deg)',
        top: '280px',
        right: '-60px',
      }}
    />

    {/* нижний */}
    <div
      className="absolute w-[183px] h-[620px] rounded-[150px]"
      style={{
        background: 'linear-gradient(to bottom, rgba(94,20,177,0.06), transparent)',
        transform: 'rotate(-35deg)',
        bottom: '-350px',
        left: '0%',
      }}
    />
    <div
      className="absolute w-[183px] h-[620px] rounded-[150px]"
      style={{
        background: 'linear-gradient(to bottom, rgba(94,20,177,0.10), transparent)',
        transform: 'rotate(-35deg)',
        top: '500px',
        left: '42%',
      }}
    />
  </div>
</section>

    </>
  );
};

export default Hero;
