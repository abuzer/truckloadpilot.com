import {useForm,usePage} from '@inertiajs/react';
import {useEffect,useId} from 'react';
import {Chip,Button} from './Ui';
import {track} from './analytics';
const equipment=['Dry van','Reefer','Flatbed','Power only','Box truck','Hotshot','Other'];
export default function LeadForm({variant}:{variant:'hero'|'callback'|'contact'}){
 const id=useId();const {settings}=usePage<{settings:Record<string,string>}>().props;const dark=variant==='callback';
 const form=useForm({name:'',phone:'',email:'',mc_number:'',home_base:'',empty_city:'',equipment:'Dry van',trucks:'1',contact_pref:variant==='hero'?'Text':'Call',source_page:'/',utm_source:'',utm_medium:'',utm_campaign:'',utm_term:'',utm_content:'',website:''});
 useEffect(()=>{const params=new URLSearchParams(location.search);const keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content'] as const;const utms=Object.fromEntries(keys.map(key=>[key,(params.get(key)||sessionStorage.getItem(key)||'').slice(0,255)]));keys.forEach(k=>{if(utms[k])sessionStorage.setItem(k,utms[k]);});form.setData(data=>({...data,...utms,source_page:location.pathname}));},[]);
 if(form.wasSuccessful)return <div role="status" className={'lead-form '+(dark?'dark':'')}><h3>You're on the list.</h3><p>A real dispatcher will be in touch. Need a load now?</p><Button className="primary" href={'tel:'+settings.phone_uri}>Call now</Button></div>;
 const field=(key:'name'|'phone'|'mc_number'|'home_base'|'empty_city',label:string,required=false,placeholder='')=><label htmlFor={id+key}>{label}<input id={id+key} name={key} type={key==='phone'?'tel':'text'} autoComplete={key==='phone'?'tel':key==='name'?'name':'off'} required={required} maxLength={key==='phone'?40:120} placeholder={placeholder} value={form.data[key]} onChange={e=>form.setData(key,e.target.value)} aria-invalid={!!form.errors[key]} aria-describedby={form.errors[key]?id+key+'-error':undefined}/>{form.errors[key]&&<span id={id+key+'-error'} role="alert" className="field-error">{form.errors[key]}</span>}</label>;
 return <form className={'lead-form '+(dark?'dark':'')} onSubmit={e=>{e.preventDefault();form.post('/leads',{preserveScroll:true,onSuccess:()=>track('lead_submit',{page:form.data.source_page,form:variant})});}}>
 <h2 className="form-title">{variant==='hero'?'Get load options sent to your phone':variant==='callback'?'Or request a callback':'Request a callback'}</h2>
 <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.data.website} onChange={e=>form.setData('website',e.target.value)}/></label></div>
 {variant==='hero'?<>{field('empty_city','Where are you empty?',true,'City, state')}<fieldset><legend>Trailer</legend><div className="chips">{equipment.filter(e=>!['Power only','Hotshot'].includes(e)).map(e=><Chip key={e} type="button" aria-pressed={form.data.equipment===e} onClick={()=>form.setData('equipment',e)}>{e}</Chip>)}</div></fieldset>{field('phone','Mobile number',true,'(555) 555-5555')}</>:<div className="form-grid">{field('name','Name',true)}{field('phone','Mobile',true)}{field('mc_number','MC number',false,'Optional')}{variant==='contact'&&field('home_base','Home base',false,'City, state')}
 {variant==='contact'&&<label htmlFor={id+'equipment'}>Trailer<select id={id+'equipment'} value={form.data.equipment} onChange={e=>form.setData('equipment',e.target.value)}>{equipment.map(e=><option key={e}>{e}</option>)}</select></label>}
 <label htmlFor={id+'trucks'}>Trucks<select id={id+'trucks'} value={form.data.trucks} onChange={e=>form.setData('trucks',e.target.value)}>{['1','2–5','6–25','25+'].map(n=><option key={n}>{n}</option>)}</select></label></div>}
 {variant==='contact'&&<fieldset><legend>Best way to reach you</legend><div className="chips">{['Call','Text','WhatsApp'].map(p=><Chip key={p} type="button" aria-pressed={form.data.contact_pref===p} onClick={()=>form.setData('contact_pref',p)}>{p}</Chip>)}</div></fieldset>}
 {Object.entries(form.errors).filter(([key])=>!['name','phone','mc_number','home_base','empty_city'].includes(key)).map(([key,message])=><p role="alert" key={key}>{message}</p>)}
 <button className="submit" type="submit" disabled={form.processing}>{form.processing?'Sending…':variant==='hero'?'Send me loads':'Call me back'}</button>{variant==='hero'&&<p className="form-note">Free. No contract. We'll text, not spam.</p>}
 </form>;
}
