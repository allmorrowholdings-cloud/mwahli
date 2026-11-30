import Link from 'next/link';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Open aRed',robots:{index:false,follow:false}};
export default function AppWelcome(){return <main style={{minHeight:'100dvh',display:'grid',placeItems:'center',background:'#070707',color:'#fafafa',padding:'max(24px,env(safe-area-inset-top)) 24px max(24px,env(safe-area-inset-bottom))',textAlign:'center'}}>
  <div style={{width:'min(100%,420px)',display:'grid',gap:16}}>
    <img src="/aRed/brand/allmorrow-icon-192.png" width={72} height={72} alt="" style={{margin:'0 auto',borderRadius:16}}/>
    <p style={{fontSize:14,letterSpacing:2}}>aRed</p><h1 style={{fontSize:'clamp(2rem,8vw,3.5rem)',lineHeight:1.05,margin:0,fontFamily:'Georgia,serif'}}>Love, made intentional.</h1>
    <p style={{color:'#bcbcbc'}}>Make something meaningful for someone today.</p>
    <Link href="/studio/editor?tool=love-letter" style={{background:'#fafafa',color:'#111',padding:14,borderRadius:8,fontWeight:600}}>Send a letter</Link>
    <Link href="/studio/editor?tool=memory-jar" style={{border:'1px solid #555',padding:14,borderRadius:8}}>Share a memory</Link>
    <Link href="/studio/editor?tool=art4u" style={{border:'1px solid #555',padding:14,borderRadius:8}}>Draw &amp; share</Link>
    <Link href="/goodies" style={{border:'1px solid #555',padding:14,borderRadius:8}}>Virtual gifts</Link>
    <Link href="/home" style={{padding:12,textDecoration:'underline'}}>My account</Link>
    <Link href="/login" style={{padding:8,color:'#ccc'}}>Sign in</Link>
  </div></main>}
