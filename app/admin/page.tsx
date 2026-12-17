import { redirect } from 'next/navigation';import { authorized } from '@/lib/auth';import Admin from '@/components/admin';
export const dynamic='force-dynamic';export default async function AdminPage(){if(!(await authorized()))redirect('/admin?login=1');return <Admin initiallyLoggedIn={true}/>}

