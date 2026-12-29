/* (c) 2026 Nhial James. Shows the preview to visitors. Copying this design, or using it with AI tools, is not permitted without written permission. */
(async()=>{const b=document.body,s=document.getElementById("s"),r=b.dataset.r,u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
const bot=navigator.webdriver||/bot|crawl|spider|scrap|headless|GPT|Claude|anthropic|Perplexity|python|curl|wget/i.test(navigator.userAgent.replace(/cubot/gi,""));
if(bot){s.textContent="Automated tools are not allowed to open or copy this preview.";return}
if(!("DecompressionStream" in window)){s.textContent="Please update your browser, or open this link in Chrome.";return}
const get=async(q,n=3)=>{try{const x=await fetch(q);if(!x.ok)throw 0;return new Uint8Array(await x.arrayBuffer())}catch(e){if(n<1)throw e;await new Promise(z=>setTimeout(z,700));return get(q,n-1)}};
const m=u("ou4+B4nUWhs+QOsFlGutd0OqZmarP41P1mwsYH5Mp2A="),x=u("lUXdo4kBdSbmUIIX1lcwns2DS5ntIIbdvbNgrvEkUEo="),key=crypto.subtle.importKey("raw",x.map((v,i)=>v^m[i]),"AES-GCM",false,["decrypt"]);
const dec=async d=>crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},await key,d.slice(12));
const txt=async d=>new Response(new Blob([await dec(d)]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
const C={},pic=n=>C[n]||(C[n]=get(r+"i/"+n+".bin").then(dec).then(d=>URL.createObjectURL(new Blob([d],{type:"image/webp"}))).catch(e=>{delete C[n];throw e}));
const pick=(list,sizes)=>{let w=innerWidth;for(const z of sizes.split(",")){const k=z.trim().match(/^(\([^)]*\))?\s*([\d.]+)vw$/);if(k&&(!k[1]||matchMedia(k[1]).matches)){w=innerWidth*k[2]/100;break}}w*=Math.min(devicePixelRatio||1,2);const L=list.split(",").map(q=>q.split(":"));return (L.find(q=>+q[1]>=w*.9)||L[L.length-1])[0]};
try{const A=get(r+"a.bin").then(txt).then(JSON.parse),h=await txt(u(b.dataset.p)),f=h.match(/data-i="([^"]+)" data-s="([^"]+)"[^>]*fetchpriority/);if(f)pic(pick(f[1],f[2])).catch(()=>{});
const a=await A,im=t=>t.replace(/__I__([\w-]+)__/g,(q,n)=>a.svg[n]);
const out=im(h).replace("<!--CSS-->",()=>"<style>"+a.css.replaceAll("__R__",r)+"</style>").replace("<!--JS-->",()=>"<script>"+a.js+"\n<\/script>");document.open();document.write(out);document.close();
const show=i=>{const g=()=>pic(pick(i.dataset.i,i.dataset.s)).then(v=>{i.src=v});g().catch(()=>setTimeout(()=>g().catch(()=>{}),3000))};
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);show(e.target)}}),{rootMargin:"900px 600px"});
document.querySelectorAll("img[data-i]").forEach(i=>i.hasAttribute("fetchpriority")?show(i):io.observe(i));
const seen={};const near=e=>{const l=e.target.closest&&e.target.closest("a[href]");if(!l||l.origin!==location.origin)return;const q=l.href.split("#")[0];if(seen[q]||q===location.href.split("#")[0])return;seen[q]=1;const p=document.createElement("link");p.rel="prefetch";p.href=q;document.head.append(p)};document.addEventListener("pointerover",near,{passive:true});document.addEventListener("touchstart",near,{passive:true});
if(location.hash.length>1){const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}
}catch{if(s.isConnected)s.textContent="The connection was interrupted. Please reload the page."}})();
