/* ==========================================================================
   《貓咪大戰爭》新手推坑與同好俱樂部 - 粒子與動態特效腳本 (js/main.js)
   設計規範：100% 純原生 Vanilla JS + HTML5 Canvas 粒子系統
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initCanCounter();
  initCharacterGallery();
  initFaqAccordion();
  initMemberCardGenerator();
  initScrollReveal();
  initParticleSystem();
  initButtonPopSounds();
  initHappyCodeBgm();
  initDownloadCardAsPng();
});

/* 全域粒子噴發函式，讓按鈕或角色互動時能灑出彩色星光/罐頭火花 */
let spawnBurstParticles = function () {};

/* --------------------------------------------------------------------------
   1. 手機版漢堡導航選單切換
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById("menuToggleBtn");
  const navLinks = document.getElementById("primaryNavLinks");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuBtn.textContent = isOpen ? "✕ 關閉" : "☰ 選單";
  });
}

/* --------------------------------------------------------------------------
   2. 首頁互動小工具：領取貓罐頭 + 粒子噴發特效
   -------------------------------------------------------------------------- */
function initCanCounter() {
  const claimBtn = document.getElementById("claimCanBtn");
  const canCountEl = document.getElementById("canCountDisplay");
  const tipBoxEl = document.getElementById("catTipBubble");

  if (!claimBtn || !canCountEl || !tipBoxEl) return;

  let canCount = 30;
  const funFacts = [
    "喵！搭捷運坐過站沒關係，因為《貓咪大戰爭》單手隨時能按暫停！",
    "喵哈哈！別被基本貓呆萌的外表騙了，牠們可是能一路推平宇宙的狠角色！",
    "你知道嗎？這遊戲沒有好友排行榜壓力，你想什麼時候上線全看心情！",
    "叮咚！餵食貓罐頭成功！貓咪軍團對你的好感度提升了 100%！",
    "警告：長腳貓進化後會穿上高跟鞋，第一次看到笑出來是很正常的！"
  ];

  claimBtn.addEventListener("click", function (e) {
    canCount += 30;
    canCountEl.textContent = canCount;
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    tipBoxEl.textContent = funFacts[randomIndex];

    triggerBounce(claimBtn);
    spawnBurstParticles(e.clientX, e.clientY, 22);
  });
}

/* --------------------------------------------------------------------------
   3. 角色互動館：形態切換、餵貓罐頭、類別篩選 + 互動粒子噴發
   -------------------------------------------------------------------------- */
function initCharacterGallery() {
  const catCards = document.querySelectorAll(".cat-interactive-card");
  if (catCards.length === 0) return;

  catCards.forEach(function (card) {
    const imgEl = card.querySelector(".cat-photo");
    const nameEl = card.querySelector(".cat-name");
    const badgeEl = card.querySelector(".cat-stage-badge");
    const bubbleEl = card.querySelector(".cat-speech");
    const evolveBtn = card.querySelector(".btn-toggle-evolve");
    const pokeBtn = card.querySelector(".btn-poke-cat");

    let isEvolved = false;
    let feedCount = 0;

    const normalName = card.dataset.normalName;
    const evolvedName = card.dataset.evolvedName;
    const normalImg = card.dataset.normalImg;
    const evolvedImg = card.dataset.evolvedImg;
    const normalQuote = card.dataset.normalQuote;
    const evolvedQuote = card.dataset.evolvedQuote;
    const feedQuotes = [
      "嚼嚼嚼...這罐頭的味道太銷魂啦！再來一罐！",
      "呼嚕嚕～體力恢復了，現在就算出現巨大臉君我也不怕！",
      "喵嗚！你這麼懂餵食，很有當貓咪軍團指揮官的天分喔！",
      "吃飽喝足！準備好隨時幫你守住貓咪基地了！"
    ];

    function toggleEvolution(event) {
      isEvolved = !isEvolved;
      if (isEvolved) {
        nameEl.textContent = evolvedName;
        imgEl.src = evolvedImg;
        imgEl.alt = evolvedName;
        badgeEl.textContent = "Lv.10 進化形態";
        badgeEl.classList.add("evolved");
        bubbleEl.textContent = "「" + evolvedQuote + "」";
        evolveBtn.textContent = "↩ 變回基本形態";
      } else {
        nameEl.textContent = normalName;
        imgEl.src = normalImg;
        imgEl.alt = normalName;
        badgeEl.textContent = "Lv.1 基本形態";
        badgeEl.classList.remove("evolved");
        bubbleEl.textContent = "「" + normalQuote + "」";
        evolveBtn.textContent = "✨ 點擊進化";
      }
      triggerBounce(imgEl);
      if (event && event.clientX) {
        spawnBurstParticles(event.clientX, event.clientY, 18);
      }
    }

    function feedOrPoke(event) {
      feedCount += 1;
      const quote = feedQuotes[feedCount % feedQuotes.length];
      bubbleEl.textContent = "【餵食第 " + feedCount + " 次】" + quote;
      triggerBounce(imgEl);
      if (event && event.clientX) {
        spawnBurstParticles(event.clientX, event.clientY, 14);
      }
    }

    if (evolveBtn) evolveBtn.addEventListener("click", toggleEvolution);
    if (imgEl) imgEl.addEventListener("click", toggleEvolution);
    if (pokeBtn) pokeBtn.addEventListener("click", feedOrPoke);
  });

  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      const targetRole = btn.dataset.filter;
      catCards.forEach(function (card) {
        if (targetRole === "all" || card.dataset.role === targetRole) {
          card.style.display = "block";
          triggerBounce(card);
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

function triggerBounce(element) {
  if (!element) return;
  element.classList.remove("animate-bounce");
  void element.offsetWidth;
  element.classList.add("animate-bounce");
}

/* --------------------------------------------------------------------------
   4. 體驗館：新手常見問題手風琴開合互動
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll(".faq-question");
  if (faqQuestions.length === 0) return;

  faqQuestions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const parentItem = btn.parentElement;
      const isOpen = parentItem.classList.toggle("open");
      const iconSpan = btn.querySelector(".faq-icon");
      if (iconSpan) {
        iconSpan.textContent = isOpen ? "－" : "＋";
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. 入坑測試表單：即時生成「貓咪軍團新手入坑證」 + 慶祝粒子噴發
   -------------------------------------------------------------------------- */
function initMemberCardGenerator() {
  const joinForm = document.getElementById("rookieJoinForm");
  if (!joinForm) return;

  const nicknameInput = document.getElementById("playerNickname");
  const playStyleSelect = document.getElementById("playStyle");
  const favCatSelect = document.getElementById("favCatPartner");
  const mottoInput = document.getElementById("playerMotto");

  const cardNameEl = document.getElementById("cardDisplayName");
  const cardTitleEl = document.getElementById("cardDisplayTitle");
  const cardPartnerEl = document.getElementById("cardDisplayPartner");
  const cardMottoEl = document.getElementById("cardDisplayMotto");
  const cardIdNumEl = document.getElementById("cardSerialNumber");
  const cardDateEl = document.getElementById("cardIssueDate");
  const cardBoxEl = document.getElementById("generatedMemberCard");

  if (cardDateEl) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    cardDateEl.textContent = yyyy + "-" + mm + "-" + dd;
  }

  joinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nickname = nicknameInput.value.trim() || "無名見習貓咪";
    const playStyle = playStyleSelect.value;
    const favCat = favCatSelect.value;
    const motto = mottoInput.value.trim() || "今天也要用貓咪軍團佔領世界！";

    const titleMap = {
      commute: "🚇 捷運單手神操作指揮官",
      chill: "🍵 佛系領罐頭養生貓奴",
      collector: "🎨 奇葩進化圖鑑狂熱家",
      stress: "💥 貓咪砲狂轟解壓大師"
    };

    cardNameEl.textContent = nickname;
    cardTitleEl.textContent = titleMap[playStyle] || "🐾 貓咪軍團正式見習生";
    cardPartnerEl.textContent = favCat;
    cardMottoEl.textContent = "「" + motto + "」";

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    cardIdNumEl.textContent = "BC-" + randomCode;

    triggerBounce(cardBoxEl);

    // 在證件卡片中心噴發慶祝粒子
    if (cardBoxEl) {
      const rect = cardBoxEl.getBoundingClientRect();
      spawnBurstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 32);
    }
  });

  const issueDateEl = document.getElementById("cardIssueDate");
  if (issueDateEl) {
  issueDateEl.textContent = getTodayFormattedDate();
  }
}

function getTodayFormattedDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

/* ==========================================================================
   將「貓咪軍團新手入坑證」繪製到原生 Canvas 並下載為 PNG 圖片（免外部套件）
   ========================================================================== */
function initDownloadCardAsPng() {
  const downloadBtn = document.getElementById("downloadCardPngBtn");
  if (!downloadBtn) return;

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text || "");
    let line = "";
    let currentY = y;

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line !== "") {
        ctx.fillText(line, x, currentY);
        line = chars[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
    }
    return currentY;
  }

  downloadBtn.addEventListener("click", function (e) {
    const nickname = (document.getElementById("cardDisplayName")?.textContent || "見習貓咪指揮官").trim();
    const title = (document.getElementById("cardDisplayTitle")?.textContent || "🚇 捷運單手神操作指揮官").trim();
    const partner = (document.getElementById("cardDisplayPartner")?.textContent || "🐱 基本貓（純白呆萌派）").trim();
    const motto = (document.getElementById("cardDisplayMotto")?.textContent || "「今天也要用貓咪軍團佔領世界！」").trim();
    const serial = (document.getElementById("cardSerialNumber")?.textContent || "BC-202601").trim();
    const issueDate = (document.getElementById("cardIssueDate")?.textContent || "2026-12-06").trim();
    const avatarImg = document.querySelector("#generatedMemberCard .id-card-avatar");

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 1. 證件暖黃漸層底色與粗黑漫畫外框
    const grad = ctx.createLinearGradient(0, 0, 900, 540);
    grad.addColorStop(0, "#fffdf5");
    grad.addColorStop(0.55, "#fff0b3");
    grad.addColorStop(1, "#ffd66b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 540);

    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 864, 504);

    // 2. 頂部標題列與編號徽章
    ctx.fillStyle = "#e63946";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("THE BATTLE CATS FAN CLUB", 54, 68);

    ctx.fillStyle = "#1d1d1f";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("貓咪軍團新手入坑證", 54, 112);

    ctx.fillStyle = "#1d1d1f";
    ctx.fillRect(670, 52, 172, 46);
    ctx.fillStyle = "#ffcb05";
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(serial, 756, 83);
    ctx.textAlign = "left";

    // 分隔線
    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, 136);
    ctx.lineTo(850, 136);
    ctx.stroke();

    // 3. 左側頭像框：優先畫出網頁上目前的頭像圖片
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(54, 168, 180, 180);

    if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
      try {
        ctx.drawImage(avatarImg, 58, 172, 172, 172);
      } catch (drawErr) {
        ctx.fillStyle = "#1d1d1f";
        ctx.font = "bold 68px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("🐱", 144, 275);
        ctx.textAlign = "left";
      }
    } else {
      ctx.fillStyle = "#1d1d1f";
      ctx.font = "bold 68px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🐱", 144, 275);
      ctx.font = "bold 20px sans-serif";
      ctx.fillText("ROOKIE CAT", 144, 322);
      ctx.textAlign = "left";
    }

    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 5;
    ctx.strokeRect(54, 168, 180, 180);

    // 4. 右側玩家資料
    ctx.fillStyle = "#1d1d1f";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("指揮官暱稱：", 270, 198);
    ctx.fillStyle = "#e63946";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(nickname, 415, 200);

    ctx.fillStyle = "#1d1d1f";
    ctx.font = "bold 23px sans-serif";
    ctx.fillText("專屬稱號：" + title, 270, 248);
    ctx.fillText("看板夥伴：" + partner, 270, 292);

    ctx.fillStyle = "#4a4a4f";
    ctx.font = "bold 21px sans-serif";
    drawWrappedText(ctx, "出征宣言：" + motto, 270, 336, 570, 30);

    // 5. 底部日期、認證印章與署名
    ctx.strokeStyle = "#1d1d1f";
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(50, 422);
    ctx.lineTo(850, 422);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#1d1d1f";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("核發日期：" + issueDate + "   |   Created by Charlie Lau", 54, 468);

    // 右下角紅色認證章
    ctx.save();
    ctx.translate(745, 466);
    ctx.rotate(-0.07);
    ctx.strokeStyle = "#e63946";
    ctx.lineWidth = 4;
    ctx.strokeRect(-95, -26, 190, 44);
    ctx.fillStyle = "#e63946";
    ctx.font = "bold 21px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("貓咪軍團 認證合格", 0, 4);
    ctx.restore();

    // 6. 觸發瀏覽器下載 PNG 檔案
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "battle-cats-rookie-card.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (exportErr) {
      alert("若在直接開啟本機檔案（file://）時被瀏覽器限制匯出圖片，請改用本機伺服器或放上網址後再下載。");
    }

    if (typeof spawnBurstParticles === "function" && e.clientX) {
      spawnBurstParticles(e.clientX, e.clientY, 24);
    }
  });
}

/* --------------------------------------------------------------------------
   6. 頁面捲動進場動態（IntersectionObserver）
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(".comic-card, .quick-interact-bar, .external-links-box");
  if (targets.length === 0) return;

  targets.forEach(function (el) {
    el.classList.add("reveal-ready");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    targets.forEach(function (el) {
      el.classList.add("reveal-visible");
    });
  }
}

/* --------------------------------------------------------------------------
   7. 原生 Canvas 粒子系統（背景漂浮粒子 + 滾動連動 + 點擊噴發火花）
   -------------------------------------------------------------------------- */
function initParticleSystem() {
  const canvas = document.createElement("canvas");
  canvas.id = "particleCanvas";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let lastScrollY = window.scrollY;

  window.addEventListener("resize", function () {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // 頁面捲動時，讓背景圖位置產生柔和的視差移動（不會造成卡片跑版）
  window.addEventListener("scroll", function () {
    const currentY = window.scrollY;
    const offsetY = Math.max(-120, Math.min(0, -currentY * 0.15));
    document.body.style.backgroundPosition = "center " + offsetY + "px";

    // 快速捲動時順便帶起少量輕盈粒子
    if (Math.abs(currentY - lastScrollY) > 35) {
      ambientParticles.forEach(function (p) {
        p.y -= (currentY - lastScrollY) * 0.08;
      });
      lastScrollY = currentY;
    }
  });

  const colors = ["#ffcb05", "#e63946", "#3a86ff", "#fb8500", "#8338ec"];
  const ambientParticles = [];
  const burstParticles = [];

  for (let i = 0; i < 28; i++) {
    ambientParticles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.25 - Math.random() * 0.45,
      alpha: 0.25 + Math.random() * 0.3,
      color: colors[i % colors.length],
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.02
    });
  }

  spawnBurstParticles = function (x, y, count) {
    const total = count || 18;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.35;
      const speed = 2.2 + Math.random() * 5.2;
      burstParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.02 + Math.random() * 0.015,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25
      });
    }
  };

  function renderLoop() {
    ctx.clearRect(0, 0, width, height);

    ambientParticles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.vAngle;

      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }
      if (p.y > height + 20) {
        p.y = -20;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(-p.r, -p.r, p.r * 2, p.r * 2, 3);
      ctx.fill();
      ctx.restore();
    });

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.14;
      b.rotation += b.vRot;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rotation);
      ctx.globalAlpha = Math.max(0, b.alpha);
      ctx.fillStyle = b.color;
      ctx.strokeStyle = "#1d1d1f";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.rect(-b.size / 2, -b.size / 2, b.size, b.size);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(renderLoop);
  }

  renderLoop();
}

/* ==========================================================================
   全站按鈕「槍栓上膛咔噠」機械音效（純原生 Web Audio API，白噪音濾波雙擊）
   ========================================================================== */
let audioCtx = null;

function playPopSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // 內部小工具：產生單次極短的金屬機械撞擊聲（白噪音 + 高通/帶通濾波）
    function triggerMechanicalClick(startTime, freq, duration, volume) {
      const bufferSize = Math.floor(audioCtx.sampleRate * duration);
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);

      // 產生快速衰減的短促噪音脈衝
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      // 帶通濾波器：抓出清脆的金屬高頻共振
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq, startTime);
      filter.Q.setValueAtTime(3.2, startTime);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start(startTime);
      noise.stop(startTime + duration);
    }

    // 第一聲「咔」：較高頻清脆撞擊
    triggerMechanicalClick(now, 2400, 0.032, 0.55);
    // 第二聲「噠」：間隔 0.048 秒後，稍低一點的厚實鎖定聲
    triggerMechanicalClick(now + 0.048, 1650, 0.042, 0.65);
  } catch (err) {
    // 裝置或瀏覽器限制音效時靜默略過
  }
}

function initButtonPopSounds() {
  document.addEventListener("click", function (event) {
    const clickedBtn = event.target.closest("button, .btn, .filter-btn");
    if (clickedBtn) {
      playPopSound();
    }
  });
}

/* ==========================================================================
   全站輕鬆快樂背景音樂（純原生 Web Audio API 樂譜序列，非 AI 生成、免音檔）
   特色：明亮大調進行 + 圓潤電鋼琴/木琴音色 + 循環與跨頁進度續播
   ========================================================================== */

function initHappyCodeBgm() {
  const STORAGE_STEP_KEY = "happy_bgm_step";
  const STORAGE_PLAYING_KEY = "happy_bgm_playing";

  let bgmCtx = null;
  let masterFilter = null;
  let schedulerTimer = null;
  let isPlaying = false;
  let stepIndex = parseInt(localStorage.getItem(STORAGE_STEP_KEY) || "0", 10);
  if (isNaN(stepIndex) || stepIndex < 0) stepIndex = 0;

  // D 大調音符頻率表（Hz）- 卡農經典高潮段落常用音高
  const C = {
    D3: 146.83, E3: 164.81, Fs3: 185.00, G3: 196.00, A3: 220.00, B3: 246.94,
    D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88,
    D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.00
  };

  // 卡農高潮段落簡短循環：[高音交織旋律, 低音進行音, 拍長(秒)]
  // 對應 D -> A -> Bm -> F#m -> G -> D -> G -> A 經典推進感，尾音重疊做到連貫不中斷
  const canonClimaxLoop = [
    // 1. D 大調高潮起飛
    [C.Fs5, C.D3, 0.22], [C.A5, null, 0.22], [C.D5, C.A3, 0.22], [C.Fs5, null, 0.22],
    // 2. A 大調明亮推升
    [C.E5,  C.A3, 0.22], [C.A5, null, 0.22], [C.Cs5 || 554.37, C.E4, 0.22], [C.E5, null, 0.22],
    // 3. Bm 溫暖轉折
    [C.D5,  C.B3, 0.22], [C.Fs5, null, 0.22], [C.B4, C.Fs4, 0.22], [C.D5, null, 0.22],
    // 4. F#m 抒情層次
    [C.Cs5 || 554.37, C.Fs3, 0.22], [C.A4, null, 0.22], [C.Fs4, C.Cs4 || 277.18, 0.22], [C.A4, null, 0.22],
    // 5. G 大調高潮張力
    [C.B4,  C.G3, 0.22], [C.G5, null, 0.22], [C.D5, C.D4, 0.22], [C.G5, null, 0.22],
    // 6. D 大調華麗回應
    [C.A4,  C.D3, 0.22], [C.Fs5, null, 0.22], [C.D5, C.A3, 0.22], [C.Fs5, null, 0.22],
    // 7. G 大調再次推高
    [C.B4,  C.G3, 0.22], [C.G5, null, 0.22], [C.E5, C.B3, 0.22], [C.G5, null, 0.22],
    // 8. A 大調收束並無縫接回第 1 拍循環
    [C.A5,  C.A3, 0.22], [C.G5, null, 0.22], [C.Fs5, C.E4, 0.22], [C.E5, C.A3, 0.24]
  ];

  function ensureCanonEngine() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!bgmCtx) {
      bgmCtx = new AudioCtx();
      masterFilter = bgmCtx.createBiquadFilter();
      masterFilter.type = "lowpass";
      masterFilter.frequency.setValueAtTime(2800, bgmCtx.currentTime);
      masterFilter.Q.setValueAtTime(1.0, bgmCtx.currentTime);
      masterFilter.connect(bgmCtx.destination);
    }

    if (bgmCtx.state === "suspended") {
      bgmCtx.resume();
    }
    return bgmCtx;
  }

  // 讓音符尾音重疊（+0.18 秒）並自然淡出，消除停頓感
  function playCanonVoice(freq, startTime, stepDur, peakGain, waveType) {
    if (!freq || !bgmCtx || !masterFilter) return;

    const osc = bgmCtx.createOscillator();
    const gain = bgmCtx.createGain();
    const endTime = startTime + stepDur + 0.18;

    osc.type = waveType || "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0005, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0005, endTime);

    osc.connect(gain);
    gain.connect(masterFilter);

    osc.start(startTime);
    osc.stop(endTime + 0.02);
  }

  function runCanonScheduler() {
    if (!isPlaying) return;

    const ctx = ensureCanonEngine();
    if (!ctx) return;

    const lookaheadSec = 0.3;
    if (!runCanonScheduler.nextTime || runCanonScheduler.nextTime < ctx.currentTime) {
      runCanonScheduler.nextTime = ctx.currentTime + 0.02;
    }

    while (runCanonScheduler.nextTime < ctx.currentTime + lookaheadSec) {
      const idx = stepIndex % canonClimaxLoop.length;
      const item = canonClimaxLoop[idx];
      const trebleFreq = item[0];
      const bassFreq = item[1];
      const stepDur = item[2];

      // 高音交織主旋律
      playCanonVoice(trebleFreq, runCanonScheduler.nextTime, stepDur, 0.08, "triangle");
      // 低音進行支撐高潮氣勢
      if (bassFreq) {
        playCanonVoice(bassFreq, runCanonScheduler.nextTime, stepDur * 1.8, 0.05, "sine");
      }

      localStorage.setItem(STORAGE_STEP_KEY, String(idx));
      runCanonScheduler.nextTime += stepDur;
      stepIndex = (stepIndex + 1) % canonClimaxLoop.length;
    }
  }

  // 保留原本「快樂小曲」按鈕名稱與樣式
  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.id = "happyBgmToggle";
  toggleBtn.style.position = "fixed";
  toggleBtn.style.right = "18px";
  toggleBtn.style.bottom = "18px";
  toggleBtn.style.zIndex = "999";
  toggleBtn.style.padding = "9px 14px";
  toggleBtn.style.borderRadius = "999px";
  toggleBtn.style.border = "2.5px solid #1d1d1f";
  toggleBtn.style.backgroundColor = "#ffcb05";
  toggleBtn.style.color = "#1d1d1f";
  toggleBtn.style.fontWeight = "800";
  toggleBtn.style.fontSize = "0.88rem";
  toggleBtn.style.boxShadow = "3px 3px 0px #1d1d1f";
  toggleBtn.style.cursor = "pointer";
  document.body.appendChild(toggleBtn);

  function refreshLabel() {
    toggleBtn.textContent = isPlaying ? "🎶 快樂小曲：播放中" : "🔇 快樂小曲：點我播放";
  }

  function startMusic() {
    if (isPlaying) return;
    const ctx = ensureCanonEngine();
    if (!ctx) return;

    isPlaying = true;
    localStorage.setItem(STORAGE_PLAYING_KEY, "true");
    runCanonScheduler.nextTime = ctx.currentTime + 0.02;
    refreshLabel();
    runCanonScheduler();

    if (schedulerTimer) clearInterval(schedulerTimer);
    schedulerTimer = setInterval(runCanonScheduler, 75);
  }

  function stopMusic() {
    isPlaying = false;
    localStorage.setItem(STORAGE_PLAYING_KEY, "false");
    if (schedulerTimer) {
      clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
    refreshLabel();
  }

  toggleBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  const savedPlaying = localStorage.getItem(STORAGE_PLAYING_KEY);
  refreshLabel();

  if (savedPlaying !== "false") {
    document.addEventListener("click", function unlockMusicOnce() {
      if (!isPlaying && localStorage.getItem(STORAGE_PLAYING_KEY) !== "false") {
        startMusic();
      }
      document.removeEventListener("click", unlockMusicOnce);
    });
  }

  window.addEventListener("beforeunload", function () {
    localStorage.setItem(STORAGE_STEP_KEY, String(stepIndex % canonClimaxLoop.length));
    if (schedulerTimer) clearInterval(schedulerTimer);
  });
}
