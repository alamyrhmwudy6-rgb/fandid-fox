// ضعه في منصتك - Fandid Fox - جلب 5000 شمعة حقيقية
async function loadRealCandles(symbol='BTCUSDT', interval='1m'){
  const API = 'https://YOUR-VERCEL-APP.vercel.app'; // بدلها برابطك بعد النشر
  const res = await fetch(`${API}/api/klines?symbol=${symbol}&interval=${interval}&limit=5000`);
  const json = await res.json();
  console.log('Loaded', json.count, 'candles, last price', json.lastPrice);
  console.log('Zones (TradingView style):', json.zones);
  return json;
}
function aggregate(candles, per){
  const out=[];
  for(let i=0;i<candles.length;i+=per){
    const g=candles.slice(i,i+per); if(!g.length) continue;
    out.push({ t:g[0].t, o:g[0].o, h:Math.max(...g.map(x=>x.h)), l:Math.min(...g.map(x=>x.l)), c:g[g.length-1].c, v:g.reduce((s,x)=>s+x.v,0) });
  } return out;
}
