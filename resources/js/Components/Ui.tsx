import type {HTMLAttributes,AnchorHTMLAttributes,ButtonHTMLAttributes,TableHTMLAttributes} from 'react';
export function SignPanel(props:HTMLAttributes<HTMLDivElement>){return <div {...props}/>;}
export function Badge(props:HTMLAttributes<HTMLDivElement>){return <div {...props}/>;}
export function Button({className='',...props}:AnchorHTMLAttributes<HTMLAnchorElement>){return <a className={'button '+className} {...props}/>;}
export function Chip({className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>){return <button className={'chip '+className} {...props}/>;}
export function ComparisonTable(props:TableHTMLAttributes<HTMLTableElement>){return <table {...props}/>;}
export function StepRoad(props:HTMLAttributes<HTMLOListElement>){return <ol {...props}/>;}
export function ContactCards(props:HTMLAttributes<HTMLDivElement>){return <div {...props}/>;}
export function Breadcrumbs({style,...props}:HTMLAttributes<HTMLElement>){return <nav aria-label="Breadcrumb" style={{fontSize:14,color:'#5A665F',display:'flex',gap:8,flexWrap:'wrap',marginBottom:20,...style}} {...props}/>;}
export function FaqList({items}:{items:{q:string;a:string}[]}) {return <>{items.map(f=><article key={f.q}><h3 style={{margin:'0 0 8px',fontSize:19,fontWeight:800}}>{f.q}</h3><p style={{margin:0,fontSize:16,lineHeight:1.6,color:'#4A5650',textWrap:'pretty'}}>{f.a}</p></article>)}</>;}
