/* ============ 과학T의 오락실 · 실시간 설정 연결 ============
   입장 비밀번호와 게임 숨기기는 선생님 관리 화면(admin.html)에서 바꾸고,
   여기 적힌 Supabase 서버에 저장돼요. 이 파일은 고칠 일이 거의 없어요.
   (아래 키는 브라우저용 공개 키라 공개돼도 괜찮아요) */
window.ARCADE_SERVER = {
  url: "https://mmkkbcdmeskwqnppwwiq.supabase.co",
  key: "sb_publishable_-S2JA3OLbPDFqUEW_0lzpw_rvQ-G5Sh"
};
window.arcadeRpc = async function (fn, args, timeoutMs) {
  const s = window.ARCADE_SERVER;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs || 6000);
  try {
    const r = await fetch(s.url + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: s.key, Authorization: "Bearer " + s.key },
      body: JSON.stringify(args || {}),
      signal: ctl.signal,
      cache: "no-store"
    });
    const text = await r.text();
    let data = null; try { data = text ? JSON.parse(text) : null; } catch (e) {}
    if (!r.ok) { const err = new Error((data && data.message) || ("HTTP " + r.status)); err.server = true; throw err; }
    return data;
  } finally { clearTimeout(timer); }
};
