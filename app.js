// ==========================================
// 1. TOURIST SPOT DATABASE (경주 관광지 데이터)
// ==========================================
const SPOTS = [
  {
    id: "bulguksa",
    name: "불국사",
    englishName: "Bulguksa Temple",
    category: "history",
    description: "통일신라 불교 미술의 정수를 보여주는 천년의 고찰. 다보탑, 석가탑 등 국보급 문화재가 보존되어 있으며 사계절 내내 아름다운 풍광을 자랑합니다.",
    tags: ["세계문화유산", "불교미술", "가을단풍"],
    timeSpent: "2시간",
    image: "assets/images/spot_bulguksa.png",
    x: 420,
    y: 310
  },
  {
    id: "seokguram",
    name: "석굴암",
    englishName: "Seokguram Grotto",
    category: "history",
    description: "토함산 중턱에 자리한 통일신라 시대의 대표적인 인공 석굴 사원. 백색 화강암으로 축조된 본존불의 자비로운 미소는 종교 예술의 극치를 보여줍니다.",
    tags: ["세계문화유산", "국보", "해돋이명소"],
    timeSpent: "1.5시간",
    image: "assets/images/spot_seokguram.png",
    x: 490,
    y: 330
  },
  {
    id: "cheomseongdae",
    name: "첨성대",
    englishName: "Cheomseongdae Observatory",
    category: "history",
    description: "동양에서 현존하는 가장 오래된 천문 관측대. 신라 선덕여왕 때 건립되었으며, 밤이 되면 은은하고 화려한 오색 조명이 불을 밝혀 야경 투어의 필수 코스입니다.",
    tags: ["국보", "야경명소", "포토존"],
    timeSpent: "1시간",
    image: "assets/images/main_hero.png",
    x: 220,
    y: 230
  },
  {
    id: "wolji",
    name: "동궁과 월지",
    englishName: "Donggung & Wolji Pond",
    category: "history",
    description: "신라 왕궁의 별궁 터로, 나라의 경사가 있을 때 연회를 베풀던 곳입니다. 어둠이 내린 뒤 호수에 비치는 신라 전각의 야경은 형언할 수 없을 정도로 매혹적입니다.",
    tags: ["신라조경", "야경명소", "산책코스"],
    timeSpent: "1.5시간",
    image: "assets/images/spot_wolji.png",
    x: 280,
    y: 250
  },
  {
    id: "daereungwon",
    name: "대릉원 & 천마총",
    englishName: "Daereungwon Ancient Tombs",
    category: "history",
    description: "도심 속에 펼쳐진 거대한 신라 고분군 공원. 무덤 내부를 볼 수 있는 천마총과 줄 서서 찍는 고분 사이 목련 포토존이 있는 초록빛 평화로운 힐링 공간입니다.",
    tags: ["고분공원", "포토존", "도심속힐링"],
    timeSpent: "1.5시간",
    image: "assets/images/spot_daereungwon.png",
    x: 170,
    y: 210
  },
  {
    id: "hwangridang",
    name: "황리단길",
    englishName: "Hwangridang-gil Street",
    category: "food",
    description: "경주 최고의 핫플레이스로, 전통 한옥의 외관을 한 트렌디한 브런치 카페, 이색 소품샵, 트렌디한 레스토랑이 조화를 이루어 오감을 만족시키는 이색 거리입니다.",
    tags: ["이색거리", "맛집투어", "한옥카페"],
    timeSpent: "3시간",
    image: "assets/images/spot_hwangridang.png",
    x: 130,
    y: 240
  },
  {
    id: "museum",
    name: "국립경주박물관",
    englishName: "Gyeongju National Museum",
    category: "history",
    description: "신라 천년의 역사가 오롯이 담긴 종합 박물관. 성덕대왕신종(에밀레종)의 맑은 타종 소리와 함께 황금 왕관을 비롯한 화려한 신라 유물들을 마주할 수 있습니다.",
    tags: ["실내박물관", "무료관람", "아이와함께"],
    timeSpent: "2시간",
    image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=600&q=80",
    x: 290,
    y: 300
  },
  {
    id: "bomun",
    name: "보문관광단지",
    englishName: "Bomun Tourist Complex",
    category: "nature",
    description: "잔잔한 보문호를 중심으로 펼쳐진 국내 최대 규모의 종합 관광 휴양지. 벚꽃길 자전거 하이킹, 오리배 타기 등 여유로운 자연 친화적 휴식을 만끽하기에 최적입니다.",
    tags: ["보문호수", "산책로", "벚꽃명소"],
    timeSpent: "2.5시간",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&q=80",
    x: 390,
    y: 140
  },
  {
    id: "gworld",
    name: "경주월드",
    englishName: "Gyeongju World Amusement",
    category: "activity",
    description: "국내 최강의 스릴을 자랑하는 90도 수직 하강 롤러코스터 '드라켄'이 있는 테마파크. 연인, 친구들과 잊지 못할 짜릿한 모험 and 액티비티를 경험하세요.",
    tags: ["테마파크", "어트랙션", "짜릿한스릴"],
    timeSpent: "4시간",
    image: "https://images.unsplash.com/photo-1496715976403-7e36dc43f17b?auto=format&fit=crop&w=600&q=80",
    x: 440,
    y: 180
  }
];

// ==========================================
// 2. PRESET RECOMMENDED COURSES (추천 코스)
// ==========================================
const COURSES = [
  {
    id: "course_history",
    title: "신라 천년 역사 집중 당일 코스",
    badge: "당일치기",
    description: "시간이 제한적인 당일 여행자들을 위해, 신라 천년의 가장 상징적인 핵심 유적들만 모아 역사 탐방을 극대화한 루트입니다.",
    spots: ["daereungwon", "cheomseongdae", "museum", "bulguksa"]
  },
  {
    id: "course_romantic",
    title: "연인들을 위한 감성&야경 1박 2일 코스",
    badge: "1박 2일",
    description: "한옥의 따스한 감성과 황홀한 조명이 밝혀진 경주의 로맨틱한 밤을 체험하고 인생샷을 남길 수 있는 커플 맞춤형 스케줄입니다.",
    // We can distribute spots across days, or apply standard list
    spots: ["hwangridang", "daereungwon", "cheomseongdae", "wolji", "bomun", "gworld"]
  },
  {
    id: "course_healing",
    title: "여유와 쉼이 깃든 웰니스 3일 코스",
    badge: "2박 3일",
    description: "쫓기지 않는 느긋한 템포로 산과 호수를 거닐며 역사와 힐링을 조화롭게 안배한 고품격 힐링 휴양 투어입니다.",
    spots: ["seokguram", "bulguksa", "bomun", "daereungwon", "hwangridang", "cheomseongdae", "wolji"]
  }
];

// ==========================================
// 3. APPLICATION STATE MANAGEMENT (앱 상태 관리)
// ==========================================
let plannerState = {
  days: [
    {
      day: 1,
      items: [
        { spotId: "daereungwon", time: "10:00", memo: "천마총 앞에서 인생샷 남기기!" },
        { spotId: "cheomseongdae", time: "13:00", memo: "근처 비단벌레 전동차 타보기" },
        { spotId: "wolji", time: "19:00", memo: "경주 최고의 야경, 해질녘 맞춰 입장하기" }
      ]
    }
  ],
  activeDay: 1
};

// ==========================================
// 4. CORE CONTROLLERS & FUNCTIONS
// ==========================================

// Load state from localstorage
function loadStateFromStorage() {
  const saved = localStorage.getItem("gyeongju_planner_state");
  if (saved) {
    try {
      plannerState = JSON.parse(saved);
      // Ensure we have activeDay set
      if (!plannerState.activeDay) plannerState.activeDay = 1;
    } catch (e) {
      console.error("Failed to parse saved planner state", e);
    }
  }
}

// Save state to localstorage
function saveStateToStorage() {
  localStorage.setItem("gyeongju_planner_state", JSON.stringify(plannerState));
}

// Render Spot cards in Explore section
function renderSpots(category = "all") {
  const grid = document.getElementById("spotsGrid");
  grid.innerHTML = "";

  const filtered = category === "all" 
    ? SPOTS 
    : SPOTS.filter(spot => spot.category === category);

  filtered.forEach(spot => {
    const card = document.createElement("div");
    card.className = "spot-card";
    
    // Convert tags array to string
    const tagsHtml = spot.tags.map(t => `#${t}`).join(" ");
    
    // Category-based fallback local images
    let fallbackImage = "assets/images/main_hero.png";
    if (spot.category === "history") fallbackImage = "assets/images/spot_bulguksa.png";
    else if (spot.category === "nature") fallbackImage = "assets/images/spot_daereungwon.png";
    else if (spot.category === "food") fallbackImage = "assets/images/spot_hwangridang.png";
    else if (spot.category === "activity") fallbackImage = "assets/images/spot_hwangridang.png";
    
    card.innerHTML = `
      <div class="spot-image-wrapper">
        <img src="${spot.image}" alt="${spot.name}" class="spot-img" onerror="this.src='${fallbackImage}'">
        <span class="spot-category">${getCategoryName(spot.category)}</span>
      </div>
      <div class="spot-info">
        <h3 class="spot-title">${spot.name}</h3>
        <p class="spot-desc">${spot.description}</p>
        <div class="spot-meta">
          <span class="spot-time">⏱️ 권장 소요: ${spot.timeSpent}</span>
          <div class="spot-actions">
            <button class="btn-detail" onclick="openDetailModal('${spot.id}')">상세정보</button>
            <button class="btn-add-plan" onclick="addSpotToPlanner('${spot.id}')">추가 🗓️</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function getCategoryName(category) {
  const mapping = {
    history: "역사/유적",
    nature: "자연/휴양",
    food: "맛집/카페",
    activity: "액티비티"
  };
  return mapping[category] || "일반";
}

// Render Day Tabs in Planner
function renderDayTabs() {
  const tabsContainer = document.getElementById("dayTabs");
  // Keep the add button, remove existing day tabs
  const addButton = document.getElementById("btnAddDay");
  
  // Clear everything first
  tabsContainer.innerHTML = "";

  plannerState.days.forEach(dayObj => {
    const tab = document.createElement("button");
    tab.className = `day-tab ${plannerState.activeDay === dayObj.day ? "active" : ""}`;
    tab.setAttribute("data-day", dayObj.day);
    
    // Add click handler to select Day
    tab.addEventListener("click", (e) => {
      // Prevent selecting when clicking the delete button
      if (e.target.classList.contains("btn-delete-day")) return;
      plannerState.activeDay = dayObj.day;
      saveStateToStorage();
      renderDayTabs();
      renderTimeline();
      renderMap();
    });

    tab.innerHTML = `
      Day ${dayObj.day}
      ${plannerState.days.length > 1 ? `<span class="btn-delete-day" onclick="deleteDay(${dayObj.day})">&times;</span>` : ""}
    `;
    
    tabsContainer.appendChild(tab);
  });

  // Re-append the add day button
  tabsContainer.appendChild(addButton);
}

// Render Timeline item list
function renderTimeline() {
  const timeline = document.getElementById("planTimeline");
  timeline.innerHTML = "";

  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (!activeDayObj || activeDayObj.items.length === 0) {
    timeline.innerHTML = `
      <div class="timeline-empty">
        <p>이날의 일정이 비어 있습니다.</p>
        <p style="font-size: 0.8rem; margin-top: 6px;">위의 명소 카드에서 <strong>추가 🗓️</strong> 버튼을 눌러 일정을 담아보세요!</p>
      </div>
    `;
    return;
  }

  activeDayObj.items.forEach((item, index) => {
    const spot = SPOTS.find(s => s.id === item.spotId);
    if (!spot) return;

    const timelineItem = document.createElement("div");
    timelineItem.className = "timeline-item";
    
    timelineItem.innerHTML = `
      <div class="timeline-index">${index + 1}</div>
      <div class="timeline-content">
        <div class="timeline-title">${spot.name} <span style="font-size:0.8rem; font-weight:normal; color:var(--text-muted)">(${spot.timeSpent})</span></div>
        <div class="timeline-time-select">
          <span>🕒 방문 시간:</span>
          <input type="time" value="${item.time || ""}" onchange="updateItemTime(${index}, this.value)">
        </div>
        <textarea class="timeline-memo" placeholder="할 일이나 참고 메모를 입력하세요 (예: 맛집 방문, 환복하기 등)" rows="2" onchange="updateItemMemo(${index}, this.value)">${item.memo || ""}</textarea>
      </div>
      <div class="timeline-actions">
        <button class="btn-order" onclick="moveItem(${index}, -1)" ${index === 0 ? "disabled style='opacity:0.4; cursor:default;'" : ""}>▲</button>
        <button class="btn-order" onclick="moveItem(${index}, 1)" ${index === activeDayObj.items.length - 1 ? "disabled style='opacity:0.4; cursor:default;'" : ""}>▼</button>
        <button class="btn-remove-item" onclick="removeSpotFromPlanner(${index})">삭제</button>
      </div>
    `;
    timeline.appendChild(timelineItem);
  });
}

// Render SVG Map elements
function renderMap() {
  const nodesGroup = document.getElementById("mapNodesGroup");
  const routeLine = document.getElementById("routeLine");
  
  nodesGroup.innerHTML = "";

  // Get active day items to trace active route
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  const activeItems = activeDayObj ? activeDayObj.items : [];
  
  // 1. Draw static nodes (spots)
  SPOTS.forEach(spot => {
    const inRouteIndex = activeItems.findIndex(item => item.spotId === spot.id);
    const isCurrentlyActive = false; // Hover effect or selected state can trigger this
    
    let nodeClass = "map-node";
    if (inRouteIndex !== -1) nodeClass += " in-route";
    
    const nodeG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    nodeG.setAttribute("class", nodeClass);
    nodeG.setAttribute("id", `map-node-${spot.id}`);
    
    // Add Click listener to highlight and trigger details
    nodeG.addEventListener("click", () => {
      highlightNode(spot.id);
      openDetailModal(spot.id);
    });

    nodeG.innerHTML = `
      <circle cx="${spot.x}" cy="${spot.y}" r="7" />
      <text x="${spot.x}" y="${spot.y - 12}" text-anchor="middle" class="map-node-label">${spot.name}</text>
    `;
    
    nodesGroup.appendChild(nodeG);
  });

  // 2. Draw Connection path line for route
  if (activeItems.length > 1) {
    let pathD = "";
    activeItems.forEach((item, index) => {
      const spot = SPOTS.find(s => s.id === item.spotId);
      if (spot) {
        if (index === 0) {
          pathD += `M ${spot.x} ${spot.y}`;
        } else {
          pathD += ` L ${spot.x} ${spot.y}`;
        }
      }
    });
    routeLine.setAttribute("d", pathD);
    routeLine.style.display = "block";
  } else {
    routeLine.setAttribute("d", "");
    routeLine.style.display = "none";
  }
}

// Highlight map node on click/hover
function highlightNode(spotId) {
  // Clear previous active nodes
  document.querySelectorAll(".map-node").forEach(node => {
    node.classList.remove("active");
  });
  
  const targetNode = document.getElementById(`map-node-${spotId}`);
  if (targetNode) {
    targetNode.classList.add("active");
  }
}

// ==========================================
// 5. INTERACTION LOGIC (일정 플래너 수정 / 저장)
// ==========================================

// Add spot
window.addSpotToPlanner = function(spotId) {
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (!activeDayObj) return;

  // Add default timing based on previous items or basic
  let defaultTime = "09:00";
  if (activeDayObj.items.length > 0) {
    const lastItem = activeDayObj.items[activeDayObj.items.length - 1];
    if (lastItem.time) {
      // Calculate a progressive hour
      const [h, m] = lastItem.time.split(":");
      const nextHour = (parseInt(h) + 2) % 24;
      defaultTime = `${String(nextHour).padStart(2, "0")}:${m}`;
    }
  }

  activeDayObj.items.push({
    spotId: spotId,
    time: defaultTime,
    memo: ""
  });

  saveStateToStorage();
  renderTimeline();
  renderMap();

  // Scroll to planner automatically to show success
  const plannerEl = document.getElementById("planner");
  plannerEl.scrollIntoView({ behavior: "smooth" });
};

// Remove spot
window.removeSpotFromPlanner = function(index) {
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (!activeDayObj) return;

  activeDayObj.items.splice(index, 1);
  
  saveStateToStorage();
  renderTimeline();
  renderMap();
};

// Order items up/down
window.moveItem = function(index, direction) {
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (!activeDayObj) return;

  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= activeDayObj.items.length) return;

  // Swap
  const temp = activeDayObj.items[index];
  activeDayObj.items[index] = activeDayObj.items[targetIndex];
  activeDayObj.items[targetIndex] = temp;

  saveStateToStorage();
  renderTimeline();
  renderMap();
};

// Update Time input
window.updateItemTime = function(index, value) {
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (activeDayObj && activeDayObj.items[index]) {
    activeDayObj.items[index].time = value;
    saveStateToStorage();
    renderMap(); // Redraw map elements
  }
};

// Update Memo textarea
window.updateItemMemo = function(index, value) {
  const activeDayObj = plannerState.days.find(d => d.day === plannerState.activeDay);
  if (activeDayObj && activeDayObj.items[index]) {
    activeDayObj.items[index].memo = value;
    saveStateToStorage();
  }
};

// Add new day tab
function addNewDay() {
  const nextDayNum = plannerState.days.length > 0 
    ? Math.max(...plannerState.days.map(d => d.day)) + 1 
    : 1;

  plannerState.days.push({
    day: nextDayNum,
    items: []
  });
  
  plannerState.activeDay = nextDayNum;
  saveStateToStorage();
  renderDayTabs();
  renderTimeline();
  renderMap();
}

// Delete day tab
window.deleteDay = function(dayNum) {
  if (plannerState.days.length <= 1) return; // Prevent deleting the last day
  
  if (confirm(`Day ${dayNum} 일정과 메모가 모두 삭제됩니다. 삭제하시겠습니까?`)) {
    plannerState.days = plannerState.days.filter(d => d.day !== dayNum);
    
    // Normalize Day numbers (e.g. Day 1, Day 3 -> Day 1, Day 2)
    plannerState.days.forEach((d, index) => {
      d.day = index + 1;
    });

    // Reset activeDay if it was deleted or out of bounds
    if (plannerState.activeDay > plannerState.days.length) {
      plannerState.activeDay = plannerState.days.length;
    }

    saveStateToStorage();
    renderDayTabs();
    renderTimeline();
    renderMap();
  }
};

// Reset All Planners
function resetPlanner() {
  if (confirm("현재 작성 중인 모든 일정표가 초기화되고 첫 상태로 되돌아갑니다. 초기화하시겠습니까?")) {
    plannerState = {
      days: [
        {
          day: 1,
          items: [
            { spotId: "daereungwon", time: "10:00", memo: "천마총 앞에서 인생샷 남기기!" },
            { spotId: "cheomseongdae", time: "13:00", memo: "근처 비단벌레 전동차 타보기" },
            { spotId: "wolji", time: "19:00", memo: "경주 최고의 야경, 해질녘 맞춰 입장하기" }
          ]
        }
      ],
      activeDay: 1
    };
    saveStateToStorage();
    renderDayTabs();
    renderTimeline();
    renderMap();
  }
}

// Apply recommended Course to Planner
window.applyPresetCourse = function(courseId) {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return;

  if (confirm(`'${course.title}' 코스를 적용하시겠습니까? (현재 작성 중이던 모든 일정표는 초기화되고 새로 생성됩니다.)`)) {
    // Generate new schedule structure based on course size
    plannerState.days = [];
    
    if (courseId === "course_history") {
      // 1 Day
      plannerState.days.push({
        day: 1,
        items: course.spots.map((spotId, idx) => ({
          spotId,
          time: `${10 + idx * 3}:00`,
          memo: `${idx + 1}번째 경주 추천 추천 코스 명소 방문`
        }))
      });
      plannerState.activeDay = 1;
    } else if (courseId === "course_romantic") {
      // 2 Days
      plannerState.days.push({
        day: 1,
        items: course.spots.slice(0, 4).map((spotId, idx) => ({
          spotId,
          time: `${13 + idx * 2}:00`,
          memo: `1일차 감성 여정`
        }))
      });
      plannerState.days.push({
        day: 2,
        items: course.spots.slice(4).map((spotId, idx) => ({
          spotId,
          time: `${11 + idx * 4}:00`,
          memo: `2일차 힐링과 액티비티`
        }))
      });
      plannerState.activeDay = 1;
    } else {
      // 3 Days (Wellness)
      plannerState.days.push({
        day: 1,
        items: course.spots.slice(0, 3).map((spotId, idx) => ({
          spotId,
          time: `${10 + idx * 3}:00`,
          memo: `1일차 웰니스 자연 걷기`
        }))
      });
      plannerState.days.push({
        day: 2,
        items: course.spots.slice(3, 6).map((spotId, idx) => ({
          spotId,
          time: `${11 + idx * 3}:00`,
          memo: `2일차 역사 속의 밤`
        }))
      });
      plannerState.days.push({
        day: 3,
        items: course.spots.slice(6).map((spotId, idx) => ({
          spotId,
          time: "19:00",
          memo: `3일차 동궁과 월지 야경 피날레`
        }))
      });
      plannerState.activeDay = 1;
    }

    saveStateToStorage();
    renderDayTabs();
    renderTimeline();
    renderMap();

    // Scroll to planner
    const plannerEl = document.getElementById("planner");
    plannerEl.scrollIntoView({ behavior: "smooth" });
  }
};

// ==========================================
// 6. DETAIL MODAL CONTROLLERS (상세보기 제어)
// ==========================================
const modal = document.getElementById("detailModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalPills = document.getElementById("modalPills");
const modalDesc = document.getElementById("modalDesc");
const modalBtnAdd = document.getElementById("modalBtnAdd");

window.openDetailModal = function(spotId) {
  const spot = SPOTS.find(s => s.id === spotId);
  if (!spot) return;

  modalImg.src = spot.image;
  modalImg.onerror = () => { modalImg.src = "assets/images/main_hero.png"; };
  modalTitle.innerText = spot.name;
  modalSubtitle.innerText = spot.englishName;
  modalDesc.innerText = spot.description;
  
  // Set add button data attribute
  modalBtnAdd.setAttribute("onclick", `addSpotToPlanner('${spot.id}'); closeModal();`);
  
  // Draw Pills
  modalPills.innerHTML = `
    <span class="modal-pill time">⏱️ 권장 소요: ${spot.timeSpent}</span>
    <span class="modal-pill tag">${getCategoryName(spot.category)}</span>
  `;
  spot.tags.forEach(tag => {
    const tagPill = document.createElement("span");
    tagPill.className = "modal-pill tag";
    tagPill.innerText = `#${tag}`;
    modalPills.appendChild(tagPill);
  });

  // Highlight map
  highlightNode(spot.id);

  modal.classList.add("active");
};

window.closeModal = function() {
  modal.classList.remove("active");
};

// Render preset course list in recommendations
function renderPresetCourses() {
  const container = document.getElementById("coursesGrid");
  container.innerHTML = "";

  COURSES.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    
    // Resolve spots list to human names
    const stopsListHtml = course.spots
      .map(spotId => {
        const spot = SPOTS.find(s => s.id === spotId);
        return spot ? `<li>${spot.name}</li>` : "";
      })
      .join("");

    card.innerHTML = `
      <span class="course-badge">${course.badge}</span>
      <h3 class="course-title">${course.title}</h3>
      <p class="course-desc">${course.description}</p>
      <ul class="course-stops">
        ${stopsListHtml}
      </ul>
      <button class="btn-apply-course" onclick="applyPresetCourse('${course.id}')">내 플래너에 적용하기</button>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 7. INITIALIZATION & BINDING
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Load local data
  loadStateFromStorage();

  // Draw UI items
  renderSpots("all");
  renderDayTabs();
  renderTimeline();
  renderMap();
  renderPresetCourses();

  // Scroll Header Effect
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Filter Buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const category = btn.getAttribute("data-category");
      renderSpots(category);
    });
  });

  // Add Day Button
  const btnAddDay = document.getElementById("btnAddDay");
  btnAddDay.addEventListener("click", addNewDay);

  // Reset Button
  const btnReset = document.getElementById("btnReset");
  btnReset.addEventListener("click", resetPlanner);

  // Close Modal Button
  const btnCloseModal = document.getElementById("btnCloseModal");
  btnCloseModal.addEventListener("click", closeModal);

  // Close modal when clicking outside content
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
});
