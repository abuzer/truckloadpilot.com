import {Fragment} from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../../Components/Ui';
import LeadForm from '../../Components/LeadForm';
import DeferredWidget from '../../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../../types';
export default function Page({content,settings,seo}:PublicProps){const {lanes,equipment,nearby,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main>
<section aria-labelledby="h1" style={{"padding":"24px 24px 0"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <Breadcrumbs aria-label="Breadcrumb" style={{"fontSize":"14px","color":"#5A665F","display":"flex","gap":"8px","flexWrap":"wrap","marginBottom":"20px"}}><a href="/">Home</a><span>/</span><a href="/loads/dallas-tx">Markets</a><span>/</span><span aria-current="page">Dallas, TX</span></Breadcrumbs>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"40px","alignItems":"end","borderBottom":"2px solid #10201A","paddingBottom":"40px"}}>
      <div>
        <div style={{"display":"inline-flex","alignItems":"center","gap":"10px","background":"#0B6B3A","color":"#fff","border":"2px solid #fff","outline":"2px solid #0B6B3A","borderRadius":"6px","padding":"6px 12px","fontWeight":"800","fontSize":"14px"}}>I-35 · I-20 · I-30 · I-45</div>
        <h1 id="h1" style={{"margin":"20px 0 0","fontSize":"clamp(40px,5.4vw,72px)","lineHeight":".98","fontWeight":"900","letterSpacing":"-.02em","textWrap":"balance"}}>{content.record.h1 || content.record.title}</h1>
      </div>
      <p style={{"margin":"0","fontSize":"19px","lineHeight":"1.55","color":"#4A5650","textWrap":"pretty"}}>{content.record.intro}</p>
    </div>
  </div>
</section>

<section aria-labelledby="lanes-h2" style={{"padding":"72px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"48px"}}>
    <div>
      <h2 id="lanes-h2" style={{"margin":"0 0 8px","fontSize":"clamp(28px,3.4vw,44px)","fontWeight":"900","letterSpacing":"-.02em"}}>Common outbound lanes from Dallas</h2>
      <p style={{"margin":"0 0 24px","fontSize":"16px","color":"#5A665F"}}>Lanes our carriers run most out of DFW.</p>
      <ul style={{"margin":"0","padding":"0","listStyle":"none","borderTop":"1px solid #C8C6BB"}}>
        {lanes.map((l: ContentRow, index: number) => <Fragment key={index}>
          <li style={{"borderBottom":"1px solid #C8C6BB"}}><a href={l.href} style={{"display":"grid","gridTemplateColumns":"1fr auto","gap":"12px","padding":"16px 4px","color":"#10201A"}}><span style={{"fontWeight":"800","fontSize":"18px"}}>Dallas → {l.to}</span><span style={{"fontFamily":"'Overpass Mono',monospace","fontSize":"14px","color":"#5A665F"}}>{l.mi} · {l.via}</span></a></li>
        </Fragment>)}
      </ul>
    </div>
    <div style={{"display":"grid","gap":"16px","alignContent":"start"}}>
      <div style={{"background":"#fff","border":"2px solid #10201A","borderRadius":"12px","padding":"24px"}}>
        <h2 style={{"margin":"0 0 12px","fontSize":"22px","fontWeight":"800"}}>Equipment we dispatch in DFW</h2>
        <div style={{"display":"flex","gap":"8px","flexWrap":"wrap"}}>
          {equipment.map((e: ContentRow, index: number) => <Fragment key={index}>
            <Button href={e.href} style={{"border":"1.5px solid #10201A","borderRadius":"999px","padding":"8px 14px","fontWeight":"700","fontSize":"14px","color":"#10201A"}}>{e.name}</Button>
          </Fragment>)}
        </div>
      </div>
      <div style={{"background":"#0B6B3A","color":"#fff","borderRadius":"12px","padding":"24px","display":"grid","gap":"12px"}}>
        <h2 style={{"margin":"0","fontSize":"22px","fontWeight":"800"}}>Empty in Dallas right now?</h2>
        <p style={{"margin":"0","fontSize":"16px","lineHeight":"1.5","color":"#E2EFE7"}}>Text your exact location and trailer type. We'll reply with options.</p>
        <div style={{"display":"flex","gap":"10px","flexWrap":"wrap"}}>
          <Button href={"sms:"+settings.phone_uri} style={{"background":"#F2C200","color":"#10201A","fontWeight":"900","padding":"12px 20px","borderRadius":"999px"}}>Text us</Button>
          <Button href={"tel:"+settings.phone_uri} style={{"border":"2px solid #fff","color":"#fff","fontWeight":"800","padding":"10px 18px","borderRadius":"999px"}}>Call</Button>
        </div>
      </div>
    </div>
  </div>
</section>

<section aria-labelledby="local-h2" style={{"background":"#EDEBE3","padding":"72px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="local-h2" style={{"margin":"0 0 32px","fontSize":"clamp(28px,3.4vw,44px)","fontWeight":"900","letterSpacing":"-.02em"}}>Dispatching out of Dallas: what to know</h2>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,340px),1fr))","gap":"32px 48px"}}>
      <FaqList items={faqs}/>
    </div>
  </div>
</section>

<section aria-labelledby="near-h2" style={{"padding":"72px 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="near-h2" style={{"margin":"0 0 20px","fontSize":"24px","fontWeight":"800"}}>Nearby markets</h2>
    <div style={{"display":"flex","gap":"10px","flexWrap":"wrap"}}>
      {nearby.map((n: ContentRow, index: number) => <Fragment key={index}>
        <a href={n.href} style={{"background":"#fff","border":"1.5px solid #DAD8CE","borderRadius":"8px","padding":"12px 16px","fontWeight":"700","color":"#10201A"}}>Loads from {n.name} →</a>
      </Fragment>)}
    </div>
  </div>
</section>
</main></PublicLayout>;}
