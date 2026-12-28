{
/* ---------- ícones ---------- */
const P={
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/>',
 phone:'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 18.5h4"/>',
 loop:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M20 4v5h-5M4 20v-5h5"/>',
 talk:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 pen:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/>',
 code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 rocket:'<path d="M5 19c4-1 7-4 9-9l4-4-4 4c-5 2-8 5-9 9z"/><path d="M14 10l-4 4"/>',
 grow:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
 bot:'<rect x="4" y="5" width="16" height="12" rx="3"/><path d="M9 21h6M12 17v4M9 11h.01M15 11h.01"/>',
 star:'<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.6 5.2"/>',
 home:'<path d="M4 11l8-7 8 7v9H4z"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5c0-1.2 1.1-2 2.5-2s2.5.6 2.5 1.6c0 2.4-5 1.4-5 3.8 0 1 1.1 1.6 2.5 1.6s2.5-.8 2.5-2"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'};
const ic=(k,s=22,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i));

/* ---------- telas dos celulares ---------- */
const sbar=c=>`<div class="sb" style="color:${c}"><span>9:41</span><span style="display:flex;gap:5px;align-items:center"><svg width="16" height="10" viewBox="0 0 16 10" fill="${c}"><rect x="0" y="7" width="3" height="3" rx=".6"/><rect x="4.3" y="5" width="3" height="5" rx=".6"/><rect x="8.6" y="2.6" width="3" height="7.4" rx=".6"/><rect x="12.9" y="0" width="3" height="10" rx=".6"/></svg><svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"><path d="M1 3.5a9 9 0 0 1 12 0M3.2 6a5.6 5.6 0 0 1 7.6 0"/><circle cx="7" cy="8.6" r=".9" fill="${c}"/></svg><svg width="24" height="11" viewBox="0 0 24 11"><rect x=".5" y=".5" width="20" height="10" rx="3" fill="none" stroke="${c}" opacity=".5"/><rect x="2" y="2" width="15" height="7" rx="1.8" fill="${c}"/><rect x="21.5" y="3.5" width="1.6" height="4" rx=".8" fill="${c}" opacity=".5"/></svg></span></div>`;
const tabbar=(items,on,st)=>`<div class="tb" style="${st||''}">${items.map((t,i)=>`<span class="${i===on?'on':''}">${ic(t[0],17,1.9)}${t[1]}</span>`).join('')}</div>`;
const av=(t,a,b)=>`<div style="width:30px;height:30px;border-radius:50%;flex:none;display:grid;place-items:center;font:700 10px Inter,sans-serif;color:#fff;background:linear-gradient(135deg,${a},${b})">${t}</div>`;

const SCREENS={
rito:()=>`<div class="s" style="background:#0D0D0F;color:#F4EFE6;--tbb:#141416;--tbl:#232327;--tbc:#6E6A62;--tba:#D4AF6A">
 ${sbar('#F4EFE6')}
 <div style="padding:8px 16px 4px;display:flex;justify-content:space-between;align-items:center">
  <div><div style="font:600 9.5px Inter,sans-serif;color:#D4AF6A;letter-spacing:.02em">Navalha Club</div><div style="font:700 16px Sora,sans-serif">Boa tarde, Diego</div></div>
  ${av('D','#D4AF6A','#7A5A24')}
 </div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 16px">
  <div style="background:linear-gradient(145deg,#2A2216,#17140F);border:1px solid #3A3022;border-radius:14px;padding:10px"><div style="font-size:9px;color:#B8A889">Atendimentos hoje</div><div style="font:800 22px Sora,sans-serif;color:#E8C984">18</div></div>
  <div style="background:#18181B;border:1px solid #26262A;border-radius:14px;padding:10px"><div style="font-size:9px;color:#9A968E">Na fila agora</div><div style="font:800 22px Sora,sans-serif">4</div></div>
 </div>
 <div style="padding:6px 16px 4px;font:700 11px Inter,sans-serif;display:flex;justify-content:space-between"><span>Fila</span><span style="color:#D4AF6A;font-weight:600">Ver todos</span></div>
 ${[['LM','Lucas Martins','Corte + barba · 14ª visita','Cadeira 1','#D4AF6A','#7A5A24',1],['RA','Rafael Alves','Degradê · cliente há 2 anos','~10 min','#64748B','#334155'],['GS','Gabriel Souza','Primeira visita','~25 min','#3B82F6','#1E3A8A']].map(r=>`<div style="display:flex;align-items:center;gap:9px;margin:0 12px 6px;padding:8px 9px;border-radius:12px;background:${r[6]?'#1C1912':'#151517'};border:1px solid ${r[6]?'#3A3022':'#202024'}">${av(r[0],r[4],r[5])}<div style="flex:1;min-width:0"><div style="font-weight:600;font-size:11px">${r[1]}</div><div style="font-size:9px;color:#8F8B83">${r[2]}</div></div><span style="font:600 8.5px Inter,sans-serif;padding:3px 7px;border-radius:20px;background:${r[6]?'#D4AF6A':'#232327'};color:${r[6]?'#1A1408':'#B3AEA4'};white-space:nowrap">${r[3]}</span></div>`).join('')}
 <div style="margin:4px 12px 0;padding:10px;border-radius:14px;background:#141416;border:1px dashed #3A3022">
  <div style="font-size:9.5px;color:#B8A889">Lembrete</div><div style="font-weight:600;font-size:11px;margin:2px 0 7px">Pedro não vem há 41 dias</div>
  <div style="display:flex;gap:6px"><span style="flex:1;text-align:center;padding:6px;border-radius:9px;background:#1F9D55;color:#fff;font:600 9px Inter,sans-serif">Mandar mensagem</span><span style="padding:6px 9px;border-radius:9px;background:#232327;font:600 9px Inter,sans-serif;color:#B3AEA4">Depois</span></div>
 </div>
 <div style="position:absolute;right:14px;bottom:62px;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F3D99A,#B88A3C);display:grid;place-items:center;font:800 14px Sora,sans-serif;color:#1A1408;box-shadow:0 6px 16px rgba(212,175,106,.35)">V</div>
 ${tabbar([['list','Fila'],['users','Clientes'],['chat','Mensagens'],['gear','Ajustes']],0)}
</div>`,
raio:()=>{
 let b='';const sd=[3,7,11,19,23,29,31,37,41,43];let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 for(let r=0;r<7;r++)for(let c=0;c<5;c++){const x=c*52-14,y=r*58+6,w=40,h=44;if((r===2&&c===3)||(r===4&&c===0))continue;
  const tall=rnd()>.62;b+= `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#E2E7EF"/>`;
  if(tall){const bx=x+6,by=y+6,bw=w-14,bh=h-16;b+=`<rect x="${bx+3}" y="${by+3}" width="${bw}" height="${bh}" rx="2" fill="#C9D1DD"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="2" fill="#F4F6FA" stroke="#D3DAE5"/>`}}
 return `<div class="s" style="background:#EDF1F6;color:#12151C">
 <div style="position:absolute;inset:0"><svg width="232" height="512" viewBox="0 0 232 512">
  <rect width="232" height="512" fill="#EDF1F6"/>${b}
  <rect x="142" y="122" width="40" height="44" rx="6" fill="#CDEBD3"/><circle cx="154" cy="136" r="5" fill="#9FD3AA"/><circle cx="168" cy="150" r="6" fill="#9FD3AA"/>
  <rect x="-14" y="238" width="40" height="44" rx="6" fill="#CDEBD3"/>
  <path d="M-10 168 L242 150" stroke="#fff" stroke-width="9"/><path d="M118 -10 L104 520" stroke="#fff" stroke-width="9"/>
  <path d="M-10 168 L242 150" stroke="#F9D27A" stroke-width="2"/>
  <defs><radialGradient id="hg"><stop offset="0" stop-color="#1D4ED8" stop-opacity=".35"/><stop offset="1" stop-color="#1D4ED8" stop-opacity="0"/></radialGradient></defs>
  <circle cx="112" cy="190" r="92" fill="url(#hg)"/><circle cx="112" cy="190" r="72" fill="none" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="4 4"/>
  ${[[44,120],[186,236],[60,268]].map(p=>`<g transform="translate(${p[0]} ${p[1]})"><circle r="9" fill="#fff"/><circle r="6.5" fill="#E8452C"/><path d="M-2.5 -1h5v3h-5z" fill="#fff"/></g>`).join('')}
  ${[[168,92],[150,206],[78,214]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#F59E0B" stroke="#fff" stroke-width="2"/>`).join('')}
  <ellipse cx="112" cy="194" rx="10" ry="3.5" fill="#0B2A7A" opacity=".25"/>
  <path d="M112 152c-11 0-19 8-19 19 0 13 19 31 19 31s19-18 19-31c0-11-8-19-19-19z" fill="#1D4ED8" stroke="#fff" stroke-width="2.5"/><circle cx="112" cy="171" r="6.5" fill="#fff"/>
 </svg></div>
 <div style="position:relative">${sbar('#12151C')}</div>
 <div style="position:relative;margin:4px 12px;display:flex;gap:6px">
  <div style="flex:1;display:flex;align-items:center;gap:6px;background:#fff;border-radius:12px;padding:8px 10px;box-shadow:0 4px 12px rgba(16,24,40,.12);font-size:10px;color:#4A5568">${ic('search',13)}Centro · Rio Preto</div>
  <div style="width:34px;border-radius:12px;background:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(16,24,40,.12);color:#1D4ED8">${ic('map',15)}</div>
 </div>
 <div style="position:relative;margin:4px 12px;display:flex;gap:5px;font:600 8.5px Inter,sans-serif">
  <span style="background:#fff;padding:4px 8px;border-radius:20px;display:flex;gap:4px;align-items:center"><i style="width:7px;height:7px;border-radius:50%;background:#E8452C"></i>Concorrentes</span>
  <span style="background:#fff;padding:4px 8px;border-radius:20px;display:flex;gap:4px;align-items:center"><i style="width:7px;height:7px;border-radius:50%;background:#F59E0B"></i>Geradores de fluxo</span>
 </div>
 <div style="margin-top:auto;position:relative;background:#fff;border-radius:22px 22px 0 0;padding:8px 14px 16px;box-shadow:0 -10px 24px rgba(16,24,40,.12)">
  <div style="width:34px;height:4px;border-radius:4px;background:#D5DAE3;margin:0 auto 10px"></div>
  <div style="display:flex;gap:12px;align-items:center">
   <svg width="62" height="62" viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" fill="none" stroke="#E6EAF2" stroke-width="6"/><circle cx="31" cy="31" r="26" fill="none" stroke="#1D4ED8" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(.82*163.4).toFixed(1)} 200" transform="rotate(-90 31 31)"/><text x="31" y="36" text-anchor="middle" font-family="Sora, sans-serif" font-weight="800" font-size="17" fill="#12151C">82</text></svg>
   <div><div style="font:700 13px Sora,sans-serif">Ótimo ponto</div><div style="font-size:9.5px;color:#4A5568">Lavanderia · raio de 1 km</div><div style="margin-top:4px;font:600 8.5px Inter,sans-serif;color:#0E7A43;background:#E7F7EE;display:inline-block;padding:2px 7px;border-radius:20px">Acima da média da cidade</div></div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px">
   ${[['Moradores','18,2 mil'],['Concorrentes','3'],['Aluguel','46%']].map(m=>`<div style="background:#F4F6FA;border-radius:10px;padding:7px"><div style="font-size:8.5px;color:#6B7487">${m[0]}</div><div style="font:700 12px Sora,sans-serif">${m[1]}</div></div>`).join('')}
  </div>
  <div style="margin-top:10px;background:#1D4ED8;color:#fff;text-align:center;border-radius:11px;padding:8px;font:600 10px Inter,sans-serif">Ver relatório completo</div>
 </div>
</div>`},
mana:()=>`<div class="s" style="background:#FFF6F8;color:#2B1220;--tba:#BE185D;--tbb:#fff;--tbl:#F6E3EA">
 ${sbar('#2B1220')}
 <div style="padding:8px 16px 2px;display:flex;justify-content:space-between;align-items:center">
  <div><div style="font-size:9.5px;color:#9B6B80">Quinta, 21 de novembro</div><div style="font:700 16px Sora,sans-serif">Oi, Carla</div></div>
  ${av('C','#F472B6','#BE185D')}
 </div>
 <div style="margin:10px 14px;padding:12px;border-radius:16px;color:#fff;background:linear-gradient(135deg,#E11D74,#9D174D);position:relative;overflow:hidden">
  <div style="font-size:9px;opacity:.85">Faturamento da semana</div><div style="font:800 20px Sora,sans-serif">R$ 1.870</div>
  <div style="display:flex;gap:4px;align-items:flex-end;height:30px;margin-top:6px">${[40,62,48,80,70,96,30].map((h,i)=>`<i style="flex:1;height:${h}%;border-radius:3px;background:rgba(255,255,255,${i===5?.95:.45})"></i>`).join('')}</div>
 </div>
 <div style="padding:2px 16px 4px;font:700 11px Inter,sans-serif">Próximas clientes</div>
 ${[['10:30','Juliana','Pé e mão','R$ 70','#FCE7F3'],['13:00','Bruna','Alongamento em gel','R$ 150','#EDE9FE']].map(r=>`<div style="display:flex;gap:8px;align-items:center;margin:0 14px 6px"><span style="font:600 9.5px Inter,sans-serif;color:#9B6B80;width:30px">${r[0]}</span><div style="flex:1;background:${r[4]};border-radius:11px;padding:6px 9px;display:flex;justify-content:space-between"><span><b style="font-size:10.5px">${r[1]}</b><br><span style="font-size:9px;color:#7A5566">${r[2]}</span></span><b style="font-size:10px;align-self:center">${r[3]}</b></div></div>`).join('')}
 <div style="margin:6px 14px 0;background:#fff;border-radius:16px;padding:8px;box-shadow:0 6px 16px rgba(190,24,93,.10);display:flex;gap:9px;align-items:center">
  <svg width="74" height="74" viewBox="0 0 74 74" style="border-radius:11px;flex:none"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C9AE"/><stop offset="1" stop-color="#DDA88A"/></linearGradient><linearGradient id="nl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7AB0"/><stop offset="1" stop-color="#B0135A"/></linearGradient><linearGradient id="bgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDE2EC"/><stop offset="1" stop-color="#F9C6D9"/></linearGradient></defs>
   <rect width="74" height="74" fill="url(#bgp)"/>
   ${[[13,30,9,40],[25,20,10,50],[38,16,10,54],[51,22,10,48],[63,38,8,36]].map(f=>`<rect x="${f[0]-f[2]/2}" y="${f[1]}" width="${f[2]}" height="${f[3]+20}" rx="${f[2]/2}" fill="url(#sk)"/><path d="M${f[0]-f[2]/2+1.5} ${f[1]+12} q0 -11 ${f[2]/2-1.5} -11 q${f[2]/2-1.5} 0 ${f[2]/2-1.5} 11 v4 q-${f[2]/2-1.5} 3 -${f[2]-3} 0z" fill="url(#nl)"/><ellipse cx="${f[0]-1.5}" cy="${f[1]+5}" rx="1.1" ry="2.6" fill="#fff" opacity=".7"/>`).join('')}
  </svg>
  <div style="flex:1"><div style="font:600 8.5px Inter,sans-serif;color:#BE185D">Melhorada pela Mana</div><div style="font-weight:700;font-size:10.5px;margin:2px 0 6px">Post pronto para o Instagram</div><span style="display:inline-block;padding:5px 10px;border-radius:9px;background:#BE185D;color:#fff;font:600 9px Inter,sans-serif">Publicar</span></div>
 </div>
 ${tabbar([['cal','Agenda'],['coin','Finanças'],['img','Marketing'],['bot','Mana']],0)}
</div>`};

/* tela genérica bonita para os demais apps */
const gen=a=>`<div class="s" style="background:radial-gradient(120% 70% at 50% 30%,${a.c} 0%,${a.c2} 55%,#05070D 100%);color:#fff;--tbb:transparent">
 ${sbar('#ffffff')}
 <div style="flex:1;display:grid;place-items:center;align-content:center;gap:14px;text-align:center;padding:0 22px">
  <div style="width:86px;height:86px;border-radius:26px;display:grid;place-items:center;font:800 40px Sora,sans-serif;background:rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 18px 40px -12px rgba(0,0,0,.6)">${a.l}</div>
  <div style="font:800 22px Sora,sans-serif;letter-spacing:-.02em">${a.n}</div>
  <div style="font-size:11px;opacity:.8">${a.s}</div>
 </div>
 
</div>`;

/* ---------- dados dos apps ---------- */
const apps=[
 {id:'vinculom',st:'beta',n:'Vinculom',l:'V',c:'#E11D48',c2:'#9F1239',g:'pessoas',s:'Relacionamentos com segurança',
  d:'Para conhecer pessoas novas com tranquilidade.'},
 {id:'rito',st:'beta',n:'Rito',l:'R',c:'#B7791F',c2:'#7A4E0E',g:'empresas',s:'Barbearias',custom:'rito',
  d:'Para barbearias cuidarem melhor dos seus clientes.'},
 {id:'mana',st:'dev',n:'Mana',l:'M',c:'#C026D3',c2:'#86198F',g:'empresas',s:'Manicure e pedicure',custom:'mana',
  d:'Para a rotina e o crescimento das profissionais de unhas.'},
 {id:'raio',st:'uso',n:'Raio',l:'R',c:'#F59E0B',c2:'#B45309',g:'empresas',s:'Análise de ponto comercial',custom:'raio',badge:'Usado pela Lav.me',
  d:'Para escolher com dados onde abrir um negócio.'},
 {id:'gabi-personal',st:'uso',n:'Gabi Personal',l:'G',c:'#C98A7A',c2:'#7A4A3F',g:'empresas',s:'Personal trainer',caso:1,badge:'Caso de cliente',
  d:'A história de como a personal Gabi organizou alunos, treinos e avisos.'},
 {id:'fortarum',st:'uso',n:'Fortarum',l:'F',c:'#EA580C',c2:'#9A3412',g:'empresas',s:'Academias',
  d:'O app da academia, com a marca dela.'},
 {id:'agrointel',st:'uso',n:'AGROINTEL',l:'A',c:'#3F7D3A',c2:'#1F4D1C',g:'empresas',s:'Agronegócio',
  d:'Para o agrônomo consultor e as cooperativas.'},
 {id:'lance-gov',st:'dev',n:'Lance Gov',l:'L',c:'#0F766E',c2:'#134E4A',g:'empresas',s:'Licitações públicas',
  d:'Para empresas que participam de licitações.'},
 {id:'rastroon',st:'dev',n:'rastroon',l:'r',c:'#7C3AED',c2:'#4C1D95',g:'pessoas',s:'Família',
  d:'Para a família saber que todos chegaram bem.'},
 {id:'caminho',st:'uso',n:'Caminho',l:'C',c:'#0284C7',c2:'#0C4A6E',g:'pessoas',s:'Fé',
  d:'Um conselheiro diário para a vida com Deus.'},
 {id:'aurea',st:'uso',n:'Áurea',l:'Á',c:'#A16207',c2:'#713F12',g:'pessoas',s:'Mentoria com IA',
  d:'Mentoria para várias áreas da vida.'}
];
const screen=a=>a.custom?SCREENS[a.custom]():gen(a);
document.querySelectorAll('[data-screen]').forEach(el=>el.outerHTML=SCREENS[el.dataset.screen]());

/* ---------- cards ---------- */
const ST={uso:['Em uso','uso'],beta:['Beta','beta'],dev:['Em desenvolvimento','dev']};
const pub=a=>`<span class="pub">${a.g==='empresas'?'Para empresas':'Para você'}</span>`;
const stb=a=>a.st?`<span class="st st-${ST[a.st][1]}"><i></i>${ST[a.st][0]}</span>`:'';
const card=a=>`<a class="app tilt" href="#app-${a.id}" data-g="${a.g}" style="--c:${a.c}"><div class="top"><div class="logo" style="background:linear-gradient(140deg,${a.c},${a.c2})">${a.l}</div><div><h3>${a.n}</h3><div class="seg">${a.s} · ${a.g==='empresas'?'Para empresas':'Para você'}</div></div></div><p>${a.d}</p><div class="more"><span>${a.caso?'Ver a história':'Ver o app'}</span>${stb(a)}${a.badge?`<span class="badge">${a.badge}</span>`:''}</div></a>`;
/* anel 3D, faixa corrida, pilha de logos e etiquetas do Nexus (o movimento fica no fx.js) */
const ring=document.getElementById('ring');
if(ring)ring.innerHTML=apps.map((a,i)=>`<a class="rc" role="listitem" href="#app-${a.id}" data-i="${i}" style="--c:${a.c}"><div class="logo" style="background:linear-gradient(140deg,${a.c},${a.c2})">${a.l}</div><div><h3>${a.n}</h3><div class="seg">${a.s} · ${a.g==='empresas'?'Para empresas':'Para você'}</div></div><p>${a.d}</p>${stb(a)}<span class="go">${a.caso?'Ver a história':'Ver o app'} ${ic('grow',16)}</span></a>`).join('');
const mq=document.getElementById('marquee');
if(mq){const one=apps.map(a=>`<span>${a.n}<img src="/assets/img/k8-1.png" alt="" width="30" height="28"></span>`).join('')+`<span><em>Soluções em apps</em><img src="/assets/img/k8-1.png" alt="" width="30" height="28"></span>`;mq.innerHTML=one+one}
const sl=document.getElementById('stackLogos');
if(sl)sl.innerHTML=apps.map(a=>`<span style="background:linear-gradient(140deg,${a.c},${a.c2})" title="${a.n}">${a.l}</span>`).join('');
const nt=document.getElementById('nexusTags');
if(nt)nt.innerHTML=apps.map(a=>`<li><i style="background:${a.c};color:${a.c}"></i>${a.n}</li>`).join('');
window.K8={apps};
const ag=document.getElementById('appsGrid');ag.innerHTML=apps.map(card).join('');
const cats=[['todos','Todos'],['empresas','Para empresas'],['pessoas','Para você']];
const chips=document.getElementById('chips');
chips.innerHTML=cats.map((c,i)=>`<button type="button" class="chip" data-c="${c[0]}" aria-pressed="${i===0}">${c[1]}</button>`).join('');
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
 chips.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
 ag.querySelectorAll('.app').forEach(el=>{el.hidden=!(b.dataset.c==='todos'||el.dataset.g===b.dataset.c)})});

/* ---------- como trabalhamos ---------- */
const steps=[
 ['talk','Reuniões com você','Começamos conversando: o seu negócio, o seu público e o que o app precisa resolver. Tudo é personalizado.'],
 ['pen','Protótipo','Você vê cores, telas e caminhos em um demo clicável antes do desenvolvimento.'],
 ['code','Desenvolvimento','Código próprio, banco de dados dedicado e infraestrutura em nuvem, com reuniões de acompanhamento.'],
 ['shield','Testes e segurança','Todos os apps são testados e revisados pela nossa equipe de desenvolvedores sênior antes do lançamento.'],
 ['rocket','Lançamento','O app vai ao ar na web, funcionando no celular e no computador, com a sua marca na frente.'],
 ['grow','Evolução','Se você quiser, o app continua evoluindo conforme o uso e o feedback dos seus clientes.']];
document.querySelectorAll('[data-proc]').forEach(el=>{el.innerHTML='<span class="trail" aria-hidden="true"><i></i></span>'+steps.map(s=>`<li><div class="dot" aria-hidden="true">${ic(s[0])}</div><div><h3>${s[1]}</h3><p>${s[2]}</p></div></li>`).join('')});
const diffs=[
 ['talk','Tudo personalizado','Nada de pacote pronto. Cada projeto nasce de reuniões com o cliente e segue o jeito do seu negócio.'],
 ['bot','Inteligência artificial de verdade','Assistentes que conversam, orientam e trabalham pelo usuário dentro do app.'],
 ['star','A sua marca, não a nossa','Nos apps feitos para empresas, como o Rito, cada cliente entra com o próprio logo, nome e cores.'],
 ['shield','Segurança desde o primeiro dia','Revisão da nossa equipe de desenvolvedores sênior, verificação de identidade onde faz sentido e dados de cada cliente protegidos e separados.']];
document.getElementById('diff').innerHTML=diffs.map(d=>`<div class="box"><div class="ic">${ic(d[0])}</div><div><h3 style="margin-bottom:8px">${d[1]}</h3><p>${d[2]}</p></div></div>`).join('');

/* ---------- contato ---------- */
const sel=document.getElementById('tipo');
sel.innerHTML=['Criar um app sob medida',...apps.filter(a=>!a.caso).map(a=>'Conhecer o app '+a.n),'Parceria ou revenda'].map(o=>`<option>${o}</option>`).join('');
const f=document.getElementById('f'),out=document.getElementById('out'),err=document.getElementById('err');
let zaps=[];
const fmtZap=n=>{const d=n.replace(/^55/,'');return d.length===11?`(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`:d};
const linkZap=(n,txt)=>`https://wa.me/${n}?text=${encodeURIComponent(txt)}`;
f.addEventListener('submit',async e=>{e.preventDefault();const v=n=>(f.elements[n].value||'').trim();
 const erro=m=>{err.textContent=m;err.hidden=false;out.hidden=true};
 if(!v('nome')||!v('zap'))return erro('Preencha seu nome e WhatsApp.');
 if(v('zap').replace(/\D/g,'').length<10)return erro('Confira o WhatsApp com DDD.');
 if(!f.elements.aceite.checked)return erro('Marque que leu a política de privacidade.');
 err.hidden=true;const bt=document.getElementById('enviar');bt.disabled=true;bt.textContent='Enviando…';
 try{
  const r=await fetch('/api/contato',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nome:v('nome'),whatsapp:v('zap'),tipo:v('tipo'),ideia:v('ideia'),origem:location.hash||'#inicio',site:v('site'),aceite:true})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.erro||'Não deu para enviar agora.');
  const nome=v('nome').split(' ')[0];
  out.innerHTML='';const t=document.createElement('p');t.style.margin='0';t.textContent=`Recebemos sua ideia, ${nome}! A gente vai te chamar no WhatsApp ${fmtZap((d=>d.length<=11?'55'+d:d)(v('zap').replace(/\D/g,'')))} para marcar a conversa.`;out.appendChild(t);
  if(zaps.length){const a=document.createElement('a');a.className='btn pri';a.style.marginTop='12px';a.target='_blank';a.rel='noopener';a.href=linkZap(zaps[0],`Olá! Sou ${v('nome')} e acabei de mandar minha ideia pelo site da Kainex8: ${v('tipo')}.`);a.textContent='Quero falar agora no WhatsApp';out.appendChild(a)}
  out.hidden=false;f.reset();
 }catch(x){erro(x.message+' Se preferir, chame no WhatsApp.')}
 finally{bt.disabled=false;bt.textContent='Enviar ideia'}
});
/* ---------- WhatsApp (números vêm da configuração do servidor) ---------- */
fetch('/api/config').then(r=>r.json()).then(c=>{zaps=c.whatsapp||[];if(!zaps.length)return;
 const box=document.getElementById('zap-box'),btn=document.getElementById('zap-btn'),pn=document.getElementById('zap-painel'),lista=document.getElementById('zap-lista');
 lista.innerHTML='';zaps.forEach(n=>{const a=document.createElement('a');a.href=linkZap(n,'Olá! Vim pelo site da Kainex8 e quero falar sobre um app.');a.target='_blank';a.rel='noopener';a.innerHTML='<span>Comercial</span><b></b>';a.querySelector('b').textContent=fmtZap(n);lista.appendChild(a)});
 box.hidden=false;
 btn.addEventListener('click',()=>{pn.hidden=!pn.hidden;btn.setAttribute('aria-expanded',String(!pn.hidden))});
 document.addEventListener('click',e=>{if(!box.contains(e.target)){pn.hidden=true;btn.setAttribute('aria-expanded','false')}});
}).catch(()=>{});
document.getElementById('fnav').innerHTML=[['inicio','Início'],['apps','Apps'],['como-trabalhamos','Como trabalhamos'],['sobre','Sobre'],['contato','Contato']].map(x=>`<a href="#${x[0]}">${x[1]}</a>`).join('');

/* ---------- página de cada app ---------- */
const lavme=`<div class="proof"><div class="lv"><svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.2"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="13" r="5"/><circle cx="12" cy="13" r="2.4"/><path d="M7 5.5h2"/></svg><span>Na prática</span><b>Lav.me</b><span>Rede de lavanderias autosserviço</span></div>
 <div class="tx"><h3 style="font-size:24px">O Raio ajudou a Lav.me a escolher onde crescer</h3><p>A rede usa o Raio para decidir com dados onde abrir as próximas unidades.</p></div></div>`;
const appView=document.getElementById('v-app');
const gabiStory=a=>`<section class="band ahero story-hero" style="background:radial-gradient(800px 520px at 78% 45%,color-mix(in srgb,${a.c} 38%,transparent),transparent 65%),radial-gradient(900px 500px at 10% 100%,rgba(29,78,216,.14),transparent 60%),var(--bg)">
  <div class="wrap"><div class="txt">
   <a class="back" href="#apps">${ic('list',18)} Todos os apps</a>
   <div class="id"><div class="logo" style="background:linear-gradient(140deg,${a.c},${a.c2})">${a.l}</div><div><h1 class="reveal-words">${a.n}</h1><div class="seg">${a.s} <span class="badge">Caso de cliente</span> ${stb(a)}</div></div></div>
   <p class="lead" style="font-size:19px">A Gabi é personal trainer. Ela precisava de um jeito de organizar as alunas, os treinos e os avisos do dia a dia. A Kainex8 criou um app só para ela, com a marca dela.</p>
   <div class="ctas"><a class="btn pri" href="#contato" data-magnet>Quero um app assim para o meu negócio</a></div>
  </div>
  <div class="story-mark" aria-hidden="true"><div class="sm-ring"></div><div class="sm-ring r2"></div><div class="logo sm-logo" style="background:linear-gradient(140deg,${a.c},${a.c2})">${a.l}</div></div>
 </div></section>
 <section class="band"><div class="wrap">
  <h2 class="reveal-words">O que mudou na rotina da Gabi</h2>
  <div class="story">
   <article class="st-col antes"><span class="st-tag">Antes</span><h3>Tudo espalhado</h3>
    <ul><li>Os treinos iam pelo WhatsApp, misturados com as conversas.</li><li>O aplicativo que ela usava era confuso e difícil de mexer.</li><li>Horários, avisos de treino e pagamentos ficavam na cabeça ou em anotações soltas.</li></ul></article>
   <div class="st-arrow" aria-hidden="true">${ic('grow',26)}</div>
   <article class="st-col depois" style="--c:${a.c}"><span class="st-tag">Depois</span><h3>Tudo em um lugar, do jeito dela</h3>
    <ul><li>Alunas, treinos e agenda organizados, cada coisa na sua aba.</li><li>O app avisa a Gabi na hora certa: o próximo treino, quem precisa de atenção e o que está para vencer.</li><li>As alunas recebem o treino no celular, com a marca Gabi Personal.</li></ul></article>
  </div>
  <p class="note">App em uso pela Gabi desde dezembro de 2026. Ele é dela: por isso não mostramos as telas.</p>
 </div></section>
 <section class="final"><div class="final-glow" aria-hidden="true"></div><div class="wrap final-in"><h2>Seu negócio também está espalhado?</h2><p class="lead">Conte como é a sua rotina. A gente mostra o que um app feito para você pode organizar.</p><a class="btn pri lg" href="#contato" data-magnet>Marcar uma conversa</a></div></section>`;
const talkTitle=a=>a.g==='empresas'?`Quer conhecer o app ${a.n}?`:a.st==='dev'?`Quer saber quando o app ${a.n} abrir?`:`Quer usar o app ${a.n}?`;
const talkText=a=>a.g==='empresas'?'Mostramos o app em uma conversa, com calma, e entendemos se ele faz sentido para o seu negócio.':a.st==='dev'?'Ele ainda está em construção. Deixe o seu contato e a gente avisa quando abrir.':'Fale com a gente e a gente te conta como começar a usar.';
function renderApp(a){
 if(a.caso){appView.innerHTML=gabiStory(a);fit();return}
 appView.innerHTML=`<section class="band ahero" style="background:radial-gradient(800px 520px at 78% 45%,color-mix(in srgb,${a.c} 40%,transparent),transparent 65%),radial-gradient(900px 500px at 10% 100%,rgba(29,78,216,.14),transparent 60%),var(--bg)">
  <div class="wrap"><div class="txt">
   <a class="back" href="#apps">${ic('list',18)} Todos os apps</a>
   <div class="id"><div class="logo" style="background:linear-gradient(140deg,${a.c},${a.c2})">${a.l}</div><div><h1 class="reveal-words">${a.n}</h1><div class="seg">${a.s} ${stb(a)}</div></div></div>
   <p class="lead" style="font-size:18px">${a.d}</p>
   <div class="ctas"><a class="btn pri" href="#contato" data-want="${a.n}">${a.g==='empresas'?'Quero conhecer o app '+a.n:a.st==='dev'?'Quero ser avisado':'Quero usar o app '+a.n}</a></div>
   ${a.custom?'<p class="note">Tela ilustrativa.</p>':''}
  </div>
  <div class="stage" data-w="300" data-h="560" aria-hidden="true"><div class="lift tilt-follow"><div class="rig" style="width:300px;height:560px"><div class="ph" style="left:25px;bottom:-30px"><div class="island"></div>${screen(a)}</div></div></div><div class="floor" style="background:radial-gradient(closest-side,color-mix(in srgb,${a.c} 55%,transparent),transparent)"></div></div>
 </div></section>
 <section class="band"><div class="wrap">
  <div class="talk"><div><h2 class="reveal-words">${talkTitle(a)}</h2><p class="lead">${talkText(a)}</p></div><a class="btn pri" href="#contato" data-magnet>Marcar uma conversa</a></div>
  ${a.id==='raio'?lavme:''}
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><h3>Outros apps da Kainex8</h3>
  <div class="others">${apps.filter(o=>o!==a).map(o=>`<a href="#app-${o.id}"><span class="logo" style="background:linear-gradient(140deg,${o.c},${o.c2})">${o.l}</span>${o.n}</a>`).join('')}</div>
 </div></section>`;
 appView.querySelector('[data-want]').addEventListener('click',()=>{const o=[...sel.options].find(x=>x.text==='Conhecer o app '+a.n);if(o)sel.value=o.text});
 fit();
}

/* ---------- escala dos celulares ---------- */
function fit(){document.querySelectorAll('.view:not([hidden]) .stage').forEach(st=>{
 const W=+st.dataset.w,H=+st.dataset.h,max=window.innerWidth<600?.82:1;
 const k=Math.min(max,st.clientWidth/W);const rig=st.querySelector('.rig');
 rig.style.transform=`translateX(-50%) scale(${k})`;st.style.height=Math.round((H-30)*k)+'px'})}
const ro=new ResizeObserver(fit);ro.observe(document.body);

/* ---------- abas ---------- */
const tabs=[...document.querySelectorAll('.tabs a')];
function route(){
 const h=(location.hash||'#inicio').slice(1).replace(/^app-fitfaith$/,'app-fortarum'); /* link antigo (28/12/2026) */
 let view=h,tab=h;
 if(h.startsWith('app-')){const a=apps.find(x=>'app-'+x.id===h);if(a){renderApp(a);view='app';tab='apps';document.title=a.n+' · Kainex8'}else{view='inicio';tab='inicio'}}
 else document.title='Kainex8 Soluções em Apps';
 if(!document.getElementById('v-'+view)){view='inicio';tab='inicio'}
 document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='v-'+view);
 tabs.forEach(t=>{if(t.dataset.tab===tab)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});
 const at=tabs.find(t=>t.dataset.tab===tab);if(at){const nav=at.parentElement;nav.scrollTo({left:at.offsetLeft-(nav.clientWidth-at.offsetWidth)/2,behavior:'smooth'})}
 window.scrollTo(0,0);fit();movePill();
 document.dispatchEvent(new CustomEvent('k8:view',{detail:{view}}));
}
/* indicador deslizante das abas */
const tabsNav=document.querySelector('.tabs');const pill=document.createElement('span');pill.className='pill';pill.setAttribute('aria-hidden','true');tabsNav.prepend(pill);
function movePill(){const at=tabs.find(t=>t.hasAttribute('aria-current'));if(!at){pill.style.opacity='0';return}pill.style.opacity='1';pill.style.width=at.offsetWidth+'px';pill.style.transform=`translateX(${at.offsetLeft}px)`}
window.addEventListener('resize',movePill);document.fonts&&document.fonts.ready.then(movePill);
window.addEventListener('hashchange',route);route();
}
