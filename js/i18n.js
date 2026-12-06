/*
 * All visible text of the site, in three languages.
 * Content lives here; layout lives in index.html and css/style.css.
 * Every key must exist in kk, ru and en (checked by test T-05).
 * Strings starting with "TODO" are highlighted on the page and must not be released.
 */
var TAGS = {
  smart: ["Python 3", "unittest", "VS Code"],
  web: ["HTML", "CSS", "JavaScript"],
  uni: ["Java", "OOP", "Git"],
  data: ["Python", "requests", "BeautifulSoup", "pandas"]
};

window.I18N = {
  en: {
    meta: {
      title: "Yenglik Aman — Information Systems student at KBTU",
      description: "Personal website of Yenglik Aman, 3rd-year Information Systems student at KBTU who wants to become a data analyst."
    },
    skip: "Skip to content",
    brand: "Yenglik Aman",
    menu: "Menu",
    langGroup: "Choose language",
    nav: { education: "Education", courses: "Courses", achievements: "Achievements", activities: "Activities", projects: "Projects", plans: "Plans", contact: "Contact" },
    hero: {
      photoAlt: "Portrait of Yenglik Aman",
      badge: "Future data analyst",
      stats: [{ title: "26", text: "courses at KBTU" }, { title: "5", text: "projects" }, { title: "3", text: "languages on this site" }],
      eyebrow: "Kazakh-British Technical University · Almaty",
      title: "Hi, I'm Yenglik.",
      lead: "I'm a third-year Information Systems student at KBTU, and I want to become a data analyst.",
      langs: "This site is available in Kazakh, Russian and English — use the switch at the top.",
      cta1: "See my projects",
      cta2: "Get in touch"
    },
    education: {
      title: "Education",
      kbtu: { date: "2024 — present", name: "Kazakh-British Technical University (KBTU)", desc: "School of Information Technology and Engineering (SITE), Information Systems, 3rd year." },
      school: { date: "Until 2024", name: "School No. 39 named after Temirbek Kozhakeyev", desc: "Merke, Zhambyl Region." }
    },
    courses: {
      title: "Courses at KBTU",
      intro: "Subjects I have completed in my first two years, and the ones I am taking now.",
      y1: "1st year · 2024–2025 · completed",
      y2: "2nd year · 2025–2026 · completed",
      y3: "3rd year · 2026–2027 · in progress",
      y1Items: [
        { title: "Calculus 1", text: "Limits, derivatives and their applications." },
        { title: "Calculus 2", text: "Integrals and series." },
        { title: "Linear Algebra", text: "Matrices, vector spaces and systems of linear equations." },
        { title: "Discrete Structures", text: "Logic, sets, combinatorics and graphs." },
        { title: "Principles of Programming 1 and 2", text: "Variables, conditions and loops, functions and basic data structures." },
        { title: "Information and Communication Technologies", text: "Basics of digital tools, networks and working with data." },
        { title: "Academic English", text: "Academic writing, reading and presentations." },
        { title: "History of Kazakhstan", text: "Key stages of the history of Kazakhstan." },
        { title: "Sociology", text: "Society, social groups and research methods." }
      ],
      y2Items: [
        { title: "Algorithms and Data Structures", text: "Sorting, searching, trees, graphs and algorithm complexity." },
        { title: "Object-Oriented Programming", text: "Classes, inheritance and polymorphism." },
        { title: "Databases", text: "The relational model, SQL and database design." },
        { title: "Statistics", text: "Descriptive statistics, probability and hypothesis testing." },
        { title: "Web Development", text: "HTML, CSS, JavaScript and building websites." },
        { title: "Computer Networks", text: "Network models, protocols and IP addressing." },
        { title: "Computer Architecture", text: "How the processor, memory and input/output work." },
        { title: "IT Audit", text: "Assessing IT controls, risks and compliance." },
        { title: "Kazakh Language", text: "Professional Kazakh." },
        { title: "Russian Language", text: "Professional and academic Russian." },
        { title: "Physical Education", text: "Regular sport and exercise." }
      ],
      y3Items: [
        { title: "Software Engineering", text: "Requirements, design, testing, the software life cycle and AI-assisted development." },
        { title: "Data Collection and Preparation", text: "Gathering, cleaning and transforming data for analysis." },
        { title: "Fundamentals of Cybersecurity", text: "Threats, protection and safe practices." },
        { title: "Fundamentals of Information Systems", text: "Components, types and roles of information systems." },
        { title: "Business Fundamentals for Information Systems", text: "How organisations use information systems to create value." },
        { title: "Business English", text: "English for professional communication." }
      ]
    },
    achievements: {
      title: "Achievements",
      intro: "Results I am proud of.",
      items: [
        { title: "500,000 ₸ bonus at JUZ40", text: "Awarded for my work as a Genius mathematical literacy curator at JUZ40.", image: "assets/award.jpg", alt: "Yenglik Aman holding the JUZ40 award certificate for 500,000 tenge in front of the JUZ40 office" },
        { title: "Two years of courses completed", text: "20 subjects in my first two years at KBTU — from Calculus to IT Audit." },
        { title: "60 automated tests", text: "Wrote the implementation and 60 unit tests for my Smart Campus Checker project." }
      ]
    },
    activities: {
      title: "Beyond the classroom",
      intro: "Work, projects and interests outside my courses.",
      hobbies: "Hobbies and interests",
      items: [
        { title: "Curator at JUZ40", text: "I work as a curator at JUZ40 alongside my studies." },
        { title: "Personal projects", text: "I build small tools in Python and JavaScript, for example collecting data from websites and turning it into charts." }
      ],
      hobbyItems: ["Korean dramas", "Films and cinema", "Reading articles"]
    },
    projects: {
      title: "Projects",
      intro: "Study and personal projects. The code is on my GitHub.",
      items: [
        { title: "Smart Campus Checker", text: "A Python function that checks whether a classroom can be booked for a chosen time, taking blocks and existing bookings into account. I wrote the implementation and 60 tests.", tags: TAGS.smart },
        { title: "Student planner website", text: "A website where you can record your mood, look through its history and see it on a chart.", tags: TAGS.web },
        { title: "University platform", text: "A Java platform for courses, schedules and grades.", tags: TAGS.uni },
        { title: "Web data collection", text: "Collecting data from different websites and turning it into tables, analysis and charts.", tags: TAGS.data },
        { title: "Personal website", text: "This site, in three languages, built with AI-assisted coding for the Software Engineering course.", tags: TAGS.web }
      ]
    },
    plans: {
      title: "Future plans",
      intro: "Where I am heading.",
      items: [
        { title: "Finish my Information Systems degree at KBTU" },
        { title: "Get practical experience in data analysis through an internship and real projects" },
        { title: "Become a data analyst" }
      ]
    },
    contact: {
      title: "Contact",
      intro: "The best way to reach me is by email. The form below only opens your own mail app — nothing is sent to or stored on this server.",
      links: [
        { title: "y_aman@kbtu.kz", href: "mailto:y_aman@kbtu.kz" },
        { title: "GitHub: yenlikaman", href: "https://github.com/yenlikaman" }
      ]
    },
    form: {
      name: "Your name", message: "Message", submit: "Open in my email app",
      errName: "Please enter your name (2–80 characters).",
      errMsg: "Please write a message (10–1000 characters).",
      ok: "Your email app should open now. If it doesn't, write to me directly at the address above.",
      subject: "Message from your website"
    },
    privacy: {
      title: "Privacy statement",
      text: "This website does not use cookies, analytics or third-party trackers. Your language choice is saved only in your own browser. I do not publish my phone number, home address, grades or documents here."
    },
    footer: { text: "Built as TSIS #01 for Software Engineering, KBTU.", top: "Back to top ↑" }
  },

  ru: {
    meta: {
      title: "Енлик Аман — студентка КБТУ, «Информационные системы»",
      description: "Личный сайт Енлик Аман, студентки 3 курса специальности «Информационные системы» в КБТУ, которая хочет стать аналитиком данных."
    },
    skip: "Перейти к содержанию",
    brand: "Енлик Аман",
    menu: "Меню",
    langGroup: "Выбор языка",
    nav: { education: "Образование", courses: "Предметы", achievements: "Достижения", activities: "Деятельность", projects: "Проекты", plans: "Планы", contact: "Контакты" },
    hero: {
      photoAlt: "Портрет Енлик Аман",
      badge: "Будущий аналитик данных",
      stats: [{ title: "26", text: "предметов в КБТУ" }, { title: "5", text: "проектов" }, { title: "3", text: "языка на сайте" }],
      eyebrow: "Казахстанско-Британский технический университет · Алматы",
      title: "Привет, я Енлик.",
      lead: "Я студентка третьего курса специальности «Информационные системы» в КБТУ и хочу стать аналитиком данных.",
      langs: "Сайт доступен на казахском, русском и английском языках — переключатель находится вверху страницы.",
      cta1: "Мои проекты",
      cta2: "Связаться со мной"
    },
    education: {
      title: "Образование",
      kbtu: { date: "2024 — настоящее время", name: "Казахстанско-Британский технический университет (КБТУ)", desc: "Школа информационных технологий и инженерии (SITE), «Информационные системы», 3 курс." },
      school: { date: "До 2024", name: "Школа №39 имени Темирбека Кожакеева", desc: "Мерке, Жамбылская область." }
    },
    courses: {
      title: "Предметы в КБТУ",
      intro: "Предметы, которые я прошла за первые два года, и те, которые изучаю сейчас.",
      y1: "1 курс · 2024–2025 · завершён",
      y2: "2 курс · 2025–2026 · завершён",
      y3: "3 курс · 2026–2027 · идёт сейчас",
      y1Items: [
        { title: "Математический анализ 1", text: "Пределы, производные и их применение." },
        { title: "Математический анализ 2", text: "Интегралы и ряды." },
        { title: "Линейная алгебра", text: "Матрицы, векторные пространства и системы линейных уравнений." },
        { title: "Дискретные структуры", text: "Логика, множества, комбинаторика и графы." },
        { title: "Основы программирования 1 и 2", text: "Переменные, условия и циклы, функции и базовые структуры данных." },
        { title: "Информационно-коммуникационные технологии", text: "Основы цифровых инструментов, сетей и работы с данными." },
        { title: "Академический английский", text: "Академическое письмо, чтение и презентации." },
        { title: "История Казахстана", text: "Основные этапы истории Казахстана." },
        { title: "Социология", text: "Общество, социальные группы и методы исследования." }
      ],
      y2Items: [
        { title: "Алгоритмы и структуры данных", text: "Сортировка, поиск, деревья, графы и сложность алгоритмов." },
        { title: "Объектно-ориентированное программирование", text: "Классы, наследование и полиморфизм." },
        { title: "Базы данных", text: "Реляционная модель, SQL и проектирование баз данных." },
        { title: "Статистика", text: "Описательная статистика, вероятность и проверка гипотез." },
        { title: "Веб-разработка", text: "HTML, CSS, JavaScript и создание сайтов." },
        { title: "Компьютерные сети", text: "Сетевые модели, протоколы и IP-адресация." },
        { title: "Архитектура компьютера", text: "Как работают процессор, память и ввод-вывод." },
        { title: "ИТ-аудит", text: "Оценка ИТ-контролей, рисков и соответствия требованиям." },
        { title: "Казахский язык", text: "Профессиональный казахский язык." },
        { title: "Русский язык", text: "Профессиональный и академический русский язык." },
        { title: "Физическая культура", text: "Регулярный спорт и упражнения." }
      ],
      y3Items: [
        { title: "Программная инженерия (Software Engineering)", text: "Требования, проектирование, тестирование, жизненный цикл ПО и разработка с помощью ИИ." },
        { title: "Сбор и подготовка данных", text: "Сбор, очистка и преобразование данных для анализа." },
        { title: "Основы кибербезопасности", text: "Угрозы, защита и безопасные практики." },
        { title: "Основы информационных систем", text: "Компоненты, виды и роль информационных систем." },
        { title: "Основы бизнеса для информационных систем", text: "Как организации используют информационные системы для создания ценности." },
        { title: "Деловой английский", text: "Английский язык для профессионального общения." }
      ]
    },
    achievements: {
      title: "Достижения",
      intro: "Результаты, которыми я горжусь.",
      items: [
        { title: "Премия 500 000 ₸ в JUZ40", text: "Получила за работу куратором Genius по математической грамотности в JUZ40.", image: "assets/award.jpg", alt: "Енлик Аман с сертификатом JUZ40 на премию 500 000 тенге у офиса JUZ40" },
        { title: "Два года обучения позади", text: "20 предметов за первые два года в КБТУ — от математического анализа до ИТ-аудита." },
        { title: "60 автоматических тестов", text: "Написала реализацию и 60 модульных тестов для проекта Smart Campus Checker." }
      ]
    },
    activities: {
      title: "Вне учёбы",
      intro: "Работа, проекты и интересы за пределами занятий.",
      hobbies: "Хобби и интересы",
      items: [
        { title: "Куратор в JUZ40", text: "Параллельно с учёбой работаю куратором в компании JUZ40." },
        { title: "Личные проекты", text: "Делаю небольшие инструменты на Python и JavaScript — например, собираю данные с сайтов и превращаю их в графики." }
      ],
      hobbyItems: ["Корейские дорамы", "Фильмы и кино", "Чтение статей"]
    },
    projects: {
      title: "Проекты",
      intro: "Учебные и личные проекты. Код лежит на моём GitHub.",
      items: [
        { title: "Smart Campus Checker", text: "Функция на Python, которая проверяет, можно ли забронировать аудиторию на выбранное время, с учётом блокировок и существующих бронирований. Я написала реализацию и 60 тестов.", tags: TAGS.smart },
        { title: "Сайт-планер для студентов", text: "Сайт, где можно записывать своё настроение, просматривать историю и видеть её на графике.", tags: TAGS.web },
        { title: "Университетская платформа", text: "Платформа на Java для курсов, расписания и оценок.", tags: TAGS.uni },
        { title: "Сбор данных с сайтов", text: "Сбор данных с разных сайтов и превращение их в таблицы, анализ и графики.", tags: TAGS.data },
        { title: "Личный сайт", text: "Этот сайт на трёх языках, созданный с помощью ИИ для курса Software Engineering.", tags: TAGS.web }
      ]
    },
    plans: {
      title: "Планы на будущее",
      intro: "Куда я двигаюсь.",
      items: [
        { title: "Окончить КБТУ по специальности «Информационные системы»" },
        { title: "Получить практический опыт в анализе данных — стажировка и реальные проекты" },
        { title: "Стать аналитиком данных" }
      ]
    },
    contact: {
      title: "Контакты",
      intro: "Лучше всего писать мне на почту. Форма ниже только открывает ваше почтовое приложение — на сервер ничего не отправляется и не сохраняется.",
      links: [
        { title: "y_aman@kbtu.kz", href: "mailto:y_aman@kbtu.kz" },
        { title: "GitHub: yenlikaman", href: "https://github.com/yenlikaman" }
      ]
    },
    form: {
      name: "Ваше имя", message: "Сообщение", submit: "Открыть в почтовом приложении",
      errName: "Введите имя (от 2 до 80 символов).",
      errMsg: "Напишите сообщение (от 10 до 1000 символов).",
      ok: "Сейчас откроется ваше почтовое приложение. Если этого не произошло, напишите мне на адрес выше.",
      subject: "Сообщение с вашего сайта"
    },
    privacy: {
      title: "Заявление о конфиденциальности",
      text: "Сайт не использует cookie, аналитику и сторонние трекеры. Выбранный язык сохраняется только в вашем браузере. Я не публикую здесь номер телефона, домашний адрес, оценки и документы."
    },
    footer: { text: "Создан как TSIS #01 по Software Engineering, КБТУ.", top: "Наверх ↑" }
  },

  kk: {
    meta: {
      title: "Еңлік Аман — ҚБТУ, «Ақпараттық жүйелер» студенті",
      description: "Деректер талдаушысы болғысы келетін ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студенті Еңлік Аманның жеке сайты."
    },
    skip: "Негізгі мазмұнға өту",
    brand: "Еңлік Аман",
    menu: "Мәзір",
    langGroup: "Тілді таңдау",
    nav: { education: "Білім", courses: "Пәндер", achievements: "Жетістіктер", activities: "Белсенділік", projects: "Жобалар", plans: "Жоспарлар", contact: "Байланыс" },
    hero: {
      photoAlt: "Еңлік Аманның портреті",
      badge: "Болашақ деректер талдаушысы",
      stats: [{ title: "26", text: "ҚБТУ-дағы пән" }, { title: "5", text: "жоба" }, { title: "3", text: "сайттағы тіл" }],
      eyebrow: "Қазақстан-Британ техникалық университеті · Алматы",
      title: "Сәлем, мен Еңлікпін.",
      lead: "Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студентімін және деректер талдаушысы болғым келеді.",
      langs: "Сайт қазақ, орыс және ағылшын тілдерінде қолжетімді — тіл ауыстырғышы беттің жоғарғы жағында.",
      cta1: "Жобаларым",
      cta2: "Хабарласу"
    },
    education: {
      title: "Білім",
      kbtu: { date: "2024 — қазіргі уақыт", name: "Қазақстан-Британ техникалық университеті (ҚБТУ)", desc: "Ақпараттық технологиялар және инженерия мектебі (SITE), «Ақпараттық жүйелер», 3-курс." },
      school: { date: "2024 жылға дейін", name: "Темірбек Қожакеев атындағы №39 мектеп", desc: "Мерке, Жамбыл облысы." }
    },
    courses: {
      title: "ҚБТУ-дағы пәндер",
      intro: "Алғашқы екі жылда оқып біткен және қазір оқып жатқан пәндерім.",
      y1: "1-курс · 2024–2025 · аяқталды",
      y2: "2-курс · 2025–2026 · аяқталды",
      y3: "3-курс · 2026–2027 · қазір оқып жатырмын",
      y1Items: [
        { title: "Математикалық талдау 1", text: "Шектер, туындылар және олардың қолданылуы." },
        { title: "Математикалық талдау 2", text: "Интегралдар және қатарлар." },
        { title: "Сызықтық алгебра", text: "Матрицалар, векторлық кеңістіктер және сызықтық теңдеулер жүйелері." },
        { title: "Дискретті құрылымдар", text: "Логика, жиындар, комбинаторика және графтар." },
        { title: "Бағдарламалау негіздері 1 және 2", text: "Айнымалылар, шарттар мен циклдер, функциялар және негізгі деректер құрылымдары." },
        { title: "Ақпараттық-коммуникациялық технологиялар", text: "Цифрлық құралдар, желілер және деректермен жұмыс негіздері." },
        { title: "Академиялық ағылшын тілі", text: "Академиялық жазу, оқу және презентациялар." },
        { title: "Қазақстан тарихы", text: "Қазақстан тарихының негізгі кезеңдері." },
        { title: "Әлеуметтану", text: "Қоғам, әлеуметтік топтар және зерттеу әдістері." }
      ],
      y2Items: [
        { title: "Алгоритмдер және деректер құрылымдары", text: "Сұрыптау, іздеу, ағаштар, графтар және алгоритмдердің күрделілігі." },
        { title: "Объектіге бағытталған бағдарламалау", text: "Кластар, мұрагерлік және полиморфизм." },
        { title: "Деректер қоры", text: "Реляциялық модель, SQL және деректер қорын жобалау." },
        { title: "Статистика", text: "Сипаттамалық статистика, ықтималдық және гипотезаларды тексеру." },
        { title: "Веб-әзірлеу", text: "HTML, CSS, JavaScript және веб-сайттар жасау." },
        { title: "Компьютерлік желілер", text: "Желі модельдері, хаттамалар және IP-адрестеу." },
        { title: "Компьютер архитектурасы", text: "Процессор, жад және енгізу-шығару қалай жұмыс істейді." },
        { title: "АТ аудиті", text: "АТ бақылауларын, тәуекелдер мен талаптарға сәйкестікті бағалау." },
        { title: "Қазақ тілі", text: "Кәсіби қазақ тілі." },
        { title: "Орыс тілі", text: "Кәсіби және академиялық орыс тілі." },
        { title: "Дене шынықтыру", text: "Тұрақты спорт және жаттығулар." }
      ],
      y3Items: [
        { title: "Бағдарламалық инженерия (Software Engineering)", text: "Талаптар, жобалау, тестілеу, бағдарламалық қамтамасыз етудің өмірлік циклі және ЖИ көмегімен әзірлеу." },
        { title: "Деректерді жинау және дайындау", text: "Талдау үшін деректерді жинау, тазалау және түрлендіру." },
        { title: "Киберқауіпсіздік негіздері", text: "Қауіптер, қорғау және қауіпсіз тәжірибелер." },
        { title: "Ақпараттық жүйелер негіздері", text: "Ақпараттық жүйелердің құрамдас бөліктері, түрлері және рөлі." },
        { title: "Ақпараттық жүйелерге арналған бизнес негіздері", text: "Ұйымдар құндылық жасау үшін ақпараттық жүйелерді қалай пайдаланады." },
        { title: "Іскерлік ағылшын тілі", text: "Кәсіби қарым-қатынасқа арналған ағылшын тілі." }
      ]
    },
    achievements: {
      title: "Жетістіктер",
      intro: "Мақтан тұтатын нәтижелерім.",
      items: [
        { title: "JUZ40-тағы 500 000 ₸ сыйлықақы", text: "JUZ40-тағы Genius математикалық сауаттылық кураторы ретіндегі жұмысым үшін берілді.", image: "assets/award.jpg", alt: "Еңлік Аман JUZ40 кеңсесінің алдында 500 000 теңгелік сыйлықақы сертификатымен" },
        { title: "Екі жылдық оқу артта", text: "ҚБТУ-дағы алғашқы екі жылда 20 пән — математикалық талдаудан АТ аудитіне дейін." },
        { title: "60 автоматты тест", text: "Smart Campus Checker жобасының іске асыруын және 60 модульдік тестін жаздым." }
      ]
    },
    activities: {
      title: "Сабақтан тыс",
      intro: "Оқудан тыс жұмыс, жобалар және қызығушылықтар.",
      hobbies: "Хоббилер мен қызығушылықтар",
      items: [
        { title: "JUZ40-та куратор", text: "Оқумен қатар JUZ40 компаниясында куратор болып жұмыс істеймін." },
        { title: "Жеке жобалар", text: "Python және JavaScript тілдерінде шағын құралдар жасаймын — мысалы, сайттардан деректер жинап, графиктерге айналдырамын." }
      ],
      hobbyItems: ["Корей дорамалары", "Фильмдер мен кино", "Мақалалар оқу"]
    },
    projects: {
      title: "Жобалар",
      intro: "Оқу және жеке жобалар. Коды менің GitHub парақшамда.",
      items: [
        { title: "Smart Campus Checker", text: "Бұғаттауларды және бар брондауларды ескере отырып, аудиторияны таңдалған уақытқа брондауға бола ма, соны тексеретін Python функциясы. Іске асыруды және 60 тестті өзім жаздым.", tags: TAGS.smart },
        { title: "Студентке арналған жоспарлағыш сайт", text: "Көңіл-күйді жазып, оның тарихын қарап, графиктен көруге болатын сайт.", tags: TAGS.web },
        { title: "Университет платформасы", text: "Курстарға, кестеге және бағаларға арналған Java платформасы.", tags: TAGS.uni },
        { title: "Сайттардан деректер жинау", text: "Әртүрлі сайттардан деректер жинап, оларды кестелерге, талдауға және графиктерге айналдыру.", tags: TAGS.data },
        { title: "Жеке сайт", text: "Software Engineering курсы үшін ЖИ көмегімен жасалған үш тілді осы сайт.", tags: TAGS.web }
      ]
    },
    plans: {
      title: "Болашақ жоспарлар",
      intro: "Қай бағытта келе жатырмын.",
      items: [
        { title: "ҚБТУ-да «Ақпараттық жүйелер» мамандығын бітіру" },
        { title: "Деректерді талдау саласында тәжірибе жинау — тағылымдама және нақты жобалар" },
        { title: "Деректер талдаушысы болу" }
      ]
    },
    contact: {
      title: "Байланыс",
      intro: "Маған электрондық пошта арқылы жазған дұрыс. Төмендегі форма тек сіздің пошта қолданбаңызды ашады — серверге ештеңе жіберілмейді және сақталмайды.",
      links: [
        { title: "y_aman@kbtu.kz", href: "mailto:y_aman@kbtu.kz" },
        { title: "GitHub: yenlikaman", href: "https://github.com/yenlikaman" }
      ]
    },
    form: {
      name: "Атыңыз", message: "Хабарлама", submit: "Пошта қолданбасында ашу",
      errName: "Атыңызды енгізіңіз (2–80 таңба).",
      errMsg: "Хабарлама жазыңыз (10–1000 таңба).",
      ok: "Қазір пошта қолданбаңыз ашылады. Егер ашылмаса, жоғарыдағы мекенжайға тікелей жазыңыз.",
      subject: "Сайттан келген хабарлама"
    },
    privacy: {
      title: "Құпиялылық туралы мәлімдеме",
      text: "Бұл сайт cookie файлдарын, аналитиканы және үшінші тарап трекерлерін қолданбайды. Таңдалған тіл тек сіздің браузеріңізде сақталады. Мен мұнда телефон нөмірімді, үй мекенжайымды, бағаларымды және құжаттарымды жарияламаймын."
    },
    footer: { text: "ҚБТУ, Software Engineering пәні бойынша TSIS #01 ретінде жасалған.", top: "Жоғарыға ↑" }
  }
};
