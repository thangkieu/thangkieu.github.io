(function () {
  var T = {
    en: {
      title: "Thang Kieu (Jay), front-end engineer",
      hi: "Hi, I'm Jay",
      name1: "Thang",
      name2: "Kieu",
      bio: "Front-end engineer in Singapore. By day I build interfaces people enjoy using. By night I make small, private tools that keep my own life calm.",
      nowLabel: "NOW ↘",
      now1: "Software Engineer in GovTech",
      now2: "Tinkering with tiny apps on Cloudflare Workers",
      navProjects: "Projects",
      navPhotos: "Photos",
      sayhi: "Say hi ↗",
      resume: "CV",
      built: "Little things I've made",
      code: "Code ↗",
      private: "PRIVATE",
      p2: "Encrypted messenger",
      p3: "Daily highlights bot",
      p4: "Lunar vegetarian reminder",
      d1: "Paste markdown, edit it like a Notion page, and copy it back out as clean markdown. Nothing leaves your browser.",
      d2: "A private one-to-one chat. End-to-end encrypted, joined by invite link, and every message disappears after 24 hours.",
      d3: "Sends me a few book highlights on Telegram every day, with spaced repetition. My own little Readwise.",
      d4: "Reminds me the evening before each vegetarian day on the Vietnamese lunar calendar, by Telegram or email.",
      tags4: "Lunar calendar / Workers / Email",
      lens: "Through my lens",
      earlier: "Earlier: Tiki.vn, 2359Media, NauStudio, Thi Kệ",
      alt1: "White daisies in a garden bed",
      alt2: "Taipei 101 seen between trees through a round metal arch",
      alt3: "A lit bus stop at night with one person waiting on the bench",
      alt4: "The Supertrees at Gardens by the Bay lit up red at night",
      alt5: "A quiet, misty street at night under street lights",
      navVolunteer: "Volunteering",
      volTitle: "Volunteering",
      volTag1: "Community garden",
      vol1: "A community garden in Jurong where I help look after the plants with other volunteers. Time with soil and leaves is my favourite way to switch off from screens.",
      volTag2: "Community meals",
      vol2: "I volunteer with Meals on Wheels, which brings meals to people who find it hard to get out and about.",
      volAlt1: "Me in a straw hat holding fresh greens at the garden",
      volAlt2: "Volunteers in matching shirts with vegetables from the garden",
      volAlt3: "A big group of gardeners behind a table of harvested vegetables",
      volCredit: "Harvest photo by Richard Ashworth",
      langLabel: "Language",
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme"
    },
    vi: {
      title: "Kiều Quốc Thắng (Jay), kỹ sư front-end",
      hi: "Chào, mình là Jay",
      name1: "Kiều",
      name2: "Quốc Thắng",
      bio: "Kỹ sư front-end tại Singapore. Ban ngày mình làm giao diện để mọi người dùng thấy dễ chịu. Buổi tối mình làm vài công cụ nhỏ, riêng tư cho cuộc sống của mình nhẹ nhàng hơn.",
      nowLabel: "HIỆN TẠI ↘",
      now1: "Kỹ sư phần mềm tại GovTech",
      now2: "Mày mò làm app nhỏ trên Cloudflare Workers",
      navProjects: "Dự án",
      navPhotos: "Ảnh",
      sayhi: "Gửi lời chào ↗",
      resume: "CV",
      built: "Mấy thứ mình làm",
      code: "Mã nguồn ↗",
      private: "RIÊNG TƯ",
      p2: "Tin nhắn mã hoá",
      p3: "Bot trích dẫn mỗi ngày",
      p4: "Nhắc ngày chay",
      d1: "Dán markdown, sửa như trang Notion, rồi copy lại thành markdown gọn gàng. Không gì rời khỏi trình duyệt.",
      d2: "Chat riêng một-một, mã hoá đầu cuối, vào bằng link mời, và mọi tin nhắn tự xoá sau 24 giờ.",
      d3: "Mỗi ngày gửi mình vài đoạn trích sách qua Telegram, ôn lại theo cách lặp lại ngắt quãng. Một Readwise nho nhỏ của riêng mình.",
      d4: "Nhắc mình từ tối hôm trước mỗi ngày ăn chay theo âm lịch Việt Nam, qua Telegram hoặc email.",
      tags4: "Âm lịch / Workers / Email",
      lens: "Qua ống kính của mình",
      earlier: "Trước đây: Tiki.vn, 2359Media, NauStudio, Thi Kệ",
      alt1: "Hoa cúc trắng trong bồn hoa",
      alt2: "Toà tháp Taipei 101 nhìn qua hàng cây và một vòm kim loại tròn",
      alt3: "Trạm xe buýt sáng đèn ban đêm, có một người ngồi chờ trên ghế",
      alt4: "Những cây Supertree ở Gardens by the Bay rực đỏ về đêm",
      alt5: "Con phố vắng, mờ sương dưới ánh đèn đường ban đêm",
      navVolunteer: "Tình nguyện",
      volTitle: "Tình nguyện",
      volTag1: "Vườn cộng đồng",
      vol1: "Một khu vườn cộng đồng ở Jurong, nơi mình cùng các tình nguyện viên khác chăm sóc cây. Ngồi với đất và lá là cách mình thích nhất để tạm rời màn hình.",
      volTag2: "Bữa ăn cộng đồng",
      vol2: "Mình làm tình nguyện cho Meals on Wheels, chương trình mang bữa ăn đến những người khó tự ra ngoài.",
      volAlt1: "Mình đội nón rơm, cầm bó rau tươi ở vườn",
      volAlt2: "Các tình nguyện viên mặc áo đồng phục cùng rau củ từ vườn",
      volAlt3: "Một nhóm đông người làm vườn bên bàn rau củ vừa thu hoạch",
      volCredit: "Ảnh mùa thu hoạch: Richard Ashworth",
      langLabel: "Ngôn ngữ",
      toDark: "Chuyển sang giao diện tối",
      toLight: "Chuyển sang giao diện sáng"
    }
  };

  var root = document.documentElement;
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function setLang(lang) {
    var t = T[lang] || T.en;
    root.lang = lang;
    document.title = t.title;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (t[key] != null) nodes[i].textContent = t[key];
    }
    var alts = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < alts.length; k++) {
      var altKey = alts[k].getAttribute("data-i18n-alt");
      if (t[altKey] != null) alts[k].setAttribute("alt", t[altKey]);
    }
    var buttons = document.querySelectorAll("[data-lang]");
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute("aria-pressed", String(buttons[j].getAttribute("data-lang") === lang));
    }
    var group = document.querySelector(".lang");
    if (group) group.setAttribute("aria-label", t.langLabel);
    updateThemeLabel();
  }

  function currentT() { return T[root.lang] || T.en; }

  function updateThemeLabel() {
    var btn = document.querySelector(".theme-btn");
    if (!btn) return;
    var dark = root.getAttribute("data-theme") === "dark";
    var label = dark ? currentT().toLight : currentT().toDark;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0E1419" : "#DDF0FF");
    updateThemeLabel();
  }

  // Language: saved choice, else the browser's language, else English.
  var savedLang = read("lang");
  var browserLang = (navigator.language || "en").toLowerCase();
  setLang(savedLang || (browserLang.indexOf("vi") === 0 ? "vi" : "en"));

  // Theme: saved choice, else the system setting.
  var savedTheme = read("theme");
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  document.addEventListener("click", function (e) {
    var langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      var lang = langBtn.getAttribute("data-lang");
      setLang(lang);
      store("lang", lang);
      return;
    }
    if (e.target.closest(".theme-btn")) {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      store("theme", next);
    }
  });
})();
