import {Button} from '../Components/Ui';
export default function SiteHeader({settings}:{settings:Record<string,string>}) {return <>
<div style={{"fontFamily":"'Overpass',system-ui,sans-serif"}}>
<div style={{"background":"#10201A","color":"#F6F5F0","fontSize":"14px"}}>
  <div style={{"maxWidth":"1240px","margin":"0 auto","padding":"8px 24px","display":"flex","gap":"20px","justifyContent":"flex-end","flexWrap":"wrap","alignItems":"center"}}>
    <span style={{"marginRight":"auto","color":"#B9C4BE"}}>Dispatchers available 24/7</span>
    <a href={"tel:"+settings.phone_uri} style={{"color":"#F2C200","fontWeight":"700","textDecoration":"none"}}>Call {settings.phone}</a>
    <a href={"sms:"+settings.phone_uri} style={{"color":"#F6F5F0","fontWeight":"600","textDecoration":"none"}}>Text us</a>
    <a href={"https://wa.me/"+settings.whatsapp} style={{"color":"#F6F5F0","fontWeight":"600","textDecoration":"none"}}>WhatsApp</a>
  </div>
</div>
<header style={{"background":"#F6F5F0","borderBottom":"1px solid #DAD8CE"}}>
  <nav aria-label="Main" style={{"maxWidth":"1240px","margin":"0 auto","padding":"14px 24px","display":"flex","alignItems":"center","gap":"24px","flexWrap":"wrap"}}>
    <a href="/" style={{"display":"flex","alignItems":"center","gap":"10px","marginRight":"auto","color":"#10201A","textDecoration":"none"}}>
      <span style={{"background":"#0B6B3A","color":"#fff","border":"2px solid #fff","outline":"2px solid #0B6B3A","borderRadius":"6px","padding":"3px 8px","fontWeight":"900","fontSize":"14px"}}>TLP</span>
      <span style={{"fontWeight":"800","fontSize":"19px"}}>TruckLoad Pilot</span>
    </a>
    <div style={{"display":"flex","gap":"22px","fontSize":"15px","fontWeight":"600","flexWrap":"wrap"}}>
      <a href="/reefer-dispatch" style={{"color":"#10201A","textDecoration":"none"}}>Services</a>
      <a href="/loads/dallas-tx" style={{"color":"#10201A","textDecoration":"none"}}>Markets</a>
      <a href="/blog/minimum-rate-per-mile" style={{"color":"#10201A","textDecoration":"none"}}>Guides</a>
      <a href="/contact" style={{"color":"#10201A","textDecoration":"none"}}>Contact</a>
    </div>
    <Button href="/contact" style={{"background":"#F2C200","color":"#10201A","border":"2px solid #10201A","fontWeight":"800","fontSize":"14px","padding":"9px 18px","borderRadius":"999px","textDecoration":"none"}}>Get loads</Button>
  </nav>
</header>
</div>
</>;}
