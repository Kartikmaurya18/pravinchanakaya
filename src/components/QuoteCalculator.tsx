import React, { useEffect, useState } from 'react';
import { whatsappUrl } from '../config/contact';
import { addGst, formatRupees, products, PricedProduct, ProductKey, wallRate } from '../config/prices';
import { daam } from '../content/daam';
import { useLang, useStrings } from '../i18n';
import { track } from '../utils/analytics';
import { Bill } from './Bill';
import { RoomDrawing, WallDrawing } from './Drawings';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuoteCalculatorProps {
  initialProduct?: ProductKey;
  /** Lets the panel overlap the section above it. */
  raised?: boolean;
}

export function QuoteCalculator({ initialProduct = 'boundary-wall', raised = false }: QuoteCalculatorProps) {
  const lang = useLang();
  const strings = useStrings();
  const t = strings.calc;
  const [form, setForm] = useState({
    product: initialProduct as ProductKey,
    height: '',
    length: '',
    quantity: '',
    place: '',
    gate: '',
    fitting: '',
    name: ''
  });

  const set = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const product: PricedProduct = products[form.product];
  const isWall = product.unit === 'sq ft';
  const rate = form.product === 'boundary-wall' ? wallRate(parseFloat(form.height) || 0) : product.price;

  // Walls are measured by height x length, rooms by number
  const amount = Math.max(
    0,
    isWall
      ? (parseFloat(form.height) || 0) * (parseFloat(form.length) || 0)
      : parseInt(form.quantity, 10) || 0
  );
  const ready = amount > 0;
  const size = isWall
    ? t.wallSize(form.height, form.length, amount.toLocaleString('en-IN'))
    : t.rooms(amount);
  const total = rate === null ? null : addGst(rate * amount).total;

  // Waits until typing stops, so one calculation is one event
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(
      () => track('price_calculated', { product: form.product }),
      1500
    );
    return () => clearTimeout(timer);
  }, [ready, form.product, amount, total]);

  // Lines the customer left blank are dropped from the message
  const labels = t.messageLabels;
  const message = [
    [labels.product, product.name[lang]],
    [labels.size, size],
    [labels.place, form.place],
    [labels.gate, isWall ? form.gate : ''],
    [labels.fitting, isWall ? form.fitting : ''],
    [labels.estimate, total === null ? '' : formatRupees(total)],
    [labels.name, form.name]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');

  const yesNo = (name: 'gate' | 'fitting', label: string) => (
    <fieldset className="yes-no">
      <legend>{label}</legend>
      <div className="choice-row">
        {[t.yes, t.no].map((answer) => (
          <label key={answer} className="choice">
            <input type="radio" name={name} value={answer} checked={form[name] === answer} onChange={set} />
            <span className="choice-main">{answer}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const number = (name: 'height' | 'length' | 'quantity', label: string) => (
    <label className="field">
      <span>{label}</span>
      <input name={name} type="number" inputMode="decimal" min="0" value={form[name]} onChange={set} />
    </label>
  );

  return (
    <section className={raised ? 'raised' : 'section section-concrete'} id="quote" data-track="calculator">
      <div className="wrap">
        <div className="panel">
          <div className="panel-main">
            <h2>{t.heading}</h2>
            <p>{t.intro}</p>
            <form className="calc-form" onSubmit={(event) => event.preventDefault()}>
              <label className="field field-wide">
                <span>{t.product}</span>
                <select name="product" value={form.product} onChange={set}>
                  {Object.entries(products).map(([key, item]) => (
                    <option key={key} value={key}>
                      {item.name[lang]}
                    </option>
                  ))}
                </select>
              </label>
              {isWall ? (
                <>
                  {number('height', t.height)}
                  {number('length', t.length)}
                </>
              ) : (
                number('quantity', t.quantity)
              )}
              <label className="field field-wide">
                <span>{t.place}</span>
                <input name="place" type="text" value={form.place} onChange={set} />
              </label>
              {isWall && yesNo('gate', t.gate)}
              {isWall && yesNo('fitting', t.fitting)}
              <label className="field field-wide">
                <span>{t.name}</span>
                <input name="name" type="text" autoComplete="name" value={form.name} onChange={set} />
              </label>
            </form>
          </div>
          <div className="panel-side">
            {isWall ? (
              <WallDrawing
                height={Math.max(0, parseFloat(form.height) || 0)}
                length={Math.max(0, parseFloat(form.length) || 0)}
                gate={form.gate === t.yes}
                label={t.summary}
              />
            ) : (
              <RoomDrawing count={amount} label={t.roomSummary} />
            )}
            <p className="draw-note">{t.drawing}</p>
            <div className="calc-result" aria-live="polite">
              {ready ? (
                <>
                  <p className="calc-size">{size}</p>
                  {rate !== null && (
                    <>
                      <Bill rate={rate} quantity={amount} unit={product.unit} />
                      <p className="daam-note">{daam[lang].note}</p>
                    </>
                  )}
                  <a
                    href={whatsappUrl(`${t.messageTitle}\n${message}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-whatsapp"
                    data-product={form.product}
                  >
                    <WhatsAppIcon />
                    {strings.getPrice}
                  </a>
                </>
              ) : (
                <p>{t.empty}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
