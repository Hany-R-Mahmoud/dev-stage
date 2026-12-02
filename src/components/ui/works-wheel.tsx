import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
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

type Position = { index: number; open: boolean };

export function WorksWheel({ items, language, onNavigate }: {
  items: WorksWheelItem[];
  language: Language;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const [position, setPosition] = useState<Position>({ index: 0, open: false });
  const current = useRef(position);
  const scene = useRef<HTMLDivElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const slideId = useId();
  const isAr = language === 'ar';
  const count = items.length;
  const { index, open } = position;
  const active = items[index];

  const select = useCallback((selected: number, unfold = true) => {
    if (!count) return;
    const bounded = Math.max(0, Math.min(selected, count - 1));
    const next = { index: bounded, open: unfold };
    if (bounded === current.current.index && unfold === current.current.open) return;
    current.current = next;
    setPosition(next);
  }, [count]);

  useEffect(() => {
    const stage = scene.current;
    if (!stage || count < 2) return;
    let lastTurn = 0;
    let lastInput = 0;
    let momentum = 0;

    const turnWithWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const { index: activeIndex, open: unfolded } = current.current;
      const forward = event.deltaY > 0;
      if ((!unfolded && !forward) || (unfolded && forward && activeIndex === count - 1)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastInput > 160 || Math.sign(momentum) !== Math.sign(event.deltaY)) momentum = 0;
      lastInput = now;
      momentum += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 140 : 1);
      if (Math.abs(momentum) < 42 || now - lastTurn < 220) return;

      momentum = 0;
      lastTurn = now;
      if (!unfolded) select(activeIndex);
      else if (!forward && activeIndex === 0) select(0, false);
      else select(activeIndex + (forward ? 1 : -1));
    };

    stage.addEventListener('wheel', turnWithWheel, { passive: false });
    return () => stage.removeEventListener('wheel', turnWithWheel);
  }, [count, select]);

  if (!active) return null;

  const step = (offset: number) => select((current.current.index + offset + count) % count);
  const number = (value: number) => value.toLocaleString(isAr ? 'ar-EG' : 'en');

  const onArrow = (event: KeyboardEvent<HTMLElement>) => {
    if (count < 2) return;
    const logicalRight = isAr ? -1 : 1;
    const steps = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: -logicalRight, ArrowRight: logicalRight };
    const offset = steps[event.key as keyof typeof steps];
    if (!offset) return;
    event.preventDefault();
    step(offset);
    if (event.target instanceof HTMLElement && event.target.closest('.works-wheel__petal')) {
      nextButton.current?.focus({ preventScroll: true });
    }
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!origin.current || count < 2) return;
    const x = event.clientX - origin.current.x;
    const y = event.clientY - origin.current.y;
    const horizontal = Math.abs(x) > Math.abs(y) * 1.2;
    const vertical = event.pointerType === 'mouse' && Math.abs(y) > Math.abs(x) * 1.2;
    if ((!horizontal && !vertical) || Math.max(Math.abs(x), Math.abs(y)) < 38) return;
    dragged.current = true;
    origin.current = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    step(horizontal ? (x < 0 ? 1 : -1) * (isAr ? -1 : 1) : (y < 0 ? 1 : -1));
  };

  return (
    <section className="showcase-rail" aria-roledescription={isAr ? 'عرض شرائح' : 'carousel'}
      aria-label={isAr ? 'عجلة المشاريع المختارة' : 'Featured works wheel'} onKeyDown={onArrow}>
      <div ref={scene} className="works-wheel__stage" data-open={open}
        onDragStart={event => event.preventDefault()}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          origin.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerMove={move}
        onPointerUp={() => { origin.current = null; }}
        onPointerCancel={() => { origin.current = null; }}
        onClickCapture={event => {
          if (!dragged.current || event.detail === 0) return;
          dragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        <div className="works-wheel__orbit" aria-hidden="true" />
        <a className="works-wheel__front" href={active.href} draggable={false}
          onClick={event => onNavigate(event, active.href)}
          aria-label={isAr ? `تفاصيل ${active.title}` : `${active.title} details`}>
          <img key={active.id} src={active.imageSrc} alt={active.imageAlt}
            width="1440" height="900" draggable={false}
            fetchPriority={index === 0 && !open ? 'high' : 'auto'} />
        </a>
        {items.map((item, itemIndex) => {
          if (itemIndex === index) return null;
          const slot = itemIndex < index ? itemIndex : itemIndex - 1;
          const angle = (slot + .5) * 2 * Math.PI / (count - 1);
          const tangent = ((angle * 180 / Math.PI + 90) % 180) - 90;
          const offset = itemIndex - index;
          const hidden = open && Math.abs(offset) > 2;
          const style = {
            '--ring-x': `${50 + 38 * Math.sin(angle) * (isAr ? -1 : 1)}%`,
            '--ring-y': `${50 - 34 * Math.cos(angle)}%`,
            '--ring-angle': `${tangent * (isAr ? -1 : 1)}deg`,
            '--drum-y': `${50 + offset * 29}%`,
            '--drum-turn': `${offset * 32}deg`,
          } as CSSProperties;
          return (
            <button type="button" className="works-wheel__petal" key={item.id} style={style}
              tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined} data-culled={hidden}
              aria-label={isAr ? `عرض ${item.title}` : `Show ${item.title}`}
              onClick={() => {
                select(itemIndex);
                nextButton.current?.focus({ preventScroll: true });
              }}>
              <img src={item.imageSrc} alt="" loading="lazy" fetchPriority="low" decoding="async" draggable={false} />
            </button>
          );
        })}
      </div>

      <div className="showcase-rail__caption" id={slideId}>
        <div className="min-w-0">
          <p className="showcase-rail__category">{active.category}</p>
          <h2 className="showcase-rail__title"><bdi>{active.title}</bdi></h2>
          <p className="showcase-rail__description">{active.description}</p>
        </div>
        {count > 1 && (
          <div className="showcase-rail__controls">
            <button type="button" onClick={() => step(-1)} aria-controls={slideId}
              aria-label={isAr ? 'المشروع السابق' : 'Previous project'}><ArrowUp size={18} aria-hidden="true" /></button>
            <span aria-hidden="true">{number(index + 1)} / {number(count)}</span>
            <button ref={nextButton} type="button" onClick={() => step(1)} aria-controls={slideId}
              aria-label={isAr ? 'المشروع التالي' : 'Next project'}><ArrowDown size={18} aria-hidden="true" /></button>
          </div>
        )}
      </div>

      <p role="status" className="sr-only">
        {isAr ? `${active.title}، ${number(index + 1)} من ${number(count)}` : `${active.title}, ${index + 1} of ${count}`}
      </p>

      <div className="showcase-rail__actions">
        <a className="showcase-rail__product" href={active.liveUrl ?? active.href}
          target={active.liveUrl ? '_blank' : undefined} rel={active.liveUrl ? 'noreferrer' : undefined}
          onClick={active.liveUrl ? undefined : event => onNavigate(event, active.href)}>
          {active.actionLabel}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a id="showcase-open-category" className="showcase-rail__category-link" href={active.categoryHref}
          onClick={event => onNavigate(event, active.categoryHref)}>{active.categoryAction}</a>
      </div>
    </section>
  );
}
