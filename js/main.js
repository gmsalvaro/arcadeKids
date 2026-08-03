/* ══════════════════════════════════════════════
   GAMES DATA
══════════════════════════════════════════════ */
var GAMES = [
  {
    id:'tictactoe', title:'Jogo da Velha', sub:'2 jogadores · Estratégia',
    tag:'Estratégia', c:'var(--c1)', hex:'#c0392b', external:false,
    art: function(sz){
      var s = sz||220;
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 220 220" fill="none">'+
        '<line x1="73" y1="18" x2="73" y2="202" stroke="white" stroke-width="8" stroke-linecap="round" opacity=".35"/>'+
        '<line x1="147" y1="18" x2="147" y2="202" stroke="white" stroke-width="8" stroke-linecap="round" opacity=".35"/>'+
        '<line x1="18" y1="73" x2="202" y2="73" stroke="white" stroke-width="8" stroke-linecap="round" opacity=".35"/>'+
        '<line x1="18" y1="147" x2="202" y2="147" stroke="white" stroke-width="8" stroke-linecap="round" opacity=".35"/>'+
        '<line x1="30" y1="30" x2="62" y2="62" stroke="white" stroke-width="10" stroke-linecap="round"/>'+
        '<line x1="62" y1="30" x2="30" y2="62" stroke="white" stroke-width="10" stroke-linecap="round"/>'+
        '<circle cx="110" cy="110" r="22" stroke="white" stroke-width="10"/>'+
        '<line x1="158" y1="158" x2="190" y2="190" stroke="white" stroke-width="10" stroke-linecap="round" opacity=".5"/>'+
        '<line x1="190" y1="158" x2="158" y2="190" stroke="white" stroke-width="10" stroke-linecap="round" opacity=".5"/>'+
        '<circle cx="110" cy="36" r="16" stroke="white" stroke-width="8" opacity=".3"/>'+
      '</svg>';
    }
  },
  {
    id:'memory', title:'Jogo da Memória', sub:'1 jogador · Concentração',
    tag:'Raciocínio', c:'var(--c2)', hex:'#6d28d9', external:false,
    art: function(sz){
      var s = sz||220;
      var cards=[
        {x:18,y:28,w:44,h:60,r:7,op:'1',star:true},
        {x:70,y:28,w:44,h:60,r:7,op:'.9',star:false},
        {x:122,y:28,w:44,h:60,r:7,op:'1',star:true},
        {x:174,y:28,w:44,h:60,r:7,op:'.4',star:false},
        {x:18,y:96,w:44,h:60,r:7,op:'.4',star:false},
        {x:70,y:96,w:44,h:60,r:7,op:'.9',star:false},
        {x:122,y:96,w:44,h:60,r:7,op:'.4',star:false},
        {x:174,y:96,w:44,h:60,r:7,op:'1',star:true},
      ];
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 236 200" fill="none">'+
        cards.map(function(c){
          return '<rect x="'+c.x+'" y="'+c.y+'" width="'+c.w+'" height="'+c.h+'" rx="'+c.r+'" fill="white" opacity="'+c.op+'"/>'+
          (c.star?'<text x="'+(c.x+c.w/2)+'" y="'+(c.y+c.h/2+6)+'" font-size="20" text-anchor="middle" fill="#6d28d9">★</text>':'');
        }).join('')+
      '</svg>';
    }
  },
  {
    id:'snake', title:'Cobrinha', sub:'1 jogador · Arcade',
    tag:'Arcade', c:'var(--c3)', hex:'#047857', external:false,
    art: function(sz){
      var s = sz||220;
      var segs=[[30,30],[56,30],[82,30],[108,30],[134,30],[134,56],[134,82],[108,82],[82,82],[82,108],[108,108],[134,108],[160,108],[186,108],[186,134],[186,160]];
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 216 200" fill="none">'+
        segs.map(function(seg,i){
          return '<rect x="'+(seg[0]-10)+'" y="'+(seg[1]-10)+'" width="20" height="20" rx="5" fill="white" opacity="'+(i===0?'1':Math.max(0.2,1-i*0.05).toFixed(2))+'"/>';
        }).join('')+
        '<circle cx="186" cy="174" r="9" fill="white" opacity=".15"/>'+
        '<circle cx="186" cy="174" r="6" fill="white"/>'+
      '</svg>';
    }
  },
  {
    id:'quiz', title:'Quiz', sub:'1 jogador · 10 perguntas',
    tag:'Educação', c:'var(--c4)', hex:'#1e40af', external:false,
    art: function(sz){
      var s = sz||220;
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 220 200" fill="none">'+
        '<circle cx="110" cy="90" r="72" stroke="white" stroke-width="3" opacity=".18"/>'+
        '<circle cx="110" cy="90" r="55" stroke="white" stroke-width="2" opacity=".12"/>'+
        '<text x="110" y="126" font-size="92" text-anchor="middle" fill="white" font-weight="700" font-family="Syne,sans-serif">?</text>'+
        '<circle cx="110" cy="160" r="7" fill="white" opacity=".5"/>'+
      '</svg>';
    }
  },
  {
    id:'whack', title:'Pega Bicho', sub:'1 jogador · 30 segundos',
    tag:'Reflexo', c:'var(--c5)', hex:'#b45309', external:false,
    art: function(sz){
      var s = sz||220;
      var holes=[
        {cx:46,cy:55},{cx:110,cy:55},{cx:174,cy:55},
        {cx:46,cy:110},{cx:110,cy:110},{cx:174,cy:110},
        {cx:46,cy:165},{cx:110,cy:165},{cx:174,cy:165}
      ];
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 220 220" fill="none">'+
        holes.map(function(h,i){
          var active=i===4;
          return '<ellipse cx="'+h.cx+'" cy="'+h.cy+'" rx="28" ry="18" fill="white" opacity="'+(active?'1':'0.2')+'"/>'+
          (active?
            '<circle cx="'+h.cx+'" cy="'+(h.cy-10)+'" r="14" fill="white"/>'+
            '<circle cx="'+h.cx+'" cy="'+(h.cy-10)+'" r="10" fill="white"/>'+
            '<circle cx="'+(h.cx-4)+'" cy="'+(h.cy-13)+'" r="2" fill="#b45309"/>'+
            '<circle cx="'+(h.cx+4)+'" cy="'+(h.cy-13)+'" r="2" fill="#b45309"/>'+
            '<path d="M'+(h.cx-3)+' '+(h.cy-8)+' Q'+h.cx+' '+(h.cy-4)+' '+(h.cx+3)+' '+(h.cy-8)+'" stroke="#b45309" stroke-width="1.5" stroke-linecap="round"/>'
          :'');
        }).join('')+
      '</svg>';
    }
  },
  {
    id:'airplane', title:'Jogo do Avião', sub:'Gráficos 3D · CG UFJF',
    tag:'3D', c:'var(--c6)', hex:'#0369a1', external:true, url:'https://gmsalvaro.github.io/CG-UFJF/T3/mainScene.html',
    art: function(sz){
      var s = sz||220;
      return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 220 210" fill="none">'+
        '<circle cx="30" cy="30" r="1.8" fill="white" opacity=".4"/>'+
        '<circle cx="180" cy="22" r="1.2" fill="white" opacity=".35"/>'+
        '<circle cx="195" cy="80" r="2" fill="white" opacity=".3"/>'+
        '<circle cx="18" cy="160" r="1.5" fill="white" opacity=".4"/>'+
        '<circle cx="200" cy="150" r="1" fill="white" opacity=".5"/>'+
        '<circle cx="90" cy="18" r="1.2" fill="white" opacity=".3"/>'+
        '<circle cx="150" cy="190" r="1.5" fill="white" opacity=".3"/>'+
        '<polygon points="110,42 152,102 110,90 68,102" fill="white"/>'+
        '<polygon points="110,90 68,102 78,128 110,116 142,128 152,102" fill="white" opacity=".75"/>'+
        '<polygon points="110,42 164,76 152,102" fill="white" opacity=".6"/>'+
        '<polygon points="110,42 56,76 68,102" fill="white" opacity=".6"/>'+
        '<line x1="110" y1="140" x2="110" y2="196" stroke="white" stroke-width="3" stroke-linecap="round" opacity=".25"/>'+
        '<line x1="102" y1="158" x2="102" y2="196" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".12"/>'+
        '<line x1="118" y1="158" x2="118" y2="196" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".12"/>'+
      '</svg>';
    }
  }
];

/* ══════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════ */
var snakeIntervalId=null, whackTimerId=null, whackMoleId=null;

function showMenu(){
  stopSnake(); stopWhack();
  document.getElementById('airplane-iframe').src='';
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active');});
  document.getElementById('view-menu').classList.add('active');
}

function showGame(id){
  var g=GAMES.find(function(x){return x.id===id;});
  if(!g) return;
  stopSnake(); stopWhack();
  if(g.external){
    document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active');});
    document.getElementById('view-airplane').classList.add('active');
    document.getElementById('airplane-iframe').src=g.url;
    return;
  }
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active');});
  var view=document.getElementById('view-'+id);
  if(view) view.classList.add('active');
  if(id==='tictactoe') tttInit();
  else if(id==='memory') memInit();
  else if(id==='snake') snakeInit();
  else if(id==='quiz') quizInit();
  else if(id==='whack') whackInit();
}

/* ══════════════════════════════════════════════
   BUILD STORE
══════════════════════════════════════════════ */
function buildStore(){
  var n=GAMES.length;
  document.getElementById('games-count2').textContent=n+' disponíveis';

  /* Main cards grid */
  document.getElementById('store-grid').innerHTML=GAMES.map(function(g){
    return '<button class="gcard" onclick="showGame(\''+g.id+'\')" id="card-'+g.id+'">'+
      '<div class="gcard-strip" style="background:'+g.hex+';">'+
        g.art(220)+
        (g.external?'<div class="gcard-ext-badge">Externo</div>':'')+
        '<div class="gcard-arrow">'+
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
        '</div>'+
      '</div>'+
      '<div class="gcard-body">'+
        '<span class="gcard-tag" style="color:'+g.hex+'">'+g.tag+'</span>'+
        '<p class="gcard-name">'+g.title+'</p>'+
        '<p class="gcard-sub">'+g.sub+'</p>'+
      '</div>'+
    '</button>';
  }).join('');
}

/* ══════════════════════════════════════════════
   TIC TAC TOE
══════════════════════════════════════════════ */
var tttB=Array(9).fill(null),tttX=true,tttSc={X:0,O:0};
var TTT_L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttW(b){for(var i=0;i<TTT_L.length;i++){var l=TTT_L[i];if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return b[l[0]];}return null;}
function tttInit(){tttB=Array(9).fill(null);tttX=true;tttRender();}
function tttReset(){tttB=Array(9).fill(null);tttX=true;tttRender();}
function tttClick(i){var w=tttW(tttB);if(tttB[i]||w)return;tttB[i]=tttX?'X':'O';var ww=tttW(tttB);if(ww)tttSc[ww]++;tttX=!tttX;tttRender();}
function tttRender(){
  var w=tttW(tttB),draw=!w&&tttB.every(Boolean);
  var wl=TTT_L.find(function(l){return tttB[l[0]]&&tttB[l[0]]===tttB[l[1]]&&tttB[l[0]]===tttB[l[2]];});
  document.getElementById('ttt-x').textContent='× '+tttSc.X;
  document.getElementById('ttt-o').textContent='○ '+tttSc.O;
  document.getElementById('ttt-st').textContent=w?'J'+(w==='X'?'1':'2')+' venceu!':draw?'Empate!':'Vez do J'+(tttX?'1':'2');
  document.getElementById('ttt-footer').style.display=(w||draw)?'flex':'none';
  var P1='var(--c1)',P2='var(--c2)';
  document.getElementById('ttt-board').innerHTML=tttB.map(function(cell,i){
    var isW=wl&&wl.indexOf(i)>=0;
    var c=cell==='X'?P1:P2;
    return '<button class="ttt-cell" '+((!cell&&!w)?'':'data-disabled="1"')+' onclick="tttClick('+i+')" style="'+
      'background:'+(isW?(cell==='X'?'rgba(192,57,43,0.12)':'rgba(109,40,217,0.12)'):'var(--bg2)')+';'+
      'border-color:'+(isW?(cell==='X'?'var(--c1)':'var(--c2)'):'var(--line2)')+';'+
      'color:'+c+';cursor:'+((!cell&&!w)?'pointer':'default')+';'+
    '">'+(cell==='X'?'×':cell==='O'?'○':'')+'</button>';
  }).join('');
}

var ALL_EMOJIS=['🦊','🐸','🐻','🦁','🐼','🦄','🐬','🦋','🐶','🐱','🐭','🐰','🐙','🐢','🦖','🐍','🍎','🍌','🍉','🍓','🍔','🍕'];
var memCards=[],memSel=[],memMv=0,memLk=false,curEmojis=[];
window.memPairs=8;
function memMake(pairs){
  curEmojis = ALL_EMOJIS.sort(function(){return Math.random()-.5;}).slice(0,pairs);
  return curEmojis.concat(curEmojis).map(function(e,i){return{id:i,emoji:e,up:false,matched:false};}).sort(function(){return Math.random()-.5;});
}
function memInit(p){
  var pairs = p || window.memPairs || 8;
  window.memPairs = pairs;
  memCards=memMake(pairs);
  memSel=[];memMv=0;memLk=false;
  document.getElementById('mem-footer').style.display='none';
  var lvls = document.getElementById('mem-level');
  if(lvls) {
    lvls.innerHTML = 
      '<button class="btn btn-' + (pairs===6?'accent':'outline') + ' btn-sm" style="' + (pairs===6?'background:var(--c2)':'border-color:var(--c2);color:var(--c2)') + '" onclick="memInit(6)">6 Pares</button>' +
      '<button class="btn btn-' + (pairs===8?'accent':'outline') + ' btn-sm" style="' + (pairs===8?'background:var(--c2)':'border-color:var(--c2);color:var(--c2)') + '" onclick="memInit(8)">8 Pares</button>' +
      '<button class="btn btn-' + (pairs===10?'accent':'outline') + ' btn-sm" style="' + (pairs===10?'background:var(--c2)':'border-color:var(--c2);color:var(--c2)') + '" onclick="memInit(10)">10 Pares</button>';
  }
  memRender();
}
function memFlip(id){
  if(memLk)return;
  var c=memCards.find(function(x){return x.id===id;});
  if(!c||c.up||c.matched||memSel[0]===id)return;
  c.up=true;memRender();
  if(!memSel.length){memSel=[id];return;}
  var a=memCards.find(function(x){return x.id===memSel[0];});
  memMv++;memLk=true;memRender();
  if(a.emoji===c.emoji){
    setTimeout(function(){memCards.forEach(function(x){if(x.id===memSel[0]||x.id===id)x.matched=true;});memSel=[];memLk=false;memRender();if(memCards.every(function(x){return x.matched;}))document.getElementById('mem-footer').style.display='flex';},500);
  }else{
    setTimeout(function(){memCards.forEach(function(x){if(x.id===memSel[0]||x.id===id)x.up=false;});memSel=[];memLk=false;memRender();},800);
  }
}
function memRender(){
  var pairs=memCards.filter(function(c){return c.matched;}).length/2;
  document.getElementById('mem-mv').textContent=memMv;
  document.getElementById('mem-pr').textContent=pairs+'/'+window.memPairs;
  document.getElementById('mem-grid').innerHTML=memCards.map(function(c){
    return '<button class="mem-card'+(c.up||c.matched?' flipped':'')+(c.matched?' matched':'')+'" onclick="memFlip('+c.id+')">'+
      (c.up||c.matched?c.emoji:'<div class="mem-back"></div>')+'</button>';
  }).join('');
}

/* ══════════════════════════════════════════════
   COBRINHA
══════════════════════════════════════════════ */
var SG=22,SC=19;
var snD={snake:[[11,11]],food:[4,4],dir:[1,0],score:0,running:false};
function snakeInit(){stopSnake();snD={snake:[[11,11]],food:[4,4],dir:[1,0],score:0,running:false};document.getElementById('snake-sc').textContent='0';document.getElementById('snake-ov').style.display='flex';document.getElementById('snake-go').innerHTML='';document.getElementById('snake-btn').textContent='Iniciar Jogo';snDraw();}
function stopSnake(){if(snakeIntervalId){clearInterval(snakeIntervalId);snakeIntervalId=null;}}
function snakeStart(){snD={snake:[[11,11]],food:snRF([[11,11]]),dir:[1,0],score:0,running:true};document.getElementById('snake-ov').style.display='none';document.getElementById('snake-sc').textContent='0';stopSnake();snakeIntervalId=setInterval(snTick,130);}
function snRF(s){var p;do{p=[Math.floor(Math.random()*SG),Math.floor(Math.random()*SG)];}while(s.some(function(c){return c[0]===p[0]&&c[1]===p[1];}));return p;}
function snTick(){
  var h=[snD.snake[0][0]+snD.dir[0],snD.snake[0][1]+snD.dir[1]];
  if(h[0]<0||h[0]>=SG||h[1]<0||h[1]>=SG||snD.snake.some(function(c){return c[0]===h[0]&&c[1]===h[1];})){
    snD.running=false;stopSnake();
    document.getElementById('snake-ov').style.display='flex';
    var s=snD.score;
    document.getElementById('snake-go').innerHTML=
      '<div style="text-align:center;margin-bottom:8px">'+
        '<p class="snake-go-title">Game Over</p>'+
        '<p class="snake-go-score">'+s+'</p>'+
        '<p class="snake-go-label">'+(s===1?'ponto':'pontos')+'</p>'+
      '</div>';
    document.getElementById('snake-btn').textContent='Tentar Novamente';return;
  }
  var ate=h[0]===snD.food[0]&&h[1]===snD.food[1];
  snD.snake=[h].concat(ate?snD.snake:snD.snake.slice(0,snD.snake.length-1));
  if(ate){snD.score++;snD.food=snRF(snD.snake);document.getElementById('snake-sc').textContent=snD.score;}
  snDraw();
}
function snakeDir(dx,dy){if(dx!==-snD.dir[0]||dy!==-snD.dir[1])snD.dir=[dx,dy];}
function snDraw(){
  var canvas=document.getElementById('snake-canvas');if(!canvas)return;
  var ctx=canvas.getContext('2d'),W=SG*SC;
  ctx.clearRect(0,0,W,W);
  ctx.fillStyle='#0d1117';ctx.fillRect(0,0,W,W);
  /* subtle grid */
  ctx.strokeStyle='rgba(255,255,255,0.03)';ctx.lineWidth=0.5;
  for(var i=0;i<=SG;i++){ctx.beginPath();ctx.moveTo(i*SC,0);ctx.lineTo(i*SC,W);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*SC);ctx.lineTo(W,i*SC);ctx.stroke();}
  /* food */
  var f=snD.food;
  ctx.fillStyle='#c0392b';
  ctx.beginPath();ctx.arc(f[0]*SC+SC/2,f[1]*SC+SC/2,SC/2-2,0,Math.PI*2);ctx.fill();
  /* snake */
  snD.snake.forEach(function(seg,i){
    ctx.fillStyle=i===0?'#fff':'#047857';
    ctx.globalAlpha=Math.max(0.2,1-i*0.028);
    ctx.beginPath();ctx.roundRect(seg[0]*SC+1,seg[1]*SC+1,SC-2,SC-2,4);ctx.fill();
    ctx.globalAlpha=1;
  });
}
window.addEventListener('keydown',function(e){if(!snD.running)return;var map={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};var n=map[e.key];if(n){e.preventDefault();snakeDir(n[0],n[1]);}});

/* ══════════════════════════════════════════════
   QUIZ
══════════════════════════════════════════════ */
var ALL_QS=[
  {q:'Qual é a cor do sol?',opts:['Verde','Amarelo','Azul','Vermelho'],ans:1},
  {q:'Quanto é 5 + 3?',opts:['7','8','9','6'],ans:1},
  {q:'Qual animal faz "Miau"?',opts:['Cachorro','Vaca','Gato','Ovelha'],ans:2},
  {q:'Quanto é 10 - 4?',opts:['5','6','7','4'],ans:1},
  {q:'O que a abelha produz?',opts:['Leite','Mel','Ovo','Lã'],ans:1},
  {q:'De que cor é o céu num dia ensolarado?',opts:['Verde','Amarelo','Azul','Roxo'],ans:2},
  {q:'Quanto é 2 + 2?',opts:['3','4','5','6'],ans:1},
  {q:'Qual animal tem uma tromba longa?',opts:['Leão','Elefante','Girafa','Urso'],ans:1},
  {q:'Quanto é 8 - 3?',opts:['4','5','6','3'],ans:1},
  {q:'O que a vaca nos dá para beber?',opts:['Suco','Água','Leite','Refrigerante'],ans:2},
  {q:'Qual é a cor de uma maçã madura?',opts:['Azul','Roxa','Vermelha','Preta'],ans:2},
  {q:'Quanto é 6 + 4?',opts:['9','10','11','12'],ans:1},
  {q:'Qual animal pula e tem uma bolsa no corpo?',opts:['Canguru','Sapo','Coelho','Macaco'],ans:0},
  {q:'Quanto é 9 - 2?',opts:['6','7','8','5'],ans:1},
  {q:'Em qual planeta nós moramos?',opts:['Marte','Terra','Júpiter','Vênus'],ans:1},
  {q:'Qual animal é o rei da selva?',opts:['Tigre','Elefante','Leão','Gorila'],ans:2},
  {q:'Quanto é 7 + 2?',opts:['8','9','10','11'],ans:1},
  {q:'O que usamos para escrever no quadro negro?',opts:['Lápis','Caneta','Giz','Pincel'],ans:2},
  {q:'Quanto é 5 - 5?',opts:['1','0','2','5'],ans:1},
  {q:'Quantas patas tem um cachorro?',opts:['2','3','4','5'],ans:2},
  {q:'Qual a cor das folhas das árvores saudáveis?',opts:['Azul','Amarelo','Vermelho','Verde'],ans:3},
  {q:'Quanto é 1 + 8?',opts:['8','9','10','7'],ans:1},
  {q:'O que costuma iluminar a nossa noite no céu?',opts:['O Sol','A Lua','As Nuvens','O Arco-íris'],ans:1},
  {q:'Quanto é 10 - 5?',opts:['4','5','6','7'],ans:1},
  {q:'Onde os peixes vivem?',opts:['Na terra','No ar','Na água','No fogo'],ans:2},
  {q:'Qual é a cor de uma banana madura?',opts:['Amarela','Azul','Roxa','Rosa'],ans:0},
  {q:'Quanto é 3 + 3?',opts:['5','6','7','8'],ans:1},
  {q:'Qual é o som que o cachorro faz?',opts:['Miau','Au au','Piu piu','Muuu'],ans:1},
  {q:'Quanto é 8 - 1?',opts:['6','7','8','9'],ans:1},
  {q:'Qual fruta é verde por fora e vermelha por dentro?',opts:['Banana','Melancia','Maçã','Laranja'],ans:1}
];
var QS=[];
var qIdx=0,qSc=0,qCh=null,qDone=false;
function quizInit(){
  QS = ALL_QS.sort(function(){return Math.random() - 0.5}).slice(0, 10);
  qIdx=0;qSc=0;qCh=null;qDone=false;quizRender();
}
function quizPick(i){if(qCh!==null)return;qCh=i;if(i===QS[qIdx].ans)qSc++;quizRender();setTimeout(function(){if(qIdx+1>=QS.length){qDone=true;quizRender();return;}qIdx++;qCh=null;quizRender();},900);}
function quizRender(){
  var el=document.getElementById('quiz-content');
  if(qDone){
    el.innerHTML='<div class="quiz-done">'+
      '<div style="font-size:72px">'+(qSc>=8?'🏆':qSc>=6?'🎉':'💪')+'</div>'+
      '<div><p class="quiz-done-num" style="color:var(--c4)">'+qSc+'/'+QS.length+'</p>'+
      '<p class="quiz-done-sub">'+(qSc>=8?'Excelente!':qSc>=6?'Muito Bom!':'Continue Praticando!')+'</p></div>'+
      '<button class="btn btn-accent btn-sm" style="background:var(--c4)" onclick="quizInit()"><svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor"><path d="M2 1l9 5-9 5V1z"/></svg>Jogar Novamente</button>'+
    '</div>';return;
  }
  var q=QS[qIdx],pct=(qIdx/QS.length)*100;
  el.innerHTML=
    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">'+
      '<div class="score-box" style="border-color:rgba(30,64,175,0.3)"><span class="score-lbl">Pontos</span><span class="score-val" style="color:var(--c4)">'+qSc+'</span></div>'+
      '<div class="quiz-progress" style="flex:1;margin-bottom:0">'+
        '<div class="quiz-progress-labels"><span>Pergunta '+(qIdx+1)+'</span><span>'+QS.length+'</span></div>'+
        '<div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:'+pct+'%"></div></div>'+
      '</div>'+
    '</div>'+
    '<div class="quiz-q-box"><p class="quiz-q">'+q.q+'</p></div>'+
    '<div class="quiz-opts">'+q.opts.map(function(opt,i){
      var cls='quiz-opt';
      if(qCh!==null){if(i===q.ans)cls+=' correct';else if(i===qCh)cls+=' wrong';}
      var lb=qCh===null?'#1e40af':'rgba(30,64,175,0.15)',lc=qCh===null?'#fff':'var(--c4)';
      return '<button class="'+cls+'" onclick="quizPick('+i+')">'+
        '<span class="quiz-opt-letter" style="background:'+lb+';color:'+lc+'">'+'ABCD'[i]+'</span>'+
        '<span class="quiz-opt-text">'+opt+'</span>'+
      '</button>';
    }).join('')+'</div>';
}

/* ══════════════════════════════════════════════
   PEGA BICHO
══════════════════════════════════════════════ */
var WH_AN=['\uD83D\uDC39','\uD83D\uDC2D','\uD83E\uDD8E','\uD83D\uDC38','\uD83E\uDD94','\uD83D\uDC3A','\uD83E\uDD9D','\uD83D\uDC3B','\uD83E\uDD8A'];
var whHoles=Array(9).fill(false),whSc=0,whTm=30,whRun=false,whBest=0;
function stopWhack(){if(whackTimerId)clearInterval(whackTimerId);if(whackMoleId)clearInterval(whackMoleId);whackTimerId=null;whackMoleId=null;whRun=false;}
function whackInit(){whHoles=Array(9).fill(false);whSc=0;whTm=30;whRun=false;whackRender();}
function whackStart(t){
  if(!t) t=30;
  stopWhack();whHoles=Array(9).fill(false);whSc=0;whTm=t;whRun=true;whackRender();
  whackTimerId=setInterval(function(){whTm--;if(whTm<=0){whTm=0;stopWhack();whHoles=Array(9).fill(false);whRun=false;whackRender();}else{var tEl=document.getElementById('wh-tm');if(tEl){tEl.textContent=whTm+'s';tEl.style.color=whTm<=10?'var(--c1)':'var(--c5)';}var tb=document.getElementById('wh-tbox');if(tb)tb.style.borderColor=whTm<=10?'rgba(192,57,43,0.3)':'rgba(180,83,9,0.3)';}},1000);
  whackMoleId=setInterval(function(){var n=Array(9).fill(false);[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,Math.floor(Math.random()*3)+1).forEach(function(i){n[i]=true;});whHoles=n;whGridRender();},650);
}
function whackHit(i){if(!whRun||!whHoles[i])return;whSc++;if(whSc>whBest){whBest=whSc;document.getElementById('wh-bst').textContent=whBest;}whHoles[i]=false;document.getElementById('wh-sc').textContent=whSc;whGridRender();}
function whGridRender(){
  document.getElementById('whack-grid').innerHTML=whHoles.map(function(up,i){
    return '<button class="whack-hole'+(up?' up':'')+'" onclick="whackHit('+i+')" style="'+
      'background:'+(up?'rgba(180,83,9,0.12)':'var(--bg2)')+';'+
      'border-color:'+(up?'var(--c5)':'var(--line2)')+';'+
    '">'+(up?WH_AN[i]:'<div class="whack-bar"></div>')+'</button>';
  }).join('');
}
function whackRender(){
  document.getElementById('wh-sc').textContent=whSc;
  document.getElementById('wh-tm').textContent=whTm+'s';
  document.getElementById('wh-bst').textContent=whBest;
  whGridRender();
  var footer=document.getElementById('whack-footer');
  if(!whRun){
    footer.style.display='flex';
    var statusTxt=whTm===0?'<div style="font-size:13px;font-weight:600;color:var(--tx2);margin-bottom:8px;">'+whSc+' '+(whSc===1?'bicho capturado':'bichos capturados')+'</div>':'';
    footer.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;width:100%">' + statusTxt + 
      '<div style="font-size:12px;color:var(--tx2);margin-bottom:8px">Escolha o tempo da partida:</div>' +
      '<div style="display:flex;gap:8px;justify-content:center">' +
      '<button class="btn btn-outline btn-sm" style="border-color:var(--c5);color:var(--c5)" onclick="whackStart(15)">15s</button>' +
      '<button class="btn btn-accent btn-sm" style="background:var(--c5)" onclick="whackStart(30)">30s</button>' +
      '<button class="btn btn-outline btn-sm" style="border-color:var(--c5);color:var(--c5)" onclick="whackStart(60)">60s</button>' +
      '</div></div>';
  }else{footer.style.display='none';}
}

/* ══════════════════════════════════════════════
   INIT
══════════════════════════════════════════════ */
buildStore();