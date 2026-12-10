import PublicLayout from '../Layouts/PublicLayout';
import {Breadcrumbs,Button} from '../Components/Ui';
import type {ContentRow,Seo} from '../types';
export default function Lane({lane,seo}:{lane:ContentRow;seo:Seo}){return <PublicLayout seo={seo}><main className="container section"><Breadcrumbs><a href="/">Home</a><span>/</span><span>Freight lanes</span></Breadcrumbs><h1>{lane.from_market.city} to {lane.to_market.city} truck loads</h1><p>{lane.intro}</p><p>{lane.miles} miles · {lane.highways.join(' · ')}</p><Button href="/contact" className="primary">Ask a dispatcher about this lane</Button></main></PublicLayout>;}
