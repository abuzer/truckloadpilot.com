import {Head,usePage} from '@inertiajs/react';
import {useEffect,type ReactNode} from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import {track} from '../Components/analytics';
import type {Seo} from '../types';
export default function PublicLayout({children,seo}:{children:ReactNode;seo:Seo}){
 const {settings}=usePage<{settings:Record<string,string>}>().props;
 useEffect(()=>{const listener=(event:MouseEvent)=>{const a=(event.target as Element).closest('a');const href=a?.getAttribute('href')||'';const method=href.startsWith('tel:')?'call':href.startsWith('sms:')?'text':href.startsWith('https://wa.me/')?'whatsapp':null;if(method) track('contact_click',{method,page:location.pathname});};document.addEventListener('click',listener);return()=>document.removeEventListener('click',listener);},[]);
 return <><Head title={seo.title}><script type="application/ld+json" head-key="jsonld" dangerouslySetInnerHTML={{__html:seo.jsonLd}}/><meta name="description" content={seo.description}/><link rel="canonical" href={seo.canonical}/><meta property="og:title" content={seo.title}/><meta property="og:description" content={seo.description}/><meta property="og:url" content={seo.canonical}/><meta property="og:site_name" content="TruckLoad Pilot"/><meta property="og:type" content={seo.canonical.includes('/blog/')?'article':'website'}/><meta name="twitter:card" content="summary"/>{!!settings.google_verification&&<meta name="google-site-verification" content={settings.google_verification}/>}{!!settings.bing_verification&&<meta name="msvalidate.01" content={settings.bing_verification}/>}</Head><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader settings={settings}/><div id="main-content">{children}</div><SiteFooter settings={settings}/></>;
}
