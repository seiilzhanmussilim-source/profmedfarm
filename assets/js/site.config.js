/* ProfMedFarm V3.1 · настройки сайта.
   hours: режим работы (подтверждён владельцем 26.11.2026) — подставляется в элементы [data-hours].
   payment: способ оплаты (только безналичный расчёт по счёту).
   leadTransport: "api" — заявки уходят POST JSON на leadEndpoint (контракт — BRIEF_V3.md «API заявок»).
   analytics: null. Цели (атрибут data-track): price-download, cta-*, form-submit-partner, form-submit-callback. */
window.PMF_CONFIG = {
  baseUrl: "https://seiilzhanmussilim-source.github.io/profmedfarm",
  phone: "+77003430002",
  whatsapp: "77003430002",
  email: "pmp.office@mail.ru",
  hours: {
    ru: "Пн–Пт 09:00–18:00, обед 13:00–14:00; Сб 10:00–13:00; Вс — выходной",
    kk: "Дс–Жм 09:00–18:00, түскі үзіліс 13:00–14:00; Сб 10:00–13:00; Жс — демалыс"
  },
  payment: {
    ru: "Безналичный расчёт по выставленному счёту",
    kk: "Шот бойынша қолма-қолсыз есеп айырысу"
  },
  leadTransport: "none",
  leadEndpoint: "",
  analytics: null,
  /* GDP по флагу. Сейчас сертификата GDP нет → false: блоки [data-gdp] скрыты, видны [data-gdp-alt].
     Как включить после получения сертификата:
     1) положить PDF (разрешённый владельцем) в site_v3/docs/, например docs/gdp-certificate.pdf;
     2) в documents у "gdp" указать file: "docs/gdp-certificate.pdf", published: true;
     3) gdpCertified: true;
     4) вручную обновить title / description / og / JSON-LD (index.html, quality.html и kk/), если там нужно упомянуть GDP.
     Лицензия: file: "docs/<имя>.pdf", published: true — только по решению владельца (сейчас PDF не публикуется). */
  gdpCertified: false,
  documents: [
    { id: "license", ru: "Лицензия на фармацевтическую деятельность", kk: "Фармацевтикалық қызметке арналған лицензия", file: null, published: false },
    { id: "gdp", ru: "Сертификат соответствия GDP", kk: "GDP сәйкестік сертификаты", file: null, published: false }
  ]
};
