const productData = {
  gateway: {
    kicker: "系統骨幹",
    name: "SPACES 主機",
    title: "更快的骨幹，也為未來擴充預留空間。",
    summary: "主機同步提升網路、裝置相容與現場維護介面，讓現在更好用，也讓未來更容易擴充。",
    image: "assets/gateway.png?v=20260714",
    alt: "SPACES 智慧安全主機",
    rows: [
      ["100BASE-T", "1000BASE-T", "提升資料傳輸餘裕，支撐更多設備與影像需求"],
      ["Zigbee V1.2", "Zigbee V3.0", "增加裝置相容與未來擴充彈性"],
      ["DC、USB-A", "LCD、USB-C、RS485、microSD、SIM", "設定、儲存與現場維護方式更完整"],
      ["0°C 至 45°C", "-10°C 至 55°C", "更能因應不同安裝環境"]
    ],
    note: "實際功能與介面配置請依最終產品版本及專案需求確認。"
  },
  communication: {
    kicker: "通訊升級",
    name: "SKS Ultra Range",
    title: "更長的傳輸距離，換來更有彈性的安裝選擇。",
    summary: "重點不是承諾固定距離，而是相較原系統具備更長的傳輸距離，適合較大空間與複雜場域進行規劃。",
    image: "assets/gateway.png?v=20260714",
    alt: "SPACES 通訊主機",
    rows: [
      ["原 Sub-1G 通訊", "SKS Ultra Range", "降低布點限制，提升場域規劃彈性"],
      ["單一條件估算", "依現場條件驗證", "以勘查與測試結果決定設備位置"],
      ["固定式規格說明", "情境式部署評估", "讓承諾更貼近實際使用環境"]
    ],
    note: "牆體、樓板、建築結構、干擾與設備位置都會影響通訊表現，導入前應進行現場評估。"
  },
  reader: {
    kicker: "入口設備",
    name: "SPACES 讀卡機",
    title: "高頻入口，更需要長期可靠與容易維護。",
    summary: "在較高觸發條件下仍維持約一年半續航，並加入防護、螢幕與充電介面升級。",
    image: "assets/reader.png?v=20260714",
    alt: "SPACES 讀卡機",
    rows: [
      ["每日觸發 4 次", "每日觸發 20 次仍約 1.5 年", "高頻入口也能兼顧續航"],
      ["IPX0", "IP66 + 抗 UV", "降低入口環境造成的維護風險"],
      ["無螢幕", "1.6 吋 LCD", "現場操作與狀態回饋更清楚"],
      ["AA、DC", "18650 電池、USB-C", "補充電力與維護方式更便利"]
    ],
    note: "續航會依觸發頻率、通訊狀況與環境條件而變化。"
  },
  sensor: {
    kicker: "環境感測",
    name: "門磁與 PIR",
    title: "更少維護，同時掌握更大的空間。",
    summary: "門磁減少電池需求並提高高頻觸發續航，PIR 則把偵測距離提升至最多 12 公尺。",
    image: "assets/pir.png?v=20260714",
    alt: "SPACES PIR 感測器",
    imageSecondary: "assets/door.png?v=20260714",
    altSecondary: "SPACES 門磁感測器",
    rows: [
      ["門磁 2 顆電池", "門磁 1 顆電池", "減少更換數量與維護工作"],
      ["PIR 最多約 4 至 7 公尺", "PIR 最多 12 公尺", "單一設備可涵蓋更大範圍"],
      ["IPX0", "IP34 + 抗 UV", "提升對環境條件的適應力"],
      ["PIR 約 2 年", "PIR 最多約 3 年", "降低定期更換電池頻率"]
    ],
    note: "偵測距離及續航會受到安裝高度、角度、溫度、觸發頻率與現場環境影響。"
  },
  emergency: {
    kicker: "緊急與介接",
    name: "緊急按鈕與 8 Port WDI",
    title: "更容易放到需要的位置，也讓既有設備有整合機會。",
    summary: "緊急按鈕體積縮小並減少電池，WDI 則提供八埠有線設備介接與更彈性的供電選擇。",
    image: "assets/emergency.png?v=20260714",
    alt: "SPACES 緊急按鈕",
    imageSecondary: "assets/wdi.png?v=20260714",
    altSecondary: "SPACES 8 Port WDI",
    rows: [
      ["70 × 138 × 29 mm", "直徑 50 × 16 mm", "小型化後更容易配置於需要位置"],
      ["4 顆 AA 電池", "1 顆 CR123A 電池", "降低電池數量與維護負擔"],
      ["單一有線輸入", "8 Port WDI", "增加既有有線設備整合彈性"],
      ["固定供電條件", "5V 至 24V 輸入、12V 輸出", "適應更多現場供電情境"]
    ],
    note: "既有設備能否介接，仍需依型號、訊號、供電與施工條件確認。"
  },
  camera: {
    kicker: "影像升級",
    name: "SPACES IP Camera",
    title: "從看得到，提升到能辨識、確認與追查。",
    summary: "解析度、人物偵測、連線方式與 App 體驗一起提升，讓告警後的處理更有依據。",
    image: "assets/camera.png?v=20260714",
    alt: "SPACES IP Camera",
    rows: [
      ["640 × 480", "2304 × 1296 @ 30FPS", "畫面細節更清楚，協助辨識與追查"],
      ["無人物偵測", "支援人物偵測", "減少人工查看並提升事件判斷效率"],
      ["Wi-Fi 連線", "Wi-Fi 或 Ethernet", "依現場網路條件選擇連線方式"],
      ["單畫面即時觀看", "多畫面、雙向通話、回放", "從即時查看延伸到完整事件確認"]
    ],
    note: "攝影機防護等級與功能配置應依最終選用型號確認。"
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const savedTheme = localStorage.getItem("spaces-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

function setTheme(theme) {
  root.dataset.theme = theme;
  themeLabel.textContent = theme === "dark" ? "淺色" : "深色";
  localStorage.setItem("spaces-theme", theme);
}

setTheme(savedTheme || preferredTheme);
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});
mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
}));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
}

const filters = document.querySelectorAll("[data-filter]");
const productImage = document.querySelector("[data-product-image]");
const productImageSecondary = document.querySelector("[data-product-image-secondary]");
const productImages = document.querySelector(".compare-product-images");
const productKicker = document.querySelector("[data-product-kicker]");
const productName = document.querySelector("[data-product-name]");
const productTitle = document.querySelector("[data-product-title]");
const productSummary = document.querySelector("[data-product-summary]");
const productNote = document.querySelector("[data-product-note]");
const upgradeList = document.querySelector("[data-upgrade-list]");
const compareMedia = document.querySelector(".compare-media");
const imageFallback = document.querySelector(".image-fallback");

function renderRows(rows) {
  upgradeList.replaceChildren(...rows.map(([before, after, benefit]) => {
    const row = document.createElement("div");
    row.className = "upgrade-row";
    const oldValue = document.createElement("span");
    oldValue.className = "upgrade-before";
    oldValue.textContent = before;
    const arrow = document.createElement("span");
    arrow.className = "upgrade-arrow";
    arrow.textContent = "→";
    arrow.setAttribute("aria-hidden", "true");
    const newValue = document.createElement("strong");
    newValue.className = "upgrade-after";
    newValue.textContent = after;
    const value = document.createElement("span");
    value.className = "upgrade-benefit";
    value.textContent = benefit;
    row.append(oldValue, arrow, newValue, value);
    return row;
  }));
}

function selectProduct(key) {
  const data = productData[key];
  if (!data) return;
  filters.forEach((button) => {
    const active = button.dataset.filter === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  compareMedia.classList.add("is-switching");
  window.setTimeout(() => {
    productImage.src = data.image;
    productImage.alt = data.alt;
    if (data.imageSecondary) {
      productImageSecondary.src = data.imageSecondary;
      productImageSecondary.alt = data.altSecondary;
      productImageSecondary.hidden = false;
      productImages.classList.add("has-secondary");
    } else {
      productImageSecondary.removeAttribute("src");
      productImageSecondary.alt = "";
      productImageSecondary.hidden = true;
      productImages.classList.remove("has-secondary");
    }
    productKicker.textContent = data.kicker;
    productName.textContent = data.name;
    productTitle.textContent = data.title;
    productSummary.textContent = data.summary;
    productNote.textContent = data.note;
    renderRows(data.rows);
    imageFallback.hidden = true;
    productImage.hidden = false;
    compareMedia.classList.remove("is-switching");
  }, reduceMotion ? 0 : 180);
}

filters.forEach((button) => button.addEventListener("click", () => selectProduct(button.dataset.filter)));
productImage.addEventListener("error", () => {
  productImage.hidden = true;
  imageFallback.hidden = false;
});
productImageSecondary.addEventListener("error", () => {
  productImageSecondary.hidden = true;
  productImages.classList.remove("has-secondary");
});
renderRows(productData.gateway.rows);

const architectureData = {
  users: {
    kicker: "角色與權限",
    title: "每個人只看到需要的功能，也只執行被授權的操作。",
    summary: "透過角色化權限分享，住戶、管理者與維運人員不必共用主帳號，責任與操作範圍更清楚。",
    features: [
      ["住戶", "查看自己的設備、事件與影像"],
      ["管理者", "管理帳號、權限、排程與設備"],
      ["維運人員", "依授權查看狀態並協助處理"],
      ["QR Code 分享", "快速賦予適合的功能權限"]
    ]
  },
  platform: {
    kicker: "平台能力",
    title: "把分散的管理工作放進同一條脈絡。",
    summary: "管理者可集中查看權限、排程、事件與影像，減少在不同設備與畫面之間切換。",
    features: [
      ["權限", "依角色分享功能，不必共用帳號"],
      ["排程", "儲存多組設定並安排執行"],
      ["事件", "通知、狀態與處理紀錄集中可查"],
      ["影像", "即時查看、雙向通話與回放"]
    ]
  },
  devices: {
    kicker: "設備整合",
    title: "新設備與既有設備，依專案條件接入同一平台。",
    summary: "感測、門禁、緊急設備、WDI 與攝影機共同提供現場訊號，平台再把狀態轉成可管理的事件。",
    features: [
      ["感測", "門磁與 PIR 掌握空間變化"],
      ["門禁", "讀卡機處理入口使用情境"],
      ["緊急", "求助設備建立即時事件"],
      ["WDI 與攝影機", "介接訊號並提供影像依據"]
    ]
  }
};

const architectureButtons = document.querySelectorAll("[data-architecture-layer]");
const architectureKicker = document.querySelector("[data-architecture-kicker]");
const architectureTitle = document.querySelector("[data-architecture-title]");
const architectureSummary = document.querySelector("[data-architecture-summary]");
const architectureFeatures = document.querySelector("[data-architecture-features]");

function renderArchitecture(key) {
  const data = architectureData[key];
  if (!data) return;
  architectureButtons.forEach((button) => {
    const active = button.dataset.architectureLayer === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-expanded", String(active));
    const label = button.querySelector("i");
    if (label) label.textContent = active ? "收合" : "展開";
  });
  architectureKicker.textContent = data.kicker;
  architectureTitle.textContent = data.title;
  architectureSummary.textContent = data.summary;
  architectureFeatures.replaceChildren(...data.features.map(([title, body]) => {
    const item = document.createElement("div");
    item.className = "architecture-feature";
    const heading = document.createElement("strong");
    heading.textContent = title;
    const description = document.createElement("span");
    description.textContent = body;
    item.append(heading, description);
    return item;
  }));
}

architectureButtons.forEach((button) => button.addEventListener("click", () => renderArchitecture(button.dataset.architectureLayer)));
renderArchitecture("platform");

const journeyData = [
  {
    kicker: "系統收到現場訊號",
    title: "感測設備先把異常變成可處理的事件。",
    description: "門磁、PIR 或緊急按鈕觸發後，平台建立事件，並依設定交給正確的人員處理。",
    value: "價值：讓事件處理有明確起點",
    visual: '<div class="signal-visual" aria-hidden="true"><span>門磁</span><span>PIR</span><span>緊急</span></div>'
  },
  {
    kicker: "通知正確的人員",
    title: "App 把事件送到有權限處理的人手上。",
    description: "平台依角色與設定發出通知，減少訊息遺漏，也避免無關人員收到不需要的內容。",
    value: "價值：縮短從發現到回應的時間",
    visual: '<div class="notification-visual"><strong>SPACES 事件通知</strong><span>入口感測器已觸發，請查看現場狀況。</span></div>'
  },
  {
    kicker: "查看現場狀況",
    title: "開啟攝影機，先確認再決定下一步。",
    description: "相關人員可以從 App 查看影像，必要時使用多畫面或雙向通話取得更多資訊。",
    value: "價值：降低只靠警報文字判斷的不確定性",
    visual: '<img src="assets/app-camera.png?v=20260714" alt="SPACES App 攝影機確認畫面" width="353" height="737">'
  },
  {
    kicker: "補足事件細節",
    title: "需要時回放影像，確認事件前後脈絡。",
    description: "即時畫面不足以判斷時，可回看相關時間的影像與事件內容，協助人員掌握完整狀況。",
    value: "價值：讓處理判斷有更多證據",
    visual: '<div class="playback-visual" aria-hidden="true"><span></span><span></span><span></span></div>'
  },
  {
    kicker: "留下處理脈絡",
    title: "事件與處理結果回到時間軸，方便後續追查。",
    description: "集中留存事件時間、設備來源與影像內容，讓管理者後續查找時不必重新拼湊資訊。",
    value: "價值：建立可追蹤的事件紀錄",
    visual: '<div class="timeline-visual"><strong>事件時間軸</strong><span>觸發、通知、確認與處理紀錄集中留存。</span></div>'
  }
];

const journeySteps = document.querySelectorAll("[data-journey-step]");
const journeyPlay = document.querySelector("[data-journey-play]");
const journeyKicker = document.querySelector("[data-journey-kicker]");
const journeyTitle = document.querySelector("[data-journey-title]");
const journeyDescription = document.querySelector("[data-journey-description]");
const journeyValue = document.querySelector("[data-journey-value]");
const journeyVisual = document.querySelector("[data-journey-visual]");
let journeyTimer = null;
let journeyIndex = 0;

function renderJourney(index) {
  const data = journeyData[index];
  if (!data) return;
  journeyIndex = index;
  journeySteps.forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.parentElement.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  journeyKicker.textContent = data.kicker;
  journeyTitle.textContent = data.title;
  journeyDescription.textContent = data.description;
  journeyValue.textContent = data.value;
  journeyVisual.innerHTML = data.visual;
}

function stopJourneyPlayback() {
  if (journeyTimer) window.clearInterval(journeyTimer);
  journeyTimer = null;
  journeyPlay.textContent = "播放完整流程";
  journeyPlay.setAttribute("aria-pressed", "false");
}

journeySteps.forEach((button) => button.addEventListener("click", () => {
  stopJourneyPlayback();
  renderJourney(Number(button.dataset.journeyStep));
}));

journeyPlay.addEventListener("click", () => {
  if (journeyTimer) {
    stopJourneyPlayback();
    return;
  }
  journeyIndex = 0;
  renderJourney(journeyIndex);
  journeyPlay.textContent = "停止播放";
  journeyPlay.setAttribute("aria-pressed", "true");
  journeyTimer = window.setInterval(() => {
    journeyIndex += 1;
    if (journeyIndex >= journeyData.length) {
      stopJourneyPlayback();
      return;
    }
    renderJourney(journeyIndex);
  }, reduceMotion ? 900 : 1400);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopJourneyPlayback();
});

const dialog = document.querySelector("[data-dialog]");
document.querySelector("[data-dialog-open]").addEventListener("click", () => dialog.showModal());
document.querySelectorAll("[data-print]").forEach((button) => button.addEventListener("click", () => window.print()));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.hidden) {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
