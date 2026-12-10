const fs=require('fs'),vm=require('vm');
const files={'home':'TruckLoad Pilot Home v4','service':'Service Page - Reefer Dispatch','market':'City Page - Dallas TX','post':'Blog Article','contact':'Contact Page'};
for(const [key,file] of Object.entries(files)){
 const html=fs.readFileSync(`design/${file}.dc.html`,'utf8');
 const code=html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)?.[1];
 const ctx={DCLogic:class {props={commissionRate:8};setState(){};}};vm.createContext(ctx);
 let data=vm.runInContext(code+'; new Component().renderVals()',ctx);
 let str=JSON.stringify(data,null,2).replaceAll('8%','{{commission_rate}}%').replaceAll('(000) 000-0000','{{phone}}').replaceAll('+10000000000','{{phone_uri}}').replaceAll('https://wa.me/10000000000','https://wa.me/{{whatsapp}}').replaceAll('dispatch@truckloadpilot.com','{{email}}');
 fs.writeFileSync(`database/content/${key}.json`,str);
}
