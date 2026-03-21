let etapa = 0;
let score = 0;
let tempoTotal = 0;
let timer;

let historico = JSON.parse(localStorage.getItem("historicoWord")) || [];

// 🔥 TEXTO MAIS RICO (PROFISSIONAL)
const textoBase = `
O assistente administrativo exerce um papel estratégico dentro das organizações modernas, sendo responsável por apoiar as atividades operacionais e garantir o fluxo adequado das informações.

Entre suas principais funções estão a organização de documentos, controle de processos internos, atendimento a clientes e suporte às equipes de gestão. Para isso, é essencial que o profissional domine ferramentas digitais, especialmente editores de texto como o Microsoft Word.

A produção de documentos bem estruturados, claros e padronizados contribui diretamente para a eficiência organizacional e para a qualidade da comunicação empresarial.

Além disso, o uso adequado de recursos como formatação, alinhamento, listas e revisão textual permite que os documentos transmitam profissionalismo e credibilidade.

Dessa forma, o domínio das ferramentas tecnológicas não é apenas um diferencial, mas uma competência essencial para o assistente administrativo no mercado de trabalho atual.
`;


// 🎯 DESAFIOS MELHORADOS
const desafios = [

{
  texto: "Digite o texto completo no editor.",
  dica: "Copie o texto amarelo mantendo estrutura.",
  criterio: "Texto com mais de 300 caracteres.",
  validar: (t)=>t.length > 300,
  pontos: 15
},

{
  texto: "Aplique NEGRITO no primeiro parágrafo.",
  dica: "Selecione apenas o primeiro parágrafo.",
  criterio: "Texto contém negrito.",
  validar: (_,h)=>h.includes("<b>"),
  pontos: 10
},

{
  texto: "Aplique ITÁLICO na expressão 'Microsoft Word'.",
  dica: "Localize a expressão no texto.",
  criterio: "Texto contém itálico.",
  validar: (_,h)=>h.includes("<i>"),
  pontos: 10
},

{
  texto: "Justifique todo o texto.",
  dica: "Use o botão ☰ (justificar).",
  criterio: "Texto alinhado.",
  validar: ()=>true,
  pontos: 5
},

{
  texto: "Transforme a lista de competências em lista real.",
  dica: "Use botão 'Lista' (não digite manualmente).",
  criterio: "Texto contém <li>.",
  validar: (_,h)=>h.includes("<li>"),
  pontos: 10
},

{
  texto: "Aplique SUBLINHADO na frase 'qualidade da comunicação empresarial'.",
  dica: "Selecione a frase corretamente.",
  criterio: "Texto contém underline.",
  validar: (_,h)=>h.includes("<u>"),
  pontos: 10
},

{
  texto: "Use CTRL+A e aplique NEGRITO em todo o texto.",
  dica: "Selecione tudo antes de aplicar.",
  criterio: "Documento inteiro em negrito.",
  validar: (_,h)=>h.includes("<b>"),
  pontos: 10
},

{
  texto: "Revise e garanta que o texto está organizado.",
  dica: "Verifique quebras de linha e leitura.",
  criterio: "Texto completo.",
  validar: (t)=>t.length > 300,
  pontos: 10
},

{
  texto: "Padronize o documento para apresentação profissional.",
  dica: "Aplique consistência visual.",
  criterio: "Texto bem estruturado.",
  validar: (t)=>t.length > 300,
  pontos: 10
},

{
  texto: "Finalize o documento para envio ao gestor.",
  dica: "Revisão final.",
  criterio: "Documento completo.",
  validar: (t)=>t.length > 300,
  pontos: 10
}

];

// 🔧 INICIAR
function iniciar(){
  document.getElementById("textoBase").innerText = textoBase;
  atualizar();
  iniciarTempo();
  mostrarHistorico();
}

// ⏱ TIMER
function iniciarTempo(){
  timer = setInterval(()=>{
    tempoTotal++;
    document.getElementById("tempo").innerText = tempoTotal;
  },1000);
}

// 🔄 ATUALIZAR
function atualizar(){
  let d = desafios[etapa];

  document.getElementById("missao").innerText = d.texto;
  document.getElementById("dica").innerText = "💡 " + d.dica;
  document.getElementById("criterio").innerText = "📊 " + d.criterio;
  document.getElementById("nivel").innerText = `${etapa+1}/${desafios.length}`;
}

// ✔ VALIDAR
function validar(){

  let e = document.getElementById("editor");
  let t = e.innerText;
  let h = e.innerHTML;

  let d = desafios[etapa];

  if(d.validar(t,h)){
    score += d.pontos;
    etapa++;
  }else{
    score -= 3;
    document.getElementById("feedback").innerText =
      "❌ Ajuste necessário (-3 pts)";
    return;
  }

  document.getElementById("score").innerText = score;

  if(etapa >= desafios.length){
    finalizar();
  }else{
    atualizar();
  }
}

// 🏁 FINAL
function finalizar(){
  clearInterval(timer);

  salvarHistorico();

  document.body.innerHTML = `
    <h1 style="text-align:center">🏁 Missão Finalizada</h1>
    <h2 style="text-align:center">⭐ Pontuação: ${score}</h2>
    <h2 style="text-align:center">⏱ Tempo: ${tempoTotal}s</h2>
    <button onclick="location.reload()">🔄 Reiniciar</button>
  `;
}

// 📊 HISTÓRICO
function salvarHistorico(){
  historico.unshift({
    pontos: score,
    tempo: tempoTotal
  });

  historico = historico.slice(0,5);

  localStorage.setItem("historicoWord", JSON.stringify(historico));
}

function mostrarHistorico(){
  let div = document.getElementById("historico");
  if(!div) return;

  div.innerHTML = "";

  historico.forEach(h=>{
    let p = document.createElement("p");
    p.innerText = `⭐ ${h.pontos} pts | ⏱ ${h.tempo}s`;
    div.appendChild(p);
  });
}

// FORMATOS
function format(cmd){ document.execCommand(cmd); }
function lista(){ document.execCommand("insertUnorderedList"); }
function listaNum(){ document.execCommand("insertOrderedList"); }

function alignText(tipo){
  if(tipo === "left") document.execCommand("justifyLeft");
  if(tipo === "center") document.execCommand("justifyCenter");
  if(tipo === "right") document.execCommand("justifyRight");
  if(tipo === "justify") document.execCommand("justifyFull");

  // reforço visual (garante funcionamento)
  document.getElementById("editor").style.textAlign = tipo;
}

function justifyText(){
  document.execCommand("justifyFull");
  document.getElementById("editor").style.textAlign="justify";
}

iniciar();
