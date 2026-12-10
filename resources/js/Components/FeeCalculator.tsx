import {Fragment,useState} from 'react';
import {Chip} from './Ui';
import type {ContentRow} from '../types';
export default function FeeCalculator({content,settings}: {content:ContentRow;settings:Record<string,string>}){
const [gross,setGrossValue]=useState(8000); const pct=Number(settings.commission_rate); const fmt=(n:number)=>'$'+Math.round(n).toLocaleString('en-US'); const pctLabel=pct+'%';const grossLabel=fmt(gross),feeLabel=fmt(gross*pct/100),keepLabel=fmt(gross*(1-pct/100));const setGross=(e:React.ChangeEvent<HTMLInputElement>)=>setGrossValue(Number(e.target.value));
return (<section id="pricing" aria-labelledby="calc-h2" style={{"background":"#EDEBE3","padding":"96px 24px"}}>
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
</section>);}
