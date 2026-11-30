"use client";
import {useState} from 'react';
import type {Surprise} from './gift-scenes';
import './premium-gifts.css';
export const premiumDesigns = {
  "hug": {
    "title": "Virtual hug",
    "subtitle": "An embrace from afar",
    "occasion": "Sending a hug",
    "bg": "#e7c9b6",
    "fg": "#723d30",
    "message": "I wish I could be there to hold you. Until then, this hug is yours.",
    "action": "Receive your hug",
    "path": "M80 102C65 84 30 63 40 42Q55 22 80 47Q105 22 120 42C130 63 95 84 80 102Z M25 72Q30 119 80 121Q130 119 135 72"
  },
  "birthday": {
    "title": "Birthday card",
    "subtitle": "Make a wish",
    "occasion": "Happy birthday",
    "bg": "#26213e",
    "fg": "#edc67c",
    "message": "May this new year bring you joy, courage and wonderful surprises.",
    "action": "Make a wish",
    "path": "M45 65H115V111H45Z M38 65H122 M55 65V48H105V65 M65 48V34 M80 48V30 M95 48V34 M65 29Q58 20 65 13Q72 20 65 29 M80 25Q73 16 80 9Q87 16 80 25 M95 29Q88 20 95 13Q102 20 95 29"
  },
  "graduation": {
    "title": "Graduation card",
    "subtitle": "The next chapter",
    "occasion": "Happy graduation",
    "bg": "#142b28",
    "fg": "#d8b86a",
    "message": "Every step brought you here. Keep believing in what you can become.",
    "action": "Turn the page",
    "path": "M20 48L80 24L140 48L80 73Z M43 59V91Q80 115 117 91V59 M136 50V99 M130 99H142"
  },
  "condolence": {
    "title": "Condolence card",
    "subtitle": "In loving remembrance",
    "occasion": "With deepest sympathy",
    "bg": "#e5e3dc",
    "fg": "#555b50",
    "message": "May you find comfort in the love and memories that remain. Thinking of you.",
    "action": "Open a message of comfort",
    "path": "M80 116V50 M80 88Q40 48 41 81Q48 101 80 88 M80 72Q120 32 120 66Q110 83 80 72 M80 50C30 37 63 4 80 26C97 4 130 37 80 50Z"
  },
  "anniversary": {
    "title": "Anniversary card",
    "subtitle": "Still choosing you",
    "occasion": "Happy anniversary",
    "bg": "#591f36",
    "fg": "#f1c4b2",
    "message": "Here is to everything we have shared, and everything still ahead.",
    "action": "Unfold our moment",
    "path": "M80 106C65 87 29 68 39 44Q55 21 80 48Q105 21 121 44C131 68 95 87 80 106Z M80 26V13 M27 49L15 42 M133 49L145 42"
  },
  "congratulations": {
    "title": "Congratulations",
    "subtitle": "Your moment to shine",
    "occasion": "Congratulations",
    "bg": "#192c46",
    "fg": "#e6be64",
    "message": "You earned this moment. Celebrate every bit of it.",
    "action": "Celebrate your achievement",
    "path": "M55 32H105V61Q105 87 80 87Q55 87 55 61Z M55 39H36Q36 69 56 69 M105 39H124Q124 69 104 69 M80 87V110 M60 110H100"
  },
  "gratitude": {
    "title": "Thank you card",
    "subtitle": "With heartfelt gratitude",
    "occasion": "Thank you",
    "bg": "#e3ca8a",
    "fg": "#594525",
    "message": "Your kindness meant more to me than words can say. Thank you.",
    "action": "Receive my thanks",
    "path": "M80 78C66 62 45 52 52 36Q65 22 80 39Q95 22 108 36C115 52 94 62 80 78Z M21 83L44 108H104L139 75Q129 65 117 78L98 93H73 M44 108L34 120 M73 93Q47 65 35 76L21 83"
  },
  "get-well": {
    "title": "Get well soon",
    "subtitle": "Gentler days ahead",
    "occasion": "Get well soon",
    "bg": "#dce9d9",
    "fg": "#41644e",
    "message": "Take the time you need. Wishing you comfort, rest and brighter days.",
    "action": "Let the light in",
    "path": "M80 36A29 29 0 1 0 80 94A29 29 0 1 0 80 36 M80 12V26 M80 104V118 M27 65H41 M119 65H133 M43 28L53 38 M107 92L117 102 M43 102L53 92 M107 38L117 28"
  },
  "thinking": {
    "title": "Thinking of you",
    "subtitle": "Across the distance",
    "occasion": "Thinking of you",
    "bg": "#24283f",
    "fg": "#ded0bb",
    "message": "Somewhere in my day, you crossed my mind. I hope this brings you a smile.",
    "action": "Open this little thought",
    "path": "M99 20A48 48 0 1 0 116 97A41 41 0 0 1 99 20Z M120 22L124 34L137 38L124 42L120 54L116 42L103 38L116 34Z"
  },
  "just-because": {
    "title": "Just because",
    "subtitle": "A little unexpected joy",
    "occasion": "Just because",
    "bg": "#dcd1e9",
    "fg": "#704575",
    "message": "No special occasion. Just a little reminder that you matter.",
    "action": "Unwrap your surprise",
    "path": "M43 56H117V115H43Z M36 56H124V73H36Z M80 56V115 M80 56C26 18 45 74 80 56C134 18 115 74 80 56Z"
  },
  "new-baby": {
    "title": "New baby card",
    "subtitle": "Hello, little wonder",
    "occasion": "Welcome little one",
    "bg": "#f1e4d2",
    "fg": "#976d54",
    "message": "Welcome to the world, little one. Wishing your family love and beautiful beginnings.",
    "action": "Welcome the little wonder",
    "path": "M40 51Q80 24 120 51V78Q120 119 80 119Q40 119 40 78Z M40 70L111 107 M120 70L52 110 M68 53H70 M90 53H92 M75 61Q80 66 85 61"
  },
  "wedding": {
    "title": "Wedding wishes",
    "subtitle": "Two lives, one journey",
    "occasion": "Happy wedding day",
    "bg": "#eee8d9",
    "fg": "#92743a",
    "message": "May your life together be filled with friendship, laughter and enduring love.",
    "action": "Celebrate your union",
    "path": "M64 35A33 33 0 1 0 64 101A33 33 0 1 0 64 35 M96 35A33 33 0 1 0 96 101A33 33 0 1 0 96 35 M96 35L85 20L96 10L107 20Z"
  }
} as const;
export type PremiumStyle=keyof typeof premiumDesigns;
export function isPremiumGift(value:string|null):value is PremiumStyle{return value!==null&&Object.hasOwn(premiumDesigns,value)}
export function GiftArtwork({style}:{style:PremiumStyle}){
 const d=premiumDesigns[style];
 return <div className="vg-art" style={{background:d.bg,color:d.fg}}><svg viewBox="0 0 160 132" aria-hidden="true" fill="none"><rect x="5" y="5" width="150" height="122" rx="3" stroke="currentColor" opacity=".35"/><rect x="10" y="10" width="140" height="112" rx="2" stroke="currentColor" strokeDasharray="2 5" opacity=".35"/><path d={d.path} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
}
export function PremiumGift({style,data}:{style:PremiumStyle;data:Surprise}){
 const [open,setOpen]=useState(false); const d=premiumDesigns[style];
 return <section className={'vg-experience vg-'+style+(open?' vg-open':'')} style={{background:d.bg,color:d.fg}}><div className="vg-cover"><span className="vg-kicker">aRed · Virtual gifts</span><GiftArtwork style={style}/><h2>{data.occasion||d.occasion}</h2><p>For {data.name}</p></div>{open&&<div className="vg-message" aria-live="polite"><p>{data.note}</p>{data.gift&&<p>{data.gift}</p>}</div>}<button type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'Close and replay':d.action}</button></section>
}
