import Script from 'next/script';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import './allmorrow.css';
import "./allmorrow-footer.css";
export const metadata: Metadata = {
  metadataBase: new URL('https://www.allmorrow.com'),
  title: { default: 'aRed | Love, made intentional | Allmorrow', template: '%s | aRed' },
  description: 'Create personal letters, memory jars, artwork and meaningful gifts with aRed from Allmorrow.',
  manifest: '/aRed/manifest.webmanifest',
  icons: {
    icon: [{ url: "https://www.allmorrow.com/favicon-rounded.png", type: "image/png", sizes: "256x256" }],
    shortcut: "https://www.allmorrow.com/favicon-rounded.png",
    apple: "https://www.allmorrow.com/favicon-rounded.png",
  },
  applicationName: 'aRed',
  robots: {index:false,follow:false},
};
export const viewport: Viewport = { themeColor: '#070707', colorScheme: 'light dark' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><Script src="/aRed/allmorrow-navigation-b01.js" strategy="beforeInteractive"/><script dangerouslySetInnerHTML={{__html:`/* AM_B11_INSTALL */window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.aredInstallPrompt=e});window.addEventListener('appinstalled',function(){delete window.aredInstallPrompt})`}} />{children}<script dangerouslySetInnerHTML={{__html:`try{document.documentElement.classList.toggle('dark',localStorage.getItem('ared-theme')==='dark')}catch{};if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/aRed/sw.js',{scope:'/aRed/'}).catch(()=>{}))}`}} /></body></html>;
}
