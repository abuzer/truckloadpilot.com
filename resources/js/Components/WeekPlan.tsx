import {Fragment,useState} from 'react';
import {Chip} from './Ui';
import type {ContentRow} from '../types';
export default function WeekPlan({content,settings}: {content:ContentRow;settings:Record<string,string>}){
const [goal,setGoal]=useState('home'); const goals=['Home weekends','Max miles'].map((label,i)=>({label,on:(goal==='home')===(i===0),bg:(goal==='home')===(i===0)?'#10201A':'transparent',fg:(goal==='home')===(i===0)?'#fff':'#10201A',pick:()=>setGoal(i===0?'home':'max')}));const week=content.week.map((day:ContentRow,i:number)=>goal==='home'?day:{...day,title:i<5?['Dallas → Memphis','Memphis → Atlanta','Atlanta → Charlotte','Charlotte → Nashville','Nashville → Dallas'][i]:'34-hour reset',kind:i<5?'Load':'Reset',note:i<5?'Example lane · timing varies':'No driving planned'});
return (<section id="week" aria-labelledby="week-h2" style={{"padding":"96px 24px"}}>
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
</section>);}
