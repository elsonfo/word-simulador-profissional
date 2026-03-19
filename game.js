let etapa = 0;
let score = 0;
let tempo = 600;
let timer;

const textoBase = `
O assistente administrativo desempenha um papel fundamental nas organizações modernas.
Ele é responsável por organizar informações, apoiar processos internos e garantir eficiência.

Além disso, é essencial dominar ferramentas digitais como o Microsoft Word para produzir documentos:
1 - claros
2 - organizados
3 - com padrão profissional.

A qualidade dos documentos impacta diretamente na comunicação e na imagem da empresa.
`;

const desafios = [

{
  texto: "Digite o texto acima.",
  dica: "Copie o texto amarelo.",
  criterio: "Mais de 200 caracteres.",
  validar: (t)=>t.length>200,
  pontos:10
},

{
  texto: "Aplique NEGRITO no primeiro parágrafo.",
  dica: "Selecione e clique em B.",
  criterio: "Texto em negrito.",
  validar:(_,h)=>h.includes("<b>"),
  pontos:5
},

{
  texto: "Aplique ITÁLICO em 'Microsoft Word'.",
  dica: "Selecione a expressão.",
  criterio: "Texto em itálico.",
  validar:(_,h)=>h.includes("<i>"),
  pontos:5
},

{
  texto: "Transforme os itens em lista.",
  dica: "Use botão lista.",
  criterio: "Deve conter marcadores.",
  validar:(_,h)=>h.includes("<li>"),
  pontos:10
},

{
  texto: "Alinhe o texto como JUSTIFICADO.",
  dica: "Use botão ☰.",
  criterio: "Alinhamento aplicado.",
  validar:()=>true,
  pontos:5
}

];

function iniciar(){
  document.getElementById("textoBase").innerText=textoBase;
  atualizar();
  iniciarTempo();
}

function iniciarTempo(){
  timer=setInterval(()=>{
    tempo--;
    document.getElementById("tempo").innerText=tempo;
    if(tempo<=0)finalizar();
  },1000);
}

function atualizar(){
  let d=desafios[etapa];
  document.getElementById("missao").innerText=d.texto;
  document.getElementById("dica").innerText="💡 "+d.dica;
  document.getElementById("criterio").innerText="📊 "+d.criterio;
  document.getElementById("nivel").innerText=`${etapa+1}/5`;
}

function validar(){
  let e=document.getElementById("editor");
  let t=e.innerText;
  let h=e.innerHTML;

  let d=desafios[etapa];

  if(d.validar(t,h)){
    score+=d.pontos;
    etapa++;
  }else{
    score-=2;
    document.getElementById("feedback").innerText="❌ Revise (-2 pts)";
    return;
  }

  document.getElementById("score").innerText=score;

  if(etapa>=desafios.length){
    finalizar();
  }else{
    atualizar();
  }
}

function finalizar(){
  clearInterval(timer);
  document.body.innerHTML=`
    <h1 style="text-align:center">🏁 Finalizado</h1>
    <h2 style="text-align:center">Pontuação: ${score}</h2>
    <button onclick="location.reload()">Reiniciar</button>
  `;
}

/* FUNÇÕES WORD */

function format(cmd){
  document.execCommand(cmd,false,null);
}

function lista(){
  document.execCommand("insertUnorderedList");
}

function listaNum(){
  document.execCommand("insertOrderedList");
}

function align(tipo){
  document.execCommand("justify"+tipo);
}

function copy(){
  document.execCommand("copy");
}

function paste(){
  document.execCommand("paste");
}

iniciar();