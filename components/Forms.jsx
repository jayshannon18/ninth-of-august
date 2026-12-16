'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Arrow, ContactDetails } from './Studio';
import { services, plans, findService, mediaTypes, durations, budgets, usages, terms, money, studio, bookLink } from './catalog';

function Field({ label, name, options, optional = false, value, onChange, prompt = 'Select one', disabled = false }) {
  return <label>{label}{optional && <small>Optional</small>}
    <select disabled={disabled} required={!optional} name={name} value={value} onChange={e => onChange(e.target.value)}>
      <option value="">{prompt}</option>
      {options.map(option => typeof option === 'string'
        ? <option key={option}>{option}</option>
        : <option key={option.id} value={option.id}>{option.name || option.title}</option>)}
    </select>
  </label>;
}

function Scope({ data, update, required = false }) {
  return <>
    <label className="full">Deliverables{!required && <small>Optional</small>}
      <input required={required} maxLength={240} name="deliverables" value={data.deliverables || ''} placeholder="e.g. 2 vertical films and 10 stills" onChange={e => update({deliverables:e.target.value})}/>
    </label>
    <Field label="Where will this run?" optional={!required} name="usage" options={usages} value={data.usage || ''} onChange={usage => update({usage})}/>
    <Field label="Licensing period" optional={!required} name="term" options={terms} value={data.term || ''} onChange={term => update({term})}/>
    <Field label={data.service === 'monthly' ? 'Monthly budget' : 'Campaign budget'} optional={!required} name="budget" options={budgets} value={data.budget || ''} onChange={budget => update({budget})}/>
  </>;
}

function Shell({ title, text, aside, children }) {
  return <section className="wrap band form-layout">
    <div className="form-aside">
      <div className="eyebrow dot">9th of August · Frisco, TX</div>
      <h1>{title}</h1><p>{text}</p>{aside}<ContactDetails/>
    </div>
    <div className="form-area">{children}</div>
  </section>;
}

async function post(path, details) {
  const result = await fetch('/api/' + path, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(details),
  });
  const json = await result.json();
  if (!result.ok) throw new Error('Unable to submit');
  return json;
}

const briefHints = {
  commercial: 'What are you promoting, where will the ad run and when does it launch?',
  product: 'How many products, variations and photos do you need? Include your store link and deadline.',
  restaurant: 'Which dishes or event should we film? Include the location and your best prep or service window.',
  'real-estate': 'Which city, how many homes and what square footage? Include staging and listing dates if known.',
  brand: 'What are you launching, who will be on camera and which channels need content?',
};

export function Booking({ initial = {}, estimate = '' }) {
  const [data, setData] = useState(initial);
  const [state, setState] = useState('ready');
  const update = patch => setData(prev => ({...prev, ...patch}));
  const monthly = data.service === 'monthly';
  const canShip = ['film','product','monthly','brand'].includes(data.service) && data.plan !== 'menu';
  const heading = useRef(null);
  const plan = plans.find(p => p.id === data.plan);
  const service = findService(data.service);
  async function submit(event) {
    event.preventDefault();
    if (state === 'sending') return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setState('sending');
    const context = [
      monthly && plan && 'Monthly plan — ' + plan.title,
      canShip && data.ship && 'Ship product to the Frisco studio',
      data.location && 'Location — ' + data.location,
      data.mediaType && 'Media — ' + data.mediaType,
      data.duration && 'Coverage — ' + data.duration,
      data.deliverables && 'Deliverables — ' + data.deliverables,
      data.usage && 'Usage — ' + data.usage,
      data.term && 'License — ' + data.term,
      data.budget && (monthly ? 'Monthly budget — ' : 'Budget — ') + data.budget,
      estimate && 'Preliminary estimate — ' + estimate,
    ].filter(Boolean);
    try {
      const result = await post('contact', { name:fields.name, email:fields.email, phone:fields.phone,
        projectType:service?.name || 'Other', message:[fields.message, ...context].join('\n\n') });
      setState(result.sent ? 'sent' : 'error');
      if (result.sent) requestAnimationFrame(() => heading.current?.focus());
    } catch { setState('error'); }
  }
  return <Shell title={<>Book a <em>production.</em></>}
    text={canShip && data.ship ? 'Tell us about your product, timing and return needs. We’ll confirm the shot list and shipping details before you send anything.' :
      'Tell us what you’re making and when you need it. We’ll follow up with availability, scope and next steps. This inquiry doesn’t reserve a date.'}
    aside={!estimate && <Link className="text-link" href={service ? '/pricing?service=' + service.id : '/pricing'}>Get a preliminary estimate <Arrow/></Link>}>
    {state === 'sent' ? <div role="status"><h2 tabIndex="-1" ref={heading}>Inquiry <em>received.</em></h2>
      <p>Thanks for reaching out. We’ll follow up by email about your project.</p>
      <Link href="/work" className="text-link">Back to the portfolio <Arrow/></Link></div> :
    <form onSubmit={submit} className="field-grid">
      <label>Name<input autoComplete="name" required name="name" maxLength={100}/></label>
      <label>Email<input autoComplete="email" required type="email" name="email" maxLength={254} defaultValue={initial.email || ''}/></label>
      <label>Phone <small>Optional</small><input autoComplete="tel" type="tel" name="phone" maxLength={40}/></label>
      <Field label="Project type" name="projectType" disabled={!!estimate} value={data.service || ''} options={[...services,{id:'other',name:'Other'}]} onChange={service => update({service, plan:'', ship:false})}/>
      {monthly && <Field label="Monthly plan" name="plan" optional options={plans} value={data.plan || ''} onChange={plan => update({plan, ship:plan === 'menu' ? false : data.ship})} prompt="Help me choose"/>}
      {canShip && <label className="full check"><input type="checkbox" name="shipping" checked={!!data.ship} onChange={e => update({ship:e.target.checked})}/>I’d like to ship my product to your studio</label>}
      {estimate && <p className="full summary">Your estimate of {estimate} includes {initial.duration} of coverage in {initial.location}. We’ll include it with your inquiry.</p>}
      <Scope data={data} update={update}/>
      <label className="full">Project details<textarea name="message" required rows="4" maxLength={3500} placeholder={briefHints[data.service] || 'What’s the idea, location and deadline?'}/></label>
      {state === 'error' && <p className="full error" role="alert">We couldn’t send your inquiry. Try again or email <a href={'mailto:' + studio.email}>{studio.email}</a> directly.</p>}
      <div className="full"><button className="button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send inquiry'} <Arrow/></button></div>
    </form>}
  </Shell>;
}

const steps = ['Production', 'Usage & deliverables', 'Location & estimate'];
function blank(service = '') {
  return {service, mediaType:findService(service)?.media || '', duration:'', location:'', email:''};
}
export function Estimate({ service }) {
  const [data,setData] = useState(() => blank(service));
  const [step,setStep] = useState(0);
  const [status,setStatus] = useState('ready');
  const [quote,setQuote] = useState(null);
  const title = useRef(null);
  const update = patch => setData(prev => ({...prev, ...patch}));
  const active = findService(data.service);
  const monthly = data.service === 'monthly';
  const range = (low, high) => low === high ? money(low) : money(low) + ' – ' + money(high);
  const total = quote ? range(quote.totalMin,quote.totalMax) : '';
  function go(n) {
    setStep(n);
    setStatus('ready');
    requestAnimationFrame(() => {
      title.current?.focus({preventScroll:true});
      title.current?.scrollIntoView({block:'nearest'});
    });
  }
  async function next(event) {
    event.preventDefault();
    if (step < 2) { go(step+1); return; }
    if (status === 'waiting') return;
    setStatus('waiting');
    try {
      const result = await post('quote',data);
      if (!Number.isFinite(result.totalMin)) throw new Error('No quote');
      setQuote(result);
      go(3);
    } catch { setStatus('error'); }
  }
  if (status === 'booking') return <Booking initial={data} estimate={total}/>;
  return <Shell title={<>Plan your <em>budget.</em></>}
    text="Get a preliminary production estimate including travel from Frisco. Licensing, talent, props and locations are quoted separately."
    aside={<Link className="text-link" href={active ? bookLink(active.id) : '/book'}>Talk to the studio <Arrow/></Link>}>
    <div className="progress" role="status" ref={title} tabIndex="-1">{step < 3 ? 'Step ' + (step+1) + ' of 3 · ' + steps[step] : 'Preliminary estimate'}</div>
    {step === 3 ? <div className="result">
      <h2>{total}</h2>
      <p>{active.name} · {data.mediaType} · {data.duration}</p>
      <dl><div><dt>Creative fee</dt><dd>{range(quote.creativeFeeMin,quote.creativeFeeMax)}</dd></div>
        <div><dt>Travel</dt><dd>{quote.travelFee === 0 ? 'Included' : money(quote.travelFee)}</dd></div></dl>
      <p>{quote.travelNote}</p><p>Estimated delivery — {quote.turnaround}</p>
      <p>{data.deliverables} · {data.usage} · {data.term}</p>
      {data.email && <p role="status">{quote.emailSent ? 'A copy was sent to ' + data.email + '.' : 'We couldn’t email a copy. Your estimate is shown here.'}</p>}
      <div className="actions"><button className="button" onClick={() => { setStatus('booking'); window.scrollTo(0,0); }}>Book this project <Arrow/></button>
        <button className="text-link" onClick={() => { setData(blank());setQuote(null);go(0); }}>Start over</button></div>
    </div> :
    <form className="field-grid" onSubmit={next}>
      {step === 0 && <>
        <Field label="Project type" name="service" options={services} value={data.service} onChange={id => update({service:id, mediaType:findService(id)?.media || ''})}/>
        {!monthly && <>
          <Field label="Services needed" name="mediaType" options={mediaTypes} value={data.mediaType} onChange={mediaType => update({mediaType})}/>
          <Field label="Shoot duration" name="duration" options={durations} value={data.duration} onChange={duration => update({duration})}/>
          {active?.price && <p className="full summary">Starting price for {active.name.toLowerCase()} — {money(active.price)}.</p>}
        </>}
        {monthly && <div className="full"><p>We price monthly plans around your shoot schedule, usage and deliverables.</p><div className="actions"><Link className="button" href={bookLink('monthly')}>Request a monthly proposal <Arrow/></Link><Link href="/monthly-content" className="text-link">Compare plans <Arrow/></Link></div></div>}
      </>}
      {step === 1 && <Scope data={data} update={update} required/>}
      {step === 2 && <>
        <label className="full">Shoot location<input name="location" required maxLength={120} placeholder="City and state" value={data.location} onChange={e => update({location:e.target.value})}/></label>
        <label className="full">Email me a copy <small>Optional</small><input type="email" name="email" autoComplete="email" maxLength={254} value={data.email} onChange={e => update({email:e.target.value})}/></label>
        <p className="full summary">{active.name} · {data.mediaType} · {data.duration}<br/>{data.deliverables} · {data.usage} · {data.term} · {data.budget}</p>
      </>}
      {status === 'error' && <p className="full error" role="alert">The estimate is unavailable right now. Try again or <button type="button" onClick={() => setStatus('booking')}>send your brief to the studio</button>.</p>}
      {!monthly && <div className="full actions">
        {step > 0 && <button className="text-link" type="button" disabled={status === 'waiting'} onClick={() => go(step-1)}><Arrow direction="left"/> Back</button>}
        <button className="button" type="submit" disabled={status === 'waiting'}>{status === 'waiting' ? 'Calculating…' : step === 2 ? 'Get my estimate' : 'Continue'} <Arrow direction="right"/></button>
      </div>}
    </form>}
  </Shell>;
}
