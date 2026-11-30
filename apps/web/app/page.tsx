import Link from 'next/link';import {Brand} from '@/components/brand';
import {getSession} from '@/lib/session';
import '../public/brand/homepage.css';
import {ParentNavigation} from '@/components/parent-navigation';
import {ParentFooter} from '@/components/parent-footer';
import type {Metadata} from 'next';
export const metadata: Metadata={alternates:{canonical:'https://www.allmorrow.com/aRed'},robots:{index:true,follow:true},openGraph:{title:'aRed | Allmorrow',description:'Make meaningful letters, memories and gifts.',url:'https://www.allmorrow.com/aRed',siteName:'Allmorrow'}};
const studioActions = [
  ['Write a Letter', '/studio/editor?tool=love-letter'],
  ['Share a Memory', '/studio/editor?tool=memory-jar'],
  ['Draw & Share', '/studio/editor?tool=art4u'],
  ['Goodie & Gift', '/goodies'],
] as const;
const featureCards=[
  ['Capsule','Send a moment to the future.','/aRed/brand/mwahli-card-capsule.webp'],
  ['Creators','Commission something unique.','/aRed/brand/mwahli-card-creators.webp'],
  ['Gifts','Thoughtfully curated.','/aRed/brand/mwahli-card-gifts.webp']
];
export default async function Landing(){
const signedIn = Boolean(await getSession({allowLocalPreview: false}));

return <main className="mwahli-cinematic"><ParentNavigation/>
<header className="mwahli-public-nav"><Brand href={signedIn ? "/home" : "/"}/><div className="nav-actions">{!signedIn && <Link href="/login">Sign in</Link>}<Link className="send-love" href="/studio">Send love</Link></div></header>
<section className="cinematic-hero mwahli-textured">
  <div className="hero-copy-new"><h1>Love, made<br/>intentional.</h1><div className="hero-actions"><Link href="/studio" className="primary-love">Start creating</Link></div></div>
  <img className="home-hero-art" fetchPriority="high" src="/aRed/brand/mwahli-envelope-hero.webp" alt="Cream envelope wrapped in a burgundy ribbon with a jeweled heart"/>
</section>
<section className="home-studio" aria-label="aRed Studio">
  <h2>Turn words, memories, voice and private media into a recipient experience.</h2>
  <nav className="home-studio-stack" aria-label="Studio tools">
    {studioActions.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
  </nav>
</section>
<section className="emotion-grid">{featureCards.map(([t,d,img])=><article className="emotion-card" key={t}><div className="emotion-photo"><img src={img} alt="" loading="lazy" decoding="async"/></div><div className="emotion-copy"><span>{t}</span><b>{d}</b></div></article>)}</section>
<ParentFooter/>
</main>}
