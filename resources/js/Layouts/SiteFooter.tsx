import {Button} from '../Components/Ui';
export default function SiteFooter({settings}:{settings:Record<string,string>}) {return <>
<div style={{"fontFamily":"'Overpass',system-ui,sans-serif"}}>
<footer style={{"borderTop":"1px solid #DAD8CE","padding":"48px 24px 110px","fontSize":"14px","color":"#4A5650","background":"#F6F5F0"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(100%,200px),1fr))","gap":"32px"}}>
    <div><strong style={{"color":"#10201A","fontSize":"16px"}}>TruckLoad Pilot</strong><p style={{"margin":"8px 0 0","lineHeight":"1.6"}}>AI-assisted truck dispatch &amp; load management<br/>truckloadpilot.com · {settings.phone}<br/>{settings.hours}<br/><a href={"mailto:"+settings.email}>{settings.email}</a></p></div>
    <nav aria-label="Services" style={{"display":"grid","gap":"8px"}}><a href="/contact" style={{"color":"#0B6B3A"}}>Dry van dispatch</a><a href="/reefer-dispatch" style={{"color":"#0B6B3A"}}>Reefer dispatch</a><a href="/contact" style={{"color":"#0B6B3A"}}>Flatbed dispatch</a><a href="/contact" style={{"color":"#0B6B3A"}}>Box truck dispatch</a></nav>
    <nav aria-label="Guides" style={{"display":"grid","gap":"8px"}}><a href="/blog/minimum-rate-per-mile" style={{"color":"#0B6B3A"}}>Calculate your rate per mile</a><a href="/contact" style={{"color":"#0B6B3A"}}>How to find truck loads</a><a href="/contact" style={{"color":"#0B6B3A"}}>Dispatch for new MC authority</a></nav>
    <nav aria-label="Company" style={{"display":"grid","gap":"8px"}}><a href="/loads/dallas-tx" style={{"color":"#0B6B3A"}}>Dallas freight market</a><a href="/contact" style={{"color":"#0B6B3A"}}>Contact</a><a href="/" style={{"color":"#0B6B3A"}}>Truck dispatch service</a></nav>
  </div>
</footer>
<div style={{"position":"fixed","left":"0","right":"0","bottom":"0","zIndex":"30","background":"#10201A","borderTop":"3px solid #F2C200","padding":"10px 16px","display":"flex","gap":"10px","justifyContent":"center"}}>
  <Button href={"tel:"+settings.phone_uri} style={{"flex":"1","maxWidth":"220px","textAlign":"center","background":"#F2C200","color":"#10201A","fontWeight":"900","padding":"13px","borderRadius":"999px","textDecoration":"none"}}>Call now</Button>
  <Button href={"sms:"+settings.phone_uri} style={{"flex":"1","maxWidth":"220px","textAlign":"center","background":"#fff","color":"#10201A","fontWeight":"800","padding":"13px","borderRadius":"999px","textDecoration":"none"}}>Text us</Button>
  <Button href={"https://wa.me/"+settings.whatsapp} style={{"flex":"1","maxWidth":"220px","textAlign":"center","border":"2px solid #fff","color":"#fff","fontWeight":"800","padding":"11px","borderRadius":"999px","textDecoration":"none"}}>WhatsApp</Button>
</div>
</div>
</>;}
