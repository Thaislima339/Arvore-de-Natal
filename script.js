

const CONFIG = {
  "quemRecebe": "Juan",
  "quemEnvia": "Thais",
  "fraseInicial": "Feliz Natal, meu amor",
  "dataQueSeConheceram": "2020-08-23",
  "fraseContador": "Entre idas e vindas, meu coração sempre encontra o caminho de volta pra você.",
  "bolinhas": [
    { "titulo": "Só nós dois", "mensagem": "Ainda é o meu lugar favorito no mundo: bem pertinho de você.", "foto": "fotos/foto1.jpg", "foco": "54% 36%", "zoom": "112%" },
    { "titulo": "Seu sorriso", "mensagem": "Esse sorrisão do meu lado é o meu presente favorito em qualquer época do ano.", "foto": "fotos/foto2.jpg", "foco": "50% 44%", "zoom": "106%" },
    { "titulo": "Um beijinho", "mensagem": "Porque todo dia é um bom dia para te encher de beijo, meu amor.", "foto": "fotos/foto3.jpg", "foco": "52% 38%", "zoom": "110%" },
    { "titulo": "Grudadinhos", "mensagem": "É assim que eu gosto da gente: juntinhos, sem pressa de sair daí.", "foto": "fotos/foto4.jpg", "foco": "50% 40%", "zoom": "110%" },
    { "titulo": "Meu lugar", "mensagem": "Seu rostinho colado no meu e o mundo inteiro fica quietinho.", "foto": "fotos/foto5.jpg", "foco": "52% 42%", "zoom": "108%" },
    { "titulo": "Arrumadinhos", "mensagem": "A gente combinando até sem querer. Olha que casal mais lindo!", "foto": "fotos/foto6.jpg", "foco": "50% 38%", "zoom": "112%" },
    { "titulo": "Desde 2020", "mensagem": "Foi em 23 de agosto de 2020 que a nossa história começou — e sempre foi meu primeiiro amor.", "foto": "fotos/foto7.jpg", "foco": "50% 46%", "zoom": "104%" },
    { "titulo": "Você é a melhor parte da minha história", "mensagem": "A gente já foi e voltou, mas o meu coração sempre soube o caminho de volta pra você, dessa vez vamos ficar para sempre juntos.", "foto": "fotos/foto8.jpg", "foco": "50% 42%", "zoom": "110%" },
    { "titulo": "Pra sempre nós", "mensagem": "Que venham muitos e muitos Natais juntinhos. Te amo, amor!", "foto": "fotos/foto9.jpg", "foco": "52% 44%", "zoom": "106%" }
  ],
  "valeTitulo": "Um jantar só nosso",
  "valeTexto": "Um jantar bem gostoso, só eu e você, no dia que você escolher. Sem pressa, sem celular: só nós dois.",
  "vale2Titulo": "Um abraço apertado",
  "vale2Texto": "Daqueles que fazem o mundo ficar quietinho por um instante. Pode cobrar quando quiser — e quantas vezes quiser.",
  "cartaTitulo": "Para você, meu amor",
  "cartaTexto": "Amor, Montei essa arvorezinha para você porque queria te dar um presente para sempre se lembrar de mim.\n\nDesde 23 de agosto de 2020 a minha vida tem um capítulo chamado \"nós\". Teve idas e vindas, teve saudade, mas teve também essa certeza boa de que o meu coração sempre encontra o caminho de volta pra você.\n\nFeliz Natal, meu amor. Que esse seja só mais um de muitos Natais juntinhos."
};


(function(){
"use strict";
const $ = function(id){ return document.getElementById(id); };
const NS = "http://www.w3.org/2000/svg";


const ESTILOS_BOLINHA = [
  { esfera:"radial-gradient(circle at 32% 28%,#f6a7b4,#d94f63 58%,#a93226)", aro:"#d94f63", simbolo:"♥" },
  { esfera:"radial-gradient(circle at 32% 28%,#cfe4f7,#7fb2e0 58%,#3d6ea5)", aro:"#7fb2e0", simbolo:"★" },
  { esfera:"radial-gradient(circle at 32% 28%,#fbe3ee,#f2a7bb 58%,#d96b8a)", aro:"#e58bab", simbolo:"♥" },
  { esfera:"radial-gradient(circle at 32% 28%,#ffffff,#eef1f6 58%,#c3cede)", aro:"#c9d4e4", simbolo:"❄" },
  { esfera:"radial-gradient(circle at 32% 28%,#e3d9fb,#9b8ce8 58%,#5f4bb0)", aro:"#9b8ce8", simbolo:"★" },
  { esfera:"radial-gradient(circle at 32% 28%,#ffe9b0,#f7c948 58%,#d9930d)", aro:"#e3b23c", simbolo:"★" },
  { esfera:"radial-gradient(circle at 32% 28%,#f6a7b4,#d94f63 58%,#a93226)", aro:"#d94f63", simbolo:"♥" },
  { esfera:"radial-gradient(circle at 32% 28%,#cfe4f7,#7fb2e0 58%,#3d6ea5)", aro:"#7fb2e0", simbolo:"❄" },
  { esfera:"radial-gradient(circle at 32% 28%,#fbe3ee,#f2a7bb 58%,#d96b8a)", aro:"#e58bab", simbolo:"♥" }
];

const POSICOES = [
  [50,25],[37,37],[64,38],[29,52],[51,50],[72,53],[35,68],[63,69],[49,81]
];


(function criarEstrelas(){
  const ceu = $("ceu");
  for(let i=0;i<120;i++){
    const e = document.createElement("span");
    e.className = "estrela-ceu";
    const tam = (Math.random()*2.2+1).toFixed(1);
    e.style.cssText = "left:"+(Math.random()*100)+"%;top:"+(Math.random()*74)+
      "%;width:"+tam+"px;height:"+tam+"px;--d:"+(2+Math.random()*3.5).toFixed(2)+"s";
    ceu.appendChild(e);
  }
})();


(function neve(){
  const tela = $("neve"), ctx = tela.getContext("2d");
  let flocos = [];
  function dimensionar(){
    tela.width = innerWidth; tela.height = innerHeight;
    const qtd = Math.min(150, Math.floor(innerWidth/6));
    flocos = [];
    for(let i=0;i<qtd;i++) flocos.push({
      x:Math.random()*tela.width, y:Math.random()*tela.height,
      r:Math.random()*2.6+0.8, v:Math.random()*0.9+0.35,
      balanco:Math.random()*Math.PI*2, vb:Math.random()*0.012+0.004
    });
  }
  dimensionar(); addEventListener("resize", dimensionar);
  (function desenhar(){
    ctx.clearRect(0,0,tela.width,tela.height);
    ctx.fillStyle = "rgba(255,255,255,.92)";
    flocos.forEach(function(f){
      f.y += f.v; f.balanco += f.vb; f.x += Math.sin(f.balanco)*0.45;
      if(f.y > tela.height+6){ f.y = -6; f.x = Math.random()*tela.width; }
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(desenhar);
  })();
})();


(function texturaGalhos(){
  const grupo = $("galhos");
  let semente = 42;
  function aleatorio(){ semente = (semente*16807) % 2147483647; return semente/2147483647; }
  const verdes = ["#2c6b34","#35793c","#41914c","#57a75c","#265c2e","#6db56a"];
  
  const fileiras = [
    [120,34],[170,52],[220,72],[275,94],[330,116],[388,138],[448,158],[508,176],[556,188]
  ];
  fileiras.forEach(function(fileira){
    const y = fileira[0], meia = fileira[1];
    for(let i=0;i<26;i++){
      const x = 220 + (aleatorio()*2-1)*meia;
      const yy = y + (aleatorio()*2-1)*22;
      const elipse = document.createElementNS(NS,"ellipse");
      elipse.setAttribute("cx",x.toFixed(1)); elipse.setAttribute("cy",yy.toFixed(1));
      elipse.setAttribute("rx",(13+aleatorio()*20).toFixed(1));
      elipse.setAttribute("ry",(5+aleatorio()*6).toFixed(1));
      elipse.setAttribute("fill",verdes[Math.floor(aleatorio()*verdes.length)]);
      elipse.setAttribute("opacity",(0.35+aleatorio()*0.4).toFixed(2));
      elipse.setAttribute("transform","rotate("+((x<220?-1:1)*(14+aleatorio()*22)).toFixed(1)+" "+x.toFixed(1)+" "+yy.toFixed(1)+")");
      grupo.appendChild(elipse);
    }
    
    for(let i=0;i<7;i++){
      const x = 220 + (aleatorio()*2-1)*meia*0.96;
      const yy = y + 14 + aleatorio()*16;
      const neve = document.createElementNS(NS,"ellipse");
      neve.setAttribute("cx",x.toFixed(1)); neve.setAttribute("cy",yy.toFixed(1));
      neve.setAttribute("rx",(9+aleatorio()*15).toFixed(1));
      neve.setAttribute("ry",(2.6+aleatorio()*2.6).toFixed(1));
      neve.setAttribute("fill","rgba(255,255,255,.8)");
      grupo.appendChild(neve);
    }
  });
})();


(function luzinhas(){
  const caixa = $("luzinhas");
  const cores = ["#ffd97a","#fff3c4","#ffb3ab","#ffe9b0","#fff8e0"];
  
  const fios = [[196,52,18],[268,80,22],[344,108,26],[424,136,30],[506,162,34]];
  let n = 0;
  fios.forEach(function(fio, f){
    const y = fio[0], meia = fio[1], barriga = fio[2];
    const qtd = 11 + f*3;
    for(let i=0;i<qtd;i++){
      const t = i/(qtd-1);                       
      const x = 220 - meia + 2*meia*t;
      const yy = y + barriga*2*t*(1-t)*2;        
      const luz = document.createElement("span");
      luz.className = "luzinha";
      const cor = cores[n++ % cores.length];
      luz.style.cssText = "left:"+(x/440*100)+"%;top:"+(yy/640*100)+"%;background:"+cor+
        ";box-shadow:0 0 10px 3.5px "+cor+
        ";--d:"+(1.1+Math.random()*1.7).toFixed(2)+"s"+
        ";--atraso:"+(2.05+f*0.16+Math.random()*0.25).toFixed(2)+"s";
      caixa.appendChild(luz);
    }
  });
})();


(function fundosDesfocados(){
  document.querySelectorAll(".fundo-modal").forEach(function(modal){
    const fundo = document.createElement("div");
    fundo.className = "fundo-arvore";
    fundo.setAttribute("aria-hidden","true");
    const copia = $("arvore-svg").cloneNode(true);
    copia.removeAttribute("id");
    const guirlanda = copia.querySelector("#guirlandas");
    if(guirlanda) guirlanda.removeAttribute("id");
    const galhos = copia.querySelector("#galhos");
    if(galhos) galhos.removeAttribute("id");
    fundo.appendChild(copia);
    modal.insertBefore(fundo, modal.firstChild);
    for(let i=0;i<7;i++){
      const brilho = document.createElement("span");
      brilho.className = "brilho-fundo";
      const tam = 60+Math.random()*130;
      brilho.style.cssText = "left:"+(Math.random()*92)+"%;top:"+(Math.random()*88)+
        "%;width:"+tam+"px;height:"+tam+"px";
      modal.insertBefore(brilho, modal.children[1]);
    }
  });
})();


function dataInicio(){
  const p = CONFIG.dataQueSeConheceram.split("-");
  return new Date(+p[0], +p[1]-1, +p[2]);
}
function quantosNatais(){
  
  const inicio = dataInicio(), hoje = new Date();
  let n = 0;
  for(let ano = inicio.getFullYear(); ano <= hoje.getFullYear(); ano++){
    const natal = new Date(ano, 11, 25);
    if(natal >= inicio && natal <= new Date(hoje.getFullYear(),11,31)) n++;
  }
  return Math.max(n,1);
}
function aplicarTextos(){
  $("frase-inicial").textContent = CONFIG.fraseInicial;
  $("nomes").innerHTML = "";
  $("nomes").append(document.createTextNode(CONFIG.quemRecebe + " "));
  const cor = document.createElement("span");
  cor.className = "coracao"; cor.textContent = "♥";
  $("nomes").append(cor, document.createTextNode(" " + CONFIG.quemEnvia));
  const nNatais = quantosNatais();
  $("natais-juntos").textContent = nNatais === 1
    ? "nosso 1º Natal desde que nos conhecemos"
    : "nosso " + nNatais + "º Natal desde que nos conhecemos";
  $("assinatura").textContent = "com amor, " + CONFIG.quemEnvia;
  $("titulo-arvore").textContent = CONFIG.quemRecebe + " e " + CONFIG.quemEnvia;
  $("envelope-para").textContent = "Para " + CONFIG.quemRecebe;
  $("carta-para").textContent = "para " + CONFIG.quemRecebe;
  $("carta-deixou").textContent = CONFIG.quemEnvia + " deixou uma carta para você";
  $("carta-para-contador").textContent = "para " + CONFIG.quemRecebe;
  $("vale-ano").textContent = new Date().getFullYear();
  document.title = "Árvore de Natal Digital — " + CONFIG.quemEnvia + " e " + CONFIG.quemRecebe;
}


let bolinhaAtual = 0;
function desenharBolinhas(){
  const caixa = $("bolinhas");
  caixa.innerHTML = "";
  CONFIG.bolinhas.forEach(function(b, i){
    const pos = POSICOES[i % POSICOES.length];
    const estilo = ESTILOS_BOLINHA[i % ESTILOS_BOLINHA.length];
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "bolinha";
    btn.style.left = pos[0]+"%"; btn.style.top = pos[1]+"%";
    btn.style.setProperty("--atraso", (2.65 + i*0.13).toFixed(2)+"s");
    btn.setAttribute("aria-label", "Abrir bolinha: " + b.titulo);
    const fio = document.createElement("span"); fio.className = "fio";
    const tampinha = document.createElement("span"); tampinha.className = "tampinha";
    const esfera = document.createElement("span"); esfera.className = "esfera";
    esfera.style.background = estilo.esfera;
    btn.append(fio, tampinha, esfera);
    btn.addEventListener("click", function(){ abrirBolinha(i); });
    caixa.appendChild(btn);
  });
}
function abrirBolinha(i){
  bolinhaAtual = (i + CONFIG.bolinhas.length) % CONFIG.bolinhas.length;
  const b = CONFIG.bolinhas[bolinhaAtual];
  const estilo = ESTILOS_BOLINHA[bolinhaAtual % ESTILOS_BOLINHA.length];
  const foto = $("foto-bolinha");
  foto.style.borderColor = estilo.aro;
  if(b.foto){
    foto.style.backgroundImage = "url(" + b.foto + ")";
    foto.style.backgroundSize = b.zoom || "cover";
    foto.style.backgroundPosition = b.foco || "50% 42%";
    $("simbolo-bolinha").style.display = "none";
  } else {
    foto.style.backgroundImage = "none";
    foto.style.background = estilo.esfera;
    $("simbolo-bolinha").style.display = "";
    $("simbolo-bolinha").textContent = estilo.simbolo;
  }
  $("titulo-bolinha").textContent = b.titulo;
  $("mensagem-bolinha").textContent = b.mensagem;
  $("contador-bolinha").textContent = (bolinhaAtual+1) + " de " + CONFIG.bolinhas.length;
  abrirModal("modal-bolinha");
}
$("bolinha-anterior").addEventListener("click", function(){ abrirBolinha(bolinhaAtual-1); });
$("bolinha-proxima").addEventListener("click", function(){ abrirBolinha(bolinhaAtual+1); });


function abrirModal(id){
  fecharModais();
  const modal = $(id);
  
  modal.classList.remove("aberto");
  void modal.offsetWidth;
  modal.classList.add("aberto");
}
function fecharModais(){
  document.querySelectorAll(".fundo-modal").forEach(function(m){ m.classList.remove("aberto"); });
  clearInterval(relogioContador);
}
document.querySelectorAll("[data-fechar]").forEach(function(b){
  b.addEventListener("click", fecharModais);
});


function abrirVale(titulo, texto){
  $("vale-titulo").textContent = titulo;
  $("vale-texto").textContent = texto;
  abrirModal("modal-vale");
}
$("presente-vale").addEventListener("click", function(){
  abrirVale(CONFIG.valeTitulo, CONFIG.valeTexto);
});
$("presente-vale2").addEventListener("click", function(){
  abrirVale(CONFIG.vale2Titulo, CONFIG.vale2Texto);
});
function abrirCarta(){
  $("carta-titulo").textContent = CONFIG.cartaTitulo;
  $("carta-texto").textContent = CONFIG.cartaTexto;
  $("carta-assinatura").textContent = "com amor, " + CONFIG.quemEnvia;
  abrirModal("modal-carta");
}
$("presente-carta").addEventListener("click", abrirCarta);
$("btn-carta-contador").addEventListener("click", abrirCarta);


let relogioContador = null;
function doisDigitos(n){ return (n<10?"0":"") + n; }
function atualizarContador(){
  const inicio = dataInicio(), agora = new Date();
  let anos = agora.getFullYear() - inicio.getFullYear();
  let meses = agora.getMonth() - inicio.getMonth();
  let dias = agora.getDate() - inicio.getDate();
  if(dias < 0){
    meses--;
    dias += new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
  }
  if(meses < 0){ anos--; meses += 12; }
  $("c-anos").textContent = anos;
  $("c-meses").textContent = meses;
  $("c-dias").textContent = dias;
  
  $("c-relogio").textContent = doisDigitos(agora.getHours()) + ":" +
    doisDigitos(agora.getMinutes()) + ":" + doisDigitos(agora.getSeconds());
}
$("estrela-topo").addEventListener("click", function(){
  const inicio = dataInicio();
  $("contador-frase").textContent = CONFIG.fraseContador;
  $("contador-desde").textContent = "desde " +
    inicio.toLocaleDateString("pt-BR", {day:"numeric", month:"long", year:"numeric"});
  atualizarContador();
  clearInterval(relogioContador);
  relogioContador = setInterval(atualizarContador, 1000);
  abrirModal("modal-contador");
});


const Musica = (function(){
  const NOTAS = { "do":261.63, "re":293.66, "mi":329.63, "fa":349.23, "sol":392.00, "la":440.00 };
  
  const MELODIA = [
    ["do",1],["do",1],["sol",1],["sol",1],["la",1],["la",1],["sol",2],
    ["fa",1],["fa",1],["mi",1],["mi",1],["re",1],["re",1],["do",2],
    ["sol",1],["sol",1],["fa",1],["fa",1],["mi",1],["mi",1],["re",2],
    ["sol",1],["sol",1],["fa",1],["fa",1],["mi",1],["mi",1],["re",2],
    ["do",1],["do",1],["sol",1],["sol",1],["la",1],["la",1],["sol",2],
    ["fa",1],["fa",1],["mi",1],["mi",1],["re",1],["re",1],["do",2],
    ["",2]
  ];
  const TEMPO = 0.46; 
  let ctx = null, tocando = false, timer = null, proximaNota = 0, indice = 0;

  function tocarNota(freq, quando, duracao){
    
    [[1,0.20],[2,0.07],[3,0.028],[4.2,0.012]].forEach(function(par){
      const osc = ctx.createOscillator(), ganho = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = freq * par[0];
      ganho.gain.setValueAtTime(0, quando);
      ganho.gain.linearRampToValueAtTime(par[1], quando + 0.012);
      ganho.gain.exponentialRampToValueAtTime(0.0001, quando + Math.max(duracao, 1.6));
      osc.connect(ganho).connect(ctx.destination);
      osc.start(quando); osc.stop(quando + Math.max(duracao, 1.6) + 0.1);
    });
  }
  function agendar(){
    while(proximaNota < ctx.currentTime + 0.6){
      const item = MELODIA[indice];
      if(item[0]) tocarNota(NOTAS[item[0]], proximaNota, item[1]*TEMPO);
      
      if(indice % 7 === 0) tocarNota(130.81, proximaNota, 2.4);
      proximaNota += item[1] * TEMPO;
      indice = (indice + 1) % MELODIA.length;
    }
  }
  return {
    get tocando(){ return tocando; },
    ligar: function(){
      
      try{
        if(!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if(ctx.state === "suspended") ctx.resume();
        if(tocando) return;
        tocando = true; indice = 0; proximaNota = ctx.currentTime + 0.08;
        agendar();
        timer = setInterval(agendar, 200);
      }catch(e){ tocando = false; }
    },
    pausar: function(){
      tocando = false;
      clearInterval(timer);
      try{ if(ctx) ctx.suspend(); }catch(e){}
    }
  };
})();

const btnMusica = $("btn-musica");
function refletirMusica(){
  btnMusica.classList.toggle("muda", !Musica.tocando);
}
btnMusica.addEventListener("click", function(){
  if(Musica.tocando) Musica.pausar(); else Musica.ligar();
  refletirMusica();
});


let arvoreAberta = false;
$("estrela-grande").addEventListener("click", function(){
  if(arvoreAberta) return;
  arvoreAberta = true;
  Musica.ligar();       
  refletirMusica();

  const origem = $("estrela-grande").getBoundingClientRect();
  const destino = $("estrela-topo").getBoundingClientRect();

  
  const caindo = document.createElement("div");
  caindo.id = "estrela-caindo";
  caindo.setAttribute("aria-hidden","true");
  caindo.innerHTML = '<svg viewBox="0 0 100 100"><use href="#desenho-estrela"/></svg>';
  caindo.style.left = origem.left + "px";
  caindo.style.top = origem.top + "px";
  caindo.style.width = origem.width + "px";
  caindo.style.height = origem.height + "px";
  document.body.appendChild(caindo);

  const dx = (destino.left + destino.width/2) - (origem.left + origem.width/2);
  const dy = (destino.top + destino.height/2) - (origem.top + origem.height/2);
  const escala = destino.width / origem.width;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duracao = semMovimento ? 60 : 1950;

  
  $("tela-arvore").removeAttribute("inert");
  document.body.classList.add("arvore-aberta");

  
  caindo.animate([
    { transform:"translate(0,0) rotate(0deg) scale(1)", offset:0 },
    { transform:"translate("+(dx*0.3+16)+"px,"+(dy*0.32)+"px) rotate(9deg) scale("+(1-(1-escala)*0.35)+")", offset:0.34 },
    { transform:"translate("+(dx*0.72-13)+"px,"+(dy*0.7)+"px) rotate(-8deg) scale("+(1-(1-escala)*0.72)+")", offset:0.7 },
    { transform:"translate("+dx+"px,"+dy+"px) rotate(0deg) scale("+escala+")", offset:1 }
  ], { duration:duracao, easing:"cubic-bezier(.45,.05,.35,1)", fill:"forwards" });

  
  if(!semMovimento){
    const inicioQueda = performance.now();
    const faiscas = setInterval(function(){
      const t = Math.min(1, (performance.now()-inicioQueda)/duracao);
      const f = document.createElement("span");
      f.className = "faisca";
      f.style.left = (origem.left + origem.width/2 + dx*t + (Math.random()*36-18)) + "px";
      f.style.top = (origem.top + origem.height/2 + dy*t + (Math.random()*22-6)) + "px";
      document.body.appendChild(f);
      f.animate([
        { transform:"translateY(0) scale(1)", opacity:1 },
        { transform:"translateY(34px) scale(.2)", opacity:0 }
      ], { duration:750, easing:"ease-out" }).onfinish = function(){ f.remove(); };
      if(t >= 1) clearInterval(faiscas);
    }, 70);
  }

  
  setTimeout(function(){ caindo.remove(); }, duracao + 60);
  
  setTimeout(function(){ document.body.classList.add("pronta"); }, semMovimento ? 200 : 4400);
});


function ligarCampo(id, ler, gravar){
  const campo = $(id);
  campo.value = ler();
  campo.addEventListener("input", function(){ gravar(campo.value); aplicarTextos(); });
}
function montarPainel(){
  ligarCampo("campo-recebe", function(){return CONFIG.quemRecebe;}, function(v){CONFIG.quemRecebe=v;});
  ligarCampo("campo-envia", function(){return CONFIG.quemEnvia;}, function(v){CONFIG.quemEnvia=v;});
  ligarCampo("campo-data", function(){return CONFIG.dataQueSeConheceram;}, function(v){ if(v) CONFIG.dataQueSeConheceram=v; });
  ligarCampo("campo-frase-contador", function(){return CONFIG.fraseContador;}, function(v){CONFIG.fraseContador=v;});
  ligarCampo("campo-vale-titulo", function(){return CONFIG.valeTitulo;}, function(v){CONFIG.valeTitulo=v;});
  ligarCampo("campo-vale-texto", function(){return CONFIG.valeTexto;}, function(v){CONFIG.valeTexto=v;});
  ligarCampo("campo-vale2-titulo", function(){return CONFIG.vale2Titulo;}, function(v){CONFIG.vale2Titulo=v;});
  ligarCampo("campo-vale2-texto", function(){return CONFIG.vale2Texto;}, function(v){CONFIG.vale2Texto=v;});
  ligarCampo("campo-carta-titulo", function(){return CONFIG.cartaTitulo;}, function(v){CONFIG.cartaTitulo=v;});
  ligarCampo("campo-carta-texto", function(){return CONFIG.cartaTexto;}, function(v){CONFIG.cartaTexto=v;});
  montarListaBolinhas();
}
function montarListaBolinhas(){
  const lista = $("lista-bolinhas");
  lista.innerHTML = "";
  CONFIG.bolinhas.forEach(function(b, i){
    const estilo = ESTILOS_BOLINHA[i % ESTILOS_BOLINHA.length];
    const bloco = document.createElement("div");
    bloco.className = "bloco-bolinha";

    const h = document.createElement("h3");
    h.textContent = "Bolinha " + (i+1);
    bloco.appendChild(h);

    const linhaFoto = document.createElement("p");
    linhaFoto.style.margin = "12px 0 2px";
    const mini = document.createElement("span");
    mini.className = "mini-foto";
    if(b.foto){
      mini.style.backgroundImage = "url(" + b.foto + ")";
      mini.style.backgroundSize = b.zoom || "cover";
      mini.style.backgroundPosition = b.foco || "50% 42%";
    }
    else { mini.style.background = estilo.esfera; mini.textContent = estilo.simbolo; }
    const rotulo = document.createElement("label");
    rotulo.className = "btn-foto";
    rotulo.textContent = b.foto ? "Trocar a foto" : "Colocar uma foto";
    const entrada = document.createElement("input");
    entrada.type = "file"; entrada.accept = "image/*";
    entrada.addEventListener("change", function(){
      if(entrada.files && entrada.files[0]) lerFoto(entrada.files[0], i);
    });
    rotulo.appendChild(entrada);
    linhaFoto.append(mini, rotulo);
    bloco.appendChild(linhaFoto);

    const rotTitulo = document.createElement("label");
    rotTitulo.textContent = "Título da bolinha";
    const campoTitulo = document.createElement("input");
    campoTitulo.type = "text"; campoTitulo.value = b.titulo;
    campoTitulo.addEventListener("input", function(){ b.titulo = campoTitulo.value; desenharBolinhas(); });
    const rotMsg = document.createElement("label");
    rotMsg.textContent = "Mensagem da bolinha";
    const campoMsg = document.createElement("textarea");
    campoMsg.value = b.mensagem;
    campoMsg.addEventListener("input", function(){ b.mensagem = campoMsg.value; });
    bloco.append(rotTitulo, campoTitulo, rotMsg, campoMsg);
    lista.appendChild(bloco);
  });
  $("btn-adicionar").style.display = CONFIG.bolinhas.length >= 9 ? "none" : "";
  $("btn-remover").style.display = CONFIG.bolinhas.length <= 1 ? "none" : "";
}
function lerFoto(arquivo, indice){
  
  const leitor = new FileReader();
  leitor.onload = function(){
    const img = new Image();
    img.onload = function(){
      const escala = Math.min(1, 800 / Math.max(img.width, img.height));
      const tela = document.createElement("canvas");
      tela.width = Math.round(img.width * escala);
      tela.height = Math.round(img.height * escala);
      tela.getContext("2d").drawImage(img, 0, 0, tela.width, tela.height);
      CONFIG.bolinhas[indice].foto = tela.toDataURL("image/jpeg", 0.82);
      CONFIG.bolinhas[indice].foco = "50% 42%";
      CONFIG.bolinhas[indice].zoom = "cover";
      desenharBolinhas();
      montarListaBolinhas();
    };
    img.src = leitor.result;
  };
  leitor.readAsDataURL(arquivo);
}
$("btn-adicionar").addEventListener("click", function(){
  if(CONFIG.bolinhas.length >= 9) return;
  CONFIG.bolinhas.push({ titulo:"Nova lembrança", mensagem:"Escreva aqui a mensagem dessa bolinha.", foto:"", foco:"50% 42%", zoom:"cover" });
  desenharBolinhas(); montarListaBolinhas();
});
$("btn-remover").addEventListener("click", function(){
  if(CONFIG.bolinhas.length <= 1) return;
  CONFIG.bolinhas.pop();
  desenharBolinhas(); montarListaBolinhas();
});
$("btn-fechar-painel").addEventListener("click", function(){
  $("painel").classList.remove("aberto");
});


function fotoComoTexto(caminho){
  
  if(!caminho || caminho.indexOf("data:") === 0) return Promise.resolve(caminho);
  return fetch(caminho).then(function(r){ return r.blob(); }).then(function(blob){
    return new Promise(function(resolver){
      const leitor = new FileReader();
      leitor.onload = function(){ resolver(leitor.result); };
      leitor.onerror = function(){ resolver(caminho); };
      leitor.readAsDataURL(blob);
    });
  }).catch(function(){ return caminho; });
}
$("btn-baixar").addEventListener("click", function(){
  const botao = this;
  botao.textContent = "Preparando seu arquivo...";
  
  const copia = JSON.parse(JSON.stringify(CONFIG));
  Promise.all(copia.bolinhas.map(function(b){
    return fotoComoTexto(b.foto).then(function(texto){ b.foto = texto; });
  })).then(function(){
  
  let html = "<!doctype html>\n" + document.documentElement.outerHTML;
  const configNovo = JSON.stringify(copia, null, 2).replace(/</g, "\\u003c");
  const inicioConfig = html.indexOf("const CONFIG = ");
  const fimConfig = html.indexOf("\n\n(function(){", inicioConfig);
  if (inicioConfig !== -1 && fimConfig !== -1) {
    html = html.slice(0, inicioConfig) + "const CONFIG = " + configNovo + ";" + html.slice(fimConfig);
  }
  const arquivo = new Blob([html], { type:"text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(arquivo);
  link.download = "arvore-de-natal-para-" + (CONFIG.quemRecebe || "voce").toLowerCase().replace(/\s+/g,"-") + ".html";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function(){ URL.revokeObjectURL(link.href); }, 4000);
  botao.textContent = "⬇ Baixar arquivo para enviar";
  });
});


document.body.classList.remove("arvore-aberta");
document.body.classList.remove("pronta");
$("tela-arvore").setAttribute("inert","");
fecharModais();
$("painel").classList.remove("aberto");
aplicarTextos();
desenharBolinhas();
refletirMusica();
})();
