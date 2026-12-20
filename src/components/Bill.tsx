import React from 'react';
import { addGst, formatRupees, GST_LABEL, PricedProduct } from '../config/prices';
import { useStrings } from '../i18n';
import { useCountUp } from '../utils/useCountUp';

interface BillProps {
  /** Rupees for one unit, without GST */
  rate: number;
  quantity: number;
  unit: PricedProduct['unit'];
  /** On the total, so a calculator can tell when it is on screen */
  totalRef?: React.Ref<HTMLDivElement>;
}

/** The price as a short bill: the wall at our rate, the GST on it, then the total. */
export function Bill({ rate, quantity, unit, totalRef }: BillProps) {
  const t = useStrings();
  const { base, gst, total } = addGst(rate * quantity);
  const shownTotal = useCountUp(total);
  return (
    <dl className="bill">
      {quantity > 0 && (
        <>
          <div>
            <dt>{`${formatRupees(rate)} × ${quantity.toLocaleString('en-IN')} ${t.units[unit]}`}</dt>
            <dd>{formatRupees(base)}</dd>
          </div>
          <div>
            <dt>{GST_LABEL}</dt>
            <dd>{formatRupees(gst)}</dd>
          </div>
        </>
      )}
      <div className="bill-total" ref={totalRef}>
        <dt>{t.total}</dt>
        <dd>
          {/* The moving number is for the eye only */}
          <span aria-hidden="true">{formatRupees(shownTotal)}</span>
          <span className="sr-only">{formatRupees(total)}</span>
        </dd>
      </div>
    </dl>
  );
}
