/*
  ============ 과학T의 오락실 · 게임 목록 ============
  새 게임을 만들면 아래 GAMES 목록에 { ... } 한 덩어리를 추가하면 끝!
  (어디에 넣어도 괜찮아요. 화면에는 date가 최신인 게임부터 나와요.)

  {
    id:    "영어 소문자·숫자로 된 짧은 이름 (겹치면 안 돼요)",
    title: "화면에 보일 게임 이름",
    cat:   "act" | "puz" | "cls"   ← 아래 CATS 중 하나
    url:   "게임 주소 (https://...)",
    date:  "2026-12-08"   ← 올린 날짜 (화면에는 안 보이고, 최신 게임이 앞에 오도록 순서만 정해요)
    tags:  ["과학", "디펜스"],
    desc:  "카드에 보일 한두 줄 설명",
    image: "thumbs/파일이름.png"   ← (선택) 썸네일 그림. 없으면 자동으로 그려줘요.
    color: "#5cc8ff"               ← (선택) 썸네일이 없을 때 쓸 바탕색
  },
*/
/* ============ 비상용 입장 비밀번호 ============
   평소 입장 비밀번호는 선생님 관리 화면(admin.html)에서 바꿔요. 여기 숫자는 쓰이지 않아요.
   설정 서버에 연결이 안 될 때만 이 비밀번호로 들어갈 수 있어요. (그때는 숨긴 게임도 다 보여요) */
window.ARCADE_PASSWORD = "2026";

window.CATS = [
  { id: "act", name: "액션·전략" },
  { id: "puz", name: "퍼즐" },
  { id: "cls", name: "함께하는 수업" }
];

window.GAMES = [
  {
    id: "toast", title: "토스트집", cat: "act",
    url: "https://ssh9873210-commits.github.io/minigame/toast-shop/?v=2",
    date: "2026-12-17", tags: ["요리", "시간 관리", "랭킹"], image: "thumbs/toast.jpg",
    desc: "주문표를 보고 빵과 재료를 차곡차곡 쌓아 토스트를 완성해요. 식빵·달걀·베이컨은 철판에 구워야 해요. 5분 동안 매출을 올려 랭킹 1위에 도전해요!"
  },
  {
    id: "minigame", title: "미니게임 올림픽", cat: "cls",
    url: "https://ssh9873210-commits.github.io/minigame/",
    date: "2026-12-16", tags: ["단체전", "크리스마스"], image: "thumbs/minigame.jpg?v=2",
    desc: "선생님이 방을 열면 게임 코드와 닉네임으로 들어가요. 다양한 미니게임을 하며 점수를 모아 마지막에 최종 순위를 발표해요."
  },
  {
    id: "breaker", title: "코스믹 브레이커", cat: "act",
    url: "https://ssh9873210-commits.github.io/arkanoid/",
    date: "2026-12-16", tags: ["우주", "벽돌깨기", "랭킹"], image: "thumbs/breaker.jpg",
    desc: "공을 튕겨 운석 블록을 부수고 연구실에서 함선을 강화하며 30스테이지에 도전해요. 점수를 등록해 TOP 15 랭킹에 이름을 올려요."
  },
  {
    id: "blukus", title: "블록 퍼즐", cat: "puz",
    url: "https://ssh9873210-commits.github.io/blukus/",
    date: "2026-12-09", tags: ["퍼즐", "랭킹"], art: "blokus",
    desc: "모양이 다른 블록을 돌리고 뒤집어 그림을 빈틈없이 채워요. 50라운드에 도전하고 반 친구들과 랭킹을 겨뤄요."
  },
  {
    id: "stock", title: "골드 주식 게임", cat: "cls",
    url: "https://ssh9873210-commits.github.io/stock/",
    date: "2026-12-08", tags: ["경제", "단체전"], art: "stock",
    desc: "라운드마다 뉴스를 읽고 18개 기업 주식을 사고팔아요. 진행자가 게임을 열면 입장 코드로 들어가요."
  },
  {
    id: "elec", title: "전기와 자기 서바이벌", cat: "act",
    url: "https://ssh9873210-commits.github.io/7/",
    date: "2026-11-27", tags: ["과학", "서바이벌"], image: "thumbs/elec.png",
    desc: "몰려오는 누전 몬스터를 피하며 무기와 강화 효과를 모아 끝까지 살아남아요."
  },
  {
    id: "space", title: "별과 우주 디펜스", cat: "act",
    url: "https://ssh9873210-commits.github.io/8/",
    date: "2026-11-25", tags: ["과학", "디펜스"], image: "thumbs/space.jpg",
    desc: "유닛을 배치하고 조합을 완성해 몰려드는 우주 괴물을 물리치자!"
  },
  {
    id: "star", title: "별 키우기 대모험", cat: "puz",
    url: "https://ssh9873210-commits.github.io/star_raise/",
    date: "2026-11-20", tags: ["과학", "블록 바꾸기"], image: "thumbs/star.jpg",
    desc: "이웃한 블록을 바꿔 같은 색을 맞추며 10개 스테이지를 지나 별을 키워요."
  }
];
