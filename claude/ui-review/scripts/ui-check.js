// 브라우저 페이지에 주입해서 쓰는 검사 도우미. 프로젝트마다 선택자만 맞춘다.
// 사용: eval(스크립트 내용); UI.config({ handle: 'button[aria-label="순서 이동"]' });
window.UI = (() => {
  const cfg = { handle: '[data-drag-handle], [aria-roledescription="sortable"] button, button[aria-label*="이동"]' };
  const errors = [];
  if (!window.__uiConsoleHooked) {
    window.__uiConsoleHooked = true;
    for (const level of ["error", "warn"]) {
      const orig = console[level];
      console[level] = (...args) => { errors.push(`${level}: ${String(args[0]).slice(0, 160)}`); orig.apply(console, args); };
    }
    window.addEventListener("error", (e) => errors.push(`uncaught: ${e.message}`));
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const fiberKey = (el) => { const k = Object.keys(el).find((n) => n.startsWith("__reactFiber")); return k ? el[k]?.key : undefined; };
  const rowOf = (handle) => handle.closest("tr, li, [role=row]") || handle.parentElement;

  // 핸들 기준으로 목록(같은 부모)별 행을 묶는다
  const lists = (root = document) => {
    const map = new Map();
    root.querySelectorAll(cfg.handle).forEach((h) => {
      const row = rowOf(h);
      if (!map.has(row.parentElement)) map.set(row.parentElement, []);
      map.get(row.parentElement).push(row);
    });
    return [...map.values()];
  };

  // 불변 조건: key 중복, 잔여 transform/속성, body 스타일, 콘솔 에러
  const check = (label = "") => {
    const out = [];
    lists().forEach((rows, i) => {
      const keys = rows.map(fiberKey);
      const dup = keys.filter((k, j) => k != null && keys.indexOf(k) !== j);
      const left = rows.filter((r) => /translate|transform/.test(r.getAttribute("style") || "")).length;
      out.push(`#${i} n=${rows.length}${dup.length ? ` DUP=${dup.join(",")}` : ""}${left ? ` LEFTOVER=${left}` : ""}`);
    });
    if (document.body.style.cursor || document.body.style.userSelect) out.push("BODY_STYLE_LEFT");
    if (errors.length) out.push(`CONSOLE=${errors.splice(0).join(" | ")}`);
    return `${label} ${out.join(" ; ")}`.trim();
  };

  // 합성 포인터 드래그. steps>1이면 여러 번 나눠 움직인다. hold(ms)는 마지막 위치에서 머무는 시간(자동 스크롤용)
  const drag = async (handle, dy, { steps = 1, hold = 200, end = "pointerup", pointerType = "mouse" } = {}) => {
    const fire = (type, y) => handle.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, button: 0, isPrimary: true, pointerType, clientX: handle.getBoundingClientRect().x + 5, clientY: y }));
    const y0 = handle.getBoundingClientRect().top + 5;
    fire("pointerdown", y0); await wait(30);
    for (let s = 1; s <= steps; s += 1) { fire("pointermove", y0 + (dy * s) / steps); await wait(16); }
    await wait(hold);
    if (end) fire(end, y0 + dy);
    await wait(450);
  };

  // 진짜 마우스 드래그용 좌표(스크린샷 좌표계로 변환). frameWidth는 스크린샷 좌표계 너비
  const point = (el, frameWidth) => { const r = el.getBoundingClientRect(); const s = frameWidth / innerWidth; return [Math.round((r.x + r.width / 2) * s), Math.round((r.y + r.height / 2) * s)]; };

  // 레이아웃 튐 기록: ms 동안 프레임마다 요소들의 top을 기록하고 프레임 간 최대 변화량을 돌려준다
  const trace = async (els, ms = 600) => {
    const tops = els.map(() => []);
    const t0 = performance.now();
    while (performance.now() - t0 < ms) { els.forEach((el, i) => tops[i].push(el.getBoundingClientRect().top)); await new Promise(requestAnimationFrame); }
    return tops.map((arr) => Math.max(0, ...arr.slice(1).map((v, i) => Math.abs(v - arr[i]))));
  };

  return { config: (c) => Object.assign(cfg, c), wait, lists, check, drag, point, trace, errors, fiberKey };
})();
