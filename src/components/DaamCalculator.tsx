// The wall price calculator. Nothing typed here is stored or sent: the visitor sends the WhatsApp message.
import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Copy, Download, House, Minus, Plus, School, Sprout, Users, Warehouse } from 'lucide-react';
import { BUSINESS_NAME } from '../config/business';
import { PHONE_MAIN, whatsappUrl } from '../config/contact';
import { districts, NEARBY_DISTRICTS } from '../config/districts';
import { addGst, formatRupees, GST_LABEL, WALL_HEIGHTS, WALL_RATE } from '../config/prices';
import { daam } from '../content/daam';
import { localPath, useLang, useStrings } from '../i18n';
import { track } from '../utils/analytics';
import { setLiveQuote } from '../utils/liveQuote';
import { Bill } from './Bill';
import { WALL_COLOURS, WallColour, WallDrawing } from './Drawings';
import { WhatsAppIcon } from './WhatsAppIcon';

const PRESETS = {
  home: { front: 30, depth: 40, height: 6, Icon: House },
  farm: { front: 200, depth: 200, height: 6, Icon: Sprout },
  godown: { front: 100, depth: 150, height: 8, Icon: Warehouse },
  school: { front: 150, depth: 200, height: 7, Icon: School }
};
type Preset = keyof typeof PRESETS;

const SIDES = ['back', 'left', 'right', 'front'] as const;
type Side = (typeof SIDES)[number];
const MESSAGE_ORDER: Side[] = ['front', 'back', 'left', 'right'];
const ALL_SIDES: Record<Side, boolean> = { front: true, back: true, left: true, right: true };

const GATES = [0, 4, 10, 12];
const DEFAULT_GATE = 10;
const MIN = 5;
const MAX = 5000;

const toFeet = (text: string) => {
  const n = Math.round(parseFloat(text) * 10) / 10;
  return Number.isFinite(n) ? Math.min(MAX, Math.max(MIN, n)) : MIN;
};
const round = (n: number) => Math.round(n * 10) / 10;
const figure = (n: number) => n.toLocaleString('en-IN');
/** Hindi name of a district, from its English name. */
const nameOf = (en: string) => districts.flatMap((group) => group.names).find(([name]) => name === en)?.[1] ?? en;

interface StepperProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** A number box with large buttons that move it by 5 feet. */
function Stepper({ id, name, label, value, onChange }: StepperProps) {
  const t = daam[useLang()];
  const feet = toFeet(value);
  const step = (by: number) => onChange(String(Math.min(MAX, Math.max(MIN, feet + by))));
  return (
    <div className="field stepper">
      <label htmlFor={id}>{label}</label>
      <div className="stepper-row">
        <button type="button" aria-label={t.less(label)} onClick={() => step(-5)} disabled={feet <= MIN}>
          <Minus aria-hidden="true" />
        </button>
        <input
          id={id}
          name={name}
          type="number"
          inputMode="decimal"
          min={MIN}
          max={MAX}
          step="any"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={() => onChange(String(feet))}
        />
        <button type="button" aria-label={t.more(label)} onClick={() => step(5)} disabled={feet >= MAX}>
          <Plus aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface DaamCalculatorProps {
  /** Homepage version: quick starts and heights, with a link to the full calculator. */
  compact?: boolean;
  /** Lets the card overlap the section above it. */
  raised?: boolean;
}

export function DaamCalculator({ compact = false, raised = false }: DaamCalculatorProps) {
  const lang = useLang();
  const t = daam[lang];
  const s = useStrings();
  const id = useId();
  const [mode, setMode] = useState<'plot' | 'length'>('plot');
  const [front, setFront] = useState('30');
  const [depth, setDepth] = useState('40');
  const [length, setLength] = useState('130');
  const [sides, setSides] = useState(ALL_SIDES);
  const [height, setHeight] = useState(6);
  const [gate, setGate] = useState(DEFAULT_GATE);
  const [district, setDistrict] = useState('');
  const [colour, setColour] = useState<WallColour>('bare');
  const [status, setStatus] = useState('');

  const plotMode = mode === 'plot';
  const frontFt = toFeet(front);
  const depthFt = toFeet(depth);
  // A gate must be narrower than the front, or no wall would be left there
  const gateChoices = GATES.filter((width) => width < frontFt);
  const gateShown = plotMode && sides.front;
  const gateWidth = gateShown ? (gate < frontFt ? gate : Math.max(...gateChoices)) : 0;
  const sideTotal =
    (sides.front ? frontFt : 0) + (sides.back ? frontFt : 0) + (sides.left ? depthFt : 0) + (sides.right ? depthFt : 0);
  const wall = Math.max(0, round(plotMode ? sideTotal - gateWidth : toFeet(length)));
  const area = round(wall * height);
  /** What the visitor pays for the wall. Every price shown here has GST in it. */
  const { base, gst, total: price } = addGst(area * WALL_RATE);
  const empty = wall <= 0;
  const allSides = SIDES.every((side) => sides[side]);
  const removedSides = SIDES.filter((side) => !sides[side]).length;
  const active = (Object.keys(PRESETS) as Preset[]).find((key) => {
    const p = PRESETS[key];
    return plotMode && allSides && frontFt === p.front && depthFt === p.depth && height === p.height && gateWidth === DEFAULT_GATE;
  });
  const districtName = districts.flatMap((group) => group.names).find(([en]) => en === district)?.[lang === 'en' ? 0 : 1];
  const summary = empty ? t.empty : t.summary(figure(wall), height, figure(area));

  const choosePreset = (key: Preset) => {
    const p = PRESETS[key];
    setMode('plot');
    setFront(String(p.front));
    setDepth(String(p.depth));
    setHeight(p.height);
    setSides(ALL_SIDES);
    setGate(DEFAULT_GATE);
  };

  const message = (forFamily: boolean) => {
    const m = t.message;
    return [
      forFamily ? m.familyTitle : m.hello,
      m.wall(figure(wall), height, figure(area)),
      plotMode && m.plot(figure(frontFt), figure(depthFt)),
      plotMode &&
        !allSides &&
        m.sides(MESSAGE_ORDER.filter((side) => sides[side]).map((side) => t.sides[side]).join(', ')),
      gateShown && m.gate(gateWidth),
      districtName && m.district(districtName),
      colour !== 'bare' && m.colour(t.colours[colour]),
      m.estimate(formatRupees(WALL_RATE), formatRupees(price)),
      forFamily ? m.contact(`${BUSINESS_NAME}, ${PHONE_MAIN.label}`) : m.ask
    ]
      .filter(Boolean)
      .join('\n');
  };
  const whatsappHref = whatsappUrl(message(false));

  // Counts a calculation once the visitor stops changing things. Sends no sizes or prices.
  const changed = useRef(false);
  useEffect(() => {
    if (!changed.current) {
      changed.current = true;
      return;
    }
    const timer = setTimeout(() => track('price_calculated', { product: 'boundary-wall' }), 1500);
    return () => clearTimeout(timer);
  }, [price]);

  // On phones, the fixed bar shows the price while the choices fill the screen and the price itself does not
  const choicesRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const [choosing, setChoosing] = useState(false);
  const [priceSeen, setPriceSeen] = useState(false);
  useEffect(() => {
    const choices = new IntersectionObserver(([entry]) => setChoosing(entry.isIntersecting), {
      rootMargin: '0px 0px -50% 0px'
    });
    const seen = new IntersectionObserver(([entry]) => setPriceSeen(entry.isIntersecting), {
      rootMargin: '0px 0px -70px 0px',
      threshold: 0.6
    });
    if (choicesRef.current) choices.observe(choicesRef.current);
    if (priceRef.current) seen.observe(priceRef.current);
    return () => {
      choices.disconnect();
      seen.disconnect();
    };
  }, []);
  useEffect(() => {
    setLiveQuote(!empty && choosing && !priceSeen ? { price: formatRupees(price), href: whatsappHref } : null);
  }, [empty, choosing, priceSeen, price, whatsappHref]);
  useEffect(() => () => setLiveQuote(null), []);

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    const text = message(false);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const box = Object.assign(document.createElement('textarea'), { value: text });
      document.body.append(box);
      box.select();
      document.execCommand('copy');
      box.remove();
    }
    setStatus(t.copied);
  };

  const drawingRef = useRef<HTMLDivElement>(null);
  const savePhoto = async () => {
    const svg = drawingRef.current?.querySelector('svg');
    if (!svg) return;
    const picture = new Image();
    picture.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
    await Promise.all([picture.decode(), document.fonts.load('700 40px Mukta'), document.fonts.load('400 30px Mukta')]);

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1124;
    const pen = canvas.getContext('2d')!;
    const write = (text: string, y: number, font: string, colour: string) => {
      pen.font = `${font} Mukta, sans-serif`;
      pen.fillStyle = colour;
      pen.fillText(text, 60, y, 960);
    };
    pen.fillStyle = '#d5e4f1';
    pen.fillRect(0, 0, 1080, 720);
    write(t.photoTitle, 92, '700 48px', '#1b1f24');
    pen.drawImage(picture, 60, 124, 960, 591);
    pen.fillStyle = '#ffffff';
    pen.fillRect(0, 720, 1080, 324);
    write(empty ? t.empty : summary, 790, '700 40px', '#1b1f24');
    write(formatRupees(price), 892, '700 104px', '#a83a1c');
    const wallLine = `${formatRupees(WALL_RATE)} × ${figure(area)} ${s.units['sq ft']}`;
    write(`${wallLine} = ${formatRupees(base)} + ${GST_LABEL} ${formatRupees(gst)}`, 942, '700 30px', '#1b1f24');
    write(t.note, 984, '400 26px', '#4b525a');
    if (colour !== 'bare') write(t.photoColour(t.colours[colour]), 1022, '400 26px', '#4b525a');
    pen.fillStyle = '#1b1f24';
    pen.fillRect(0, 1044, 1080, 80);
    write(`${BUSINESS_NAME}  ·  ${PHONE_MAIN.label}`, 1096, '700 38px', '#ffffff');

    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
    if (!blob) return;
    const link = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: 'boundary-wall-price.png'
    });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    setStatus(t.saved);
  };

  const radio = <T extends string | number>(
    name: string,
    value: T,
    checked: boolean,
    onPick: (value: T) => void,
    main: string,
    sub?: string
  ) => (
    <label key={value} className="choice">
      <input type="radio" name={`${id}-${name}`} value={value} checked={checked} onChange={() => onPick(value)} />
      <span className="choice-main">{main}</span>
      {sub && <span className="choice-sub">{sub}</span>}
    </label>
  );

  return (
    <section
      className={`${raised ? 'raised' : 'section section-concrete'} daam${compact ? ' daam-compact' : ''}`}
      id="daam"
      data-track="calculator"
    >
      <div className="wrap">
        <div className="panel">
          {/* The full version is numbered steps; CSS counts them, so a hidden step leaves no gap */}
          <div className={compact ? 'panel-main' : 'panel-main daam-steps'} ref={choicesRef}>
            <h2>{t.heading}</h2>
            <p>{t.intro}</p>

            <fieldset className={compact ? undefined : 'daam-step'}>
              <legend>{t.presetsLabel}</legend>
              <div className="presets">
                {(Object.keys(PRESETS) as Preset[]).map((key) => {
                  const { Icon, front: f, depth: d } = PRESETS[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      className="preset"
                      aria-pressed={active === key}
                      onClick={() => choosePreset(key)}
                    >
                      <Icon aria-hidden="true" />
                      {t.presets[key]}
                      <small>{t.plotSize(figure(f), figure(d))}</small>
                    </button>
                  );
                })}
              </div>

              {!compact && (
                <>
                  <fieldset className="daam-mode">
                    <legend>{t.modeLabel}</legend>
                    <div className="segmented">
                      {radio('mode', 'plot', plotMode, setMode, t.modePlot)}
                      {radio('mode', 'length', !plotMode, setMode, t.modeLength)}
                    </div>
                  </fieldset>

                  {plotMode ? (
                    <>
                      <div className="size-row">
                        <Stepper id={`${id}-front`} name="front" label={t.front} value={front} onChange={setFront} />
                        <Stepper id={`${id}-depth`} name="depth" label={t.depth} value={depth} onChange={setDepth} />
                      </div>
                      {/* Most plots need all four sides, so leaving one out is asked as a question */}
                      <details className="daam-sides">
                        <summary>
                          {t.sidesQuestion}
                          {!allSides && <span className="daam-sides-off">{t.sidesOff(removedSides)}</span>}
                        </summary>
                        <div className="plan">
                          <div
                            className="plan-land"
                            style={{ '--r': Math.min(3, Math.max(0.6, frontFt / depthFt)) } as React.CSSProperties}
                          >
                            <p className="plan-size">
                              <b>{t.plotSize(figure(frontFt), figure(depthFt))}</b>
                              {t.plotArea(figure(round(frontFt * depthFt)))}
                            </p>
                            {SIDES.map((side) => (
                              <button
                                key={side}
                                type="button"
                                className={`plan-side plan-${side}`}
                                aria-pressed={sides[side]}
                                aria-label={t.sideWall(t.sides[side])}
                                onClick={() => setSides((now) => ({ ...now, [side]: !now[side] }))}
                              >
                                {side === 'front' && gateWidth > 0 && (
                                  <span className="plan-gate" style={{ width: `${(gateWidth / frontFt) * 100}%` }} />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                        <p className="daam-hint">{t.sidesHint}</p>
                      </details>
                    </>
                  ) : (
                    <div className="size-row">
                      <Stepper id={`${id}-length`} name="length" label={t.length} value={length} onChange={setLength} />
                    </div>
                  )}
                </>
              )}
            </fieldset>

            <fieldset className={compact ? 'daam-heights' : 'daam-heights daam-step'}>
              <legend>{t.height}</legend>
              <div className="choice-row">
                {WALL_HEIGHTS.map((h) =>
                  radio('height', h, height === h, setHeight, t.feet(h), formatRupees(addGst(wall * h * WALL_RATE).total))
                )}
              </div>
            </fieldset>

            {!compact && gateShown && (
              <fieldset className="daam-gates daam-step">
                <legend>{t.gate}</legend>
                <div className="choice-row">
                  {gateChoices.map((width) =>
                    radio('gate', width, gateWidth === width, setGate, width ? t.feet(width) : t.gateNone)
                  )}
                </div>
              </fieldset>
            )}

            {!compact && (
              <label className="field daam-district daam-step">
                <span>{t.district}</span>
                <select name="district" value={district} onChange={(event) => setDistrict(event.target.value)}>
                  <option value="">{t.choose}</option>
                  {/* The yard is near Varanasi, so most buyers live in these districts */}
                  <optgroup label={t.nearby}>
                    {NEARBY_DISTRICTS.map((en) => (
                      <option key={en} value={en}>
                        {lang === 'en' ? en : nameOf(en)}
                      </option>
                    ))}
                  </optgroup>
                  {districts.map(({ state, names }) => (
                    <optgroup key={state[0]} label={state[lang === 'en' ? 0 : 1]}>
                      {names.map(([en, hi]) => (
                        <option key={en} value={en}>
                          {lang === 'en' ? en : hi}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            )}

            {compact && (
              <a href={`${localPath(lang, '/boundary-wall-price/')}#daam`} className="daam-more">
                {t.ownSize}
                <ArrowRight aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="panel-side">
            <div className="daam-drawing" ref={drawingRef}>
              <WallDrawing height={height} length={wall} gate={gateWidth > 0} label={summary} colour={colour} />
            </div>
            <p className="draw-note">{t.caption}</p>
            {!compact && (
              <fieldset className="swatches">
                <legend>{t.colourLabel}</legend>
                <div className="swatch-row">
                  {(Object.keys(WALL_COLOURS) as WallColour[]).map((key) => (
                    <label key={key} className="swatch" style={{ '--c': WALL_COLOURS[key].panel } as React.CSSProperties}>
                      <input
                        type="radio"
                        name={`${id}-colour`}
                        value={key}
                        checked={colour === key}
                        onChange={() => setColour(key)}
                        aria-label={t.colours[key]}
                      />
                      <span />
                    </label>
                  ))}
                  <span className="swatch-name">{t.colours[colour]}</span>
                </div>
              </fieldset>
            )}
            <div className="calc-result daam-result" id="daam-price">
              <p className="daam-summary">{summary}</p>
              <Bill rate={WALL_RATE} quantity={area} unit="sq ft" totalRef={priceRef} />
              <p className="sr-only" aria-live="polite">
                {`${summary}. ${s.total}: ${formatRupees(price)}`}
              </p>
              {!empty && !compact && (
                <p className="daam-per-foot">{t.perFoot(formatRupees(addGst(height * WALL_RATE).total))}</p>
              )}
              <p className="daam-note">{t.note}</p>
              {!empty && (
                <>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-whatsapp"
                    data-product="boundary-wall"
                  >
                    <WhatsAppIcon />
                    {t.whatsapp}
                  </a>
                  {!compact && (
                    <div className="daam-tools">
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(message(true))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tool"
                        data-product="boundary-wall-family"
                      >
                        <Users aria-hidden="true" />
                        {t.family}
                      </a>
                      <button type="button" className="tool" onClick={copy}>
                        <Copy aria-hidden="true" />
                        {t.copy}
                      </button>
                      <button type="button" className="tool" onClick={savePhoto}>
                        <Download aria-hidden="true" />
                        {t.save}
                      </button>
                    </div>
                  )}
                </>
              )}
              <p className="daam-status" role="status">
                {status}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
