'use client';
import { upload } from '@vercel/blob/client';
export async function uploadToBlob(file:File,kind:'cv'|'profile'|'certificate'){
 if(file.size===0||file.size>5*1024*1024)throw new Error('File harus berukuran maksimal 5 MB.');
 const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const signatures:Record<string,boolean>={'application/pdf':bytes[0]===0x25&&bytes[1]===0x50&&bytes[2]===0x44&&bytes[3]===0x46,'image/png':bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47,'image/jpeg':bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff,'image/webp':bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x46&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50};
 if(!signatures[file.type])throw new Error('Isi file tidak sesuai tipe yang dipilih.');
 if(kind==='cv'&&file.type!=='application/pdf')throw new Error('CV harus berupa PDF.');
 if(kind==='profile'&&!file.type.startsWith('image/'))throw new Error('Foto profil harus berupa PNG, JPG, atau WEBP.');
 const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'').slice(-120)||'upload';
 const blob=await upload(`${kind}/${Date.now()}-${safeName}`,file,{access:'public',handleUploadUrl:'/api/upload',clientPayload:JSON.stringify({kind}),contentType:file.type});
 return blob.url;
}
