// Cada linha contém enunciado, alternativas, índice correto e explicação.
const blocos = [
['Dedução','Use apenas as premissas dadas. Cinco questões terão limite de 45 segundos. O aviso aparece antes de cada uma delas.'],
['Raciocínio numérico','Faça os cálculos mentalmente. Percentuais sucessivos incidem sobre o valor atualizado.'],
['Matrizes','Em cada matriz, a mesma operação combina as duas primeiras figuras de cada linha. Complete a terceira linha.'],
['Relações verbais','Escolha a palavra ou relação mais adequada ao contexto da pergunta.'],
['Rotação espacial','Gire mentalmente a figura na direção indicada, no plano da tela. Observe tanto a posição quanto a cor das peças.'],
['Memória de trabalho','Você verá um dígito por vez durante 0,9 segundo. Depois, digite a sequência na ordem solicitada. Leia a regra antes de começar.'],
['Busca visual','Compare os quatro pares de códigos e toque no único par idêntico. Você terá 15 segundos por tela. Priorize a precisão.']
]
const dados=[
[
['Lia chegou antes de Rui e depois de Bia. Caio chegou depois de Rui. Quem chegou em segundo lugar?','Bia|Caio|Lia|Rui',2,'A ordem é Bia, Lia, Rui e Caio.'],
['Toda peça de cobre tem uma marca. Nenhuma peça marcada é flexível. Qual conclusão é obrigatória?','Toda peça rígida é de cobre|Nenhuma peça de cobre é flexível|Toda peça marcada é de cobre|Existe uma peça flexível',1,'As peças de cobre pertencem ao conjunto das marcadas, que exclui as flexíveis.'],
['Se o sensor dispara, a luz acende. Se a luz acende, a porta trava. A porta não travou. O que se conclui?','O sensor disparou|A luz acendeu|A porta está aberta|O sensor não disparou',3,'Um disparo implicaria o travamento da porta.'],
['Entre quatro livros, o azul vem imediatamente antes do verde. O preto é o último. O branco não é o primeiro. Qual é o terceiro?','Branco|Azul|Verde|Preto',0,'O par azul e verde ocupa o início, deixando o branco em terceiro.'],
['Exatamente uma caixa contém uma moeda. Apenas uma inscrição é verdadeira. A diz “Está em B”. B diz “Não está em B”. C diz “Não está em A”. Onde está a moeda?','B|C|A|Não é possível decidir',2,'A e B se contradizem. C deve ser falsa, logo a moeda está em A.'],
['Toda planta da estufa é catalogada. Nenhuma planta catalogada é vendida. O que é necessário?','Toda planta vendida é da estufa|Há plantas à venda|Toda planta catalogada é da estufa|Nenhuma planta da estufa é vendida',3,'Estar na estufa implica ser catalogada, o que impede a venda.'],
['Davi é mais alto que Eva. Nara é mais baixa que Eva e mais alta que João. Quem é o segundo mais alto?','Eva|Nara|João|Davi',0,'Em ordem decrescente ficam Davi, Eva, Nara e João.'],
['Só um dos três cofres tem ouro. Uma única placa diz a verdade. A diz “Não está em C”. B diz “Está em A”. C diz “Não está em A”. Onde está o ouro?','A|B|C|Não é possível decidir',2,'B e C são opostas. A tem de ser falsa, o que coloca o ouro em C.'], 
['Se chove, o jogo é adiado. Se o jogo é adiado, a rádio avisa. A rádio não avisou. O que é certo?','Choveu|Não choveu|O estádio abriu|O jogo foi cancelado',1,'A chuva obrigaria a rádio a avisar.'],
['Quatro fotos estão em fila. O mar vem imediatamente depois do sol. A lua é a primeira. A mata não é a última. Qual foto é a segunda?','Sol|Lua|Mar|Mata',3,'A mata deve vir antes do par sol e mar.']
],
[
['Quanto é 15% de 240?','24|32|36|42',2,'10% são 24 e 5% são 12.'],
['Três cadernos custam R$ 21. Quanto custam oito iguais?','R$ 56|R$ 48|R$ 63|R$ 54',0,'Cada caderno custa R$ 7.'],
['O preço de R$ 200 sobe 20% e depois cai 20%. Qual é o preço final?','R$ 200|R$ 192|R$ 196|R$ 184',1,'De R$ 240, descontam-se R$ 48.'],
['A média de cinco valores é 18. Ao retirar um deles, a média dos demais cai para 16. Qual saiu?','20|22|24|26',3,'A diferença entre os totais é 90 − 64.'],
['Há 48 fichas vermelhas e azuis, na razão de 3 para 5. Quantas azuis devem sair para igualar as cores?','6|8|12|18',2,'São 18 vermelhas e 30 azuis.'],
['Uma torneira enche um tanque em 6 h e outra em 3 h. Com as duas abertas, quanto tempo leva para encher o tanque vazio?','2 h|1 h 30|4 h|4 h 30',0,'Por hora, entram 1/6 + 1/3 = 1/2 tanque.'],
['Um carro percorre a mesma distância na ida e na volta, a 60 e 90 km/h. Qual a velocidade média total, sem paradas?','75 km/h|78 km/h|70 km/h|72 km/h',3,'Em 180 km por trecho seriam 360 km em 5 horas.'],
['O produto de dois inteiros positivos consecutivos é 462. Qual é a soma deles?','41|43|45|47',1,'21 × 22 = 462.'],
['Uma urna contém 4 bolas verdes e 3 brancas. Qual a probabilidade de retirar duas de cores diferentes, sem reposição?','3/7|2/7|4/7|5/7',2,'As duas ordens somam (4 × 3 + 3 × 4) / 42.'],
['Um relógio atrasa 4 minutos a cada hora real. Foi acertado às 8h. Quando marcar 15h pela primeira vez, qual será a hora real?','15h28|15h32|15h24|15h30',3,'420 minutos indicados ÷ 56 por hora real = 7,5 horas.']
],[],
[
['Qual palavra é mais próxima de “sucinto”?','Vago|Breve|Preciso|Formal',1,'Sucinto é expresso em poucas palavras.'],
['Bússola está para direção assim como termômetro está para…','Clima|Calor|Febre|Temperatura',3,'A relação liga o instrumento à grandeza ou orientação que indica.'],
['Qual é o oposto de “provisório”?','Permanente|Recente|Incerto|Imediato',0,'O provisório dura por um período limitado.'],
['“O relato foi corroborado pelas imagens.” O que as imagens fizeram?','Contestaram|Substituíram|Confirmaram|Resumiram',2,'Corroborar é dar sustentação a uma afirmação.'],
['Qual par tem a mesma relação de “capítulo e livro”?','Autor e obra|Cena e peça teatral|Palco e ator|Romance e ficção',1,'Uma cena é parte estrutural de uma peça.'],
['“Ele foi parcimonioso nos elogios.” Como ele elogiou?','Com ironia|Com entusiasmo|Com moderação|Com atraso',2,'Parcimônia indica contenção.'],
['Qual frase expressa concessão?','Mesmo cansada, seguiu viagem.|Como estava cansada, parou.|Se cansar, vai parar.|Parou para descansar.',0,'O cansaço seria um obstáculo, mas a viagem continuou.'],
['“A medida mitigou o impacto.” Qual interpretação é mais precisa?','A medida antecipou o impacto.|O impacto tornou-se inevitável.|A medida eliminou o impacto.|A medida atenuou o impacto.',3,'Mitigar significa reduzir a intensidade.'],
['Qual par reproduz a relação entre “tácito” e “explícito”?','Plausível e provável|Latente e manifesto|Conciso e breve|Ambíguo e vago',1,'Nos dois casos, algo implícito ou oculto se opõe ao que se revela.'],
['“O parecer é defensável, embora se apoie em evidências escassas.” Qual paráfrase preserva a posição do autor?','A falta de dados invalida o parecer.|O parecer é incontestável.|Mesmo com poucos indícios, é possível sustentar o parecer.|A escassez de dados fortalece o parecer.',2,'O autor admite a limitação sem descartar a defesa do parecer.']
],[],[],[]]
const girar=x=>[6,3,0,7,4,1,8,5,2].map(i=>x[i]).join('')
const grade=n=>n.toString(2).padStart(9,'0')
const inserir=(a,i,v)=>{a.splice(i,0,v);return a}
const ops=[(a,b)=>a|b,(a,b)=>a&b,(a,b)=>a^b,(a,b)=>a&~b,(a,b)=>parseInt(girar(grade(a)),2)^b]
const regras=['Una os pontos das duas figuras.','Mantenha apenas os pontos em comum.','Mantenha os pontos que aparecem em apenas uma figura.','Retire da primeira figura os pontos presentes na segunda.','Gire a primeira figura 90° no sentido horário e mantenha os pontos que aparecem em apenas uma das duas figuras.']
;[0,1,0,2,3,1,2,3,4,4].forEach((op,i)=>{
 let seed=31+i,rand=()=>{seed=seed*16807%2147483647;return 1+seed%510}
 let cells=[],v
 for(let j=0;j<3;j++){
 let a,b
 do{a=rand();b=rand();v=ops[op](a,b)}while(!v||v===511||v===a||v===b||ops.some((f,k)=>k!==op&&f(a,b)===v))
 cells.push(grade(a),grade(b),grade(v))
 }
 let ans=cells.pop(),k=[2,1,3,0,3,2,0,1,1,3][i]
 dados[2].push(['Qual figura completa a matriz?',inserir([1,16,128].map((m,j)=>grade(v^((m<<(i%2))|(i>4?4:0)))),k,ans),k,regras[op],cells])
})
;['210100000','020110010','211010001','101020100','112001010','110212001','210101011','120011102','102210110','211012102'].forEach((x,i)=>{
 let steps=[1,3,2,1,3,1,2,3,2,1][i],k=[1,3,0,2,1,0,3,2,3,1][i]
 let rotations=[x];for(let j=1;j<4;j++)rotations.push(girar(rotations[j-1]))
 let ans=rotations.splice(steps,1)[0]
 let dir=['','90° no sentido horário','180°','90° no sentido anti-horário'][steps]
 dados[4].push(['Gire a figura '+dir+'.',inserir(rotations,k,ans),k,'Cada ponto gira '+dir+' em torno do centro.',[x]])
})
;['48163','725914','619473','8427165','61927483'].forEach((x,i)=>{
 let mode=[0,0,1,1,2][i],rule=['Repita na mesma ordem.','Digite na ordem inversa.','Digite em ordem crescente.'][mode]
 dados[5].push([rule,null,[x,[...x].reverse().join(''),[...x].sort().join('')][mode],rule,x])
})
;['DF73','HA85K','X5G28M','L392W7F','86RF2D94'].forEach((x,i)=>{
 let k=[2,0,3,1,2][i]
 let opts=Array.from({length:4},(_,j)=>{
 let a=x.slice(j)+x.slice(0,j),p=(j+i)%(a.length-1)
 return [a,k===j?a:a.slice(0,p)+a[p+1]+a[p]+a.slice(p+2)]
 })
 dados[6].push(['Qual par é idêntico?',opts,k,'Os dois códigos coincidem em todas as posições.'])
})
dados.flat().forEach(q=>{if(typeof q[1]==='string')q[1]=q[1].split('|')})
