import {Fragment} from 'react';
import PublicLayout from '../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../Components/Ui';
import LeadForm from '../Components/LeadForm';
import DeferredWidget from '../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../types';
export default function Page({content,settings,seo}:PublicProps){const {sent,notSent,prefs,docs,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main style={{"padding":"48px 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <Breadcrumbs><a href="/">Home</a><span>/</span><span aria-current="page">Contact</span></Breadcrumbs><h1 style={{"margin":"0","fontSize":"clamp(40px,5.4vw,72px)","lineHeight":".98","fontWeight":"750","letterSpacing":"-.02em","maxWidth":"820px","textWrap":"balance"}}>Talk to a dispatcher. Real people, 24/7.</h1>
    <p style={{"margin":"18px 0 0","fontSize":"19px","lineHeight":"1.55","color":"#526171","maxWidth":"620px"}}>TruckLoad Pilot is a truck dispatch service for owner-operators. Most drivers just call or text. We'll ask a few questions and can have you booked within a day.</p>

    <ContactCards style={{"marginTop":"44px","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,240px),1fr))","gap":"14px"}}>
      {contacts.map((c: ContentRow, index: number) => <Fragment key={index}>
        <a href={c.href} style={{"display":"grid","gap":"6px","background":c.bg,"color":c.fg,"border":"2px solid #172B3A","borderRadius":"14px","padding":"24px"}}>
          <span style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em"}}>{c.kind}</span>
          <span style={{"fontSize":"22px","fontWeight":"750","wordBreak":"break-word"}}>{c.label}</span>
          <span style={{"fontSize":"15px"}}>{c.detail}</span>
        </a>
      </Fragment>)}
    </ContactCards>

    <div style={{"marginTop":"72px","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"48px","alignItems":"start"}}>
      <LeadForm variant="contact"/>

      <div style={{"display":"grid","gap":"32px"}}>
        <div>
          <h2 style={{"margin":"0 0 16px","fontSize":"26px","fontWeight":"750"}}>Have these ready to get set up</h2>
          <ol style={{"margin":"0","padding":"0","listStyle":"none","display":"grid","gap":"10px"}}>
            {docs.map((d: ContentRow, index: number) => <Fragment key={index}>
              <li style={{"display":"flex","gap":"14px","alignItems":"baseline","fontSize":"17px"}}><span style={{"fontFamily":"'Overpass Mono',monospace","fontWeight":"600","color":"#174C74"}}>{d.n}</span><span>{d.t}</span></li>
            </Fragment>)}
          </ol>
          <p style={{"margin":"16px 0 0","fontSize":"15px","color":"#627282"}}>Email documents to <a href={"mailto:"+settings.email}>{settings.email}</a> or send photos by text.</p>
        </div>
        <div style={{"background":"#F3F6F8","borderRadius":"14px","padding":"24px"}}>
          <h2 style={{"margin":"0 0 8px","fontSize":"20px","fontWeight":"800"}}>Hours</h2>
          <p style={{"margin":"0","fontSize":"16px","lineHeight":"1.6","color":"#3C4842"}}>Dispatch line: {settings.hours}.<br/>Office &amp; billing: {settings.office_hours}.</p>
        </div>
      </div>
    </div>
  </div>
<section className="directory-bottom" style={{maxWidth:1240,marginInline:"auto"}}><h2>Plan your first load</h2><div className="related-links"><a href="/dispatch-services">Compare equipment services →</a><a href="/pricing">Review dispatch pricing →</a><a href="/new-authority-dispatch">New authority setup →</a></div></section></main></PublicLayout>;}
