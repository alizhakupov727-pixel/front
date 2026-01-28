<div
        className="relative w-full min-h-screen overflow-hidden"
        style={{
          background: 'linear-gradient(45deg, #5706AE 10%, #8265C6 57%, #F0FFF1 100%)',
        }}
      >
        {/* ================= NAVBAR (z-50 чтобы был всегда сверху) ================= */}
        <nav className="relative z-50 w-full h-[96px] flex items-center justify-between px-[150px]">
          <div className="font-ubuntu text-white text-[36px] font-extrabold">
            talim
          </div>

          <div className="flex items-center gap-[50px] font-ubuntu text-[18px] text-white/90">
            <a href="#" className="hover:text-white transition">О сервисе</a>
            <a href="#" className="hover:text-white transition">Проблема</a>
            <a href="#" className="hover:text-white transition">Что получаете</a>
            <a href="#" className="hover:text-white transition">Отзывы</a>

            <button
              onClick={handleRedirect}
              className="bg-[#9333EA] hover:bg-[#2F2F31] transition-colors px-[39px] py-[10px] rounded-[8px] text-white"
            >
              Получить доступ
            </button>
          </div>
        </nav>
        
        {/* ================= BACKGROUND LINES (z-0) ================= */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute top-[3%] flex opacity-30">
            <div className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg] ml-[240px]" />
            <div className="w-[180px] h-[600px] bg-gradient-to-b from-white/20 to-transparent rounded-[100px] rotate-[-40deg] ml-[350px]" />
          </div>
        </div>

        {/* ================= HERO CONTENT (z-10) ================= */}
        <div className="relative z-10 w-full mt-[120px] px-[150px]">
          <div className="max-w-[1440px] mx-auto relative h-full">
            
            {/* ТЕКСТОВЫЙ БЛОК */}
            <div className="relative z-20 flex flex-col gap-6 font-ubuntu max-w-[630px]">
              <h1 className="text-white text-[54px] leading-[70px] font-bold">
                Единая платформа для управления командой
              </h1>
              <p className="text-white/90 text-[18px] leading-[28px]">
                Business.talim - платформа для автоматизации HR-процессов, оценки
                компетенций и развития сотрудников, обучения команд. Всё, что
                нужно вашей команде, в одном месте.
              </p>
              <button
                onClick={handleRedirect}
                className="mt-6 w-fit px-[43px] py-[9px] bg-[#9333EA] hover:bg-[#2F2F31] text-white text-[19px] font-semibold rounded-[8px] transition-colors"
              >
                Получить доступ
              </button>
            </div>

            {/* КАРТИНКА ДЕВУШКИ (z-10 - она ПОД белым изгибом) */}
            <div className="absolute right-[-220px] bottom-[-320px] h-[85vh] pointer-events-none z-10 flex items-end">
              <img
                src="/images/girl.png"
                alt="girl"
                className="h-full w-auto object-contain scale-[1.3] origin-bottom-right"
              />
            </div>
          </div>
        </div>

        {/* ================= БЕЛЫЙ ИЗГИБ (z-30 - ОН ПЕРЕКРЫВАЕТ НОГИ) ================= */}
        <div
          className="absolute bottom-[-620px] left-1/2 -translate-x-1/2 w-[2500px] h-[700px] bg-[#F0FFF1] z-30"
          style={{ borderRadius: '100% 100% 0 0' }}
        />
      </div>