import {Fragment} from 'react';
import PublicLayout from '../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../Components/Ui';
import LeadForm from '../Components/LeadForm';
import DeferredWidget from '../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../types';
export default function Page({content,settings,seo}:PublicProps){const {showBar,city,cityLabel,equipChips,heroSent,heroOpen,footSent,footOpen,goals,week,compare,steps,equipment,terms,lanes,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main>
<section aria-labelledby="h1" style={{"padding":"40px 24px 0"}}>
  <SignPanel style={{"maxWidth":"1240px","margin":"0 auto","background":"#0B6B3A","color":"#fff","borderRadius":"18px","border":"4px solid #fff","outline":"4px solid #0B6B3A","padding":"clamp(28px,5vw,64px)","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,440px),1fr))","gap":"48px","alignItems":"center"}}>
    <div>
      <Badge style={{"display":"inline-flex","background":"#F2C200","color":"#10201A","fontWeight":"800","fontSize":"13px","padding":"6px 12px","borderRadius":"4px","textTransform":"uppercase","letterSpacing":".06em"}}>Truck dispatch service · AI-assisted</Badge>
      <h1 id="h1" style={{"margin":"22px 0 0","fontSize":"clamp(40px,5.6vw,76px)","lineHeight":".98","fontWeight":"900","letterSpacing":"-.02em","textWrap":"balance"}}>Empty truck? Tell us where. We'll find the load.</h1>
      <p style={{"margin":"22px 0 0","fontSize":"19px","lineHeight":"1.55","maxWidth":"520px","color":"#E2EFE7","textWrap":"pretty"}}>TruckLoad Pilot is a truck dispatch service for owner-operators and small fleets. Our dispatchers use AI to search the market faster, then negotiate, book and schedule your loads — for {pctLabel} per load. No contracts.</p>
      <ul style={{"margin":"28px 0 0","padding":"0","listStyle":"none","display":"flex","gap":"22px","flexWrap":"wrap","fontSize":"15px","fontWeight":"600"}}>
        <li style={{"display":"flex","gap":"8px"}}><span style={{"color":"#F2C200"}}>✓</span>You approve every load</li>
        <li style={{"display":"flex","gap":"8px"}}><span style={{"color":"#F2C200"}}>✓</span>All 48 states</li>
        <li style={{"display":"flex","gap":"8px"}}><span style={{"color":"#F2C200"}}>✓</span>Real people, 24/7</li>
      </ul>
    </div>

    <div id="top-form"><LeadForm variant="hero"/></div>
  </SignPanel>
</section>

<section aria-labelledby="what-h2" style={{"padding":"80px 24px 0"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,380px),1fr))","gap":"40px","alignItems":"start"}}>
    <h2 id="what-h2" style={{"margin":"0","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1.05"}}>What is TruckLoad Pilot?</h2>
    <div>
      <p style={{"margin":"0","fontSize":"21px","lineHeight":"1.5","textWrap":"pretty"}}><strong>TruckLoad Pilot is a U.S. truck dispatch company that finds, negotiates and books freight for owner-operators and small fleets.</strong> We use AI to scan load boards and plan HOS-compliant weekly schedules, and a human dispatcher handles every broker call. Drivers pay a flat {pctLabel} of the gross rate, only on loads we book.</p>
    </div>
  </div>
</section>

<section id="compare" aria-labelledby="cmp-h2" style={{"padding":"80px 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="cmp-h2" style={{"margin":"0 0 10px","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em"}}>TruckLoad Pilot vs. doing it yourself</h2>
    <p style={{"margin":"0 0 36px","fontSize":"18px","color":"#4A5650","maxWidth":"640px"}}>How we compare to searching load boards alone or hiring a traditional dispatcher.</p>
    <div style={{"overflowX":"auto","border":"2px solid #10201A","borderRadius":"12px","background":"#fff"}}>
      <ComparisonTable style={{"width":"100%","borderCollapse":"collapse","minWidth":"640px","fontSize":"16px"}}>
        <thead>
          <tr style={{"textAlign":"left"}}>
            <th scope="col" style={{"padding":"18px 20px"}}></th>
            <th scope="col" style={{"padding":"18px 20px","background":"#0B6B3A","color":"#fff","fontWeight":"800"}}>TruckLoad Pilot</th>
            <th scope="col" style={{"padding":"18px 20px","fontWeight":"800"}}>Self-dispatch</th>
            <th scope="col" style={{"padding":"18px 20px","fontWeight":"800"}}>Traditional dispatcher</th>
          </tr>
        </thead>
        <tbody>
          {compare.map((row: ContentRow, index: number) => <Fragment key={index}>
            <tr style={{"borderTop":"1px solid #E3E1D8"}}>
              <th scope="row" style={{"padding":"16px 20px","textAlign":"left","fontWeight":"700"}}>{row.k}</th>
              <td style={{"padding":"16px 20px","background":"#EEF6F1","fontWeight":"700","color":"#0B6B3A"}}>{row.us}</td>
              <td style={{"padding":"16px 20px","color":"#4A5650"}}>{row.self}</td>
              <td style={{"padding":"16px 20px","color":"#4A5650"}}>{row.trad}</td>
            </tr>
          </Fragment>)}
        </tbody>
      </ComparisonTable>
    </div>
  </div>
</section>

<section id="how" aria-labelledby="how-h2" style={{"background":"#10201A","color":"#F6F5F0","padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,380px),1fr))","gap":"56px"}}>
    <div>
      <h2 id="how-h2" style={{"margin":"0","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1.05"}}>How truck dispatch works with us</h2>
      <p style={{"margin":"18px 0 0","fontSize":"18px","lineHeight":"1.55","color":"#B9C4BE","maxWidth":"420px"}}>Most carriers go from first call to a booked load in under 24 hours.</p>
      <Button href={"tel:"+settings.phone_uri} style={{"display":"inline-block","marginTop":"28px","background":"#F2C200","color":"#10201A","fontWeight":"800","padding":"14px 22px","borderRadius":"999px"}}>Start with a call</Button>
    </div>
    <StepRoad style={{"margin":"0","padding":"0 0 0 40px","listStyle":"none","borderLeft":"6px dashed #F2C200"}}>
      {steps.map((s: ContentRow, index: number) => <Fragment key={index}>
        <li style={{"position":"relative","padding":"0 0 40px 28px"}}>
          <span style={{"position":"absolute","left":"-66px","top":"-4px","background":"#0B6B3A","color":"#fff","border":"2px solid #fff","borderRadius":"6px","width":"52px","padding":"4px 0","textAlign":"center","fontSize":"10px","fontWeight":"800","lineHeight":"1.1"}}>STEP<br/><span style={{"fontSize":"18px"}}>{s.n}</span></span>
          <h3 style={{"margin":"0 0 6px","fontSize":"22px","fontWeight":"800"}}>{s.title}</h3>
          <p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#B9C4BE","textWrap":"pretty"}}>{s.body}</p>
        </li>
      </Fragment>)}
    </StepRoad>
  </div>
</section>

<DeferredWidget name="WeekPlan" content={content} settings={settings} fallback={<section id="week" aria-labelledby="week-h2" style={{"padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <div style={{"display":"flex","justifyContent":"space-between","gap":"28px","flexWrap":"wrap","alignItems":"end","marginBottom":"36px"}}>
      <div style={{"maxWidth":"640px"}}>
        <h2 id="week-h2" style={{"margin":"0","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1.05"}}>How AI plans your week</h2>
        <p style={{"margin":"14px 0 0","fontSize":"18px","lineHeight":"1.55","color":"#4A5650"}}>We chain loads so each delivery lands near the next pickup, stay inside hours-of-service limits, and get you home when you asked.</p>
      </div>
      <div role="group" aria-label="Plan goal" style={{"display":"flex","border":"2px solid #10201A","borderRadius":"999px","padding":"3px","gap":"3px","background":"#fff"}}>
        {goals.map((g: ContentRow, index: number) => <Fragment key={index}>
          <Chip type="button" onClick={g.pick} aria-pressed={g.on} style={{"border":"0","borderRadius":"999px","padding":"9px 16px","font":"inherit","fontWeight":"700","fontSize":"14px","cursor":"pointer","background":g.bg,"color":g.fg}}>{g.label}</Chip>
        </Fragment>)}
      </div>
    </div>
    <div style={{"overflowX":"auto"}}>
      <div style={{"minWidth":"760px","display":"grid","gridTemplateColumns":"repeat(7,1fr)","gap":"8px"}}>
        {week.map((d: ContentRow, index: number) => <Fragment key={index}>
          <div style={{"background":"#fff","border":"1.5px solid #DAD8CE","borderRadius":"10px","padding":"12px","minHeight":"170px","display":"flex","flexDirection":"column","gap":"10px"}}>
            <div style={{"fontSize":"13px","fontWeight":"800","color":"#5A665F","textTransform":"uppercase","letterSpacing":".08em"}}>{d.day}</div>
            <div style={{"background":d.bg,"color":d.fg,"borderRadius":"6px","padding":"10px","flex":"1","display":"flex","flexDirection":"column","gap":"4px"}}>
              <span style={{"fontSize":"11px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em"}}>{d.kind}</span>
              <span style={{"fontWeight":"800","fontSize":"15px","lineHeight":"1.25"}}>{d.title}</span>
              <span style={{"fontSize":"13px"}}>{d.note}</span>
            </div>
          </div>
        </Fragment>)}
      </div>
    </div>
    <p style={{"margin":"16px 0 0","fontSize":"13px","color":"#5A665F"}}>Example plan for illustration. Real plans depend on market rates and your preferences.</p>
  </div>
</section>}/>

<DeferredWidget name="FeeCalculator" content={content} settings={settings} fallback={<section id="pricing" aria-labelledby="calc-h2" style={{"background":"#EDEBE3","padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"48px","alignItems":"center"}}>
    <div>
      <h2 id="calc-h2" style={{"margin":"0","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1.05"}}>Truck dispatch pricing: one simple number</h2>
      <p style={{"margin":"18px 0 0","fontSize":"18px","lineHeight":"1.55","color":"#4A5650","maxWidth":"480px"}}>{pctLabel} of the gross rate on loads we book. No setup fees, no monthly fees, no contract. Truck doesn't move, you don't pay.</p>
    </div>
    <div style={{"background":"#fff","border":"2px solid #10201A","borderRadius":"12px","padding":"28px"}}>
      <label htmlFor="gross" style={{"display":"flex","justifyContent":"space-between","fontWeight":"700"}}><span>Weekly gross revenue</span><span style={{"fontFamily":"'Overpass Mono',monospace"}}>{grossLabel}</span></label>
      <input id="gross" type="range" min="3000" max="15000" step="250" value={gross} onChange={setGross} style={{"width":"100%","margin":"16px 0 24px"}}/>
      <div style={{"display":"grid","gridTemplateColumns":"1fr 1fr","gap":"12px"}}>
        <div style={{"background":"#F6F5F0","borderRadius":"8px","padding":"16px"}}><div style={{"fontSize":"13px","color":"#5A665F","fontWeight":"600"}}>Dispatch fee ({pctLabel})</div><div style={{"fontFamily":"'Overpass Mono',monospace","fontSize":"26px","fontWeight":"600","marginTop":"4px"}}>{feeLabel}</div></div>
        <div style={{"background":"#0B6B3A","color":"#fff","borderRadius":"8px","padding":"16px"}}><div style={{"fontSize":"13px","fontWeight":"600","color":"#D4EADD"}}>You keep</div><div style={{"fontFamily":"'Overpass Mono',monospace","fontSize":"26px","fontWeight":"600","marginTop":"4px"}}>{keepLabel}</div></div>
      </div>
    </div>
  </div>
</section>}/>

<section id="equipment" aria-labelledby="eq-h2" style={{"padding":"96px 24px 0"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="eq-h2" style={{"margin":"0 0 32px","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em"}}>Dispatch for every trailer type</h2>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,180px),1fr))","gap":"12px"}}>
      {equipment.map((e: ContentRow, index: number) => <Fragment key={index}>
        <a href={e.href} style={{"display":"flex","flexDirection":"column","gap":"4px","border":"2px solid #10201A","borderRadius":"10px","padding":"18px","color":"#10201A","background":"#fff"}}>
          <span style={{"fontSize":"19px","fontWeight":"800"}}>{e.name}</span>
          <span style={{"fontSize":"14px","opacity":".75"}}>{e.note}</span>
        </a>
      </Fragment>)}
    </div>
  </div>
</section>

<section id="answers" aria-labelledby="ans-h2" style={{"padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <h2 id="ans-h2" style={{"margin":"0 0 40px","fontSize":"clamp(30px,3.6vw,48px)","fontWeight":"900","letterSpacing":"-.02em"}}>Straight answers about truck dispatching</h2>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,360px),1fr))","gap":"36px 48px"}}>
      <FaqList items={faqs}/>
    </div>
  </div>
</section>

<section id="glossary" aria-labelledby="gl-h2" style={{"background":"#EDEBE3","padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,520px),1fr))","gap":"48px"}}>
    <div>
      <h2 id="gl-h2" style={{"margin":"0 0 24px","fontSize":"clamp(28px,3vw,40px)","fontWeight":"900","letterSpacing":"-.02em"}}>Dispatch terms, in plain English</h2>
      <dl style={{"margin":"0"}}>
        {terms.map((t: ContentRow, index: number) => <Fragment key={index}>
          <div style={{"padding":"16px 0","borderTop":"1px solid #C8C6BB"}}>
            <dt style={{"fontWeight":"800","fontSize":"18px"}}>{t.term}</dt>
            <dd style={{"margin":"6px 0 0","fontSize":"16px","lineHeight":"1.55","color":"#3C4842"}}>{t.def}</dd>
          </div>
        </Fragment>)}
      </dl>
    </div>
    <div>
      <h2 style={{"margin":"0 0 24px","fontSize":"clamp(28px,3vw,40px)","fontWeight":"900","letterSpacing":"-.02em"}}>Top freight markets we dispatch from</h2>
      <ul style={{"margin":"0","padding":"0","listStyle":"none","display":"grid","gridTemplateColumns":"repeat(auto-fill,minmax(170px,1fr))","borderTop":"1px solid #C8C6BB"}}>
        {lanes.map((c: ContentRow, index: number) => <Fragment key={index}>
          <li style={{"borderBottom":"1px solid #C8C6BB"}}><a href={c.href} style={{"display":"flex","justifyContent":"space-between","padding":"13px 4px","color":"#10201A","fontWeight":"600"}}>{c.name}<span style={{"color":"#0B6B3A"}}>→</span></a></li>
        </Fragment>)}
      </ul>
    </div>
  </div>
</section>

<section id="contact" aria-labelledby="ct-h2" style={{"padding":"96px 24px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","background":"#F2C200","border":"4px solid #10201A","borderRadius":"18px","padding":"clamp(28px,5vw,56px)","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,420px),1fr))","gap":"40px"}}>
    <div>
      <h2 id="ct-h2" style={{"margin":"0","fontSize":"clamp(32px,4.2vw,56px)","fontWeight":"900","letterSpacing":"-.02em","lineHeight":"1"}}>Talk to a dispatcher — any way you like.</h2>
      <p style={{"margin":"16px 0 28px","fontSize":"18px","lineHeight":"1.5"}}>Real people answer 24/7. Most drivers just call or text.</p>
      <div style={{"display":"grid","gap":"10px"}}>
        {contacts.map((c: ContentRow, index: number) => <Fragment key={index}>
          <a href={c.href} style={{"display":"flex","justifyContent":"space-between","alignItems":"center","gap":"16px","background":"#fff","border":"2px solid #10201A","borderRadius":"10px","padding":"16px 18px","color":"#10201A"}}>
            <span style={{"display":"grid","gap":"2px"}}><span style={{"fontWeight":"800","fontSize":"17px"}}>{c.label}</span><span style={{"fontSize":"14px","opacity":".75"}}>{c.detail}</span></span>
            <span style={{"fontWeight":"900","fontSize":"20px"}}>→</span>
          </a>
        </Fragment>)}
      </div>
    </div>
    <LeadForm variant="callback"/>
  </div>
</section>
</main></PublicLayout>;}
