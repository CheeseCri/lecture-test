const DUTIES = [
  {
    id: "income-tax",
    category: "tax",
    categoryLabel: "신고·납부",
    title: "종합소득세 · 양도소득세 신고 지원",
    summary: "개인사업자, 프리랜서, 금융·임대소득자 등이 세법에 따라 소득을 신고하고 납부할 수 있도록 전자신고 서비스를 제공합니다.",
    target: "사업소득, 근로소득 외 추가소득, 양도소득이 있는 개인 납세자",
    method: "홈택스(PC) 또는 손택스(모바일 앱) 로그인 후 '모두채움·미리채움' 서비스로 간편 신고",
    points: [
      "단순경비율 대상 소규모 사업자에게 세액까지 계산해 주는 모두채움 안내 제공",
      "신고서 작성 전 수입금액 및 공제 항목 사전 조회 가능",
      "모바일 손택스를 통한 원클릭 신고 및 가상계좌·카드 납부 지원"
    ],
    contact: "국세상담센터 ☎ 126 (내선 1번)"
  },
  {
    id: "vat-corp",
    category: "tax",
    categoryLabel: "신고·납부",
    title: "부가가치세 · 법인세 전자신고",
    summary: "사업자의 매출·매입 세금계산서와 현금영수증, 신용카드 자료를 연계하여 부가가치세와 법인세 신고를 지원합니다.",
    target: "개인·법인 일반과세자, 간이과세자 및 영리·비영리 법인",
    method: "홈택스 전자세금계산서 합계표 조회 후 신고서 자동 반영 및 제출",
    points: [
      "매출·매입 자료 자동 불러오기로 입력 오류 최소화",
      "영세율·조기환급 대상 사업자의 신속한 환급금 지급",
      "성실신고 확인제도 및 공익법인 출연재산 보고 지원"
    ],
    contact: "관할 세무서 부가세과·법인세과 또는 ☎ 126"
  },
  {
    id: "eitc-ctc",
    category: "welfare",
    categoryLabel: "복지세정",
    title: "근로·자녀장려금 신청 및 지급",
    summary: "일은 하지만 소득이 적어 생활이 어려운 근로자·사업자 가구에 근로장려금과 자녀장려금을 지급하여 근로를 장려합니다.",
    target: "소득 및 재산 요건을 충족하는 단독·홑벌이·맞벌이 가구",
    method: "홈택스·손택스, 자동응답전화(1544-9944), 장려금 상담센터를 통해 신청",
    points: [
      "정기신청(5월) 및 반기신청(3월·9월)을 통한 맞춤형 지급",
      "고령자·중증장애인을 위한 자동신청 제도 운영",
      "심사 진행 현황과 지급 예정일 실시간 조회 가능"
    ],
    contact: "장려금 전용 상담센터 ☎ 1566-3636"
  },
  {
    id: "year-end",
    category: "service",
    categoryLabel: "납세서비스",
    title: "연말정산 간소화 및 편리한 연말정산",
    summary: "근로자가 병원비, 교육비, 신용카드 사용액 등 공제 증명자료를 일일이 발급받지 않고 한 번에 조회·제출할 수 있습니다.",
    target: "근로소득이 있는 직장인 및 원천징수의무자(회사)",
    method: "매년 1월 중순 홈택스 '연말정산 간소화 서비스'에서 자료 조회 후 회사에 제출",
    points: [
      "간소화 자료 일괄제공 서비스로 회사에 직접 자료 전송 가능",
      "부양가족 자료제공 동의 온라인·모바일 간편 신청",
      "예상 세액 계산 및 맞벌이 부부 절세 안내 제공"
    ],
    contact: "국세상담센터 ☎ 126"
  },
  {
    id: "cash-receipt",
    category: "service",
    categoryLabel: "납세서비스",
    title: "현금영수증 · 전자세금계산서",
    summary: "투명한 거래 질서 확립과 납세자 소득공제 혜택을 위해 현금영수증 발급 및 전자세금계산서 제도를 운영합니다.",
    target: "현금영수증 가맹점, 일반 소비자, 전자세금계산서 의무발급 사업자",
    method: "홈택스·손택스에서 소비자 휴대전화 번호 등록 및 거래 내역 조회",
    points: [
      "현금 결제 시 영수증 미발급 신고 포상금 제도 운영",
      "전자세금계산서 발급·전송을 통한 부가가치세 신고 편의 제공",
      "모바일 손택스 앱으로 손쉬운 전자세금계산서 발행"
    ],
    contact: "국세상담센터 ☎ 126"
  },
  {
    id: "civil-cert",
    category: "service",
    categoryLabel: "납세서비스",
    title: "사업자등록 및 민원증명 발급",
    summary: "창업 시 필수인 사업자등록 신청부터 납세증명서, 소득금액증명 등 각종 세무 민원서류를 365일 온라인으로 발급합니다.",
    target: "신규 창업자, 기존 사업자 및 민원서류가 필요한 모든 국민",
    method: "홈택스·정부24 온라인 즉시 발급 또는 전국 세무서 민원봉사실 방문",
    points: [
      "사업자등록 신청·정정·휴폐업 신고 온라인 처리",
      "납세증명서, 사업자등록증명, 소득금액증명 무료 발급",
      "모바일 전자증명서로 금융기관·공공기관 즉시 제출"
    ],
    contact: "전국 세무서 민원봉사실 또는 ☎ 126"
  },
  {
    id: "fair-tax",
    category: "fair",
    categoryLabel: "공정과세",
    title: "성실신고 지원 및 불공정 탈세 대응",
    summary: "대다수 성실 납세자가 존중받는 문화를 조성하고, 악의적·지능적 탈세와 역외탈세에는 엄정하게 대응합니다.",
    target: "전체 납세자 (성실신고 안내) 및 고액·상습 체납·탈세 혐의자",
    method: "빅데이터 기반 사전 성실신고 안내 및 공정한 세무조사 실시",
    points: [
      "신고 전 맞춤형 도움자료 제공으로 자발적 성실신고 유도",
      "민생침해 탈세, 불공정 자본거래, 역외탈세 집중 검증",
      "은닉재산 추적 및 고액·상습 체납자 명단 공개"
    ],
    contact: "탈세 제보 ☎ 126 (내선 4번)"
  },
  {
    id: "taxpayer-rights",
    category: "rights",
    categoryLabel: "권익보호",
    title: "납세자 권익보호 및 불복청구",
    summary: "세무조사 과정이나 과세 처분에서 납세자의 정당한 권리가 침해되지 않도록 권리보호요청과 불복 절차를 지원합니다.",
    target: "위법·부당한 처분을 받았거나 세무조사 중 권익 침해를 겪은 납세자",
    method: "세무서 납세자보호담당관실 상담 또는 홈택스 온라인 불복청구",
    points: [
      "과세전적부심사, 이의신청, 심사청구 등 단계별 불복 절차 운영",
      "영세납세자 대상 무료 세무대리인(국선대리인) 지원",
      "세무조사 기간 연장·중지 등 권리보호요청 제도 운영"
    ],
    contact: "국세청 납세자보호관실 / 각 세무서 납세자보호담당관"
  }
];

const CALENDAR_ITEMS = [
  { quarter: "q1", month: "1월", title: "부가가치세 확정신고 · 연말정산", desc: "전년도 2기 부가가치세 확정신고·납부 및 근로자 연말정산 간소화 자료 조회" },
  { quarter: "q1", month: "2월", title: "면세사업자 사업장 현황신고", desc: "부가가치세 면세 개인사업자의 연간 수입금액 및 기본사항 신고" },
  { quarter: "q1", month: "3월", title: "법인세 신고 · 상반기 장려금 신청", desc: "12월 결산법인 법인세 신고·납부 및 근로장려금 반기신청" },
  { quarter: "q2", month: "5월", title: "종합소득세 · 근로자녀장려금 정기신청", desc: "전년도 종합소득세 확정신고·납부 및 장려금 정기신청 집중 기간" },
  { quarter: "q2", month: "6월", title: "성실신고확인 대상자 종합소득세", desc: "성실신고확인서 제출 대상 개인사업자의 종합소득세 신고·납부" },
  { quarter: "q3", month: "7월", title: "부가가치세 1기 확정신고", desc: "상반기(1~6월) 사업 실적에 대한 부가가치세 확정신고·납부" },
  { quarter: "q3", month: "9월", title: "하반기 근로장려금 반기신청", desc: "상반기 근로소득에 대한 근로장려금 반기신청 접수" },
  { quarter: "q4", month: "11월", title: "종합소득세 중간예납", desc: "사업소득이 있는 개인사업자의 당해 연도 소득세 중간예납" }
];

const FAQS = [
  {
    q: "세무서에 직접 가지 않고도 세금 신고와 민원서류 발급이 가능한가요?",
    a: "네. 국세청 홈택스(PC)와 손택스(모바일 앱)를 통해 종합소득세·부가가치세 등 대부분의 세금 신고·납부와 납세증명서, 소득금액증명 등 민원증명 발급을 365일 무료로 이용하실 수 있습니다."
  },
  {
    q: "근로·자녀장려금 신청 대상인지 어떻게 확인하나요?",
    a: "홈택스 또는 손택스에 로그인하시면 '장려금 신청 안내 대상 여부'를 바로 확인하실 수 있으며, 국세청에서 발송한 모바일·우편 안내문을 받으신 경우 안내된 개별인증번호로 간편하게 신청하실 수 있습니다."
  },
  {
    q: "세금 고지 내용에 이의가 있을 때는 어떻게 해야 하나요?",
    a: "과세 처분에 이의가 있는 경우 고지서를 받은 날부터 90일 이내에 이의신청 또는 심사청구를 제기할 수 있습니다. 영세납세자의 경우 무료로 국선대리인의 도움을 받으실 수 있으니 관할 세무서 납세자보호담당관실로 문의하세요."
  },
  {
    q: "세무 상담은 어디로 전화하면 되나요?",
    a: "국세청 대표 상담전화인 국세상담센터(☎ 126)로 전화하시면 평일 09:00~18:00 동안 세법 상담 및 홈택스 이용 안내를 받으실 수 있습니다."
  }
];

const dutiesGrid = document.getElementById("duties-grid");
const searchInput = document.getElementById("search-input");
const searchForm = document.getElementById("search-form");
const searchStatus = document.getElementById("search-status");
const tabButtons = document.querySelectorAll(".tab-btn");
const calendarGrid = document.getElementById("calendar-grid");
const quarterSelect = document.getElementById("quarter-select");
const faqList = document.getElementById("faq-list");

const modal = document.getElementById("detail-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalConfirm = document.getElementById("modal-confirm");

let activeCategory = "all";
let searchQuery = "";

function renderDuties() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = DUTIES.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.points.some((p) => p.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });

  if (q) {
    searchStatus.hidden = false;
    searchStatus.innerHTML = `<span>"<strong>${escapeHtml(searchQuery)}</strong>" 검색 결과: <strong>${filtered.length}건</strong></span>
      <button type="button" class="util-btn" id="clear-search">검색 초기화</button>`;
    document.getElementById("clear-search").addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      renderDuties();
    });
  } else {
    searchStatus.hidden = true;
  }

  if (filtered.length === 0) {
    dutiesGrid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--text-muted);">일치하는 업무 안내가 없습니다. 다른 키워드로 검색해 보세요.</p>`;
    return;
  }

  dutiesGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="duty-card">
        <span class="duty-badge">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <button type="button" class="duty-card-btn" data-id="${item.id}">자세히 보기</button>
      </article>
    `
    )
    .join("");
}

function renderCalendar(quarter = "all") {
  const items = quarter === "all" ? CALENDAR_ITEMS : CALENDAR_ITEMS.filter((i) => i.quarter === quarter);
  calendarGrid.innerHTML = items
    .map(
      (item) => `
      <article class="calendar-card">
        <span class="calendar-month">${item.month}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join("");
}

function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-question" aria-expanded="false" data-faq="${idx}">
        <span>Q. ${item.q}</span>
        <span aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" hidden>
        <p>${item.a}</p>
      </div>
    </div>
  `
  ).join("");
}

function openModal(id) {
  const item = DUTIES.find((d) => d.id === id);
  if (!item) return;

  document.getElementById("modal-category").textContent = item.categoryLabel;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-summary").textContent = item.summary;
  document.getElementById("modal-target").textContent = item.target;
  document.getElementById("modal-method").textContent = item.method;
  document.getElementById("modal-points").innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");
  document.getElementById("modal-contact").textContent = `문의: ${item.contact}`;

  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// 이벤트 바인딩
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderDuties();
  });
});

document.querySelectorAll(".quick-links a[data-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const targetCategory = link.dataset.filter;
    const targetTab = document.querySelector(`.tab-btn[data-category="${targetCategory}"]`);
    if (targetTab) targetTab.click();
  });
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  searchQuery = searchInput.value;
  renderDuties();
  document.getElementById("duties").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".tag-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    searchQuery = btn.dataset.keyword;
    searchInput.value = searchQuery;
    renderDuties();
    document.getElementById("duties").scrollIntoView({ behavior: "smooth" });
  });
});

dutiesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".duty-card-btn");
  if (btn) openModal(btn.dataset.id);
});

quarterSelect.addEventListener("change", (e) => {
  renderCalendar(e.target.value);
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;
  const answer = btn.nextElementSibling;
  const isOpen = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!isOpen));
  btn.querySelector("span:last-child").textContent = isOpen ? "+" : "−";
  answer.hidden = isOpen;
});

[modalBackdrop, modalClose, modalConfirm].forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// 글자 크기 조절
let fontScale = 1;
const applyFontScale = () => document.documentElement.style.setProperty("--font-scale", fontScale.toFixed(2));
document.getElementById("font-inc").addEventListener("click", () => {
  fontScale = Math.min(1.2, fontScale + 0.05);
  applyFontScale();
});
document.getElementById("font-dec").addEventListener("click", () => {
  fontScale = Math.max(0.85, fontScale - 0.05);
  applyFontScale();
});
document.getElementById("font-reset").addEventListener("click", () => {
  fontScale = 1;
  applyFontScale();
});

// 초기 렌더링
renderDuties();
renderCalendar();
renderFaqs();
