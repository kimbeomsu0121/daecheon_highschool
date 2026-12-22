// 큰별제 부스 데이터와 화면 기능
// 이 버전은 혼잡도를 현재 브라우저의 localStorage에 저장합니다.
// 여러 사용자 간 실시간 공유는 Supabase 같은 서버 DB 연동 후 가능합니다.

const BOOTHS = [
    {id:"b01",floor:"3층",location:"1-3",club:"평론이 체질 (영화 평론)",name:"단편 영화 상영회 & 비평문 쓰기",category:"체험"},
    {id:"b02",floor:"3층",location:"1-4",club:"융합과학동아리",name:"나만의 공기대포 만들기",category:"체험"},
    {id:"b03",floor:"3층",location:"1-5",club:"티처스",name:"Future Teachers Take Over the Classroom!",category:"체험"},
    {id:"b04",floor:"3층",location:"1-7",club:"STEAM 동아리",name:"제작물 체험 & NFC 키링 만들기",category:"체험"},
    {id:"b05",floor:"3층",location:"큰별관",club:"체대입시 동아리",name:"3종 체력 기록 경쟁전",category:"체험"},
    {id:"b06",floor:"3층",location:"큰별관",club:"헬린이 A·B",name:"3대 측정 기록 경쟁전",category:"체험"},
    {id:"b07",floor:"2층",location:"2-3",club:"교통동아리",name:"항공/철도 체험 여행",category:"체험"},
    {id:"b08",floor:"2층",location:"2-4",club:"사회문제 탐구 동아리",name:"모의 소규모 대고 카페",category:"먹거리"},
    {id:"b09",floor:"2층",location:"2-5",club:"D.P.F. (소방경찰)",name:"체력 측정 및 모의 음주 체험",category:"체험"},
    {id:"b10",floor:"2층",location:"2-6",club:"Econava-A·B",name:"보드게임 카페 & 경제 상식 퀴즈",category:"체험"},
    {id:"b11",floor:"2층",location:"2-7",club:"경제탐구동아리",name:"과일 모찌 만들기 체험 부스",category:"먹거리"},
    {id:"b12",floor:"2층",location:"생명과학실",club:"내 거친 생명과학",name:"멸치의 행복한 크리스마스",category:"체험"},
    {id:"b13",floor:"2층",location:"화학실",club:"화학실험실A팀",name:"나도 화학왕!",category:"체험"},
    {id:"b14",floor:"2층",location:"화학실",club:"화학실험B팀",name:"달고나·분자요리 교실",category:"먹거리"},
    {id:"b15",floor:"2층",location:"지구과학실",club:"전체물리동아리",name:"1년 활동 실적 전시회",category:"체험"},
    {id:"b16",floor:"2층",location:"물리실",club:"물리탐구동아리",name:"너, 바람맞은거야. & 트위스터",category:"체험"},
    {id:"b17",floor:"2층",location:"물리실",club:"물리아카이브",name:"열역학 음식 만들기 · 달콤반짝 디저트 가게",category:"먹거리"},
    {id:"b18",floor:"2층",location:"물리실 홈베이스 (생물실 앞)",club:"Technium",name:"1등 사격왕 (과녁 맞추기)",category:"체험"},
    {id:"b19",floor:"2층",location:"2층 홈베이스",club:"보동이 (보건동아리)",name:"메디컬 체험존 (주사·약물 체험)",category:"체험"},
    {id:"b20",floor:"1층",location:"3-1",club:"언어학 동아리",name:"국어×영어 골든벨 & 일본어 주문 체험",category:"체험"},
    {id:"b21",floor:"1층",location:"3-3",club:"테크놀로지아",name:"길거리 수학 챌린지",category:"체험"},
    {id:"b22",floor:"1층",location:"3-4",club:"C.E.O. · est · 플리스",name:"대천고 사회왕을 찾아라! (사회 골든벨)",category:"체험"},
    {id:"b23",floor:"1층",location:"3-5",club:"헤르메스 (영어토론반)",name:"국제 시사 골든벨",category:"체험"},
    {id:"b24",floor:"1층",location:"3-6",club:"식품영양동아리",name:"오감으로 풀어보는 식품 퀴즈",category:"체험"},
    {id:"b25",floor:"1층",location:"3-7",club:"엔지니어스",name:"방탈출",category:"체험"},
    {id:"b26",floor:"1층",location:"정보교육 1실",club:"퍼셉트론 (AI)",name:"이미지넷 (AI 사진 판별 대회) & 페스티벌 안내 앱",category:"체험"},
    {id:"b27",floor:"1층",location:"정보교육실",club:"IN코딩 동아리",name:"BETA (코딩 게임 전시·체험)",category:"체험"},
    {id:"b28",floor:"1층",location:"미술실",club:"Art Leveling A·B",name:"보고 끌리는 미술",category:"체험"},
    {id:"b29",floor:"1층",location:"음악실",club:"음악감상동아리",name:"SM 엔터 (AI 음악·노래방·노래 퀴즈)",category:"체험"},
    {id:"b30",floor:"1층",location:"방송실",club:"방송부",name:"대고네컷 부스",category:"체험"},
    {id:"b31",floor:"그 외 지역",location:"멀티미디어 1실",club:"STEP (영어회화)",name:"영어 회화 스피킹 챌린지 (원어민 1:1 대화)",category:"체험"},
    {id:"b32",floor:"그 외 지역",location:"멀티미디어 2실",club:"수학 실험 동아리",name:"이스케이프룸",category:"체험"},
    {id:"b33",floor:"그 외 지역",location:"멀티미디어 3실",club:"LOCUS",name:"건축×지리 퀴즈타임",category:"체험"},
    {id:"b34",floor:"그 외 지역",location:"멀티미디어 4실",club:"교봉동 (교내봉사)",name:"분리수거 슈팅 클럽",category:"체험"},
    {id:"b35",floor:"그 외 지역",location:"봉황나래터",club:"탁구사랑반",name:"탁구 단식 경기 대회 (통합학급 연계)",category:"체험"},
    {id:"b36",floor:"그 외 지역",location:"도서관",club:"파피루스 (인문독서토론)",name:"파피루스 토론카페 (꼬치어묵·음료)",category:"먹거리"}
];

// 부스별 개별 비밀번호
const BOOTH_PASSWORDS = {
    b01: "5831",
    b02: "9274",
    b03: "1648",
    b04: "7305",
    b05: "4192",
    b06: "8563",
    b07: "3027",
    b08: "6915",
    b09: "2486",
    b10: "9752",
    b11: "5138",
    b12: "8041",
    b13: "3679",
    b14: "1425",
    b15: "6283",
    b16: "7591",
    b17: "2840",
    b18: "9367",
    b19: "4716",
    b20: "8159",
    b21: "3904",
    b22: "5627",
    b23: "1083",
    b24: "6942",
    b25: "2371",
    b26: "9485",
    b27: "6219",
    b28: "3750",
    b29: "7826",
    b30: "1549",
    b31: "8630",
    b32: "4297",
    b33: "5164",
    b34: "2908",
    b35: "7342",
    b36: "6817"
};

const KEY = "daechon-bigstar-status-v1";

const state = {
    floor: "전체",
    category: "전체",
    crowd: "전체",
    search: "",
    booth: null
};

const $ = s => document.querySelector(s);

const read = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
        return {};
    }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[c]));

// 부스 목록 렌더링
function render() {
    const statuses = read();
    const q = state.search.trim().toLowerCase();

    const list = BOOTHS.filter(b => {
        const floorMatch =
            state.floor === "전체" || b.floor === state.floor;

        const categoryMatch =
            state.category === "전체" || b.category === state.category;

        // 혼잡도 필터
        // 상태가 없는 부스는 여유/보통/혼잡 필터에서 제외
        const crowdMatch =
            state.crowd === "전체" || statuses[b.id] === state.crowd;

        const searchMatch =
            `${b.location} ${b.club} ${b.name} ${b.floor}`
                .toLowerCase()
                .includes(q);

        return floorMatch && categoryMatch && crowdMatch && searchMatch;
    });

    $("#resultCount").textContent = list.length;
    $("#emptyState").hidden = !!list.length;

    $("#boothGrid").innerHTML = list.map(b => {
        const s = statuses[b.id];

        const cls =
            s === "여유" ? "relaxed" :
            s === "보통" ? "normal" :
            s === "혼잡" ? "crowded" :
            "unknown";

        const label = s || "정보 없음";

        return `
            <article class="booth-card">
                <div class="card-meta">
                    <span class="location-tag">
                        ${esc(b.location)} · ${esc(b.floor)}
                    </span>
                    <span class="category-tag">
                        ${esc(b.category)}
                    </span>
                </div>

                <h3>${esc(b.name)}</h3>
                <p class="club-name">${esc(b.club)}</p>

                <div class="card-bottom">
                    <span class="crowd-status">
                        <i class="dot ${cls}"></i>${label}
                    </span>
                    <button class="login-link" data-login="${b.id}">
                        로그인 ↗
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

// 필터 버튼 활성화 표시
function chips(id, value) {
    $(id).querySelectorAll(".chip").forEach(x => {
        x.classList.toggle("active", x.dataset.value === value);
    });
}

// 로그인 모달 닫기
function closeModal() {
    $("#loginModal").hidden = true;
    state.booth = null;
}

// 초기화 및 이벤트 설정
function init() {

    // 위치 필터
    $("#floorFilters").onclick = e => {
        const c = e.target.closest(".chip");
        if (!c) return;

        state.floor = c.dataset.value;
        chips("#floorFilters", state.floor);
        render();
    };

    // 종류 필터
    $("#categoryFilters").onclick = e => {
        const c = e.target.closest(".chip");
        if (!c) return;

        state.category = c.dataset.value;
        chips("#categoryFilters", state.category);
        render();
    };

    // 혼잡도 필터
    $("#crowdFilters").onclick = e => {
        const c = e.target.closest(".chip");
        if (!c) return;

        state.crowd = c.dataset.value;
        chips("#crowdFilters", state.crowd);
        render();
    };

    // 검색
    $("#searchInput").oninput = e => {
        state.search = e.target.value;
        render();
    };

    // 부스별 로그인 버튼
    $("#boothGrid").onclick = e => {
        const b = e.target.closest("[data-login]");
        if (!b) return;

        state.booth = BOOTHS.find(x => x.id === b.dataset.login);

        $("#modalBoothName").textContent =
            `${state.booth.name} · ${state.booth.location}`;

        $("#loginForm").hidden = false;
        $("#statusEditor").hidden = true;
        $("#passwordInput").value = "";
        $("#loginError").textContent = "";
        $("#loginModal").hidden = false;
        $("#passwordInput").focus();
    };

    // 부스별 비밀번호 확인
    $("#loginForm").onsubmit = e => {
        e.preventDefault();

        if ($("#passwordInput").value !== BOOTH_PASSWORDS[state.booth.id]) {
            $("#loginError").textContent =
                "비밀번호가 올바르지 않습니다.";
            return;
        }

        $("#loginForm").hidden = true;
        $("#statusEditor").hidden = false;
    };

    // 혼잡도 변경 및 저장
    $(".status-options").onclick = e => {
        const b = e.target.closest("[data-status]");
        if (!b || !state.booth) return;

        const data = read();
        data[state.booth.id] = b.dataset.status;

        localStorage.setItem(KEY, JSON.stringify(data));

        $("#saveMessage").textContent =
            `혼잡도가 '${b.dataset.status}'(으)로 저장되었습니다.`;

        render();
    };

    // 모달 닫기
    $("#closeModal").onclick = closeModal;

    $("#loginModal").onclick = e => {
        if (e.target === $("#loginModal")) closeModal();
    };

    document.onkeydown = e => {
        if (e.key === "Escape") closeModal();
    };

    // 메인 탭 전환
    document.querySelectorAll(".main-tab").forEach(t => {
        t.onclick = () => {
            const booth = t.dataset.tab === "booths";

            document.querySelectorAll(".main-tab").forEach(x => {
                x.classList.toggle("active", x === t);
            });

            $("#boothsPanel").hidden = !booth;
            $("#talentPanel").hidden = booth;
        };
    });

    // 다크모드
    $("#themeToggle").onclick = () => {
        const d = document.body.classList.toggle("dark");

        $("#themeToggle").textContent = d ? "☼" : "☾";

        localStorage.setItem(
            "daechon-bigstar-theme",
            d ? "dark" : "light"
        );
    };

    // 저장된 다크모드 적용
    if (localStorage.getItem("daechon-bigstar-theme") === "dark") {
        document.body.classList.add("dark");
        $("#themeToggle").textContent = "☀";
    }

    render();
}

document.addEventListener("DOMContentLoaded", init);
