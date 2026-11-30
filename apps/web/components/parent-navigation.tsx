'use client';
import {createElement} from 'react';
import {ARedInstall} from './ared-install';
export function ParentNavigation(){return createElement('allmorrow-navigation',{logo:'/aRed/brand/allmorrow-logo.png',product:'ared'},<nav className="ared-nav-fallback" aria-label="Allmorrow"><a href="https://www.allmorrow.com/">Allmorrow</a><a href="https://www.allmorrow.com/products/">Products</a><a href="https://www.allmorrow.com/about/">About</a></nav>,<div slot="actions"><ARedInstall/></div>)}
