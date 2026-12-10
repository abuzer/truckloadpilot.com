import {Fragment} from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../../Components/Ui';
import LeadForm from '../../Components/LeadForm';
import DeferredWidget from '../../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../../types';
export default function Page({content,settings,seo}:PublicProps){const {included,freight,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main>
<section aria-labelledby="h1" style={{"padding":"24px 24px 0"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <Breadcrumbs aria-label="Breadcrumb" style={{"fontSize":"14px","color":"#5A665F","display":"flex","gap":"8px","flexWrap":"wrap","marginBottom":"20px"}}><a href="/">Home</a><span>/</span><a href="/reefer-dispatch">Dispatch services</a><span>/</span><span aria-current="page">Reefer dispatch</span></Breadcrumbs>
    <SignPanel style={{"background":"#0B6B3A","color":"#fff","borderRadius":"18px","border":"4px solid #fff","outline":"4px solid #0B6B3A","padding":"clamp(28px,5vw,56px)","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"40px","alignItems":"center"}}>
      <div>
        <Badge style={{"display":"inline-flex","background":"#F2C200","color":"#10201A","fontWeight":"800","fontSize":"13px","padding":"6px 12px","borderRadius":"4px","textTransform":"uppercase","letterSpacing":".06em"}}>Reefer · Temperature-controlled</Badge>
        <h1 id="h1" style={{"margin":"20px 0 0","fontSize":"clamp(38px,5vw,64px)","lineHeight":"1","fontWeight":"900","letterSpacing":"-.02em","textWrap":"balance"}}>{content.record.h1 || content.record.title}</h1>
        <p style={{"margin":"20px 0 0","fontSize":"19px","lineHeight":"1.55","color":"#E2EFE7","maxWidth":"540px","textWrap":"pretty"}}>{content.record.answer_sentence} We find high-paying refrigerated loads, confirm temps and appointments, and plan your week. {pctLabel} per booked load.</p>
        <div style={{"marginTop":"28px","display":"flex","gap":"12px","flexWrap":"wrap"}}>
          <Button href={"tel:"+settings.phone_uri} style={{"background":"#F2C200","color":"#10201A","border":"2px solid #10201A","fontWeight":"900","padding":"14px 24px","borderRadius":"999px"}}>Call a reefer dispatcher</Button>
          <Button href={"sms:"+settings.phone_uri} style={{"border":"2px solid #fff","color":"#fff","fontWeight":"800","padding":"12px 22px","borderRadius":"999px"}}>Text us</Button>
        </div>
      </div>
      <aside aria-label="Quick answer" style={{"background":"#fff","color":"#10201A","borderRadius":"12px","padding":"24px"}}>
        <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#0B6B3A"}}>Quick answer</div>
        <p style={{"margin":"10px 0 0","fontSize":"17px","lineHeight":"1.55"}}><strong>Reefer dispatch</strong> is a service where a dispatcher finds refrigerated freight for your truck, negotiates the rate, verifies temperature and appointment requirements, and schedules pickups so the product stays in spec.</p>
        <dl style={{"margin":"18px 0 0","display":"grid","gridTemplateColumns":"1fr 1fr","gap":"1px","background":"#E3E1D8","border":"1px solid #E3E1D8","borderRadius":"8px","overflow":"hidden"}}>
          <div style={{"background":"#F6F5F0","padding":"12px"}}><dt style={{"fontSize":"12px","color":"#5A665F","fontWeight":"700"}}>Fee</dt><dd style={{"margin":"2px 0 0","fontWeight":"800"}}>{pctLabel} per load</dd></div>
          <div style={{"background":"#F6F5F0","padding":"12px"}}><dt style={{"fontSize":"12px","color":"#5A665F","fontWeight":"700"}}>Contract</dt><dd style={{"margin":"2px 0 0","fontWeight":"800"}}>None</dd></div>
          <div style={{"background":"#F6F5F0","padding":"12px"}}><dt style={{"fontSize":"12px","color":"#5A665F","fontWeight":"700"}}>Coverage</dt><dd style={{"margin":"2px 0 0","fontWeight":"800"}}>48 states</dd></div>
          <div style={{"background":"#F6F5F0","padding":"12px"}}><dt style={{"fontSize":"12px","color":"#5A665F","fontWeight":"700"}}>Support</dt><dd style={{"margin":"2px 0 0","fontWeight":"800"}}>24/7</dd></div>
        </dl>
      </aside>
    </SignPanel>
  </div>
</section>

<section aria-labelledby="inc-h2" style={{"padding":"88px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="inc-h2" style={{"margin":"0 0 32px","fontSize":"clamp(28px,3.4vw,44px)","fontWeight":"900","letterSpacing":"-.02em"}}>What's included in reefer dispatch</h2>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,280px),1fr))","gap":"16px"}}>
      {included.map((i: ContentRow, index: number) => <Fragment key={index}>
        <article style={{"background":"#fff","border":"2px solid #10201A","borderRadius":"12px","padding":"24px"}}>
          <h3 style={{"margin":"0 0 8px","fontSize":"20px","fontWeight":"800"}}>{i.title}</h3>
          <p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#4A5650","textWrap":"pretty"}}>{i.body}</p>
        </article>
      </Fragment>)}
    </div>
  </div>
</section>

<section aria-labelledby="freight-h2" style={{"background":"#10201A","color":"#F6F5F0","padding":"88px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"48px"}}>
    <div>
      <h2 id="freight-h2" style={{"margin":"0","fontSize":"clamp(28px,3.4vw,44px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1.05"}}>Reefer freight we book</h2>
      <p style={{"margin":"16px 0 0","fontSize":"18px","lineHeight":"1.55","color":"#B9C4BE","maxWidth":"440px"}}>Matched to your trailer, temperature range and certifications.</p>
    </div>
    <ul style={{"margin":"0","padding":"0","listStyle":"none","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(200px,1fr))","gap":"10px"}}>
      {freight.map((f: ContentRow, index: number) => <Fragment key={index}>
        <li style={{"border":"1.5px solid #3A4B44","borderRadius":"10px","padding":"16px"}}><div style={{"fontWeight":"800","fontSize":"17px"}}>{f.name}</div><div style={{"fontFamily":"'Overpass Mono',monospace","fontSize":"13px","color":"#F2C200","marginTop":"4px"}}>{f.temp}</div></li>
      </Fragment>)}
    </ul>
  </div>
</section>

<section aria-labelledby="faq-h2" style={{"padding":"88px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="faq-h2" style={{"margin":"0 0 36px","fontSize":"clamp(28px,3.4vw,44px)","fontWeight":"900","letterSpacing":"-.02em"}}>Reefer dispatch FAQ</h2>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,360px),1fr))","gap":"32px 48px"}}>
      <FaqList items={faqs}/>
    </div>
    <div style={{"marginTop":"56px","display":"flex","gap":"10px","flexWrap":"wrap","alignItems":"center","fontSize":"15px"}}><strong>Other services:</strong><a href="/contact">Dry van dispatch</a><span>·</span><a href="/contact">Flatbed dispatch</a><span>·</span><a href="/contact">Box truck dispatch</a><span>·</span><a href="/contact">Power only dispatch</a></div>
  </div>
</section>

<section aria-labelledby="cta-h2" style={{"padding":"0 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","background":"#F2C200","border":"4px solid #10201A","borderRadius":"18px","padding":"clamp(28px,5vw,56px)","display":"flex","flexWrap":"wrap","gap":"28px","alignItems":"center","justifyContent":"space-between"}}>
    <h2 id="cta-h2" style={{"margin":"0","fontSize":"clamp(28px,3.8vw,48px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1","maxWidth":"620px"}}>Keep your reefer full and running cold.</h2>
    <div style={{"display":"flex","gap":"12px","flexWrap":"wrap"}}>
      <Button href={"tel:"+settings.phone_uri} style={{"background":"#10201A","color":"#F6F5F0","fontWeight":"800","padding":"16px 26px","borderRadius":"999px"}}>Call {settings.phone}</Button>
      <Button href="/contact" style={{"background":"#fff","color":"#10201A","border":"2px solid #10201A","fontWeight":"800","padding":"14px 24px","borderRadius":"999px"}}>Request a callback</Button>
    </div>
  </div>
</section>
</main></PublicLayout>;}
