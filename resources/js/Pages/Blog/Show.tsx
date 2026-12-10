import {Fragment} from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import {SignPanel,Badge,Button,Chip,ComparisonTable,FaqList,StepRoad,ContactCards,Breadcrumbs} from '../../Components/Ui';
import LeadForm from '../../Components/LeadForm';
import DeferredWidget from '../../Components/DeferredWidget';
import type {PublicProps,ContentRow} from '../../types';
export default function Page({content,settings,seo}:PublicProps){const {example,faqs,contacts}=content; const pctLabel=settings.commission_rate+"%";const gross=8000;const grossLabel="$8,000";const feeLabel="$"+Math.round(gross*Number(settings.commission_rate)/100).toLocaleString("en-US");const keepLabel="$"+Math.round(gross*(1-Number(settings.commission_rate)/100)).toLocaleString("en-US");const setGross=()=>{};
return <PublicLayout seo={seo}><main style={{"padding":"24px 24px 96px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto"}}>
    <Breadcrumbs aria-label="Breadcrumb" style={{"fontSize":"14px","color":"#627282","display":"flex","gap":"8px","flexWrap":"wrap","marginBottom":"28px"}}><a href="/">Home</a><span>/</span><a href="/blog/minimum-rate-per-mile">Guides</a><span>/</span><span aria-current="page">Minimum rate per mile</span></Breadcrumbs>
    <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,280px),1fr))","gap":"56px","alignItems":"start"}}>

      <article style={{"gridColumn":"span 2","minWidth":"0","maxWidth":"760px"}}>
        <div style={{"display":"inline-flex","background":"#174C74","color":"#fff","fontWeight":"800","fontSize":"12px","padding":"5px 10px","borderRadius":"4px","textTransform":"uppercase","letterSpacing":".06em"}}>Owner-operator guide</div>
        <h1 style={{"margin":"18px 0 0","fontSize":"clamp(36px,4.6vw,58px)","lineHeight":"1.02","fontWeight":"750","letterSpacing":"-.02em","textWrap":"balance"}}>{content.record.h1 || content.record.title}</h1><p className="answer-first">{content.record.excerpt}</p>
        <div style={{"marginTop":"18px","display":"flex","gap":"14px","flexWrap":"wrap","fontSize":"14px","color":"#627282"}}><span>By {content.record.author_name}, dispatcher</span><span>·</span><time dateTime={content.record.updated_at}>Updated {new Date(content.record.updated_at).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"})}</time><span>·</span><span>6 min read</span></div>

        <aside aria-label="Key takeaway" style={{"margin":"32px 0","background":"#fff","border":"2px solid #172B3A","borderRadius":"12px","padding":"24px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#174C74"}}>Short answer</div>
          <p style={{"margin":"10px 0 0","fontSize":"18px","lineHeight":"1.6"}}>Your <strong>minimum rate per mile</strong> = (fixed costs + variable costs) ÷ total miles, plus your profit margin. Any load below that number loses money once deadhead is included.</p>
        </aside>

        <h2 id="s1" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"750","letterSpacing":"-.01em"}}>{content.sections[0].title}</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>{content.sections[0].text}</p>

        <h2 id="s2" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"750","letterSpacing":"-.01em"}}>{content.sections[1].title}</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>{content.sections[1].text}</p>

        <h2 id="s3" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"750","letterSpacing":"-.01em"}}>{content.sections[2].title}</h2>
        <p style={{"margin":"0 0 20px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>{content.sections[2].text}</p>
        <div style={{"overflowX":"auto","border":"2px solid #172B3A","borderRadius":"12px","background":"#fff","marginBottom":"8px"}}>
          <ComparisonTable style={{"width":"100%","borderCollapse":"collapse","fontSize":"16px","minWidth":"420px"}}>
            <caption style={{"textAlign":"left","padding":"14px 18px","fontWeight":"800","borderBottom":"1px solid #E3E1D8"}}>Worked example (sample numbers)</caption>
            <tbody>
              {example.map((r: ContentRow, index: number) => <Fragment key={index}>
                <tr style={{"borderTop":"1px solid #E3E1D8"}}><th scope="row" style={{"textAlign":"left","padding":"12px 18px","fontWeight":"600"}}>{r.k}</th><td style={{"padding":"12px 18px","textAlign":"right","fontFamily":"'Overpass Mono',monospace","fontWeight":"600"}}>{r.v}</td></tr>
              </Fragment>)}
            </tbody>
          </ComparisonTable>
        </div>
        <p style={{"margin":"0","fontSize":"14px","color":"#627282"}}>Replace with your own numbers.</p>

        <h2 id="s4" style={{"margin":"44px 0 12px","fontSize":"30px","fontWeight":"750","letterSpacing":"-.01em"}}>{content.sections[3].title}</h2>
        <p style={{"margin":"0 0 16px","fontSize":"18px","lineHeight":"1.7","color":"#2A3630"}}>{content.sections[3].text}</p>

        <div style={{"margin":"48px 0 0","background":"#174C74","color":"#fff","borderRadius":"14px","padding":"28px","display":"flex","gap":"20px","flexWrap":"wrap","alignItems":"center","justifyContent":"space-between"}}>
          <p style={{"margin":"0","fontSize":"20px","fontWeight":"800","maxWidth":"420px"}}>Know your floor? We'll only send you loads above it.</p>
          <Button href="/contact" style={{"background":"#E8A24A","color":"#172B3A","fontWeight":"750","padding":"14px 22px","borderRadius":"999px"}}>Talk to a dispatcher</Button>
        </div>

        <div style={{"marginTop":"40px","display":"flex","gap":"16px","alignItems":"center","borderTop":"1px solid #DFE5EA","paddingTop":"24px"}}>
          <div style={{"width":"56px","height":"56px","borderRadius":"50%","background":"#F3F6F8","display":"grid","placeItems":"center","fontWeight":"800","color":"#627282"}}>AU</div>
          <div><div style={{"fontWeight":"800"}}>{content.record.author_name}</div><div style={{"fontSize":"14px","color":"#627282"}}>{content.record.author_role}</div></div>
        </div>
      </article>

      <aside style={{"position":"sticky","top":"24px","display":"grid","gap":"20px","minWidth":"0"}}>
        <nav aria-label="On this page" style={{"background":"#fff","border":"1.5px solid #DFE5EA","borderRadius":"12px","padding":"20px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#627282","marginBottom":"10px"}}>On this page</div>
          <ol style={{"margin":"0","paddingLeft":"18px","display":"grid","gap":"8px","fontSize":"15px"}}>
            <li><a href="#s1">Fixed costs</a></li><li><a href="#s2">Variable costs</a></li><li><a href="#s3">Cost per mile</a></li><li><a href="#s4">Profit margin</a></li>
          </ol>
        </nav>
        <div style={{"background":"#172B3A","color":"#FFFFFF","borderRadius":"12px","padding":"20px","display":"grid","gap":"10px"}}>
          <div style={{"fontWeight":"800","fontSize":"18px"}}>Questions? Text a dispatcher.</div>
          <Button href={"sms:"+settings.phone_uri} style={{"background":"#E8A24A","color":"#172B3A","textAlign":"center","fontWeight":"750","padding":"12px","borderRadius":"999px"}}>Text us</Button>
        </div>
        <div style={{"display":"grid","gap":"8px"}}>
          <div style={{"fontSize":"13px","fontWeight":"800","textTransform":"uppercase","letterSpacing":".08em","color":"#627282"}}>Related guides</div>
          <a href="/dispatch-services" style={{"fontWeight":"700"}}>Compare dispatch services</a>
          <a href="/new-authority-dispatch" style={{"fontWeight":"700"}}>Dispatch for new MC authority</a>
          <a href="/loads" style={{"fontWeight":"700"}}>Freight market planning</a>
        </div>
      </aside>
    </div>
  </div>
</main></PublicLayout>;}
