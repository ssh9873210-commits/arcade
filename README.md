# 🎮 과학T의 오락실

직접 만든 웹 게임을 한곳에 모은 페이지입니다. 비밀번호를 넣고 들어와서 카드를 누르면 페이지 안에서 게임이 바로 실행되고, 위쪽 **← 오락실로 돌아가기** 버튼(또는 브라우저 뒤로 가기)으로 목록에 돌아와요.

**주소:** https://ssh9873210-commits.github.io/arcade/

## 선생님 관리 화면 (비밀번호 바꾸기 · 게임 숨기기)

**주소:** https://ssh9873210-commits.github.io/arcade/admin.html (학생 화면에는 링크가 없어요)

- 처음 관리자 비밀번호: `teacher2026` → 들어가서 **관리자 비밀번호 바꾸기**로 꼭 바꾸세요.
- **입장 비밀번호 바꾸기**: 바꾸는 순간 새로 들어오는 학생은 새 비밀번호를 써야 하고, 이미 들어와 있던 학생도 10초 안에 비밀번호 화면으로 돌아가요.
- **지금 있는 학생 모두 내보내기**: 비밀번호는 그대로 두고 모두 다시 입력하게 해요.
- **게임 보이기 · 숨기기**: 스위치를 끄면 학생 목록에서 10초 안에 사라지고, 그 게임을 하던 학생은 목록으로 돌아가요.
- 설정은 Supabase(블록 퍼즐과 같은 프로젝트)의 `arcade_settings` 표에 저장돼요. 학생은 이 표를 직접 볼 수 없어요. 서버 설정은 `supabase.sql`에 있어요.
- 서버에 연결이 안 될 때(예: Supabase 일시정지)는 `games.js`의 비상용 비밀번호로만 들어갈 수 있고, 숨긴 게임도 다 보여요.
- 게임마다 **오락실 전용 잠금**이 들어 있어서, 게임 주소로 직접 열면 오락실로 넘어가요. 그래서 숨긴 게임은 주소를 알아도 할 수 없어요.

## 오락실 전용 잠금 (새 게임에도 넣어 주세요)

게임 첫 화면 HTML의 `<meta charset ...>` 바로 뒤에 아래 한 줄을 넣고, 끝의 `#게임id`를 `games.js`의 id로 바꿔요.
"오락실 전용으로 만들어줘"라고 Claude에게 말해도 돼요. 진행자·관리자 화면에는 넣지 않아요.

```html
<script id="arcade-only-gate">/* 과학T의 오락실 전용: 게임 주소로 직접 열면 오락실로 보내요 */(function(){if(location.hostname!=='ssh9873210-commits.github.io')return;var ok=false;try{ok=window.top!==window.self&&/^\/arcade(\/|$)/.test(window.top.location.pathname);}catch(e){}if(!ok){document.documentElement.style.visibility='hidden';location.replace('https://ssh9873210-commits.github.io/arcade/#게임id');}})();</script>
```

- 내 컴퓨터에서 파일을 열어 시험할 때는 잠금이 작동하지 않아요(실제 주소에서만 작동).
- 학생용 잠금이에요. 컴퓨터를 잘 아는 학생이 작정하고 우회하면 뚫릴 수 있어요.

## 새 게임 추가하는 법

`games.js` 파일의 `window.GAMES = [ ... ]` 목록에 아래처럼 한 덩어리를 추가하면 끝이에요.

```js
{
  id: "newgame", title: "새 게임 이름", cat: "puz",
  url: "https://ssh9873210-commits.github.io/저장소이름/",
  date: "2026-12-20", tags: ["과학"],
  desc: "카드에 보일 한두 줄 설명"
},
```

- `cat`: `act`(액션·전략), `puz`(퍼즐), `cls`(함께하는 수업) 중 하나. 분류는 `games.js` 위쪽 `CATS`에서 늘릴 수 있어요.
- `date`: 화면에는 보이지 않고, 최신 날짜인 게임이 앞에 오도록 순서만 정해요.
- `image`(선택): `thumbs/` 폴더에 그림을 넣고 `image: "thumbs/그림.png"`. 없으면 자동 썸네일.
- GitHub 웹에서 `games.js` 연필(✏️) 버튼으로 바로 고쳐도 되고, Claude에게 "오락실에 추가해줘"라고 해도 돼요.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 오락실 화면 (비밀번호 입력, 분류 탭, 검색, 게임 카드, 게임 실행 창) |
| `games.js` | 게임 목록, 비상용 비밀번호 |
| `admin.html` | 선생님 관리 화면 |
| `settings.js` | 설정 서버(Supabase) 연결 |
| `supabase.sql` | 설정 서버에 만든 표와 기능 (기록용) |
| `thumbs/` | (선택) 썸네일 그림 |

게임이 페이지 안에서 열리려면 게임 쪽 사이트가 다른 페이지 안에 넣는 것을 막지 않아야 해요. GitHub Pages에 올린 게임은 기본적으로 괜찮아요. 열리지 않으면 게임 창의 "새 창으로" 버튼을 쓰세요.

## 진행자 화면 (관리자 전용)

관리자 페이지 맨 위 '🎤 진행자 화면'에서 미니게임 올림픽 · 골드 주식 게임의 진행자(host) 화면을 이 페이지 안에서 열어요.
각 게임의 host.html 맨 위에 `arcade-host-gate`가 있어서, 관리자 페이지에서 로그인한 상태가 아니면 관리자 페이지로 보내요.
새 진행자 화면을 붙이려면 admin.html의 `HOSTS`에 한 줄 넣고, 그 게임 host.html의 `<meta charset>` 바로 다음에 같은 잠금 코드를 넣어요(주소 끝 `#host-게임id`만 바꿔요).
