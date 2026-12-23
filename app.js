const SUPABASE_URL = "https://ltpjjqqidhupdqprhbpr.supabase.co";
const SUPABASE_KEY = "sb_publishable_-dJ96TnPhkgbQkhilW1aWQ_mykcINwW";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const BOOTHS = [
{id:"b13",floor:"3층",location:"1-2",club:"화학실험실A팀",name:"나도 화학왕!",categories:["시상", "참가 선물"]}, 
{id:"b01",floor:"3층",location:"1-3",club:"평론이 체질 (영화 평론)",name:"단편 영화 상영회 & 비평문 쓰기",categories:["시상", "참가 선물"]},
{id:"b02",floor:"3층",location:"1-4",club:"융합과학동아리",name:"나만의 공기대포 만들기",categories:["시상"]},
{id:"b03",floor:"3층",location:"1-5",club:"티처스",name:"Future Teachers Take Over the Classroom!",categories:["시상", "참가 선물"]},
{id:"b04",floor:"3층",location:"1-7",club:"STEAM 동아리",name:"제작물 체험 & NFC 키링 만들기",categories:["시상"]},
{id:"b05",floor:"3층",location:"큰별관",club:"체대입시 동아리",name:"3종 체력 기록 경쟁전",categories:["시상"]},
{id:"b06",floor:"3층",location:"큰별관",club:"헬린이 A·B",name:"3대 측정 기록 경쟁전",categories:["시상"]},
{id:"b07",floor:"2층",location:"2-3",club:"교통동아리",name:"항공/철도 체험 여행",categories:["시상"]},
{id:"b08",floor:"2층",location:"2-4",club:"사회문제 탐구 동아리",name:"모의 소규모 대고 카페",categories:["먹거리"]},
{id:"b09",floor:"2층",location:"2-5",club:"D.P.F. (소방경찰)",name:"체력 측정 및 모의 음주 체험",categories:["시상"]},
{id:"b10",floor:"2층",location:"2-6",club:"Econava-A·B",name:"보드게임 카페 & 경제 상식 퀴즈",categories:["시상", "참가 선물"]},
{id:"b11",floor:"2층",location:"2-7",club:"경제탐구동아리",name:"과일 모찌 만들기 체험 부스",categories:["먹거리"]},
{id:"b12",floor:"2층",location:"생명과학실",club:"내 거친 생명과학",name:"멸치의 행복한 크리스마스 (멸치 해부·이석 관찰)",categories:[]},
{id:"b14",floor:"2층",location:"화학실",club:"화학실험B팀",name:"달고나·분자요리 교실",categories:["먹거리", "시상"]},
{id:"b15",floor:"2층",location:"지구과학실",club:"천체물리동아리",name:"1년 활동 실적 전시회",categories:[]},
{id:"b16",floor:"2층",location:"물리실",club:"물리탐구동아리",name:"너, 바람맞은거야. & 트위스터",categories:["참가 선물"]},
{id:"b17",floor:"2층",location:"물리실",club:"물리아카이브",name:"열역학 음식 만들기 · 달콤반짝 디저트 가게",categories:["먹거리"]},
{id:"b18",floor:"2층",location:"물리실 홈베이스 (생물실 앞)",club:"Technium",name:"1등 사격왕 (과녁 맞추기)",categories:["시상"]},
{id:"b19",floor:"2층",location:"2층 홈베이스",club:"보동이 (보건동아리)",name:"메디컬 체험존 (주사·약물 체험)",categories:["시상", "참가 선물"]},
{id:"b20",floor:"1층",location:"3-1",club:"언어학 동아리",name:"국어×영어 골든벨 & 일본어 주문 체험",categories:["먹거리", "시상"]},
{id:"b21",floor:"1층",location:"3-3",club:"테크놀로지아",name:"길거리 수학 챌린지",categories:["시상"]},
{id:"b22",floor:"1층",location:"3-4",club:"C.E.O. · est · 플리스",name:"대천고 사회왕을 찾아라! (사회 골든벨)",categories:["시상", "참가 선물"]},
{id:"b23",floor:"1층",location:"3-5",club:"헤르메스 (영어토론반)",name:"국제 시사 골든벨",categories:["시상"]},
{id:"b24",floor:"1층",location:"3-6",club:"식품영양동아리",name:"오감으로 풀어보는 식품 퀴즈",categories:["먹거리", "시상"]},
{id:"b25",floor:"1층",location:"3-7",club:"엔지니어스",name:"방탈출",categories:["시상", "참가 선물"]},
{id:"b26",floor:"1층",location:"정보교육 1실",club:"퍼셉트론 (AI)",name:"이미지넷 (AI 사진 판별 대회) & 페스티벌 안내 앱",categories:["시상", "참가 선물"]},
{id:"b27",floor:"1층",location:"정보교육실",club:"IN코딩 동아리",name:"BETA (코딩 게임 전시·체험)",categories:["시상", "참가 선물"]},
{id:"b28",floor:"1층",location:"미술실",club:"Art Leveling A·B",name:"보고 끌리는 미술",categories:["참가 선물"]},
{id:"b29",floor:"1층",location:"음악실",club:"음악감상동아리",name:"SM 엔터 (AI 음악·노래방·노래 퀴즈)",categories:["시상", "참가 선물"]},
{id:"b30",floor:"1층",location:"방송실",club:"방송부",name:"대고네컷 부스",categories:[]},
{id:"b31",floor:"그 외 지역",location:"멀티미디어 1실",club:"STEP (영어회화)",name:"영어 회화 스피킹 챌린지 (원어민 1:1 대화)",categories:["시상", "참가 선물"]},
{id:"b32",floor:"그 외 지역",location:"멀티미디어 2실",club:"수학 실험 동아리",name:"이스케이프룸",categories:["시상", "참가 선물"]},
{id:"b33",floor:"그 외 지역",location:"멀티미디어 3실",club:"LOCUS",name:"건축×지리 퀴즈타임",categories:["시상"]},
{id:"b34",floor:"그 외 지역",location:"멀티미디어 4실",club:"교봉동 (교내봉사)",name:"분리수거 슈팅 클럽",categories:["먹거리", "시상"]},
{id:"b35",floor:"그 외 지역",location:"봉황나래터",club:"탁구사랑반",name:"탁구 단식 경기 대회 (통합학급 연계)",categories:["시상"]},
{id:"b36",floor:"그 외 지역",location:"도서관",club:"파피루스 (인문독서토론)",name:"파피루스 토론카페 (꼬치어묵·음료)",categories:["먹거리", "시상", "참가 선물"]}
];

const state = {
    floor: "전체",
    categories: [],
    crowd: "전체",
    search: "",
    booth: null,
    password: "",
    statuses: {},
    updatedAt: {},

    currentPerformance: null,
    performanceAdminPassword: "",
    performanceAdminLoggedIn: false,

    // 공지 관리자 상태
    noticeAdminPassword: "",
    noticeAdminLoggedIn: false,
    notices: [],
    editingNoticeId: null,

    // 새 공지 알림 상태
    noticeLastSeen: localStorage.getItem("festivalNoticeLastSeen") || "",
    noticeHasUnread: false
};

const $ = selector => document.querySelector(selector);

const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[char]));

/* ==========================================
   부스 현황
========================================== */

function render() {
    const statuses = state.statuses;
    const query = state.search.trim().toLowerCase();

    const list = BOOTHS.filter(booth => {
        const floorMatch =
            state.floor === "전체" || booth.floor === state.floor;

        const categoryMatch =
            state.categories.length === 0 ||
            state.categories.every(category =>
                booth.categories.includes(category)
            );

        const crowdMatch =
            state.crowd === "전체" ||
            statuses[booth.id] === state.crowd;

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
        const updatedAt = state.updatedAt[booth.id];

        const updatedText = updatedAt
            ? new Date(updatedAt).toLocaleString("ko-KR", {
                timeZone: "Asia/Seoul",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            })
            : "기록 없음";

        const cls =
            status === "여유" ? "relaxed" :
            status === "보통" ? "normal" :
            status === "혼잡" ? "crowded" : "unknown";

        return `
            <article class="booth-card">
                <div class="card-meta">
                    <span class="location-tag">
                        ${esc(booth.location)} · ${esc(booth.floor)}
                    </span>

                    <span class="category-tags">
                        ${booth.categories.map(category =>
                            `<span class="category-tag">${esc(category)}</span>`
                        ).join("")}
                    </span>
                </div>

                <h3>${esc(booth.name)}</h3>
                <p class="club-name">${esc(booth.club)}</p>

                <div class="card-bottom">
                    <div class="status-info">
                        <span class="crowd-status">
                            <i class="dot ${cls}"></i>
                            ${esc(status || "정보 없음")}
                        </span>

                        <span class="updated-time">
                            ${esc(updatedText)}
                        </span>
                    </div>

                    <button class="login-link" data-login="${booth.id}">
                        로그인 ↗
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

function chips(selector, value) {
    $(selector).querySelectorAll(".chip").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.value === value
        );
    });
}

function updateCategoryChips() {
    $("#categoryFilters").querySelectorAll(".chip").forEach(button => {
        const value = button.dataset.value;

        const isActive = value === "전체"
            ? state.categories.length === 0
            : state.categories.includes(value);

        button.classList.toggle("active", isActive);
    });
}

async function loadStatuses() {
    const { data, error } = await supabaseClient
        .from("booth_status")
        .select("booth_id,status,updated_at");

    if (error) {
        console.error("혼잡도 불러오기 실패:", error);
        $("#boothGrid").innerHTML =
            '<p class="status-note">혼잡도 정보를 불러오지 못했습니다. 새로고침해 주세요.</p>';
        return;
    }

    const statuses = {};
    const updatedAt = {};

    data.forEach(row => {
        if (row.status) statuses[row.booth_id] = row.status;
        if (row.updated_at) updatedAt[row.booth_id] = row.updated_at;
    });

    state.statuses = statuses;
    state.updatedAt = updatedAt;

    render();
}

function subscribeRealtime() {
    supabaseClient
        .channel("booth-status-realtime")
        .on("postgres_changes", {
            event: "*",
            schema: "public",
            table: "booth_status"
        }, payload => {
            const row = payload.new;

            if (!row || !row.booth_id) return;

            if (row.updated_at) {
                state.updatedAt[row.booth_id] = row.updated_at;
            }

            if (row.status) {
                state.statuses[row.booth_id] = row.status;
            } else {
                delete state.statuses[row.booth_id];
            }

            render();
        })
        .subscribe();
}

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

/* ==========================================
   장기자랑 관리자
========================================== */

function renderPerformanceState() {
    document.body.classList.toggle(
        "performance-admin-mode",
        state.performanceAdminLoggedIn
    );

    document.querySelectorAll("[data-performance]").forEach(item => {
        const number = Number(item.dataset.performance);

        item.classList.remove(
            "is-current-performance",
            "is-next-performance"
        );

        const oldLabel = item.querySelector(".performance-state-label");
        if (oldLabel) oldLabel.remove();

        let label = "";

        if (
            state.currentPerformance !== null &&
            number === state.currentPerformance
        ) {
            item.classList.add("is-current-performance");
            label = "현재 진행 중";

        } else if (
            state.currentPerformance !== null &&
            number === state.currentPerformance + 1
        ) {
            item.classList.add("is-next-performance");
            label = "다음 공연";
        }

        if (label) {
            const badge = document.createElement("span");
            badge.className = "performance-state-label";
            badge.textContent = label;
            item.appendChild(badge);
        }
    });

    const adminButton = $("#performanceAdminButton");

    if (adminButton) {
        adminButton.textContent = state.performanceAdminLoggedIn
            ? "장기자랑 관리자 로그아웃"
            : "장기자랑 관리자 로그인";

        adminButton.classList.toggle(
            "is-logged-in",
            state.performanceAdminLoggedIn
        );
    }
}

async function loadPerformanceState() {
    const { data, error } = await supabaseClient
        .from("performance_state")
        .select("current_performance")
        .eq("id", 1)
        .single();

    if (error) {
        console.error("장기자랑 진행 상태 불러오기 실패:", error);
        return;
    }

    state.currentPerformance = data.current_performance;
    renderPerformanceState();
}

function subscribePerformanceRealtime() {
    supabaseClient
        .channel("performance-state-realtime")
        .on("postgres_changes", {
            event: "*",
            schema: "public",
            table: "performance_state",
            filter: "id=eq.1"
        }, payload => {
            const row = payload.new;
            if (!row) return;

            state.currentPerformance =
                row.current_performance ?? null;

            renderPerformanceState();
        })
        .subscribe(status => {
            console.log("Performance Realtime:", status);
        });
}

function closePerformanceAdminModal() {
    $("#performanceAdminModal").hidden = true;
    $("#performanceAdminPassword").value = "";
    $("#performanceAdminError").textContent = "";
}

function logoutPerformanceAdmin() {
    state.performanceAdminLoggedIn = false;
    state.performanceAdminPassword = "";

    renderPerformanceState();
}

async function loginPerformanceAdmin(password) {
    const button = $("#performanceAdminForm")
        .querySelector("button[type='submit']");

    button.disabled = true;
    button.textContent = "확인 중...";
    $("#performanceAdminError").textContent = "";

    try {
        const { data, error } = await supabaseClient.functions.invoke(
            "update-performance",
            {
                body: {
                    password,
                    performanceNumber: state.currentPerformance
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error(data?.message || "관리자 인증 실패");
        }

        state.performanceAdminPassword = password;
        state.performanceAdminLoggedIn = true;

        closePerformanceAdminModal();
        renderPerformanceState();

    } catch (error) {
        console.error("관리자 로그인 오류:", error);

        $("#performanceAdminError").textContent =
            "비밀번호가 올바르지 않거나 서버 연결에 실패했습니다.";

    } finally {
        button.disabled = false;
        button.textContent = "관리자 로그인";
    }
}

async function setCurrentPerformance(performanceNumber, item) {
    if (
        !state.performanceAdminLoggedIn ||
        !state.performanceAdminPassword
    ) return;

    const nextValue =
        state.currentPerformance === performanceNumber
            ? null
            : performanceNumber;

    if (item) item.classList.add("is-saving-performance");

    try {
        const { data, error } = await supabaseClient.functions.invoke(
            "update-performance",
            {
                body: {
                    password: state.performanceAdminPassword,
                    performanceNumber: nextValue
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error(data?.message || "공연 상태 저장 실패");
        }

        state.currentPerformance = nextValue;
        renderPerformanceState();

    } catch (error) {
        console.error("공연 상태 변경 오류:", error);

        alert(
            "공연 진행 상태를 저장하지 못했습니다. 연결 상태를 확인해 주세요."
        );

    } finally {
        if (item) item.classList.remove("is-saving-performance");
    }
}

/* ==========================================
   공지 관리자
========================================== */

function closeNoticeAdminModal() {
    $("#noticeAdminModal").hidden = true;
    $("#noticeAdminPassword").value = "";
    $("#noticeAdminError").textContent = "";
}

function renderNoticeAdminButton() {
    const button = $("#noticeAdminButton");

    if (!button) return;

    button.textContent = state.noticeAdminLoggedIn
        ? "공지 관리자 로그아웃"
        : "공지 관리자 로그인";

    button.classList.toggle(
        "is-logged-in",
        state.noticeAdminLoggedIn
    );

    document.body.classList.toggle(
        "notice-admin-mode",
        state.noticeAdminLoggedIn
    );
}

async function loginNoticeAdmin(password) {
    const button = $("#noticeAdminForm")
        .querySelector("button[type='submit']");

    button.disabled = true;
    button.textContent = "인증 중...";

    $("#noticeAdminError").textContent = "";

    try {
        const { data, error } = await supabaseClient.functions.invoke(
            "manage-notices",
            {
                body: {
                    action: "verify",
                    password
                }
            }
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error("관리자 인증 실패");
        }

        state.noticeAdminPassword = password;
        state.noticeAdminLoggedIn = true;

        closeNoticeAdminModal();
        renderNoticeAdminButton();
        renderNoticeManagement();

    } catch (error) {
        console.error("공지 관리자 로그인 오류:", error);

        $("#noticeAdminError").textContent =
            "비밀번호가 올바르지 않거나 서버 연결에 실패했습니다.";

    } finally {
        button.disabled = false;
        button.textContent = "공지 관리자 로그인";
    }
}

function logoutNoticeAdmin() {
    state.noticeAdminLoggedIn = false;
    state.noticeAdminPassword = "";
    state.editingNoticeId = null;

    renderNoticeAdminButton();
    renderNoticeManagement();
}

async function callNoticeFunction(action, extra = {}) {
    if (!state.noticeAdminLoggedIn || !state.noticeAdminPassword) {
        throw new Error("공지 관리자 로그인이 필요합니다.");
    }

    const { data, error } = await supabaseClient.functions.invoke(
        "manage-notices",
        {
            body: {
                action,
                password: state.noticeAdminPassword,
                ...extra
            }
        }
    );

    if (error) throw error;

    if (!data || data.success !== true) {
        throw new Error(
            data?.message || "공지 처리에 실패했습니다."
        );
    }

    return data;
}

/* ==========================================
   새 공지 알림
========================================== */

/* 새 공지 알림 표시 여부 갱신 */
function updateNoticeAlert() {
    const dot = $("#noticeAlertDot");

    if (!dot) return;

    const latestNotice = state.notices[0];

    if (!latestNotice) {
        state.noticeHasUnread = false;
        dot.classList.remove("is-visible");
        return;
    }

    const latestTime = new Date(latestNotice.created_at).getTime();

    const lastSeenTime = state.noticeLastSeen
        ? new Date(state.noticeLastSeen).getTime()
        : 0;

    state.noticeHasUnread =
        Number.isFinite(latestTime) &&
        latestTime > lastSeenTime;

    dot.classList.toggle(
        "is-visible",
        state.noticeHasUnread
    );
}

/* 공지 탭을 열었을 때 읽음 처리 */
function markNoticesAsSeen() {
    const latestNotice = state.notices[0];

    if (!latestNotice) {
        state.noticeHasUnread = false;
        updateNoticeAlert();
        return;
    }

    state.noticeLastSeen = latestNotice.created_at;

    localStorage.setItem(
        "festivalNoticeLastSeen",
        latestNotice.created_at
    );

    state.noticeHasUnread = false;

    updateNoticeAlert();
}

/* 새 공지 등록·수정·삭제 실시간 감지 */
function subscribeNoticeRealtime() {
    supabaseClient
        .channel("festival-notices-realtime")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "festival_notices"
            },
            async () => {
                await loadNotices();
            }
        )
        .subscribe(status => {
            console.log("Notice Realtime:", status);
        });
}

/* 새 공지 불러오기 */
async function loadNotices() {
    const { data, error } = await supabaseClient
        .from("festival_notices")
        .select("id,title,content,created_at,updated_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("공지 불러오기 실패:", error);

        const message = $("#noticeLoadError");

        if (message) {
            message.textContent =
                "새 공지를 불러오지 못했습니다. 새로고침해 주세요.";
        }

        return;
    }

    state.notices = data || [];
    renderNoticeManagement();

    updateNoticeAlert();

    /* 공지 탭을 열어둔 상태라면 새 공지를 자동으로 읽음 처리 */
    if (!$("#noticePanel").hidden) {
        markNoticesAsSeen();
    }
}

/* 새 공지 카드 HTML */
function createNoticeCard(notice, index) {
    const adminControls = state.noticeAdminLoggedIn
        ? `
            <div class="notice-admin-actions">
                <button
                    type="button"
                    class="notice-edit-button"
                    data-notice-edit="${esc(notice.id)}"
                >수정</button>

                <button
                    type="button"
                    class="notice-delete-button"
                    data-notice-delete="${esc(notice.id)}"
                >삭제</button>
            </div>
        `
        : "";

    return `
        <article class="notice-card notice-card-dynamic">

            <div class="notice-card-top">
                <span class="notice-category">
                    FESTIVAL NOTICE
                </span>

                <span class="notice-number">
                    NEW NOTICE ${String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <h3>${esc(notice.title)}</h3>

            <p class="notice-description notice-dynamic-content">${esc(notice.content)}</p>

            <div class="notice-dynamic-date">
                작성일 ${esc(new Date(notice.created_at).toLocaleString("ko-KR", {
                    timeZone: "Asia/Seoul",
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }))}
            </div>

            ${adminControls}

        </article>
    `;
}

/* 공지 작성 폼 및 목록 표시 */
function renderNoticeManagement() {
    const noticeList = $("#noticeList");

    if (!noticeList) return;

    // 관리자 작성 공지 카드만 새로 렌더링
    const oldDynamic = noticeList.querySelectorAll(
        ".notice-card-dynamic"
    );

    oldDynamic.forEach(card => card.remove());

    // 기존 공지 2개 앞에 새 공지 삽입
    const dynamicHTML = state.notices
        .map((notice, index) => createNoticeCard(notice, index))
        .join("");

    noticeList.insertAdjacentHTML("afterbegin", dynamicHTML);

    // 관리자 전용 작성 영역
    let adminArea = $("#noticeAdminArea");

    if (!state.noticeAdminLoggedIn) {
        if (adminArea) adminArea.remove();
        return;
    }

    if (!adminArea) {
        adminArea = document.createElement("section");
        adminArea.id = "noticeAdminArea";
        adminArea.className = "notice-admin-area";

        noticeList.parentNode.insertBefore(adminArea, noticeList);
    }

    const remaining = Math.max(0, 5 - state.notices.length);
    const editingNotice = state.notices.find(
        notice => notice.id === state.editingNoticeId
    );

    adminArea.innerHTML = `
        <div class="notice-admin-heading">
            <div>
                <span class="eyebrow">NOTICE MANAGEMENT</span>
                <h3>공지 관리</h3>
            </div>

            <span class="notice-limit">
                등록 가능 ${remaining} / 5개
            </span>
        </div>

        <form id="noticeWriteForm" class="notice-write-form">

            <label for="noticeTitleInput">공지 제목</label>

            <input
                id="noticeTitleInput"
                type="text"
                maxlength="100"
                placeholder="공지 제목을 입력하세요."
                value="${editingNotice ? esc(editingNotice.title) : ""}"
                required
            >

            <label for="noticeContentInput">공지 내용</label>

            <textarea
                id="noticeContentInput"
                maxlength="3000"
                rows="5"
                placeholder="공지 내용을 입력하세요."
                required
            >${editingNotice ? esc(editingNotice.content) : ""}</textarea>

            <div class="notice-write-footer">
                <span class="notice-write-count">
                    제목 최대 100자 · 내용 최대 3000자
                </span>

                <div class="notice-write-buttons">
                    ${
                        editingNotice
                            ? `
                                <button
                                    type="button"
                                    id="cancelNoticeEdit"
                                    class="notice-cancel-button"
                                >수정 취소</button>

                                <button
                                    type="submit"
                                    class="notice-submit-button"
                                >수정 완료</button>
                            `
                            : `
                                <button
                                    type="submit"
                                    class="notice-submit-button"
                                    ${remaining === 0 ? "disabled" : ""}
                                >공지 등록</button>
                            `
                    }
                </div>
            </div>

            <p id="noticeWriteMessage" class="notice-write-message"></p>

        </form>
    `;

    if (editingNotice) {
        $("#noticeTitleInput").focus();
    }
}

/* 공지 등록 또는 수정 */
async function submitNotice(event) {
    event.preventDefault();

    if (!state.noticeAdminLoggedIn) return;

    const title = $("#noticeTitleInput").value.trim();
    const content = $("#noticeContentInput").value.trim();
    const message = $("#noticeWriteMessage");
    const submitButton = $("#noticeWriteForm")
        .querySelector("button[type='submit']");

    if (!title || !content) {
        message.textContent = "제목과 내용을 모두 입력해 주세요.";
        return;
    }

    if (title.length > 100 || content.length > 3000) {
        message.textContent = "입력 가능한 글자 수를 확인해 주세요.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "저장 중...";

    try {
        if (state.editingNoticeId) {
            await callNoticeFunction("update", {
                id: state.editingNoticeId,
                title,
                content
            });

            state.editingNoticeId = null;

            alert("공지가 수정되었습니다.");

        } else {
            await callNoticeFunction("create", {
                title,
                content
            });

            alert("새 공지가 등록되었습니다.");
        }

        await loadNotices();

    } catch (error) {
        console.error("공지 저장 오류:", error);

        message.textContent =
            error.message || "공지 저장에 실패했습니다.";

        submitButton.disabled = false;
        submitButton.textContent =
            state.editingNoticeId ? "수정 완료" : "공지 등록";
    }
}

/* 공지 수정 시작 */
function editNotice(id) {
    if (!state.noticeAdminLoggedIn) return;

    const notice = state.notices.find(
        item => item.id === id
    );

    if (!notice) return;

    state.editingNoticeId = id;

    renderNoticeManagement();

    $("#noticeAdminArea").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* 공지 삭제 */
async function deleteNotice(id) {
    if (!state.noticeAdminLoggedIn) return;

    const notice = state.notices.find(
        item => item.id === id
    );

    if (!notice) return;

    const confirmed = confirm(
        `"${notice.title}" 공지를 삭제하시겠습니까?`
    );

    if (!confirmed) return;

    try {
        await callNoticeFunction("delete", { id });

        if (state.editingNoticeId === id) {
            state.editingNoticeId = null;
        }

        await loadNotices();

        alert("공지가 삭제되었습니다.");

    } catch (error) {
        console.error("공지 삭제 오류:", error);

        alert(
            error.message || "공지 삭제에 실패했습니다."
        );
    }
}

/* ==========================================
   초기화
========================================== */

async function init() {

    /* 층수 필터 */
    $("#floorFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        state.floor = button.dataset.value;

        chips("#floorFilters", state.floor);
        render();
    };

    /* 카테고리 다중 선택 */
    $("#categoryFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        const value = button.dataset.value;

        if (value === "전체") {
            state.categories = [];

        } else if (state.categories.includes(value)) {
            state.categories = state.categories.filter(
                category => category !== value
            );

        } else {
            state.categories.push(value);
        }

        updateCategoryChips();
        render();
    };

    /* 혼잡도 필터 */
    $("#crowdFilters").onclick = event => {
        const button = event.target.closest(".chip");
        if (!button) return;

        state.crowd = button.dataset.value;

        chips("#crowdFilters", state.crowd);
        render();
    };

    /* 검색 */
    $("#searchInput").oninput = event => {
        state.search = event.target.value;
        render();
    };

    /* 부스 로그인 */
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

    /* 부스 비밀번호 확인 */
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

    /* 혼잡도 변경 */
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

    /* 메인 탭 */
    document.querySelectorAll(".main-tab").forEach(tab => {
        tab.onclick = () => {
            const selectedTab = tab.dataset.tab;

            document.querySelectorAll(".main-tab").forEach(item => {
                item.classList.toggle("active", item === tab);
            });

            $("#boothsPanel").hidden = selectedTab !== "booths";
            $("#talentPanel").hidden = selectedTab !== "talent";
            $("#noticePanel").hidden = selectedTab !== "notice";

            /* 전체 공지 탭을 열면 읽음 처리 */
            if (selectedTab === "notice") {
                markNoticesAsSeen();
            }
        };
    });

    /* 다크모드 */
    $("#themeToggle").onclick = () => {
        const dark = document.body.classList.toggle("dark");

        $("#themeToggle").textContent = dark ? "☼" : "☾";

        localStorage.setItem(
            "daechon-bigstar-theme",
            dark ? "dark" : "light"
        );
    };

    if (
        localStorage.getItem("daechon-bigstar-theme") === "dark"
    ) {
        document.body.classList.add("dark");
        $("#themeToggle").textContent = "☀";
    }

    /* 장기자랑 관리자 버튼 */
    $("#performanceAdminButton").onclick = () => {
        if (state.performanceAdminLoggedIn) {
            logoutPerformanceAdmin();
            return;
        }

        $("#performanceAdminModal").hidden = false;
        $("#performanceAdminPassword").value = "";
        $("#performanceAdminError").textContent = "";

        $("#performanceAdminPassword").focus();
    };

    $("#closePerformanceAdminModal").onclick =
        closePerformanceAdminModal;

    $("#performanceAdminModal").onclick = event => {
        if (event.target === $("#performanceAdminModal")) {
            closePerformanceAdminModal();
        }
    };

    $("#performanceAdminForm").onsubmit = async event => {
        event.preventDefault();

        await loginPerformanceAdmin(
            $("#performanceAdminPassword").value
        );
    };

    /* 장기자랑 공연 선택 */
    $("#talentPanel").onclick = event => {
        const item = event.target.closest("[data-performance]");

        if (!item || !state.performanceAdminLoggedIn) return;

        setCurrentPerformance(
            Number(item.dataset.performance),
            item
        );
    };

    /* ======================================
       공지 관리자 로그인 및 로그아웃
    ====================================== */

    $("#noticeAdminButton").onclick = () => {
        if (state.noticeAdminLoggedIn) {
            const confirmed = confirm(
                "공지 관리자에서 로그아웃하시겠습니까?"
            );

            if (confirmed) {
                logoutNoticeAdmin();
            }

            return;
        }

        $("#noticeAdminModal").hidden = false;
        $("#noticeAdminPassword").value = "";
        $("#noticeAdminError").textContent = "";

        $("#noticeAdminPassword").focus();
    };

    $("#closeNoticeAdminModal").onclick =
        closeNoticeAdminModal;

    $("#noticeAdminModal").onclick = event => {
        if (event.target === $("#noticeAdminModal")) {
            closeNoticeAdminModal();
        }
    };

    $("#noticeAdminForm").onsubmit = async event => {
        event.preventDefault();

        await loginNoticeAdmin(
            $("#noticeAdminPassword").value
        );
    };

    /* 공지 작성 폼 */
    $("#noticePanel").addEventListener("submit", event => {
        if (event.target.id !== "noticeWriteForm") return;

        submitNotice(event);
    });

    /* 공지 수정·삭제·수정 취소 */
    $("#noticePanel").addEventListener("click", event => {
        const editButton = event.target.closest(
            "[data-notice-edit]"
        );

        if (editButton) {
            editNotice(editButton.dataset.noticeEdit);
            return;
        }

        const deleteButton = event.target.closest(
            "[data-notice-delete]"
        );

        if (deleteButton) {
            deleteNotice(deleteButton.dataset.noticeDelete);
            return;
        }

        if (event.target.closest("#cancelNoticeEdit")) {
            state.editingNoticeId = null;
            renderNoticeManagement();
        }
    });

    /* ESC로 모달 닫기 */
    document.onkeydown = event => {
        if (event.key === "Escape") {
            closeModal();
            closePerformanceAdminModal();
            closeNoticeAdminModal();
        }
    };

    /* 최초 화면 렌더링 */
    render();
    updateCategoryChips();

    renderPerformanceState();
    renderNoticeAdminButton();
    renderNoticeManagement();

    /* 서버 데이터 불러오기 */
    await loadStatuses();
    subscribeRealtime();

    await loadPerformanceState();
    subscribePerformanceRealtime();

    /* 공지 실시간 구독 후 최초 데이터 불러오기 */
    subscribeNoticeRealtime();
    await loadNotices();
}

document.addEventListener("DOMContentLoaded", init);
