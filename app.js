
/* ==========================================
   제26회 대천고 큰별제
   Supabase 실시간 혼잡도 시스템
========================================== */

// 1. Supabase 연결 정보
const SUPABASE_URL = "https://ltpjjqqidhupdqprhbpr.supabase.co";
const SUPABASE_KEY = "sb_publishable_-dJ96TnPhkgbQkhilW1aWQ_mykcINwW";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// 2. 부스 데이터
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

// 3. 화면 상태
const state = {
    floor: "전체",
    category: "전체",
    crowd: "전체",
    search: "",
    booth: null,
    password: "",
    statuses: {},
    updatedAt: {}
};

const $ = selector => document.querySelector(selector);

// 4. HTML 이스케이프
const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[char]));

// 5. 업데이트 시간 한국 시간 변환
function formatUpdatedAt(value) {
    if (!value) return "기록 없음";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "기록 없음";
    }

    return date.toLocaleString("ko-KR", {
        timeZone: "Asia/Seoul",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
}

// 6. 부스 목록 렌더링
function render() {
    const statuses = state.statuses;
    const query = state.search.trim().toLowerCase();

    const list = BOOTHS.filter(booth => {
        const floorMatch =
            state.floor === "전체" || booth.floor === state.floor;

        const categoryMatch =
            state.category === "전체" || booth.category === state.category;

        const crowdMatch =
            state.crowd === "전체" || statuses[booth.id] === state.crowd;

        const searchMatch =
            `${booth.location} ${booth.club} ${booth.name} ${booth.floor}`
                .toLowerCase()
                .includes(query);

        return floorMatch && categoryMatch && crowdMatch && searchMatch;
    });

    $("#resultCount").textContent = list.length;
    $("#emptyState").hidden = !!list.length;

    $("#boothGrid").innerHTML = list.map(booth => {
        const status = statuses[booth.id];
        const updatedText = formatUpdatedAt(state.updatedAt[booth.id]);

        const cls =
            status === "여유" ? "relaxed" :
            status === "보통" ? "normal" :
            status === "혼잡" ? "crowded" :
            "unknown";

        return `
            <article class="booth-card">
                <div class="card-meta">
                    <span class="location-tag">
                        ${esc(booth.location)} · ${esc(booth.floor)}
                    </span>
                    <span class="category-tag">
                        ${esc(booth.category)}
                    </span>
                </div>

                <h3>${esc(booth.name)}</h3>

                <p class="club-name">${esc(booth.club)}</p>

                <p class="updated-time">
                    <span>마지막 업데이트</span>
                    <span>${esc(updatedText)}</span>
                </p>

                <div class="card-bottom">
                    <span class="crowd-status">
                        <i class="dot ${cls}"></i>
                        ${esc(status || "정보 없음")}
                    </span>

                    <button class="login-link" data-login="${booth.id}">
                        로그인 ↗
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

// 7. 필터 활성화
function chips(selector, value) {
    $(selector).querySelectorAll(".chip").forEach(button => {
        button.classList.toggle("active", button.dataset.value === value);
    });
}

// 8. 서버에서 혼잡도 및 업데이트 시간 불러오기
async function loadStatuses() {
    const { data, error } = await supabaseClient
        .from("booth_status")
        .select("booth_id, status, updated_at");

    if (error) {
        console.error("혼잡도 불러오기 실패:", error);

        $("#boothGrid").innerHTML =
            '<p class="status-note">혼잡도 정보를 불러오지 못했습니다. 새로고침해 주세요.</p>';

        return;
    }

    const statuses = {};
    const updatedAt = {};

    data.forEach(row => {
        if (row.status) {
            statuses[row.booth_id] = row.status;
        }

        if (row.updated_at) {
            updatedAt[row.booth_id] = row.updated_at;
        }
    });

    state.statuses = statuses;
    state.updatedAt = updatedAt;

    render();
}

// 9. 실시간 구독
function subscribeRealtime() {
    supabaseClient
        .channel("booth-status-realtime")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "booth_status"
            },
            payload => {
                const row = payload.new;

                if (row && row.booth_id) {
                    if (row.updated_at) {
                        state.updatedAt[row.booth_id] = row.updated_at;
                    }

                    if (row.status) {
                        state.statuses[row.booth_id] = row.status;
                    } else {
                        delete state.statuses[row.booth_id];
                    }

                    render();
                }
            }
        )
        .subscribe(status => {
            console.log("Supabase Realtime:", status);
        });
}

// 10. 모달 닫기
function closeModal() {
    $("#loginModal").hidden = true;
    $("#loginForm").hidden = false;
    $("#statusEditor").hidden = true;
    $("#passwordInput").value = "";
    $("#loginError").textContent = "";
    $("#saveMessage").textContent = "";

    state.booth = null;
    state.password = "";
}

// 11. 혼잡도 서버 저장
async function updateStatus(status, button) {
    if (!state.booth || !state.password) return;

    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "저장 중...";
    $("#saveMessage").textContent = "서버에 저장하고 있습니다.";

    try {
        const { data, error } = await supabaseClient.functions.invoke(
            "update-booth-status",
            {
                body: {
                    boothId: state.booth.id,
                    password: state.password,
                    status
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error("서버 저장 확인 실패");
        }

        state.statuses[state.booth.id] = status;

        // 서버에서 수정한 시각을 화면에도 즉시 반영
        // 이후 Realtime 이벤트가 실제 DB 시간을 전달함
        state.updatedAt[state.booth.id] = new Date().toISOString();

        render();

        $("#saveMessage").textContent =
            `혼잡도가 '${status}'(으)로 저장되었습니다.`;

        state.password = "";

        $("#loginForm").hidden = false;
        $("#statusEditor").hidden = true;
        $("#passwordInput").value = "";
        $("#loginError").textContent =
            "저장 완료! 다시 변경하려면 비밀번호를 입력하세요.";

    } catch (error) {
        console.error("혼잡도 저장 오류:", error);

        $("#saveMessage").textContent =
            "저장 실패: 비밀번호 또는 서버 연결을 확인해 주세요.";

        $("#loginForm").hidden = false;
        $("#statusEditor").hidden = true;
        $("#passwordInput").value = "";
        $("#passwordInput").focus();

        state.password = "";

    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
}

// 12. 초기화
async function init() {
    $("#floorFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        state.floor = button.dataset.value;
        chips("#floorFilters", state.floor);
        render();
    };

    $("#categoryFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        state.category = button.dataset.value;
        chips("#categoryFilters", state.category);
        render();
    };

    $("#crowdFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        state.crowd = button.dataset.value;
        chips("#crowdFilters", state.crowd);
        render();
    };

    $("#searchInput").oninput = event => {
        state.search = event.target.value;
        render();
    };

    $("#boothGrid").onclick = event => {
        const button = event.target.closest("[data-login]");
        if (!button) return;

        state.booth = BOOTHS.find(
            booth => booth.id === button.dataset.login
        );

        $("#modalBoothName").textContent =
            `${state.booth.name} · ${state.booth.location}`;

        $("#loginForm").hidden = false;
        $("#statusEditor").hidden = true;
        $("#passwordInput").value = "";
        $("#loginError").textContent = "";
        $("#saveMessage").textContent = "";
        $("#loginModal").hidden = false;
        $("#passwordInput").focus();
    };

    $("#loginForm").onsubmit = event => {
        event.preventDefault();

        const password = $("#passwordInput").value;

        if (!/^\d{4}$/.test(password)) {
            $("#loginError").textContent =
                "비밀번호는 숫자 4자리로 입력해 주세요.";

            return;
        }

        state.password = password;

        $("#loginForm").hidden = true;
        $("#statusEditor").hidden = false;

        $("#saveMessage").textContent =
            "혼잡도를 선택하면 서버에서 비밀번호를 확인합니다.";
    };

    $(".status-options").onclick = event => {
        const button = event.target.closest("[data-status]");

        if (!button || !state.booth) return;

        updateStatus(button.dataset.status, button);
    };

    $("#closeModal").onclick = closeModal;

    $("#loginModal").onclick = event => {
        if (event.target === $("#loginModal")) {
            closeModal();
        }
    };

    document.onkeydown = event => {
        if (event.key === "Escape") {
            closeModal();
        }
    };

    document.querySelectorAll(".main-tab").forEach(tab => {
        tab.onclick = () => {
            const boothTab = tab.dataset.tab === "booths";

            document.querySelectorAll(".main-tab").forEach(item => {
                item.classList.toggle("active", item === tab);
            });

            $("#boothsPanel").hidden = !boothTab;
            $("#talentPanel").hidden = boothTab;
        };
    });

    $("#themeToggle").onclick = () => {
        const dark = document.body.classList.toggle("dark");

        $("#themeToggle").textContent = dark ? "☼" : "☾";

        localStorage.setItem(
            "daechon-bigstar-theme",
            dark ? "dark" : "light"
        );
    };

    if (localStorage.getItem("daechon-bigstar-theme") === "dark") {
        document.body.classList.add("dark");
        $("#themeToggle").textContent = "☀";
    }

    render();

    await loadStatuses();

    subscribeRealtime();
}

// 13. 페이지 시작
document.addEventListener("DOMContentLoaded", init);
