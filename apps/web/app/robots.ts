import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/aRed',disallow:['/aRed/api/','/aRed/experience/','/aRed/receipt/','/aRed/surprise/respond/']},sitemap:'https://www.allmorrow.com/aRed/sitemap.xml'}}
