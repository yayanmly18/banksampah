import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';

const C = { forest:'#102a24', dark:'#0d1d19', ink:'#101b19', green:'#16a36a', mint:'#65dda5', acid:'#b8f224', purple:'#7565f5', paper:'#f5f3e6', muted:'#a8b9b2' };
const FONT = 'Inter, "Plus Jakarta Sans", Arial, sans-serif';
const D = { intro:172, title:55, dashboard:150, deposit:135, intel:135, outro:145 };
const START = { intro:0, title:D.intro, dashboard:D.intro+D.title, deposit:D.intro+D.title+D.dashboard, intel:D.intro+D.title+D.dashboard+D.deposit, outro:D.intro+D.title+D.dashboard+D.deposit+D.intel };
export const TOTAL_FRAMES = D.intro+D.title+D.dashboard+D.deposit+D.intel+D.outro;
export const SHOTS = {
  intro:{from:START.intro,duration:D.intro,label:'Hero · spotlight'},
  title:{from:START.title,duration:D.title,label:'Title card · nilai setoran'},
  dashboard:{from:START.dashboard,duration:D.dashboard,label:'Portal nasabah'},
  deposit:{from:START.deposit,duration:D.deposit,label:'Setoran ECO ATM'},
  intel:{from:START.intel,duration:D.intel,label:'Data lingkungan'},
  outro:{from:START.outro,duration:D.outro,label:'Sign-off · brand'},
} as const;
export const SFX_CUES = [
  {id:'intro-whoosh',from:SHOTS.intro.from+56,duration:30,src:'sfx/fs-877978.mp3',volume:.18},
  {id:'title-whoosh',from:SHOTS.title.from+4,duration:36,src:'sfx/fs-877978.mp3',volume:.12},
  {id:'outro-riser',from:SHOTS.outro.from+2,duration:60,src:'sfx/fs-859482.mp3',volume:.19},
  {id:'outro-impact',from:SHOTS.outro.from+44,duration:38,src:'sfx/fs-823236.mp3',volume:.28},
  {id:'outro-sparkle',from:SHOTS.outro.from+68,duration:36,src:'sfx/fs-545238.mp3',volume:.18},
] as const;

const clamp = { extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const };
const ease = Easing.bezier(.25,.46,.45,.94);

function Backdrop({ light=false }: {light?:boolean}) {
  return <AbsoluteFill style={{background:light ? C.paper : `radial-gradient(ellipse at 52% 48%, #174234 0%, ${C.forest} 48%, ${C.dark} 100%)`}}>
    <div style={{position:'absolute',inset:0,opacity:.14,backgroundImage:'radial-gradient(#b8f224 1px, transparent 1.2px)',backgroundSize:'34px 34px'}}/>
    <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg, transparent 58%, #7565f51a 58%, #7565f51a 79%, transparent 79%)'}}/>
  </AbsoluteFill>;
}

function Frame({ src, frame, duration, scale=[1,1.04], x=[0,-10], y=[0,-18], rotateY=0, radius=10 }:{src:string;frame:number;duration:number;scale?:[number,number];x?:[number,number];y?:[number,number];rotateY?:number;radius?:number}) {
  const t=interpolate(frame,[0,duration],[0,1],{...clamp,easing:ease});
  const enter=interpolate(frame,[0,22],[.92,1],{...clamp,easing:Easing.bezier(.16,1,.3,1)});
  return <div style={{position:'absolute',left:160,right:160,top:40,bottom:140,overflow:'hidden',borderRadius:radius,background:'#f6f4e9',border:'2px solid #ffffff45',boxShadow:'0 32px 100px #0008',transform:`perspective(1800px) translate3d(${interpolate(t,[0,1],x)}px,${interpolate(t,[0,1],y)}px,0) rotateY(${rotateY*(1-t)}deg) scale(${interpolate(t,[0,1],scale)*enter})`,transformOrigin:'50% 50%'}}>
    <Img src={staticFile(`textures/${src}.png`)} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}} />
  </div>;
}

function Caption({ kicker, title, frame, delay=18, align='left' }:{kicker:string;title:string;frame:number;delay?:number;align?:'left'|'center'}) {
  const a=interpolate(frame,[delay,delay+18],[0,1],{...clamp,easing:Easing.bezier(.16,1,.3,1)});
  const out=interpolate(frame,[118,136],[1,0],clamp);
  return <div style={{position:'absolute',left:align==='center'?0:160,right:align==='center'?0:160,bottom:42,textAlign:align,color:'#fff',zIndex:6,padding:'12px 18px',background:'rgba(13,29,25,.96)',borderLeft:"4px solid #b8f224",boxShadow:'0 8px 28px #0008',opacity:a*out,transform:`translateY(${(1-a)*24}px)`,fontFamily:FONT}}>
    <div style={{fontSize:15,fontWeight:800,letterSpacing:'.22em',color:C.mint,textTransform:'uppercase',marginBottom:10}}>{kicker}</div>
    <div style={{fontSize:34,fontWeight:700,letterSpacing:'-.035em',textShadow:'0 2px 18px #06110e'}}>{title}</div>
  </div>;
}

// Shot card: spotlight-hero-card, adapted to focus the actual landing page as one product surface.
export function Intro() {
  const f=useCurrentFrame();
  const sweep=interpolate(f,[2,9,18,27,34],[125,380,705,1120,1510],clamp);
  const lock=interpolate(f,[34,40],[0,1],{...clamp,easing:ease});
  const push=interpolate(f,[40,58],[1,1.065],{...clamp,easing:Easing.bezier(.2,1,.3,1)});
  const rise=interpolate(f,[56,66,124,142],[0,-20,-20,0],{...clamp,easing:Easing.bezier(.2,1.25,.3,1)});
  const spot=interpolate(f,[6,34,58,142,172],[270,225,185,185,180],clamp);
  const vignette=f<34?.91:interpolate(f,[34,58,142,172],[.91,.48,.48,.52],clamp);
  const glow=interpolate(f,[34,40,58,142,172],[0,.1,.03,.02,.025],clamp);
  return <AbsoluteFill>
    <Backdrop/>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse ${spot*1.3}px ${spot}px at ${sweep}px 470px, rgba(255,255,255,${1-vignette}) 0%, rgba(255,255,255,${.45-vignette*.25}) 34%, rgba(8,18,15,${vignette}) 100%)`,zIndex:2,pointerEvents:'none'}}/>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse 760px 420px at ${sweep}px 460px, rgba(101,221,165,${glow}) 0%, transparent 74%)`,zIndex:3,pointerEvents:'none'}}/>
    <div style={{position:'absolute',inset:0,display:'grid',placeItems:'center',zIndex:1,transform:`translateY(${rise}px) scale(${push})`,filter:`drop-shadow(0 ${Math.max(18,28+Math.abs(rise))}px ${Math.max(45,70+Math.abs(rise))}px #0009)`}}>
      <div style={{width:1770,height:996,border:'2px solid #b8f22470',borderRadius:12,overflow:'hidden',background:C.forest}}><Img src={staticFile('textures/landing-product.png')} style={{width:'100%',height:'100%',objectFit:'contain'}}/></div>
    </div>
    <div style={{position:'absolute',left:120,top:82,zIndex:5,color:C.mint,fontFamily:FONT,fontSize:15,fontWeight:800,letterSpacing:'.2em'}}>BANK SAMPAH · ECO KARAWANG</div>
    <div style={{position:'absolute',right:122,top:77,zIndex:5,background:C.acid,color:C.ink,padding:'11px 16px',border:'2px solid #0d1d19',boxShadow:'4px 4px 0 #0d1d19',fontFamily:FONT,fontSize:13,fontWeight:800,letterSpacing:'.08em',opacity:interpolate(f,[30,40],[0,1],clamp)}}>KARAWANG</div>
  </AbsoluteFill>;
}

// Shot card: paper-title-card's word-by-word letterpress timing, skinned in the project's forest/mint palette.
export function TitleCard() {
  const f=useCurrentFrame();
  const words=[['Dari',''],['setoran,',''],['lahir',''],['dampak','accent'],['nyata.','']];
  const underline=interpolate(f,[16,34],[0,1],{...clamp,easing:Easing.bezier(.3,0,.2,1)});
  const fade=interpolate(f,[47,55],[1,0],clamp);
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 43%, #204e3f 0%, ${C.forest} 72%)`,justifyContent:'center',alignItems:'center',opacity:fade}}>
    <div style={{position:'absolute',inset:0,opacity:.16,backgroundImage:'radial-gradient(#b8f224 1px,transparent 1.5px)',backgroundSize:'30px 30px'}}/>
    <div style={{position:'relative',display:'flex',justifyContent:'center',gap:28,flexWrap:'wrap',maxWidth:1500,fontFamily:'Georgia,serif',fontSize:106,fontWeight:700,lineHeight:1.1,letterSpacing:'-.035em',color:'#f5f3e6'}}>
      {words.map(([word,accent],i)=>{const t=interpolate(f,[4+i*4,13+i*4],[0,1],{...clamp,easing:Easing.bezier(.2,.75,.3,1)});return <span key={word} style={{opacity:t,transform:`scale(${1.28-.28*t})`,filter:`blur(${(1-t)*7}px)`,fontStyle:accent?'italic':'normal',color:accent?C.acid:'#f5f3e6'}}>{word}</span>})}
    </div>
    <div style={{position:'absolute',top:670,width:220,height:6,background:C.acid,transform:`scaleX(${underline})`}}/>
    <div style={{position:'absolute',top:725,fontFamily:FONT,color:'#bdd1c7',fontWeight:700,fontSize:16,letterSpacing:'.24em'}}>PILAH · SETOR · PANTAU</div>
  </AbsoluteFill>;
}

function ScreenShot({asset, kicker, title, frame, duration, scale, x, y, rotateY=0}:{asset:string;kicker:string;title:string;frame:number;duration:number;scale:[number,number];x:[number,number];y:[number,number];rotateY?:number}) {
  const fade=interpolate(frame,[0,12],[0,1],{...clamp,easing:Easing.bezier(.16,1,.3,1)});
  return <AbsoluteFill>
    <Backdrop/>
    <div style={{opacity:fade}}><Frame src={asset} frame={frame} duration={duration} scale={scale} x={x} y={y} rotateY={rotateY}/></div>
    
    <Caption kicker={kicker} title={title} frame={frame}/>
  </AbsoluteFill>;
}

export const DashboardShot: React.FC = () => <ScreenShot asset="dashboard" kicker="PORTAL NASABAH" title="Setiap setoran tercatat. Dampaknya terasa." frame={useCurrentFrame()} duration={D.dashboard} scale={[.98,1.08]} x={[0,-25]} y={[18,-32]} rotateY={-2}/>;
export const DepositShot: React.FC = () => <ScreenShot asset="deposit" kicker="SETOR SAMPAH" title="Lebih mudah terhubung ke ECO ATM." frame={useCurrentFrame()} duration={D.deposit} scale={[1.04,.98]} x={[35,-12]} y={[45,-5]} rotateY={2}/>;
export const IntelligenceShot: React.FC = () => <ScreenShot asset="intelligence" kicker="DATA LINGKUNGAN" title="Informasi terbuka untuk keputusan lebih baik." frame={useCurrentFrame()} duration={D.intel} scale={[.98,1.06]} x={[-22,12]} y={[0,-26]} rotateY={-1}/>;

export function Outro() {
  const f=useCurrentFrame();
  const cards=[
    {asset:'dashboard',x:220,y:260,dx:-520,dy:-380,r:-7},
    {asset:'deposit',x:1660,y:255,dx:500,dy:-360,r:6},
    {asset:'intelligence',x:270,y:845,dx:-460,dy:410,r:5},
    {asset:'landing-product',x:1640,y:840,dx:480,dy:420,r:-5},
  ];
  const dust=Array.from({length:20},(_,i)=>({x:(i*439+137)%1920,y0:(i*613+271)%1080,speed:.25+(i%5)*.08,phase:i*.83%6.28,size:2+(i%4)}));
  const crane=interpolate(f,[0,40,145],[1.06,1,1.035],{...clamp,easing:Easing.bezier(.3,0,.2,1)});
  const stamp=interpolate(f,[38,46],[0,1],{...clamp,easing:Easing.bezier(.2,.75,.3,1)});
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 47%, #215240 0%, ${C.forest} 55%, ${C.dark} 100%)`,overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse 640px 350px at 50% 45%, rgba(184,242,36,${.06+stamp*.12}) 0%, transparent 75%)`}}/>
    <AbsoluteFill style={{transform:`perspective(1400px) rotateX(${4*(1-Math.min(f/40,1))}deg) scale(${crane})`}}>
      {cards.map((c,i)=>{const cue=4+i*4;const t=interpolate(f,[cue,cue+12],[0,1],{...clamp,easing:Easing.bezier(.34,1.4,.44,1)});return <div key={c.asset} style={{position:'absolute',left:c.x-230,top:c.y-129,width:460,height:258,overflow:'hidden',border:'3px solid #102a24',borderRadius:8,boxShadow:'6px 8px 0 #0a1512, 0 18px 42px #0008',transform:`translate(${c.dx*(1-t)}px,${c.dy*(1-t)}px) rotate(${c.r*(1-t)}deg) scale(${1.12-.12*t})`,opacity:t*.92}}><Img src={staticFile(`textures/${c.asset}.png`)} style={{width:'100%',height:'100%',objectFit:'contain'}}/></div>})}
      {dust.map((p,i)=>{const y=(p.y0-f*p.speed+1080)%1080;return <i key={i} style={{position:'absolute',left:p.x,top:y,width:p.size,height:p.size,borderRadius:'50%',background:C.acid,opacity:.36+((i%4)*.12),boxShadow:`0 0 10px ${C.acid}`}}/>})}
      <div style={{position:'absolute',top:444,left:0,right:0,textAlign:'center',zIndex:4,opacity:stamp,transform:`translateY(${(1-stamp)*28}px) scale(${.97+.03*stamp})`,fontFamily:FONT,color:'#fff'}}>
        <div style={{display:'inline-flex',alignItems:'center',gap:16,background:C.acid,border:'3px solid #0d1d19',padding:'9px 20px',boxShadow:'6px 6px 0 #0d1d19',color:C.ink,fontSize:18,fontWeight:900,letterSpacing:'.2em'}}>ECO KARAWANG</div>
        <div style={{fontSize:54,fontWeight:800,letterSpacing:'-.045em',marginTop:23,textShadow:'0 4px 20px #0a1712'}}>Karawang lebih hijau,</div>
        <div style={{fontSize:54,fontWeight:800,letterSpacing:'-.045em',color:C.acid,textShadow:'0 4px 20px #0a1712'}}>dimulai dari kita.</div>
        <div style={{width:196,height:5,background:C.acid,margin:'29px auto 0',transform:`scaleX(${interpolate(f,[58,70],[0,1],clamp)})`}}/>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
}

export const EcoKarawangPromo: React.FC<{bgm?:boolean}> = ({bgm=true}) => (
  <AbsoluteFill style={{background:C.dark,fontFamily:FONT}}>
    <Sequence from={SHOTS.intro.from} durationInFrames={SHOTS.intro.duration}><Intro/></Sequence>
    <Sequence from={SHOTS.title.from} durationInFrames={SHOTS.title.duration}><TitleCard/></Sequence>
    <Sequence from={SHOTS.dashboard.from} durationInFrames={SHOTS.dashboard.duration}><DashboardShot/></Sequence>
    <Sequence from={SHOTS.deposit.from} durationInFrames={SHOTS.deposit.duration}><DepositShot/></Sequence>
    <Sequence from={SHOTS.intel.from} durationInFrames={SHOTS.intel.duration}><IntelligenceShot/></Sequence>
    <Sequence from={SHOTS.outro.from} durationInFrames={SHOTS.outro.duration}><Outro/></Sequence>
    {SFX_CUES.map((cue)=><Sequence key={cue.id} from={cue.from} durationInFrames={cue.duration}><Audio src={staticFile(`audio/${cue.src}`)} volume={cue.volume}/></Sequence>)}
    {bgm&&<Audio src={staticFile('audio/house-vibez.mp3')} volume={interpolate(useCurrentFrame(),[0,24,TOTAL_FRAMES-24,TOTAL_FRAMES],[0,.24,.24,0],clamp)} loop/>}
  </AbsoluteFill>
);


