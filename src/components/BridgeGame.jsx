import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { SKILLS } from "../data.js";
import "./BridgeGame.css";

const SNAP_DISTANCE = 130;
const unplaced = () => SKILLS.map(() => -1);

/** Every possible order of the pills (used to reserve enough room for any shuffle). */
const permutations = (a) =>
  a.length <= 1 ? [a] : a.flatMap((x, k) => permutations([...a.slice(0, k), ...a.slice(k + 1)]).map((p) => [x, ...p]));
const ALL_ORDERS = permutations(SKILLS.map((_, i) => i));

/** A random order of pill indexes that differs from `prev`. */
function shuffledOrder(prev) {
  const next = [...prev];
  do {
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
  } while (next.length > 1 && next.every((v, i) => v === prev[i]));
  return next;
}

export default function BridgeGame() {
  const stageRef = useRef(null);
  const hintRef = useRef(null);
  const slotsRef = useRef(null);
  const [minHeight, setMinHeight] = useState(0);
  const slotEls = useRef([]);
  const stkEls = useRef([]);

  const [pos, setPos] = useState(() => SKILLS.map(() => null)); // {x,y} per sticker
  const [slotOf, setSlotOf] = useState(unplaced); // slot index per sticker, -1 = loose
  const [dragging, setDragging] = useState(-1);
  const [shaking, setShaking] = useState(-1);
  const dragOffset = useRef({ x: 0, y: 0 });
  const dragStart = useRef({ pos: null, slot: -1 }); // where the pill was before this drag
  const shakeTimers = useRef([]);
  const slotOfRef = useRef(slotOf);
  slotOfRef.current = slotOf;
  const orderRef = useRef(SKILLS.map((_, i) => i)); // order loose pills are laid out in

  const center = (el) => {
    const a = el.getBoundingClientRect(), b = stageRef.current.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
  };

  const slotPosition = (i, si) => {
    const c = center(slotEls.current[si]), k = stkEls.current[i];
    return { x: c.x - k.offsetWidth / 2, y: c.y - k.offsetHeight / 2 };
  };

  /**
   * Placed stickers sit on their slot; loose ones are scattered in centred rows under the hint.
   * Home spots are worked out for the full set every time, so the pills still loose
   * don't jump around as others get placed.
   */
  const layout = useCallback((so, order = orderRef.current) => {
    const stage = stageRef.current, hint = hintRef.current;
    const W = stage.clientWidth, narrow = W < 700;
    const gap = narrow ? 20 : 44;
    let x = 20, y = hint.offsetTop + hint.offsetHeight + (narrow ? 24 : 40);
    const home = [], rows = [[]];
    order.forEach((i, n) => {
      const w = stkEls.current[i].offsetWidth;
      if (x + w > W - 20 && x > 20) {
        x = 20;
        y += narrow ? 58 : 86;
        rows.push([]);
      }
      home[i] = { x: x + (narrow ? (n % 2) * 14 : (n % 3) * 10), y: y + (narrow ? 0 : (n % 2) * 26), w };
      rows[rows.length - 1].push(i);
      x += w + gap;
    });
    // shift every row so it sits in the middle of the stage
    rows.forEach((row) => {
      const left = Math.min(...row.map((i) => home[i].x));
      const right = Math.max(...row.map((i) => home[i].x + home[i].w));
      const shift = (W - (right - left)) / 2 - left;
      row.forEach((i) => (home[i].x += shift));
    });
    return SKILLS.map((_, i) => (so[i] >= 0 ? slotPosition(i, so[i]) : { x: home[i].x, y: home[i].y }));
  }, []);

  /**
   * Stage height that fits every pill loose above the slots, whatever order a shuffle picks.
   * Some orders wrap into an extra row on narrow screens, so take the tallest of all orders
   * (5 pills = 120 orders, cheap) and the stage never changes height on "Shuffle again".
   */
  const fitHeight = useCallback(() => {
    const stage = stageRef.current, slots = slotsRef.current;
    let pillsBottom = 0;
    for (const order of ALL_ORDERS) {
      const loose = layout(unplaced(), order);
      pillsBottom = Math.max(pillsBottom, ...loose.map((p, i) => p.y + stkEls.current[i].offsetHeight));
    }
    const slotsArea = stage.clientHeight - slots.offsetTop; // slot grid + its bottom gap
    setMinHeight(Math.ceil(pillsBottom + 28 + slotsArea));
  }, [layout]);

  const relayout = useCallback(() => {
    if (!stageRef.current) return; // fonts can finish loading after we've left the page
    fitHeight();
    setPos(layout(slotOfRef.current));
  }, [layout, fitHeight]);

  useLayoutEffect(() => {
    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(stageRef.current);
    document.fonts?.ready.then(relayout); // widths change once the web fonts load
    return () => {
      ro.disconnect();
      shakeTimers.current.forEach(clearTimeout);
    };
  }, [relayout]);

  /** Wait for the pill to glide home, then shake it. */
  const shake = (i) => {
    shakeTimers.current.forEach(clearTimeout);
    setShaking(-1);
    shakeTimers.current = [
      setTimeout(() => setShaking(i), 350),
      setTimeout(() => setShaking(-1), 350 + 500),
    ];
  };

  const place = (i, si) => {
    setSlotOf((so) => so.map((v, j) => (j === i ? si : v)));
    setPos((p) => p.map((v, j) => (j === i ? slotPosition(i, si) : v)));
  };

  const reset = () => {
    orderRef.current = shuffledOrder(orderRef.current);
    const so = unplaced();
    setSlotOf(so);
    setPos(layout(so)); // room for every order is already reserved (see fitHeight)
  };

  /* pointer dragging */
  const onPointerDown = (e, i) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = e.currentTarget.getBoundingClientRect();
    dragOffset.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    dragStart.current = { pos, slot: slotOfRef.current[i] };
    setDragging(i);
    setSlotOf((so) => so.map((v, j) => (j === i ? -1 : v)));
  };

  const onPointerMove = (e, i) => {
    if (dragging !== i) return;
    const b = stageRef.current.getBoundingClientRect();
    const next = { x: e.clientX - b.left - dragOffset.current.x, y: e.clientY - b.top - dragOffset.current.y };
    setPos((p) => p.map((v, j) => (j === i ? next : v)));
  };

  const onPointerUp = (i) => {
    if (dragging !== i) return;
    setDragging(-1);
    const c = center(stkEls.current[i]);
    let nearest = -1, bestDist = SNAP_DISTANCE;
    slotEls.current.forEach((el, si) => {
      const q = center(el), d = Math.hypot(q.x - c.x, q.y - c.y);
      if (d < bestDist) {
        bestDist = d;
        nearest = si;
      }
    });

    if (nearest === -1) return; // dropped in open space: leave it there
    if (nearest === i) return place(i, i); // right slot: attach

    // wrong slot: send it back where it came from, then shake
    const { pos: startPos, slot: startSlot } = dragStart.current;
    if (startSlot >= 0) place(i, startSlot);
    else setPos((p) => p.map((v, j) => (j === i ? startPos[i] : v)));
    shake(i);
  };

  /* keyboard: Enter / Space places a sticker, or lifts it back off */
  const onKeyDown = (e, i) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    const so = slotOfRef.current;
    if (so[i] >= 0) {
      const next = so.map((v, j) => (j === i ? -1 : v));
      setSlotOf(next);
      setPos(layout(next));
      return;
    }
    place(i, i); // each pill has exactly one matching slot
  };

  const done = slotOf.every((v) => v >= 0);

  return (
    <section className="blue-sec" id="bridge">
      <div className="wrap">
        <h2 className="rv bridge-h">Let me connect your business with your users</h2>
        <div className="stage rv" ref={stageRef} style={minHeight ? { minHeight } : undefined}>
          <div className="hint" ref={hintRef}>
            <span>These are the skills I use to do it. Drag each one onto its matching slot, or tab to it and press Enter.</span>
            <button type="button" onClick={reset}>Shuffle again</button>
          </div>

          <div className="slots" ref={slotsRef}>
            {SKILLS.map((name, si) => (
              <div key={name} ref={(el) => (slotEls.current[si] = el)} className={`slot${slotOf.includes(si) ? " ok" : ""}`}>
                {name}
              </div>
            ))}
          </div>

          {SKILLS.map((name, i) => (
            <div
              key={name}
              ref={(el) => (stkEls.current[i] = el)}
              className={`stk${slotOf[i] >= 0 ? " ok" : ""}${dragging === i ? " drag" : ""}${shaking === i ? " shake" : ""}`}
              style={pos[i] ? { left: pos[i].x, top: pos[i].y } : undefined}
              tabIndex={0}
              role="button"
              aria-label={`${name}: ${slotOf[i] >= 0 ? "on the bridge, press to lift" : "place on the bridge"}`}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={(e) => onPointerMove(e, i)}
              onPointerUp={() => onPointerUp(i)}
              onPointerCancel={() => onPointerUp(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {name}
            </div>
          ))}

          <div className={`done${done ? " show" : ""}`} aria-live="polite">
            <h3>Nice, you did it! Want to build something real?</h3>
            <div>
              <a className="btn" href="#contact">Start a project →</a>
              <button className="btn" type="button" onClick={reset}>Play again</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
