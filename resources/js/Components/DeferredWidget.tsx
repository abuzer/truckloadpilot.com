import {useEffect,useRef,useState,type ComponentType,type ReactNode} from 'react';
import type {ContentRow} from '../types';
type Props={content:ContentRow;settings:Record<string,string>};
export default function DeferredWidget({name,fallback,...props}:Props&{name:'WeekPlan'|'FeeCalculator';fallback:ReactNode}){
 const ref=useRef<HTMLDivElement>(null);const [Widget,setWidget]=useState<ComponentType<Props>|null>(null);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();const module=name==='WeekPlan'?import('./WeekPlan'):import('./FeeCalculator');void module.then(m=>setWidget(()=>m.default));}},{rootMargin:'200px'});if(ref.current)observer.observe(ref.current);return()=>observer.disconnect();},[name]);
 return <div ref={ref}>{Widget?<Widget {...props}/>:fallback}</div>;
}
