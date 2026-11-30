import {redirect} from 'next/navigation';
import {studioTools} from '@/lib/studio-tools';

// Legacy entry point only; the standalone Studio screen has been retired.
export default async function Page({searchParams}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const tool = query.tool;
  if (typeof tool === 'string' && studioTools.some(entry => entry.slug === tool)) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      if (typeof value === 'string') params.set(key, value);
      else if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    }
    const person = params.get('person');
    if (person && !params.has('personId')) params.set('personId', person);
    params.delete('person');
    redirect('/studio/editor?' + params.toString());
  }
  redirect('/');
}
