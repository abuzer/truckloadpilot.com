export type ContentRow = Record<string, any>;
export type Seo = {title:string;description:string;canonical:string;jsonLd:string};
export type PublicProps = {content:ContentRow;settings:Record<string,string>;seo:Seo};
