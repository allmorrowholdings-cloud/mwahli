import Link from 'next/link';
export function Brand({href='/home'}:{href?:string}) {
  return <Link href={href} className="ared-brand" aria-label="aRed home"><img src="/aRed/brand/allmorrow-logo.png" width={40} height={40} alt="Allmorrow"/><span>aRed</span></Link>
}
