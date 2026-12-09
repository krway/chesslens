import {NextRequest,NextResponse} from 'next/server';
export async function GET(req:NextRequest){
 const q=req.nextUrl.searchParams,user=q.get('user')||'',source=q.get('source')||'chesscom';
 if(!/^[a-zA-Z0-9_-]{2,30}$/.test(user))return NextResponse.json({error:'Invalid username'},{status:400});
 try{
 const get=async(url:string,accept='application/json')=>{const r=await fetch(url,{headers:{Accept:accept,'User-Agent':'ChessLens/1.0 (https://github.com/krway/chesslens)'},signal:AbortSignal.timeout(15000),next:{revalidate:300}});if(!r.ok)throw new Error('Provider HTTP '+r.status);return r};
 if(source==='lichess'){const res=await get('https://lichess.org/api/games/user/'+user+'?max=20&pgnInJson=true','application/x-ndjson');const games=(await res.text()).trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)).map(g=>({id:g.id,pgn:g.pgn,label:g.players?.white?.user?.name+' vs '+g.players?.black?.user?.name})).filter(g=>g.pgn);return NextResponse.json({games})}
 if(source!=='chesscom')return NextResponse.json({error:'Invalid provider'},{status:400});
 const archives=await (await get('https://api.chess.com/pub/player/'+user+'/games/archives')).json();
 const last=archives.archives?.at(-1);if(!last)return NextResponse.json({games:[]});
 const month=new URL(last).pathname.split('/').slice(-2).join('/');
 if(!/^\d{4}\/\d{2}$/.test(month))throw new Error('Invalid archive');
 const data=await (await get('https://api.chess.com/pub/player/'+user+'/games/'+month)).json();
 return NextResponse.json({games:(data.games||[]).slice(-30).reverse().filter((g:any)=>g.pgn).map((g:any)=>({id:g.url,pgn:g.pgn,label:g.white.username+' vs '+g.black.username}))});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Import failed'},{status:502})}
}