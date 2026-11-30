'use client';
import Script from 'next/script';
import {createElement} from 'react';
export function ParentNavigation(){return <><Script src="/aRed/allmorrow-navigation-b01.js" strategy="afterInteractive"/>{createElement('allmorrow-navigation',{logo:'/aRed/brand/allmorrow-logo.png'},<nav className="ared-nav-fallback" aria-label="Allmorrow"><a href="https://www.allmorrow.com/">Allmorrow</a><a href="https://www.allmorrow.com/products/">Products</a><a href="https://www.allmorrow.com/about/">About</a></nav>)}</>}
