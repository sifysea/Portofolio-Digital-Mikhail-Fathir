import { cookies } from 'next/headers';import { jwtVerify } from 'jose';
const key=()=>{if(!process.env.AUTH_SECRET||process.env.AUTH_SECRET.length<32)throw new Error('AUTH_SECRET must contain at least 32 characters');return new TextEncoder().encode(process.env.AUTH_SECRET)};
export async function authorized(){const token=(await cookies()).get('admin_session')?.value;if(!token)return false;try{const {payload}=await jwtVerify(token,key());return payload.role==='admin'}catch{return false}}
