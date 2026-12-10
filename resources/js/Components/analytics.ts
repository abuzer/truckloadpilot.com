declare global { interface Window {gtag?:(...args:unknown[])=>void;plausible?:(event:string,options?:{props:Record<string,string>})=>void;} }
export function track(event:string,props:Record<string,string>={}) {window.gtag?.('event',event,props);window.plausible?.(event,{props});}
