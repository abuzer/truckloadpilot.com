import FeeCalculatorView from './FeeCalculatorView';
import {Fragment,useState} from 'react';
import {Chip} from './Ui';
import type {ContentRow} from '../types';
export default function FeeCalculator({content,settings}: {content:ContentRow;settings:Record<string,string>}){
const [gross,setGrossValue]=useState(8000); const pct=Number(settings.commission_rate); const fmt=(n:number)=>'$'+Math.round(n).toLocaleString('en-US'); const pctLabel=pct+'%';const grossLabel=fmt(gross),feeLabel=fmt(gross*pct/100),keepLabel=fmt(gross*(1-pct/100));const setGross=(e:React.ChangeEvent<HTMLInputElement>)=>setGrossValue(Number(e.target.value));
return <FeeCalculatorView gross={gross} pctLabel={pctLabel} grossLabel={grossLabel} feeLabel={feeLabel} keepLabel={keepLabel} setGross={setGross}/>;}
