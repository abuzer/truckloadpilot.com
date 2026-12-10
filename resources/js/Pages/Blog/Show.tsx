import {Fragment} from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../../Components/Ui';
import LeadForm from '../../Components/LeadForm';
import DeferredWidget from '../../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../../types';
export default function Page({content,settings,seo}:PublicProps){const {example,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main style={{"padding":"24px 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <Breadcrumbs aria-label="Breadcrumb" style={{"fontSize":"14px","color":"#5A665F","display":"flex","gap":"8px","flexWrap":"wrap","marginBottom":"28px"}}><a href="/">Home</a><span>/</span><a href="/blog/minimum-rate-per-mile">Guides</a><span>/</span><span aria-current="page">Minimum rate per mile</span></Breadcrumbs>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,280px),1fr))","gap":"56px","alignItems":"start"}}>

      <article style={{"gridColumn":"span 2","minWidth":"0","maxWidth":"760px"}}>
        <div style={{"display":"inline-flex","background":"#0B6B3A","color":"#fff","fontWeight":"800","fontSize":"12px","padding":"5px 10px","borderRadius":"4px","textTransform":"uppercase","letterSpacing":".06em"}}>Owner-operator guide</div>
        <h1 style={{"margin":"18px 0 0","fontSize":"clamp(36px,4.6vw,58px)","lineHeight":"1.02","fontWeight":"900","letterSpacing":"-.02em","textWrap":"balance"}}>{content.record.h1 || content.record.title}</h1><p className="answer-first">{content.record.excerpt}</p>
        <div style={{"marginTop":"18px","display":"flex","gap":"14px","flexWrap":"wrap","fontSize":"14px","color":"#5A665F"}}><span>By {content.record.author_name}, dispatcher</span><span>·</span><time dateTime={content.record.updated_at}>Updated {new Date(content.record.updated_at).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"})}</time><span>·</span><span>6 min read</span></div>

        <aside aria-label="Key takeaway" style={{"margin":"32px 0","background":"#fff","border":"2px solid #10201A","borderRadius":"12px","padding":"24px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#0B6B3A"}}>Short answer</div>
          <p style={{"margin":"10px 0 0","fontSize":"18px","lineHeight":"1.6"}}>Your <strong>minimum rate per mile</strong> = (fixed costs + variable costs) ÷ total miles, plus your profit margin. Any load below that number loses money once deadhead is included.</p>
        </aside>

        <h2 id="s1" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"900","letterSpacing":"-.01em"}}>1. Add up your fixed costs</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>Fixed costs are what you pay whether the truck moves or not: truck and trailer payments, insurance, permits, plates, ELD and phone subscriptions. Total them for a month.</p>

        <h2 id="s2" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"900","letterSpacing":"-.01em"}}>2. Add up your variable costs</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>Variable costs rise with every mile: fuel, tires, maintenance, tolls, and your own pay if you count it per mile.</p>

        <h2 id="s3" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"900","letterSpacing":"-.01em"}}>3. Divide by total miles — including deadhead</h2>
        <p style={{"margin":"0 0 20px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>Use all the miles you drove that month, loaded and empty. That gives your true cost per mile.</p>
        <div style={{"overflowX":"auto","border":"2px solid #10201A","borderRadius":"12px","background":"#fff","marginBottom":"8px"}}>
          <ComparisonTable style={{"width":"100%","borderCollapse":"collapse","fontSize":"16px","minWidth":"420px"}}>
            <caption style={{"textAlign":"left","padding":"14px 18px","fontWeight":"800","borderBottom":"1px solid #E3E1D8"}}>Worked example (sample numbers)</caption>
            <tbody>
              {example.map((r: ContentRow, index: number) => <Fragment key={index}>
                <tr style={{"borderTop":"1px solid #E3E1D8"}}><th scope="row" style={{"textAlign":"left","padding":"12px 18px","fontWeight":"600"}}>{r.k}</th><td style={{"padding":"12px 18px","textAlign":"right","fontFamily":"'Overpass Mono',monospace","fontWeight":"600"}}>{r.v}</td></tr>
              </Fragment>)}
            </tbody>
          </ComparisonTable>
        </div>
        <p style={{"margin":"0","fontSize":"14px","color":"#5A665F"}}>Replace with your own numbers.</p>

        <h2 id="s4" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"900","letterSpacing":"-.01em"}}>4. Add your profit margin</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>Decide what profit each mile must earn and add it on top. That's your floor — the number your dispatcher should never go below when negotiating.</p>

        <div style={{"margin":"48px 0 0","background":"#0B6B3A","color":"#fff","borderRadius":"14px","padding":"28px","display":"flex","gap":"20px","flexWrap":"wrap","alignItems":"center","justifyContent":"space-between"}}>
          <p style={{"margin":"0","fontSize":"20px","fontWeight":"800","maxWidth":"420px"}}>Know your floor? We'll only send you loads above it.</p>
          <Button href="/contact" style={{"background":"#F2C200","color":"#10201A","fontWeight":"900","padding":"14px 22px","borderRadius":"999px"}}>Talk to a dispatcher</Button>
        </div>

        <div style={{"marginTop":"40px","display":"flex","gap":"16px","alignItems":"center","borderTop":"1px solid #DAD8CE","paddingTop":"24px"}}>
          <div style={{"width":"56px","height":"56px","borderRadius":"50%","background":"#EDEBE3","display":"grid","placeItems":"center","fontWeight":"800","color":"#5A665F"}}>AU</div>
          <div><div style={{"fontWeight":"800"}}>{content.record.author_name}</div><div style={{"fontSize":"14px","color":"#5A665F"}}>{content.record.author_role}</div></div>
        </div>
      </article>

      <aside style={{"position":"sticky","top":"24px","display":"grid","gap":"20px","minWidth":"0"}}>
        <nav aria-label="On this page" style={{"background":"#fff","border":"1.5px solid #DAD8CE","borderRadius":"12px","padding":"20px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#5A665F","marginBottom":"10px"}}>On this page</div>
          <ol style={{"margin":"0","paddingLeft":"18px","display":"grid","gap":"8px","fontSize":"15px"}}>
            <li><a href="#s1">Fixed costs</a></li><li><a href="#s2">Variable costs</a></li><li><a href="#s3">Cost per mile</a></li><li><a href="#s4">Profit margin</a></li>
          </ol>
        </nav>
        <div style={{"background":"#10201A","color":"#F6F5F0","borderRadius":"12px","padding":"20px","display":"grid","gap":"10px"}}>
          <div style={{"fontWeight":"800","fontSize":"18px"}}>Questions? Text a dispatcher.</div>
          <Button href={"sms:"+settings.phone_uri} style={{"background":"#F2C200","color":"#10201A","textAlign":"center","fontWeight":"900","padding":"12px","borderRadius":"999px"}}>Text us</Button>
        </div>
        <div style={{"display":"grid","gap":"8px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#5A665F"}}>Related guides</div>
          <a href="/contact" style={{"fontWeight":"700"}}>How to find truck loads</a>
          <a href="/contact" style={{"fontWeight":"700"}}>Dispatch for new MC authority</a>
          <a href="/contact" style={{"fontWeight":"700"}}>How to cut deadhead miles</a>
        </div>
      </aside>
    </div>
  </div>
</main></PublicLayout>;}
