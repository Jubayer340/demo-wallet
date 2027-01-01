
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {View,Text,Image,Pressable,ScrollView,StyleSheet,Dimensions,AccessibilityInfo,Platform} from 'react-native';
import Svg,{Circle,Rect,Polyline,Text as SvgText} from 'react-native-svg';
import {StatusBar} from 'expo-status-bar';
const NET_LOGOS:Record<string,any>={Ethereum:require('./assets/logos/networks/ethereum.png'),'BNB Chain':require('./assets/logos/networks/bnb.png'),Arbitrum:require('./assets/logos/networks/arbitrum.png'),Base:require('./assets/logos/networks/base.png'),Polygon:require('./assets/logos/networks/polygon.png'),'Avalanche C':require('./assets/logos/networks/avalanche.png'),Sonic:require('./assets/logos/networks/sonic.png'),HyperEVM:require('./assets/logos/networks/hyper.png'),Solana:require('./assets/logos/networks/solana.png'),Bitcoin:require('./assets/logos/networks/bitcoin.png'),Tron:require('./assets/logos/networks/tron.png')};
const LOGOS:Record<string,any>={ETH:require('./assets/logos/trustwallet/eth.png'),SOL:require('./assets/logos/trustwallet/sol.png'),BNB:require('./assets/logos/trustwallet/bnb.png'),BTC:require('./assets/logos/trustwallet/btc.png'),USDC:require('./assets/logos/trustwallet/usdc.png')};
import {Plus,ArrowUpRight,ArrowUpDown,ScanLine,CreditCard,Sprout,TrendingUp,LayoutGrid,MoreHorizontal,Search,QrCode,Copy,ChevronDown,Gift,Landmark,Smartphone,Wifi,Wallet,Shield,Bell,User,Settings,LifeBuoy,Star,Clock,Coins,Repeat,Send as SendIcon,Image as ImageIcon,Lock,Globe,Gauge} from 'lucide-react-native';

const C={bg:'#05070d',panel:'#101625',line:'#232c44',text:'#f7f3e8',mut:'#a9b4cc',gold:'#f2d7a4',burg:'#8a1c2e',green:'#5ebe97',red:'#ff7a6b'};
type Screen='NetworkDetail'|'Intro'|'Home'|'Markets'|'Trade'|'Pay'|'Wallet'|'AddFunds'|'Receive'|'Send'|'WalletMore'|'HomeMore'|'Drawer'|'Rewards'|'ComingSoon';
const NETWORKS=['Ethereum','BNB Chain','Arbitrum','Base','Polygon','Avalanche C','Sonic','HyperEVM','Morph','Ink','Solana','Bitcoin','Tron'];
const TOKENS=[['ETH','Ethereum','$3,420','+2.4%'],['SOL','Solana','$212','+5.1%'],['BNB','BNB Chain','$692','-0.8%'],['BTC','Bitcoin','$97,400','+1.2%'],['USDC','Base','$1.00','0.0%']];

function dPoints(n:number){
 const pts:{x:number;y:number}[]=[];
 // sample filled D: vertical bar + bowl, mathematically, no web code
 while(pts.length<n){
  const x=Math.random(),y=Math.random();
  const bar=x<0.28;
  const dx=(x-0.28)/0.62,dy=(y-0.5)/0.5;
  const bowl=x>=0.28&&dx*dx+dy*dy<1;
  const hole=((x-0.36)/0.40)**2+((y-0.5)/0.31)**2<1&&x>0.36;
  if(bar||(bowl&&!hole))pts.push({x:60+x*260,y:40+y*300});
 }
 return pts;
}
function ParticleIntro({done}:{done:()=>void}){
 const weak=Dimensions.get('window').width<340;
 const N=weak?0:520;
 const home=useMemo(()=>dPoints(Math.max(N,1)),[]);
 const start=useMemo(()=>home.map(()=>({x:Math.random()*380,y:Math.random()*380})),[]);
 const [t,setT]=useState(0);const [touch,setTouch]=useState<{x:number;y:number}|null>(null);
 const [staticMode,setStatic]=useState(weak);
 useEffect(()=>{AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(v)setStatic(true)}).catch(()=>{})},[]);
 useEffect(()=>{
  if(staticMode)return;
  const t0=Date.now();let frames=0;let raf=0;
  const loop=()=>{frames++;const el=Date.now()-t0;setT(Math.min(1,el/2500));
   if(el>900&&frames/(el/1000)<24){setStatic(true);return}
   if(el<2600)raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf);
 },[staticMode]);
 const ease=1-Math.pow(1-t,3);
 return <View style={s.intro}>
  <Text style={s.k}>DEMO WALLET</Text>
  <Text style={s.h1}>Thousands of points.{'\n'}One wallet.</Text>
  <Text style={s.mut}>Testnet demo. No real funds.</Text>
  <View style={{height:390,width:380,maxWidth:'100%'}}
   onTouchStart={e=>setTouch({x:e.nativeEvent.locationX,y:e.nativeEvent.locationY})}
   onTouchMove={e=>setTouch({x:e.nativeEvent.locationX,y:e.nativeEvent.locationY})}
   onTouchEnd={()=>setTouch(null)}>
  {staticMode?
   <Svg width="100%" height="390" viewBox="0 0 380 390">
    <Rect x="95" y="55" width="52" height="280" rx="14" fill={C.gold}/>
    <Circle cx="190" cy="195" r="118" fill="none" stroke={C.gold} strokeWidth="46"/>
    <SvgText x="190" y="370" fill={C.mut} fontSize="13" textAnchor="middle">Static logo · light mode</SvgText>
   </Svg>:
   <Svg width="100%" height="390" viewBox="0 0 380 390">
    {home.map((h,i)=>{
     let x=start[i].x+(h.x-start[i].x)*ease;
     let y=start[i].y+(h.y-start[i].y)*ease;
     if(touch){const dx=x-touch.x,dy=y-touch.y,d=Math.hypot(dx,dy);
      if(d<85&&d>0){x+=dx/d*(85-d)*0.75;y+=dy/d*(85-d)*0.75}}
     return <Circle key={i} cx={x} cy={y} r={2.1} fill={C.gold} opacity={0.92}/>})}
   </Svg>}
  </View>
  <Pressable style={s.primary} onPress={done}><Text style={s.primaryT}>Enter wallet</Text></Pressable>
  <Pressable onPress={done}><Text style={s.skip}>Skip</Text></Pressable>
 </View>;
}

export default function App(){
 const initial=(()=>{try{
  if(Platform.OS==='web'&&typeof window!=='undefined'){
   const q=new URLSearchParams(window.location.search).get('screen');
   if(q)return q as Screen;
  }}catch{}return 'Intro' as Screen})();
 const [screen,setScreen]=useState<Screen>(initial);
 const [tab,setTab]=useState<Screen>(['Home','Markets','Trade','Pay','Wallet'].includes(initial)?initial:'Home');
 const [soon,setSoon]=useState('');const [net,setNet]=useState('Ethereum');
 const go=(x:Screen)=>{setScreen(x);if(['Home','Markets','Trade','Pay','Wallet'].includes(x))setTab(x)};
 const coming=(name:string)=>{setSoon(name);setScreen('ComingSoon')};
 if(screen==='Intro')return <><StatusBar style="light"/><ParticleIntro done={()=>go('Home')}/></>;
 const Btn=({label,onPress}:{label:string;onPress?:()=>void})=>
  <Pressable style={s.btn} onPress={onPress||(()=>coming(label))}><Text style={s.btnT}>{label}</Text></Pressable>;
 const Grid=({items}:{items:string[]})=><View style={s.grid}>{items.map(x=><Btn key={x} label={x}/>)}</View>;
 const Card=({title,sub}:{title:string;sub?:string})=>
  <View style={s.card}><Text style={s.cardT}>{title}</Text>{sub?<Text style={s.mut}>{sub}</Text>:null}</View>;
 const TokenRows=()=><View>{TOKENS.map(t=>
  <View key={t[0]} style={s.row}>
   <View style={s.logoPh}>{LOGOS[t[0]]?<Image source={LOGOS[t[0]]} style={{width:30,height:30,borderRadius:15}}/>:<Text style={s.logoPhT}>?</Text>}</View>
   <View style={{flex:1}}><Text style={s.cardT}>{t[0]}</Text><Text style={s.mut}>{t[1]} · demo</Text></View>
   <View><Text style={s.cardT}>{t[2]}</Text><Text style={{color:t[3].startsWith('-')?C.red:C.green}}>{t[3]}</Text></View>
  </View>)}</View>;

 let body:React.ReactNode=null;
 if(screen==='Home')body=<>
  <Pressable style={s.walletSel} onPress={()=>coming('Wallet selector')}>
   <View style={s.dot}/><Text style={s.cardT}>Main wallet</Text><ChevronDown size={18} color={C.mut}/>
   <Text style={[s.mut,{marginLeft:'auto'}]}>0xf05F…c7A9</Text><Copy size={16} color={C.gold}/>
  </Pressable>
  <Text style={s.balance}>$12,480.20</Text>
  <Text style={s.mut}>Total balance · demo · <Text style={{color:C.green}}>+2.1% today</Text></Text>
  <View style={s.actionRow}>
   {([['Add funds',Plus],['Send',ArrowUpRight],['Scan',ScanLine],['Card',CreditCard]] as const).map(([label,Icon])=>
    <Pressable key={label} style={s.action} onPress={()=>label==='Add funds'?go('AddFunds'):label==='Send'?go('Send'):coming(label)}>
     <View style={s.actionCircle}><Icon size={24} color={C.gold}/></View>
     <Text style={s.actionT}>{label}</Text></Pressable>)}
  </View>
  <View style={s.actionRow}>
   {([['Earn',Sprout],['Perps',TrendingUp],['DApps',LayoutGrid],['More',MoreHorizontal]] as const).map(([label,Icon])=>
    <Pressable key={label} style={s.action} onPress={()=>label==='More'?go('HomeMore'):coming(label)}>
     <View style={s.actionCircle}><Icon size={24} color={C.text}/></View>
     <Text style={s.actionT}>{label}</Text></Pressable>)}
  </View>
  <Pressable style={s.banner} onPress={()=>go('Rewards')}>
   <Gift size={26} color={C.gold}/>
   <View><Text style={s.cardT}>Early testnet campaign</Text><Text style={s.mut}>Rewards hub · demo</Text></View>
  </Pressable>
  <Text style={s.h2}>News</Text>
  <View style={s.chipRow}>{['All','Prices','Chains'].map(x=>
   <Pressable key={x} style={s.chip}><Text style={s.btnT}>{x}</Text></Pressable>)}</View>
  <Card title="Market update" sub="Demo news feed with price chips"/>
  <TokenRows/></>;
 else if(screen==='Markets')body=<>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:12,paddingRight:20}}>
   {[['Fear and Greed','62 · Greed'],['Stock index','+0.6% today'],['Meme market','Trending now'],['Top gainers','Demo list']].map(x=>
    <View key={x[0]} style={s.scrollCard}><Text style={s.mut}>{x[0]}</Text>
     <Text style={[s.cardT,{fontSize:24,marginTop:10}]}>{x[1]}</Text><Text style={s.mut}>Demo data</Text></View>)}
  </ScrollView>
  <View style={[s.chipRow,{marginTop:20}]}>{['Crypto','Stocks','Perps','Predictions'].map((x,i)=>
   <Pressable key={x} style={[s.chip,i===0&&{backgroundColor:C.gold}]}>
    <Text style={[s.btnT,i===0&&{color:'#16070b'}]}>{x}</Text></Pressable>)}</View>
  <View style={s.underlineRow}>{['Favourites','Trending','Top tokens','New picks'].map((x,i)=>
   <Pressable key={x} style={[s.underlineTab,i===1&&s.underlineOn]}>
    <Text style={[s.btnT,i===1&&{color:C.gold}]}>{x}</Text></Pressable>)}</View>
  <TokenRows/></>;
 else if(screen==='Trade')body=<>
  <View style={s.segment}>{['Swap','Limit'].map((x,i)=>
   <Pressable key={x} style={[s.segB,i===0&&s.segOn]}>
    <Text style={[s.btnT,i===0&&{color:'#16070b'}]}>{x}</Text></Pressable>)}</View>
  <View style={s.swapBox}><Text style={s.mut}>You pay</Text>
   <View style={s.swapRow}><Text style={s.swapAmt}>0.50</Text>
    <Text style={s.cardT}>ETH</Text><Text style={s.goldT}>Max</Text></View>
   <Text style={s.mut}>Balance 1.24 ETH · demo</Text></View>
  <Pressable style={s.flip}><ArrowUpDown size={22} color="#16070b"/></Pressable>
  <View style={s.swapBox}><Text style={s.mut}>You receive</Text>
   <View style={s.swapRow}><Text style={s.swapAmt}>1,708</Text><Text style={s.cardT}>USDC</Text></View>
   <Text style={s.mut}>Demo quote · fees and slippage shown before sign</Text></View>
  <View style={s.chartBox}><Text style={s.mut}>ETH / USDC · demo chart</Text>
   <Svg width="100%" height="110" viewBox="0 0 340 110">
    <Polyline points="0,88 42,72 84,80 126,52 168,62 210,34 252,46 294,22 340,30"
     fill="none" stroke={C.green} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
    <Circle cx="294" cy="22" r="6" fill={C.gold}/>
   </Svg></View>
  <Pressable style={s.bigBtn} onPress={()=>coming('Trade')}><Text style={s.primaryT}>Trade</Text></Pressable>
  <Text style={s.h2}>Order history</Text><Card title="No orders yet" sub="Demo"/></>;
 else if(screen==='Pay')body=<>
  <Pressable style={s.walletSel} onPress={()=>coming('Country selector')}>
   <Text style={s.cardT}>Bangladesh</Text><ChevronDown size={18} color={C.mut}/></Pressable>
  <View style={s.actionRow}>
   {([['Virtual account',Landmark],['Mobile top-up',Smartphone],['eSIM',Wifi],['Scan',ScanLine]] as const).map(([x,Icon])=>
    <Pressable key={x} style={s.action} onPress={()=>coming(x)}>
     <View style={s.actionCircle}><Icon size={24} color={C.gold}/></View>
     <Text style={s.actionT}>{x}</Text></Pressable>)}
  </View>
  <View style={s.payCard}><Text style={s.mut}>DEMO CARD</Text>
   <Text style={[s.cardT,{fontSize:24,marginTop:22}]}>4242 •••• •••• 2026</Text>
   <Text style={s.mut}>Virtual · Phase 4 licensed partner</Text></View>
  <Text style={s.h2}>Offers</Text>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:12}}>
   {['Hotel offer','eSIM offer','Shopping offer'].map(x=>
    <View key={x} style={s.scrollCard}><Text style={s.cardT}>{x}</Text><Text style={s.mut}>Demo</Text></View>)}
  </ScrollView>
  <Text style={s.h2}>Shopping</Text>
  {['Hotels','eSIMs','Online shopping'].map(x=>
   <Pressable key={x} style={s.row} onPress={()=>coming(x)}>
    <Text style={[s.cardT,{flex:1}]}>{x}</Text><Text style={s.mut}>›</Text></Pressable>)}</>;
 else if(screen==='Wallet')body=<>
  <Text style={s.mut}>Total balance · demo</Text>
  <Text style={[s.balance,{marginTop:4}]}>$12,480.20</Text>
  <Text style={{color:C.green}}>+2.1% today</Text>
  <View style={s.actionRow}>
   {([['Add funds',Plus],['Send',ArrowUpRight],['History',MoreHorizontal],['More',LayoutGrid]] as const).map(([label,Icon])=>
    <Pressable key={label} style={s.action} onPress={()=>label==='Add funds'?go('AddFunds'):label==='Send'?go('Send'):label==='More'?go('WalletMore'):coming(label)}>
     <View style={s.actionCircle}><Icon size={24} color={C.gold}/></View>
     <Text style={s.actionT}>{label}</Text></Pressable>)}
  </View>
  <View style={s.banner}><View><Text style={s.cardT}>Cash</Text>
   <Text style={s.mut}>Stablecoins · APY demo</Text></View>
   <Text style={[s.cardT,{marginLeft:'auto'}]}>$1,708</Text></View>
  <Text style={s.h2}>Crypto</Text><TokenRows/>
  <Pressable style={s.chip} onPress={()=>coming('View more')}><Text style={s.btnT}>View more</Text></Pressable>
  <Text style={s.h2}>Explore</Text>
  <View style={s.chipRow}>{['Perps','Stocks','Earn','Card','Predictions','GetGas','Rewards'].map(x=>
   <Pressable key={x} style={s.chip} onPress={()=>x==='Rewards'?go('Rewards'):coming(x)}>
    <Text style={s.btnT}>{x}</Text></Pressable>)}</View></>;
 else if(screen==='AddFunds')body=<>
  <View style={s.sheetHead}><Text style={s.h2}>Add funds</Text><Pressable onPress={()=>go(tab)}><Text style={s.closeT}>✕</Text></Pressable></View>
  <Pressable style={s.row} onPress={()=>go('Receive')}>
   <View style={s.actionCircle}><Plus size={24} color={C.gold}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>Receive crypto</Text><Text style={s.mut}>Token and network</Text></View><Text style={s.mut}>›</Text></Pressable>
  <Pressable style={s.row} onPress={()=>coming('Quick buy')}>
   <View style={s.actionCircle}><CreditCard size={24} color={C.gold}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>Quick buy</Text><Text style={s.mut}>Local payment · Coming soon</Text></View><Text style={s.mut}>›</Text></Pressable>
  <Pressable style={s.row} onPress={()=>coming('Bank deposit')}>
   <View style={s.actionCircle}><Landmark size={24} color={C.gold}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>Bank deposit</Text><Text style={s.mut}>ACH / SEPA · Coming soon</Text></View><Text style={s.mut}>›</Text></Pressable></>;
 else if(screen==='Receive')body=<>
  <View style={s.sheetHead}><Text style={s.h2}>Receive</Text>
   <Pressable onPress={()=>go(tab)}><Text style={s.closeT}>✕</Text></Pressable></View>
  <View style={s.segment}>{['Token','Network'].map((x,i)=>
   <Pressable key={x} style={[s.segB,i===0&&s.segOn]}>
    <Text style={[s.btnT,i===0&&{color:'#16070b'}]}>{x}</Text></Pressable>)}</View>
  <View style={s.receiveSearch}><Search size={18} color={C.mut}/>
   <Text style={s.searchT}>Search token or network</Text></View>
  <Text style={[s.mut,{marginTop:18,marginBottom:8}]}>Recently used</Text>
  <View style={s.chipRow}>{['ETH','SOL','USDC'].map(x=>
   <Pressable key={x} style={s.chip}><Text style={s.btnT}>{x}</Text></Pressable>)}</View>
  {TOKENS.map(t=><View key={t[0]} style={s.row}>
   <View style={s.logoPh}><Image source={LOGOS[t[0]]} style={{width:30,height:30,borderRadius:15}}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>{t[0]}</Text><Text style={s.mut}>{t[1]}</Text></View>
   <Text style={s.cardT}>{t[0]==='USDC'?'1,708':'0.50'} {t[0]}</Text></View>)}
  <Text style={s.h2}>Networks</Text>
  {NETWORKS.map(n=><Pressable key={n} style={s.row} onPress={()=>{setNet(n);go('NetworkDetail')}}>
   <View style={s.logoPh}>{NET_LOGOS[n]?<Image source={NET_LOGOS[n]} style={{width:30,height:30,borderRadius:15}}/>:<Text style={s.logoPhT}>?</Text>}</View>
   <View style={{flex:1}}><Text style={s.cardT}>{n}</Text><Text style={s.mut}>QR · address · copy · demo</Text></View>
   <Text style={s.mut}>›</Text></Pressable>)}</>;
 else if(screen==='Send')body=<>
  <View style={s.sheetHead}><Text style={s.h2}>Send</Text><Pressable onPress={()=>go(tab)}><Text style={s.closeT}>✕</Text></Pressable></View>
  <Pressable style={s.row} onPress={()=>coming('Send crypto')}>
   <View style={s.actionCircle}><ArrowUpRight size={24} color={C.gold}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>Send crypto</Text><Text style={s.mut}>Choose token and network</Text></View><Text style={s.mut}>›</Text></Pressable>
  <Pressable style={s.row} onPress={()=>coming('Bank transfer')}>
   <View style={s.actionCircle}><Landmark size={24} color={C.gold}/></View>
   <View style={{flex:1}}><Text style={s.cardT}>Bank transfer</Text><Text style={s.mut}>Coming soon</Text></View><Text style={s.mut}>›</Text></Pressable></>;
 else if(screen==='WalletMore')body=<>
  <View style={s.sheetHead}><Text style={s.h2}>Wallet More</Text>
   <Pressable onPress={()=>go(tab)}><Text style={s.closeT}>✕</Text></Pressable></View>
  {['Buy','Sell','Get SOL rent','Token activation','Dust swap','NFT','Approvals','EIP-7702','Explorer','Gas tracker'].map(x=>
   <Pressable key={x} style={s.row} onPress={()=>coming(x)}>
    <View style={s.rowIcon}><LayoutGrid size={20} color={C.gold}/></View>
    <Text style={[s.cardT,{flex:1}]}>{x}</Text><Text style={s.mut}>›</Text></Pressable>)}</>;
 else if(screen==='HomeMore')body=<>
  <View style={s.sheetHead}><Text style={s.h2}>More</Text>
   <Pressable onPress={()=>go(tab)}><Text style={s.closeT}>✕</Text></Pressable></View>
  {([['Manage assets',['Add funds','Send','Dust swap','P2P','Earn','Batch send','NFT']],
    ['Trade',['Swap + Bridge','Meme','Perps','Alpha','MemeScan','Predictions','Stocks']],
    ['Payment',['Mobile top-up','Card','Shop','eSIM','Scan','Bank transfer','Virtual account']],
    ['Rewards',['Gifts','Referrals','Frontier Traders','Rewards']],
    ['Others',['DApps','Explorer','GetGas']]] as const).map(([title,items])=>
   <View key={title}><Text style={s.h2}>{title}</Text>
    <View style={s.iconGrid}>{items.map(x=>
     <Pressable key={x} style={s.action} onPress={()=>x==='Add funds'?go('AddFunds'):x==='Send'?go('Send'):x==='Rewards'?go('Rewards'):coming(x)}>
      <View style={s.actionCircle}>{(()=>{const I=[Plus,ArrowUpRight,Repeat,Coins,Sprout,SendIcon,ImageIcon,TrendingUp,Star,Gauge,Shield,Gift,User,LayoutGrid,Globe][x.length%15];return <I size={23} color={C.gold}/>})()}</View>
      <Text style={[s.actionT,{textAlign:'center'}]}>{x}</Text></Pressable>)}</View></View>)}</>;
 else if(screen==='Drawer')body=<>
  <View style={[s.row,{backgroundColor:'transparent'}]}>
   <View style={s.profile}><Text style={s.profileT}>D</Text></View>
   <View><Text style={s.cardT}>Demo Wallet</Text><Text style={s.mut}>0xf05F…c7A9</Text></View></View>
  {['Add wallet','Manage wallet','Security center','Profile','Notifications','Referrals','Watchlist','Recently used','Settings','Support'].map(x=>
   <Pressable key={x} style={s.row} onPress={()=>coming(x)}>
    <View style={s.rowIcon}><LayoutGrid size={20} color={C.gold}/></View>
    <Text style={[s.cardT,{flex:1}]}>{x}</Text><Text style={s.mut}>›</Text></Pressable>)}</>;
 else if(screen==='Rewards')body=<>
  <Text style={s.h2}>Rewards</Text>
  <View style={s.banner}><Gift size={30} color={C.gold}/>
   <View><Text style={s.cardT}>Early campaign</Text>
   <Text style={s.mut}>No real end date yet · demo</Text></View></View>
  <Pressable style={s.row} onPress={()=>coming('Referral center')}>
   <Text style={[s.cardT,{flex:1}]}>Referral center</Text><Text style={s.mut}>›</Text></Pressable>
  <Text style={s.h2}>Events</Text>
  {['Testnet quest','Community event','Demo giveaway'].map(x=>
   <View key={x} style={s.card}><Text style={s.cardT}>{x}</Text><Text style={s.mut}>Demo</Text></View>)}</>;
 else if(screen==='NetworkDetail')body=<>
  <Pressable onPress={()=>go('Receive')}><Text style={s.goldT}>‹ Back</Text></Pressable>
  <Text style={s.h2}>{net} receive</Text>
  <View style={s.demoWarn}><Text style={s.demoWarnT}>DEMO - টাকা পাঠাবেন না</Text></View>
  <View style={s.qrBox}>{Array.from({length:121}).map((_,i)=>
   <View key={i} style={[s.qrCell,(i*37+i*i)%3===0&&{backgroundColor:'#111'}]}/>)}
   <View style={s.qrOverlay}><Text style={s.demoWarnT}>DEMO</Text></View></View>
  <Card title="Demo address" sub="demo-address-not-real-do-not-send"/>
  <Pressable style={s.bigBtn} onPress={()=>coming('Copy demo address')}>
   <Text style={s.primaryT}>Copy</Text></Pressable></>;
 else body=<><Text style={s.h2}>{soon||'Coming soon'}</Text>
  <Card title="Coming soon" sub="Phase 1 demo. No fake result."/>
  <Btn label="Back" onPress={()=>go(tab)}/></>;

 // wire named buttons by screen shortcuts
 return <View style={s.root}><StatusBar style="light"/>
  <View style={s.top}>
   <Pressable style={s.profile} onPress={()=>go('Drawer')}><Text style={s.profileT}>D</Text></Pressable>
   <Pressable style={s.searchBar} onPress={()=>coming('Search')}>
    <Search size={18} color={C.mut}/><Text style={s.searchT}>Search tokens, DApps</Text></Pressable>
   <Pressable style={s.iconBtn} onPress={()=>coming('QR scan')}><QrCode size={21} color={C.text}/></Pressable>
  </View>
  {screen==='Drawer'&&<View style={s.dim}/>}
  <ScrollView contentContainerStyle={[s.scroll,
   ['AddFunds','Send','Receive','HomeMore','WalletMore'].includes(screen)&&s.sheet,
   screen==='Drawer'&&s.drawer]}>{body}
  </ScrollView>
  <View style={s.nav}>{(['Home','Markets','Trade','Pay','Wallet'] as Screen[]).map(x=>
   <Pressable key={x} style={[s.navB,tab===x&&s.navOn]} onPress={()=>go(x)}>
    <Text style={[s.navT,tab===x&&{color:'#16070b'}]}>{x}</Text></Pressable>)}
  </View>
 </View>;
}
const s=StyleSheet.create({
 root:{flex:1,backgroundColor:C.bg},scroll:{padding:20,paddingBottom:140},
 intro:{flex:1,backgroundColor:C.bg,alignItems:'center',paddingTop:44,paddingHorizontal:20},
 k:{color:C.gold,letterSpacing:4,fontWeight:'900',fontSize:12},
 h1:{color:C.text,fontSize:34,paddingHorizontal:8,fontWeight:'900',textAlign:'center',marginVertical:12},
 h2:{color:C.text,fontSize:26,fontWeight:'900',marginVertical:16},
 mut:{color:C.mut,lineHeight:21},balance:{color:C.text,fontSize:44,fontWeight:'900',marginTop:18},
 primary:{backgroundColor:C.gold,paddingHorizontal:34,paddingVertical:16,borderRadius:999},
 primaryT:{color:'#16070b',fontWeight:'900',fontSize:16},skip:{color:C.mut,marginTop:16,fontWeight:'800'},
 top:{flexDirection:'row',alignItems:'center',gap:14,paddingHorizontal:18,paddingTop:48,paddingBottom:12},
 brand:{color:C.text,fontWeight:'900',fontSize:20,flex:1},topT:{color:C.gold,fontWeight:'800'},
 card:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:22,padding:18,marginVertical:7},
 cardT:{color:C.text,fontWeight:'900',fontSize:16},
 grid:{flexDirection:'row',flexWrap:'wrap',gap:10,marginVertical:12},
 btn:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:999,paddingHorizontal:18,paddingVertical:13},
 btnT:{color:C.text,fontWeight:'800'},
 row:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:C.panel,borderRadius:20,padding:15,marginVertical:6},
 logoPh:{width:44,height:44,borderRadius:22,backgroundColor:'#2a3350',alignItems:'center',justifyContent:'center'},
 logoPhT:{color:C.mut,fontWeight:'900'},
 profile:{width:42,height:42,borderRadius:21,backgroundColor:C.burg,alignItems:'center',justifyContent:'center'},
 profileT:{color:'#fff',fontWeight:'900',fontSize:17},
 searchBar:{flex:1,flexDirection:'row',alignItems:'center',gap:9,backgroundColor:'#1a2338',borderColor:C.line,borderWidth:1,borderRadius:999,paddingHorizontal:16,height:44},
 searchT:{color:C.mut},iconBtn:{width:44,height:44,borderRadius:22,backgroundColor:C.panel,borderColor:C.line,borderWidth:1,alignItems:'center',justifyContent:'center'},
 walletSel:{flexDirection:'row',alignItems:'center',gap:9,marginTop:6},
 dot:{width:10,height:10,borderRadius:5,backgroundColor:C.green},
 actionRow:{flexDirection:'row',justifyContent:'space-between',marginTop:20},
 action:{width:'23%',alignItems:'center',gap:8},
 actionCircle:{width:60,height:60,borderRadius:30,backgroundColor:C.panel,borderColor:C.line,borderWidth:1,alignItems:'center',justifyContent:'center'},
 actionT:{color:C.text,fontWeight:'700',fontSize:13},
 banner:{flexDirection:'row',alignItems:'center',gap:14,backgroundColor:'#24101c',borderColor:'#4a1f33',borderWidth:1,borderRadius:24,padding:18,marginTop:24},
 chipRow:{flexDirection:'row',gap:9,marginBottom:8},
 chip:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:999,paddingHorizontal:16,paddingVertical:9},
 scrollCard:{width:230,backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:26,padding:20},
 segment:{flexDirection:'row',backgroundColor:C.panel,borderRadius:999,padding:5,marginBottom:18},
 segB:{flex:1,alignItems:'center',paddingVertical:13,borderRadius:999},segOn:{backgroundColor:C.gold},
 swapBox:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:28,padding:22},
 swapRow:{flexDirection:'row',alignItems:'center',gap:14,marginVertical:12},
 swapAmt:{color:C.text,fontSize:38,fontWeight:'900',flex:1},goldT:{color:C.gold,fontWeight:'900'},
 flip:{alignSelf:'center',width:54,height:54,borderRadius:27,backgroundColor:C.gold,alignItems:'center',justifyContent:'center',marginVertical:-14,zIndex:2,borderWidth:5,borderColor:C.bg},
 chart:{flexDirection:'row',alignItems:'flex-end',gap:10,height:120,marginVertical:22,paddingHorizontal:8},
 bar:{flex:1,backgroundColor:C.green,borderRadius:8,opacity:.85},
 bigBtn:{backgroundColor:C.gold,borderRadius:999,paddingVertical:19,alignItems:'center'},
 payCard:{backgroundColor:'#24101c',borderColor:'#6d4a2f',borderWidth:1,borderRadius:28,padding:24,marginTop:26},
 underlineRow:{flexDirection:'row',gap:18,borderBottomWidth:1,borderBottomColor:C.line,marginBottom:14},
 underlineTab:{paddingVertical:12},underlineOn:{borderBottomWidth:3,borderBottomColor:C.gold},
 chartBox:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:26,padding:18,marginVertical:20},
 sheetHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 closeT:{color:C.text,fontSize:22,fontWeight:'900',padding:8},
 iconGrid:{flexDirection:'row',flexWrap:'wrap',rowGap:20},
 rowIcon:{width:42,height:42,borderRadius:21,backgroundColor:'#1a2338',alignItems:'center',justifyContent:'center'},
 sheet:{backgroundColor:'#0d1424',borderTopLeftRadius:32,borderTopRightRadius:32,marginTop:70,borderWidth:1,borderColor:C.line},
 drawer:{backgroundColor:'#0d1424',width:'84%',borderTopRightRadius:32,borderBottomRightRadius:32},
 dim:{position:'absolute',inset:0,backgroundColor:'rgba(0,0,0,0.55)'},
 demoWarn:{backgroundColor:C.burg,borderRadius:18,padding:18,alignItems:'center',marginVertical:14},
 demoWarnT:{color:'#fff',fontSize:22,fontWeight:'900'},
 qrBox:{width:242,height:242,alignSelf:'center',backgroundColor:'#fff',borderRadius:24,padding:11,flexDirection:'row',flexWrap:'wrap',marginVertical:16},
 qrCell:{width:20,height:20},qrOverlay:{position:'absolute',inset:0,alignItems:'center',justifyContent:'center',backgroundColor:'rgba(138,28,46,0.72)',borderRadius:24},
 receiveSearch:{flexDirection:'row',alignItems:'center',gap:9,backgroundColor:'#1a2338',borderColor:C.line,borderWidth:1,borderRadius:999,paddingHorizontal:16,height:52,minHeight:52,flexShrink:0,alignSelf:'stretch'},
 nav:{position:'absolute',left:14,right:14,bottom:16,flexDirection:'row',backgroundColor:'#121a2e',borderRadius:999,padding:6,gap:4},
 navB:{flex:1,alignItems:'center',paddingVertical:12,borderRadius:999},
 navOn:{backgroundColor:C.gold},navT:{color:C.mut,fontWeight:'900',fontSize:12},
});
