'use client';
import {useEffect,useState} from 'react';
type Prompt = Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>};
type InstallWindow = Window & {aredInstallPrompt?:Prompt};
export function ARedInstall(){
  const [installed,setInstalled]=useState(false),[help,setHelp]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia('(display-mode: standalone)');
    const sync=()=>setInstalled(media.matches||(navigator as Navigator & {standalone?:boolean}).standalone===true);
    const done=()=>{setInstalled(true);setHelp(false)};
    sync();media.addEventListener('change',sync);window.addEventListener('appinstalled',done);
    return ()=>{media.removeEventListener('change',sync);window.removeEventListener('appinstalled',done)};
  },[]);
  async function install(){const w=window as InstallWindow;const p=w.aredInstallPrompt;
    if(p){delete w.aredInstallPrompt;try{await p.prompt();const choice=await p.userChoice;setHelp(choice.outcome!=='accepted');return}catch{}}
    setHelp(true);
  }
  if(installed)return <p>You're using the installed aRed app.</p>;
  return <div style={{display:'grid',gap:12}}><button type="button" onClick={()=>void install()} aria-expanded={help} style={{border:'1px solid #999',padding:12,borderRadius:6,color:'inherit',background:'transparent'}}>Install aRed</button>{help&&<div role="status"><p>On iPhone or iPad, use Safari’s Share menu and Add to Home Screen. On Android, use the browser menu and Install app or Add to Home screen. On desktop, use the browser’s install command if available.</p><button type="button" onClick={()=>setHelp(false)} style={{padding:8,textDecoration:'underline'}}>Close instructions</button></div>}</div>
}
