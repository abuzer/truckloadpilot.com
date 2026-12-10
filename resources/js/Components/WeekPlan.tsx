import WeekPlanView from './WeekPlanView';
import {Fragment,useState} from 'react';
import {Chip} from './Ui';
import type {ContentRow} from '../types';
export default function WeekPlan({content,settings}: {content:ContentRow;settings:Record<string,string>}){
const [goal,setGoal]=useState('home'); const goals=['Home weekends','Max miles'].map((label,i)=>({label,on:(goal==='home')===(i===0),bg:(goal==='home')===(i===0)?'#172B3A':'transparent',fg:(goal==='home')===(i===0)?'#fff':'#172B3A',pick:()=>setGoal(i===0?'home':'max')}));const week=content.week.map((day:ContentRow,i:number)=>goal==='home'?day:{...day,title:i<5?['Dallas → Memphis','Memphis → Atlanta','Atlanta → Charlotte','Charlotte → Nashville','Nashville → Dallas'][i]:'34-hour reset',kind:i<5?'Load':'Reset',note:i<5?'Example lane · timing varies':'No driving planned'});
return <WeekPlanView week={week} goals={goals}/>;}
