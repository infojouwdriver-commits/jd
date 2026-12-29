'use client';
import {useState} from 'react';

export default function Estimator({labels, locale}: {labels:string[]; locale:string}) {
  const [values,set] = useState(['4','12','2','5','0.4']);
  const [base,km,rate,min,minute] = values.map(Number);
  const valid = values.every(v => v !== '' && Number(v) >= 0 && Number(v) <= 100000);
  const total = Math.round((base + km * rate + min * minute + Number.EPSILON) * 100) / 100;
  return <>
    <div className="grid grid-cols-2 gap-4">
      {labels.map((label,i) => <label key={label} className={i === 0 ? 'col-span-2' : ''}>
        <span className="block text-sm text-slate-300">{label}</span>
        <input dir="ltr" type="number" step="any" min="0" max="100000" inputMode="decimal" required
          className="mt-2 w-full rounded-lg border border-slate-500 bg-slate-950 p-3 text-white invalid:border-red-400"
          value={values[i]} onChange={event => set(values.map((v,j) => i===j ? event.target.value : v))} />
      </label>)}
    </div>
    <output dir="ltr" className="mt-6 block text-4xl font-semibold tabular-nums text-amber-300">
      {valid ? new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(total) : '—'}
    </output>
  </>;
}
