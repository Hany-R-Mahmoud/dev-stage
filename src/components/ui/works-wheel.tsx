import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { featuredCardId } from '../../lib/showroomNavigation';
import type { Language } from '../../types';

export type WorksWheelItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  liveUrl?: string;
  actionLabel: string;
  category: string;
  categoryHref: string;
  categoryAction: string;
};

const CARD_H = .38;
const CARD_MAX_W = .34;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = .12;
const CULL = 1.6;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const radians = (degrees: number) => degrees * Math.PI / 180;

// The supplied choreography uses one position for both the closed ring and the bowed drum.
function place(ringDeg: number, drumDeg: number, ringR: number, drumR: number, bow: number, mix: number) {
  return `translateX(${-mix * bow * (1 - Math.cos(radians(drumDeg)))}px)` +
    ` rotateZ(${(1 - mix) * ringDeg}deg) translateY(${-(1 - mix) * ringR}px)` +
    ` rotateX(${mix * drumDeg}deg) translateZ(${mix * drumR}px)`;
}

export function WorksWheel({ items, language, showroomHref, onNavigate, initialProjectSlug }: {
  items: WorksWheelItem[];
  language: Language;
  showroomHref: string;
  initialProjectSlug?: string;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLHeadingElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const indexButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selection, setSelection] = useState(() => {
    const index = items.findIndex(item => item.id === initialProjectSlug);
    return { index: Math.max(0, index), open: index >= 0 };
  });
  const initialPosition = selection.open ? selection.index + 1 : 0;
  const turn = useRef(initialPosition);
  const target = useRef(initialPosition);
  const start = useRef(0);
  const requestDraw = useRef<(() => void) | null>(null);
  const drawNow = useRef<(() => void) | null>(null);
  const drag = useRef<{ x: number; y: number; from: number } | null>(null);
  const dragged = useRef(false);
  const displayed = useRef(selection);
  const isAr = language === 'ar';
  const direction = isAr ? -1 : 1;
  const count = items.length;
  const active = items[selection.index];
  const Forward = isAr ? ArrowLeft : ArrowRight;

  const go = useCallback((position: number) => {
    target.current = clamp(position, start.current, count);
    requestDraw.current?.();
  }, [count]);

  useLayoutEffect(() => {
    const focused = document.activeElement;
    const selected = cards.current[selection.index];
    // Scrolling or dragging while the keyboard link is focused must not hide that focus.
    if (selected && focused !== selected && cards.current.some(card => card === focused)) {
      selected.focus({ preventScroll: true });
    }
  }, [selection.index]);

  useEffect(() => {
    const scene = stage.current;
    const drum = wheel.current;
    if (!scene || !drum || !count) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let timer = 0;
    let openedAt = -Infinity;
    let cardW = 0;
    let ringR = 0;
    let ringScale = 0;
    let drumR = 0;
    let bow = 0;

    function draw() {
      frame = 0;
      const gap = target.current - turn.current;
      turn.current = motion.matches || Math.abs(gap) < .0005 ? target.current : turn.current + gap * EASE;
      const mix = clamp(turn.current, 0, 1);
      const position = Math.max(0, turn.current - 1);
      drum!.style.transform = `translateZ(${-mix * drumR}px)`;
      for (let i = 0; i < count; i++) {
        const card = cards.current[i];
        if (!card) continue;
        const distance = i - position;
        card.style.transform = place(distance * 360 / count * direction, distance * STEP, ringR, drumR, bow, mix);
        card.style.opacity = mix > .5 && Math.abs(distance) > CULL ? '0' : '1';
        card.style.zIndex = String(100 - Math.round(Math.abs(distance) * 2));
        card.style.setProperty('--face-scale', String(ringScale + (1 - ringScale) * mix));
      }
      if (label.current) label.current.style.opacity = String(1 - mix);
      if (caption.current) caption.current.style.opacity = String(mix);
      const next = { index: clamp(Math.round(position), 0, count - 1), open: mix >= .55 };
      if (next.index !== displayed.current.index || next.open !== displayed.current.open) {
        displayed.current = next;
        setSelection(next);
      }
      if (turn.current !== target.current) schedule();
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    const measure = () => {
      const width = scene.clientWidth;
      const height = scene.clientHeight;
      const mobile = window.matchMedia('(max-width: 700px)').matches;
      const firstPosition = mobile ? 1 : 0;
      if (start.current !== firstPosition) {
        if (target.current <= 1 && !displayed.current.open) turn.current = target.current = firstPosition;
        start.current = firstPosition;
      }
      cardW = Math.min(height * CARD_H * CARD_RATIO, width * (mobile ? .67 : CARD_MAX_W));
      const cardH = cardW / CARD_RATIO;
      ringR = Math.min(cardH * RING_R, width * (mobile ? .32 : .5));
      ringScale = clamp((2 * Math.PI * ringR * .82) / count / (cardW || 1), .16, 1);
      drumR = cardH * DRUM;
      bow = cardH * BOW * direction;
      scene.style.setProperty('--card-width', `${cardW}px`);
      scene.style.setProperty('--card-height', `${cardH}px`);
      scene.style.setProperty('--wheel-depth', `${cardH * LENS}px`);
      scene.style.setProperty('--wheel-title-size', `${cardH * .124}px`);
      scene.style.setProperty('--wheel-index-size', `${cardH * .04}px`);
      schedule();
    };

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const previous = target.current;
      const up = event.deltaY < 0;
      if ((up && previous <= start.current) || (!up && previous >= count)) return;
      event.preventDefault();
      if (!previous && !up) {
        openedAt = performance.now();
        go(1);
        return;
      }
      if (performance.now() - openedAt < SETTLE) return;
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scene!.clientHeight : 1;
      go(previous + event.deltaY * scale / WHEEL_UNITS);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => go(Math.round(target.current)), SETTLE);
    }

    requestDraw.current = schedule;
    drawNow.current = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      // Commit the visual and keyboard selection in the same event, even before a rapid Enter.
      turn.current = target.current;
      draw();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    scene.addEventListener('wheel', onWheel, { passive: false });
    motion.addEventListener('change', schedule);
    return () => {
      requestDraw.current = null;
      drawNow.current = null;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer.disconnect();
      scene.removeEventListener('wheel', onWheel);
      motion.removeEventListener('change', schedule);
    };
  }, [count, direction, go]);

  const step = (offset: number) => go(Math.round(target.current) + offset);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !drawNow.current) return;
    const cardIndex = cards.current.findIndex(card => card === event.target);
    const buttonIndex = indexButtons.current.findIndex(button => button === event.target);
    if (cardIndex < 0 && buttonIndex < 0) return;

    const offset = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1
      : event.key === 'ArrowRight' ? direction : event.key === 'ArrowLeft' ? -direction : 0;
    if (!offset) return;
    event.preventDefault();
    const next = clamp((cardIndex >= 0 ? cardIndex : buttonIndex) + offset, 0, count - 1);
    flushSync(() => {
      target.current = next + 1;
      drawNow.current?.();
    });
    if (buttonIndex >= 0) indexButtons.current[next]?.focus();
    else cards.current[next]?.focus({ preventScroll: true });
  };
  const endDrag = () => {
    if (dragged.current) go(Math.round(target.current));
    drag.current = null;
  };
  const title = isAr ? 'أعمال ٢٠٢٦' : 'Works ’26';

  return (
    <div className="works-wheel" data-open={selection.open} onKeyDown={onKeyDown}>
      <div ref={stage} className="works-wheel__stage" role="group"
        aria-label={isAr ? 'عجلة المشاريع' : 'Project wheel'}
        onDragStart={event => event.preventDefault()}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          drag.current = { x: event.clientX, y: event.clientY, from: target.current };
        }}
        onPointerMove={event => {
          if (!drag.current) return;
          const dy = drag.current.y - event.clientY;
          const dx = (drag.current.x - event.clientX) * direction;
          if (!dragged.current && Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
          if (!dragged.current) event.currentTarget.setPointerCapture(event.pointerId);
          dragged.current = true;
          go(drag.current.from + (Math.abs(dy) >= Math.abs(dx) ? dy : dx) / Math.min(DRAG_UNITS, event.currentTarget.clientHeight * .48));
        }}
        onPointerUp={endDrag} onPointerCancel={endDrag}
        onClickCapture={event => {
          if (!dragged.current || event.detail === 0) return;
          dragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        <div ref={wheel} className="works-wheel__deck">
          {items.map((item, index) => {
            const inactive = selection.open && Math.abs(index - selection.index) > 1;
            return <a key={item.id} id={featuredCardId(item.id)}
              className="works-wheel__card" href={item.href} draggable={false}
              ref={node => { cards.current[index] = node; }}
              aria-label={isAr ? `تفاصيل ${item.title}` : `${item.title} details`}
              aria-describedby={index === selection.index ? 'works-wheel-keyboard-help' : undefined}
              aria-hidden={inactive || undefined} tabIndex={index === selection.index ? 0 : -1}
              onClick={event => onNavigate(event, item.href)}>
              <span className="works-wheel__face">
                <img src={item.imageSrc} alt={item.imageAlt} draggable={false}
                  loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'low'} />
                <span className="works-wheel__view" aria-hidden="true">{isAr ? 'عرض' : 'View'}<ArrowUpRight size={12} /></span>
              </span>
            </a>;
          })}
        </div>
      </div>

      <h1 ref={label} id="page-heading" tabIndex={-1} className="works-wheel__label">{title}</h1>

      {active && (
        <div ref={caption} className="works-wheel__caption" inert={!selection.open}>
          <p className="works-wheel__category">{active.category}</p>
          <h2><bdi>{active.title}</bdi></h2>
          <p className="works-wheel__description">{active.description}</p>
          <div className="works-wheel__actions">
            <a href={active.liveUrl ?? active.href} target={active.liveUrl ? '_blank' : undefined}
              rel={active.liveUrl ? 'noreferrer' : undefined}
              onClick={active.liveUrl ? undefined : event => onNavigate(event, active.href)}>
              {active.actionLabel}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a id="showcase-open-category" href={active.categoryHref}
              onClick={event => onNavigate(event, active.categoryHref)}>{active.categoryAction}</a>
          </div>
        </div>
      )}

      <ol className="works-wheel__index" aria-label={isAr ? 'فهرس المشاريع' : 'Project index'}>
        {items.map((item, index) => (
          <li key={item.id}>
            <button type="button" ref={node => { indexButtons.current[index] = node; }}
              tabIndex={index === selection.index ? 0 : -1}
              aria-describedby={index === selection.index ? 'works-wheel-keyboard-help' : undefined}
              aria-current={selection.open && index === selection.index ? 'true' : undefined}
              onClick={() => go(index + 1)}><bdi>{item.title}</bdi></button>
          </li>
        ))}
      </ol>

      <div className="works-wheel__controls">
        {count > 0 && <>
          <button type="button" onClick={() => step(-1)} aria-label={isAr ? 'المشروع السابق' : 'Previous project'}><ArrowUp size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => step(1)} aria-label={isAr ? 'المشروع التالي' : 'Next project'}><ArrowDown size={18} aria-hidden="true" /></button>
        </>}
      </div>
      <a id="enter-showroom" className="works-wheel__showroom" href={showroomHref} onClick={event => onNavigate(event, showroomHref)}>
        {isAr ? 'ادخل المعرض' : 'Enter the showroom'}<Forward size={16} aria-hidden="true" />
      </a>
      <p id="works-wheel-keyboard-help" className="sr-only">
        {isAr ? 'استخدم الأسهم للتنقل بين المشاريع.' : 'Use the arrow keys to browse projects.'}
      </p>
      <p role="status" className="sr-only">{selection.open ? active?.title : ''}</p>
    </div>
  );
}
