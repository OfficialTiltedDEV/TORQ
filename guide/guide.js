// the drawings and the list of steps in the wired guide
{
/* connector face pins */
const pins=document.getElementById('pins');let ph='';[[120,130],[180,130],[240,130],[120,185],[180,185],[240,185]].forEach(([x,y],i)=>{ph+=`<circle cx="${x}" cy="${y}" r="16" fill="#c9a33a"/><circle cx="${x}" cy="${y}" r="7" fill="#7a5c08"/><text x="${x}" y="${y-24}" class="c" style="font-size:14px;fill:#fff;stroke:none">${i+1}</text>`});pins.innerHTML=ph;
/* CYD back connectors */
const conns=[{n:'P1',x:160,y:90,p:['VIN','TX','RX','GND'],c:['var(--pur)','','','var(--blk)'],side:-1},{n:'CN1',x:160,y:200,p:['GND','IO22','IO27','3V3'],c:['','var(--org)','var(--blu)',''],side:-1},{n:'P3',x:420,y:90,p:['GND','IO35','IO22','IO21'],c:['var(--blk)','var(--grn)','',''],side:1}];
let ch='';conns.forEach(k=>{const w=60,h=72;ch+=`<rect x="${k.x}" y="${k.y}" width="${w}" height="${h}" rx="5" fill="#f4f1e6" stroke="#8a7a3a"/><text x="${k.x+w/2}" y="${k.y-8}" class="c" style="font-weight:700;font-size:15px;fill:#4a3c0a;stroke:none">${k.n}</text>`;
 k.p.forEach((p,i)=>{const yy=k.y+11+i*17;ch+=`<rect x="${k.x+6}" y="${yy-5}" width="10" height="10" fill="#b0a070"/><text x="${k.x+20}" y="${yy+5}" style="font-size:12px;fill:#2a2a2a;stroke:none">${p}</text>`;
 if(k.c[i]){const x0=k.side<0?k.x:k.x+w,x1=k.side<0?20:620;ch+=`<path d="M${x0} ${yy}H${(x0+x1)/2}V${yy+i*4}H${x1}" fill="none" stroke="${k.c[i]}" stroke-width="4"/><text x="${k.side<0?24:616}" y="${yy-6+i*4}" style="font-size:13px;text-anchor:${k.side<0?'start':'end'}">${p}</text>`}})});
document.getElementById('conns').innerHTML=ch;

/* table of contents + scroll spy */
const steps=[...document.querySelectorAll('.step')];
document.getElementById('toc').innerHTML=steps.map((s,i)=>`<li><a href="#${s.id}">${i+1}. ${s.dataset.t}</a></li>`).join('');
const links=[...document.querySelectorAll('#toc a')];
const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-30% 0px -60% 0px'});
steps.forEach(s=>spy.observe(s));

/* checklist memory */
document.querySelectorAll('.check input').forEach(c=>{try{c.checked=localStorage.getItem('g2-'+c.id)==='1'}catch(e){}c.addEventListener('change',()=>{try{localStorage.setItem('g2-'+c.id,c.checked?'1':'0')}catch(e){}})});

}
