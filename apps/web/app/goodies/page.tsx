'use client';

import Link from 'next/link';
import {GiftScene} from '@/components/gift-scenes';
import {GiftArtwork, premiumDesigns, isPremiumGift} from '@/components/premium-gifts';
import {isSurpriseStyle,surpriseStyles,type SurpriseStyle} from '@/lib/surprise-styles';
import {useEffect, useState} from 'react';
import {buttonClass, inputClass, softButton} from '@/components/client-kit';

type Surprise = {name:string; occasion:string; note:string; gift:string};
const empty:Surprise = {name:'', occasion:'Just because', note:'', gift:''};

export default function Goodies(){
  const [editing,setEditing]=useState(false);
  const [style,setStyle]=useState<SurpriseStyle|null>(null);
  const [draft,setDraft]=useState(empty);
  const [received,setReceived]=useState<Surprise|null>(null);
  const [step,setStep]=useState(0);
  const [url,setUrl]=useState('');
  const [copyStatus,setCopyStatus]=useState('');
  const [error,setError]=useState('');
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    function open(){
      const chosen=new URLSearchParams(location.search).get('style');
      setStyle(isSurpriseStyle(chosen)?chosen:null);
      setEditing(false); setUrl('');
      setDraft({...empty,occasion:isPremiumGift(chosen)?premiumDesigns[chosen].occasion:empty.occasion});
      setReceived(null);
      setError('');
      setStep(0);
      if(location.hash){
        const p=new URLSearchParams(location.hash.slice(1));
        const surprise={name:p.get('name')||'',occasion:p.get('occasion')||'',note:p.get('note')||'',gift:p.get('gift')||''};
        if(Object.values(surprise).every(v=>v.length<=500)&&Boolean(surprise.name.trim()&&surprise.occasion.trim()&&surprise.note.trim()&&(isPremiumGift(chosen)||surprise.gift.trim())))setReceived(surprise);
        else setError('This surprise link is incomplete.');
      }
      setReady(true);
    }
    open();
    window.addEventListener('hashchange',open);
    window.addEventListener('popstate',open);
    return ()=>{window.removeEventListener('hashchange',open);window.removeEventListener('popstate',open);};
  },[]);
  function update(key:keyof Surprise,value:string){
    setDraft({...draft,[key]:value});
    setUrl('');setCopyStatus('');
  }
  return <main className={"vg-page mx-auto px-5 py-12 "+(!style&&!received?"max-w-6xl":"max-w-xl")}>
    <Link href="/" className="text-sm">← aRed</Link>
    {ready&&!received&&!error&&!style&&<section className="vg-library"><h1>Virtual gifts</h1><p>For the moments that deserve something more than a message.</p><div className="vg-grid">{Object.entries(premiumDesigns).map(([key,d])=><a className="vg-tile" key={key} href={'/aRed/goodies?style='+key}><GiftArtwork style={key as keyof typeof premiumDesigns}/><span><b>{d.title}</b><small>{d.subtitle}</small></span></a>)}</div><h2>Signature experiences</h2><div className="vg-originals">{Object.entries(surpriseStyles).filter(([key])=>!isPremiumGift(key)).map(([key,title])=><a className="vg-original" key={key} href={'/aRed/goodies?style='+key}>{title}<span aria-hidden="true">→</span></a>)}</div></section>}
    {ready&&!received&&!error&&style&&!editing&&<>
      <h1 className="mt-6 font-serif text-3xl">{surpriseStyles[style]}</h1>
      <GiftScene style={style} data={{name:draft.name||'you',occasion:draft.occasion,note:draft.note||(isPremiumGift(style)?premiumDesigns[style].message:'I still remember you running alongside the train, waving until the platform ran out.'),gift:draft.gift||(isPremiumGift(style)?'':'Two train tickets this Sunday. This time we get on together.')}}/>
      <button className={buttonClass+' mt-4'} onClick={()=>setEditing(true)}>Make this yours</button>
    </>}
    {ready&&(error?<p role="alert">{error}</p>:received&&style?<GiftScene data={received} style={style}/>:received?<section className="mt-8 rounded-3xl bg-petal p-8 text-center text-wine" aria-live="polite">
      <p>{received.occasion}</p><h1 className="my-4 break-words font-serif text-4xl">For {received.name}</h1>
      {step===0&&<img className="mx-auto mb-4 w-44" src="/aRed/brand/mwahli-envelope-hero.webp" alt="Burgundy ribbon envelope"/>}
      {step>0&&<p className="my-6 whitespace-pre-wrap break-words">{received.note}</p>}
      {step===2&&<div className="rounded-2xl bg-white p-5"><h2 className="font-serif text-2xl">Your gift</h2><p className="mt-2 whitespace-pre-wrap break-words">{received.gift}</p></div>}
      <button className={softButton+' mt-5'} onClick={()=>setStep((step+1)%3)}>{['Open your card','Unwrap your gift','Open again'][step]}</button>
    </section>:editing&&style?<form className="mt-8 grid gap-5" onSubmit={e=>{
      e.preventDefault();
      const share=new URL('/aRed/goodies','https://www.allmorrow.com');
      share.searchParams.set('style',style);share.hash=new URLSearchParams(draft).toString();setUrl(share.toString());
    }}>
      <h1 className="font-serif text-4xl">{style?surpriseStyles[style]:'Virtual gifts'}</h1>
      <p>{isPremiumGift(style)?"Personalize your card with a message from the heart.":"A personal note, followed by a gift you promise."}</p>
      <label>For<input required maxLength={70} pattern=".*\S.*" className={inputClass} value={draft.name} onChange={e=>update('name',e.target.value)}/></label>
      <label>Occasion<input required maxLength={80} pattern=".*\S.*" list="occasions" className={inputClass} value={draft.occasion} onChange={e=>update('occasion',e.target.value)}/></label>
      <datalist id="occasions">{['Just because','Anniversary','Birthday','Thank you','Congratulations'].map(x=><option key={x}>{x}</option>)}</datalist>
      <label>Your note<textarea required maxLength={500} className={inputClass} placeholder="I still think about how you showed up for me." value={draft.note} onChange={e=>update('note',e.target.value)}/></label>
      <label>{isPremiumGift(style)?"Extra message (optional)":"Your gift"}<textarea required={!isPremiumGift(style)} maxLength={500} className={inputClass} placeholder="Saturday breakfast is on me. Pick your favourite café." value={draft.gift} onChange={e=>update('gift',e.target.value)}/></label>
      <button className={buttonClass} disabled={!draft.name.trim()||!draft.occasion.trim()||!draft.note.trim()||(!isPremiumGift(style)&&!draft.gift.trim())}>Create shareable link</button>
      {url&&<div className="grid gap-3"><label>Share this link<input readOnly className={inputClass} value={url} onFocus={e=>e.target.select()}/></label><p className="text-sm">Anyone with this link can read your message. Do not include confidential information.</p><button type="button" className={softButton} onClick={async()=>{try{await navigator.clipboard.writeText(url);setCopyStatus("Link copied")}catch{setCopyStatus("Select and copy the link above")}}}>Copy link</button><span role="status">{copyStatus}</span><a className={softButton} href={url} target="_blank" rel="noreferrer">Preview surprise</a></div>}
    </form>:null)}
  </main>;
}
