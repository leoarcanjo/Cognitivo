const app=document.querySelector('#app'), key='prisma.v1'
const itens=dados.flatMap((grupo,b)=>grupo.map(([titulo,opts,ok,exp,fig],j)=>({
 b,j,titulo,opts,ok,exp,fig,lim:b===6?15:b===0&&[1,3,6,7,8].includes(j)?45:0
})))
// Distribui um item de cada par de dedução em cada condição.
const tempo=ms=>Math.floor(ms/60000)+'min '+Math.floor(ms/1000)%60+'s'
const tile=x=>'<span class="tile">'+[...x].map(c=>'<i class="c'+c+'"></i>').join('')+'</span>'
const figura=q=>q.b===2?'<div class="grid">'+q.fig.map(tile).join('')+'<strong style="margin:auto;font-size:30px">?</strong></div>':q.b===4?'<div class="solo">'+tile(q.fig[0])+'</div>':''
const mostrar=(q,v)=>v==null?'Tempo esgotado':q.b===5?String(v).replace(/[^0-9]/g,''):q.b===6?'<span class="code"><span>'+q.opts[v].join('</span><span>')+'</span></span>':q.fig?tile(q.opts[v]):q.opts[v]
const letra=i=>'ABCD'[i]
let s={r:[],start:0},timer,sel,local=true
try{s=JSON.parse(localStorage.getItem(key))||s;localStorage.setItem(key,JSON.stringify(s))}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{local=false}}
function page(html){
 clearInterval(timer);app.innerHTML=html
 if(!local)app.insertAdjacentHTML('afterbegin','<p>Armazenamento indisponível. Mantenha esta página aberta até exportar.</p>')
 window.scrollTo(0,0)
}
function home(){
 page(`<section class="hero"><svg viewBox="0 0 300 300" aria-hidden="true">
 <circle cx="150" cy="150" r="141" fill="none" stroke="#699389"/>
 <path fill="#d4f693" d="M150 18v132H18A132 132 0 0 1 150 18"/>
 <path fill="#a9b1fd" d="M160 18q122 10 122 132H160Z"/>
 <path fill="#f9b587" d="M18 160h132v122Z"/><circle cx="221" cy="221" r="61" fill="#70bfa9"/>
 <circle cx="100" cy="100" r="27" fill="#103e37"/><path d="M160 150l90-90M160 150l116-46M160 150l46-116" stroke="#103e37" stroke-width="3"/></svg>
 <div class="k">7 blocos · 60 questões</div><h1>Como você<br>resolve problemas?</h1><p>Explore padrões, palavras e formas. Ao final, veja seus acertos, o tempo por bloco e a explicação de cada resposta.</p>
 <button class="go" onclick="next()">${s.r.length?'Continuar · '+s.r.length+'/60':'Começar avaliação'} →</button></section>
 <h2>Seu percurso</h2><p>Reserve de 45 a 60 minutos em um lugar tranquilo. Resolva tudo mentalmente, sem consultas ou anotações. Faça pausas entre os blocos.</p>
 ${blocos.map(([nome],i)=>'<div class="row list"><b>0'+(i+1)+'</b>'+nome+'<small>'+dados[i].length+' questões</small></div>').join('')}
 <p>O progresso fica neste navegador. Esta atividade é informal e não estima seu QI.</p>`)
}
function next(){
 let n=s.r.length,q=itens[n]
 if(!q)return report()
 if(s.start)return play()
 if(q.j&&q.b!==5&&q.b!==0&&q.b!==6)return begin()
 page(`<article class="test"><div class="k">Bloco ${q.b+1} de 7 · Questão ${n+1}/60</div>
 <h2>${blocos[q.b][0]}</h2><p>${blocos[q.b][1]}</p>
 ${q.b===5?'<h2>'+q.titulo+'</h2>':''}
 <p><b>${q.lim?'Limite de '+q.lim+' segundos. '+(q.b===6?'Um toque confirma a resposta.':'Escolha e confirme antes do fim.'):'Sem limite de tempo para responder.'}</b></p>
 <div class="actions"><button class="go" onclick="begin()">${q.b===5?'Mostrar sequência':'Iniciar questão'} →</button><button onclick="home()">Pausar</button></div></article>`)
}
function begin(){s.start=Date.now();save();play()}
function play(){
 let n=s.r.length,q=itens[n],pics=q.b===2||q.b===4
 sel=null
 page(`<article class="test"><div class="row"><span class="k">${blocos[q.b][0]}</span><b>${n+1}/60</b></div>
 <div class="bar"><i style="width:${100*n/60}%"></i></div>
 <div class="row"><small>Item ${q.j+1} de ${dados[q.b].length}</small><b class="clock"></b></div>
 <h2>${q.titulo}</h2>${figura(q)}
 ${q.b===5?'<div class="digit" aria-live="polite"></div><input hidden aria-label="Sequência de dígitos" placeholder="Sua resposta" inputmode="numeric" autocomplete="off" oninput="digits(this)">':
 '<div class="opts '+(pics?'pics':'')+'">'+q.opts.map((o,i)=>'<button class="opt" aria-pressed="false" onclick="choose('+i+')"><b>'+letra(i)+'</b>'+mostrar(q,i)+'</button>').join('')+'</div>'}
 ${q.b===6?'':'<button class="go" id="confirmar" disabled onclick="finish(sel)">Confirmar resposta →</button>'}</article>`)
 const d=app.querySelector('.digit'),clock=app.querySelector('.clock')
 function tick(){
 let elapsed=Math.max(0,Date.now()-s.start)
 if(q.lim&&elapsed>=q.lim*1000)return finish(null)
 clock.textContent=q.lim?Math.ceil(q.lim-elapsed/1000)+' s restantes':'Sem limite'
 if(d&&!d.hidden){
 let i=Math.floor(elapsed/1000)
 if(i>=q.fig.length){d.hidden=true;d.textContent='';let input=app.querySelector('input');input.hidden=false;input.focus()}
 else {let c=elapsed%1000<900?q.fig[i]:'';if(d.textContent!==c)d.textContent=c}
 }
 }
 timer=setInterval(tick,30);tick()
}
function digits(el){
 let len=itens[s.r.length].fig.length
 el.value=el.value.replace(/[^0-9]/g,'').slice(0,len)
 sel=el.value;app.querySelector('#confirmar').disabled=sel.length!==len
}
function choose(i){
 if(itens[s.r.length].b===6)return finish(i)
 sel=i;app.querySelectorAll('.opt').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 app.querySelector('#confirmar').disabled=false
}
function finish(v){
 if(!s.start)return
 clearInterval(timer)
 let q=itens[s.r.length],ms=Math.max(0,Date.now()-s.start)
 if(q.lim&&ms>=q.lim*1000){v=null;ms=q.lim*1000}
 s.r.push({v,ms});s.start=0;save();next()
}
function result(){
 return s.r.map(({v,ms},i)=>{
 let q=itens[i]
 return {item:i+1,bloco:blocos[q.b][0],limiteSegundos:q.lim||null,resposta:q.b===5?v:v===null?null:letra(v),correta:q.b===5?q.ok:letra(q.ok),acerto:q.ok===v,tempoMs:ms}
 })
}
function download(){
 let url=URL.createObjectURL(new Blob([JSON.stringify({versao:1,itens:result()},null,2)],{type:'application/json'}))
 let a=document.createElement('a');a.href=url;a.download='prisma-resultado.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function reset(){
 if(confirm('Apagar o resultado deste navegador e começar de novo? Exporte antes se quiser guardar uma cópia.')){s={r:[],start:0};save();home()}
}
function report(){
 let rows=result(),hits=arr=>arr.filter(r=>r.acerto).length,total=arr=>arr.reduce((t,r)=>t+r.tempoMs,0)
 let livres=rows.slice(0,10).filter(r=>!r.limiteSegundos),lim=rows.slice(0,10).filter(r=>r.limiteSegundos)
 let stats=a=>hits(a)+'/5 em '+tempo(total(a))
 page(`<article><div class="k">Relatório · 7 blocos concluídos</div><h1>${hits(rows)} de 60 acertos</h1>
 <p>${tempo(total(rows))} nas questões · ${rows.filter(r=>r.resposta===null).length} sem resposta por tempo esgotado</p>
 <table><thead><tr><th>Bloco</th><th>Acertos</th><th>Tempo</th></tr></thead><tbody>${blocos.map(([nome],b)=>{
 let a=rows.filter(r=>r.bloco===nome)
 return '<tr><td>'+nome+'</td><td>'+hits(a)+'/'+a.length+'</td><td>'+tempo(total(a))+'</td></tr>'
 }).join('')}</tbody></table>
 <h2>Dedução com e sem limite</h2><p>Sem limite, você acertou ${stats(livres)}. Com 45 segundos por questão, acertou ${stats(lim)}.</p>
 <p>Os grupos têm questões parecidas, mas diferentes. Dificuldade, ordem, distrações e treino podem influenciar os resultados. Os tempos incluem a exposição dos dígitos e interrupções durante as questões. Estes acertos não equivalem a um QI ou percentil.</p>
 <div class="actions"><button class="go" onclick="download()">Exportar JSON</button><button onclick="window.print()">Imprimir ou salvar PDF</button></div>
 <h2>Revisão das respostas</h2>${itens.map((q,i)=>`<details class="review"><summary>${i+1} · ${rows[i].acerto?'Acerto':s.r[i].v===null?'Tempo esgotado':'Erro'} · ${blocos[q.b][0]} · ${(s.r[i].ms/1000).toFixed(1)} s</summary><h3>${q.titulo}</h3>${figura(q)}${q.b===5?'Sequência exibida — '+q.fig:''}<p>Sua resposta — ${mostrar(q,s.r[i].v)}</p><p>Resposta correta — ${mostrar(q,q.ok)}</p><p>${q.exp}</p></details>`).join('')}
 <div class="actions"><button onclick="reset()">Nova sessão</button></div></article>`)
}
if(s.start||s.r.length===60)next();else home()
