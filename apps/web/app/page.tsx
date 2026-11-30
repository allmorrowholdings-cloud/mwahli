import Link from 'next/link';
import '../public/brand/homepage.css';
import {ParentNavigation} from '@/components/parent-navigation';
import {ParentFooter} from '@/components/parent-footer';
import type {Metadata} from 'next';
export const metadata: Metadata = {"title":{"absolute":"aRed | Personalized letters and virtual gifts | Allmorrow"},"description":"Create personalized letters, memory jars, artwork, virtual hugs and interactive digital gifts with aRed.","alternates":{"canonical":"https://www.allmorrow.com/aRed"},"robots":{"index":true,"follow":true},"openGraph":{"title":"aRed | Personalized letters and virtual gifts | Allmorrow","description":"Create personalized letters, memory jars, artwork, virtual hugs and interactive digital gifts with aRed.","url":"https://www.allmorrow.com/aRed","siteName":"Allmorrow","type":"website","images":[{"url":"https://www.allmorrow.com/social-b08/aRed.jpg","width":1200,"height":630,"alt":"aRed | Personalized letters and virtual gifts"}]},"twitter":{"card":"summary_large_image","title":"aRed | Personalized letters and virtual gifts | Allmorrow","description":"Create personalized letters, memory jars, artwork, virtual hugs and interactive digital gifts with aRed.","images":["https://www.allmorrow.com/social-b08/aRed.jpg"]}};
const studioActions = [
  ['Write a Letter', '/studio/editor?tool=love-letter'],
  ['Share a Memory', '/studio/editor?tool=memory-jar'],
  ['Draw & Share', '/studio/editor?tool=art4u'],
  ['Virtual gifts', '/goodies'],
] as const;
const featureCards=[
  ['Capsule','Send a moment to the future.','/aRed/brand/mwahli-card-capsule.webp'],
  ['Creators','Commission something unique.','/aRed/brand/mwahli-card-creators.webp'],
  ['Gifts','Thoughtfully curated.','/aRed/brand/mwahli-card-gifts.webp']
];
export default async function Landing(){
return <main className="mwahli-cinematic"><ParentNavigation/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://www.allmorrow.com/aRed#webpage","url":"https://www.allmorrow.com/aRed","name":"aRed | Personalized letters and virtual gifts | Allmorrow","description":"Create personalized letters, memory jars, artwork, virtual hugs and interactive digital gifts with aRed.","isPartOf":{"@id":"https://www.allmorrow.com/#website"},"publisher":{"@id":"https://www.allmorrow.com/#organization"},"mainEntity":{"@id":"https://www.allmorrow.com/aRed#product"},"breadcrumb":{"@id":"https://www.allmorrow.com/aRed#breadcrumb"}},{"@type":"WebApplication","@id":"https://www.allmorrow.com/aRed#product","name":"aRed","url":"https://www.allmorrow.com/aRed","description":"Create personalized letters, memory jars, artwork, virtual hugs and interactive digital gifts with aRed.","image":"https://www.allmorrow.com/social-b08/aRed.jpg","applicationCategory":"LifestyleApplication","operatingSystem":"Web","publisher":{"@id":"https://www.allmorrow.com/#organization"}},{"@type":"BreadcrumbList","@id":"https://www.allmorrow.com/aRed#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Allmorrow","item":"https://www.allmorrow.com/"},{"@type":"ListItem","position":2,"name":"Our products","item":"https://www.allmorrow.com/products/"},{"@type":"ListItem","position":3,"name":"aRed","item":"https://www.allmorrow.com/aRed"}]}]})}} />

<section className="cinematic-hero mwahli-textured">
  <div className="hero-copy-new"><h1>Love, made<br/>intentional.</h1><div className="hero-actions"><Link href="/studio/editor?tool=love-letter" className="primary-love">Send a letter</Link></div></div>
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
