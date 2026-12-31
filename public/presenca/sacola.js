/* Sacola da Talharia: usada pela loja e pela página da Coleção Presença */
const Loja = (() => {
const BASE = document.currentScript.src.replace(/sacola\.js.*$/, "");
/* ═══ EDITE AQUI: preços, peças e WhatsApp ═══
   Os preços também aparecem escritos em index.html e presenca/index.html. */
const WHATSAPP = "5562985928423";
const PRESENCA = 16;
const VIVA = 45;
/* calendário: R$ 90 na oferta de lançamento, até 10/01/2027; R$ 110 a partir de 11/01, sozinho */
const OFERTA = Date.now() < Date.parse("2027-01-11T00:00:00-03:00");
const CALENDARIO = OFERTA ? 90 : 110;
const MINIS = [
  {id:"jesus", nome:"Jesus", texto:"Uma presença serena para acompanhar o seu dia.", alt:"Miniatura de Jesus sentado em um banquinho de madeira"},
  {id:"maria", nome:"Maria", texto:"Mãos em oração, perto de quem trabalha e de quem descansa.", alt:"Miniatura de Maria sentada em um banquinho de madeira"},
  {id:"jose",  nome:"José",  texto:"O silêncio de quem cuida da casa.", alt:"Miniatura de José sentado em um banquinho de madeira"},
  {id:"sao-bento", nome:"São Bento", ex:1, texto:"Com a cruz e o báculo.", alt:"Miniatura de São Bento sentado em um banquinho de madeira"}
];
/* Os três da Sagrada Família: é o que o botão "Levar os três" coloca na sacola */
const TRIO = ["p-jesus","p-maria","p-jose"];
/* Ainda sem venda. Com "foto", vira cartão com imagem ("largo" ocupa a linha inteira).
   Quando a peça ficar pronta: salvar a foto em imagens/presenca-ID.webp,
   criar a linha dela em MINIS e apagar daqui. */
const PROXIMAS = [
  {nome:"Nossa Senhora Aparecida", texto:"Com o manto azul e a coroa.", foto:"proxima-nossa-senhora-aparecida", w:481, h:900},
  {nome:"Nossa Senhora de Fátima", texto:"Coroada, com o terço nas mãos.", foto:"proxima-nossa-senhora-de-fatima", w:485, h:900},
  {nome:"São Francisco de Assis", texto:"Com um passarinho na palma da mão.", foto:"proxima-sao-francisco-de-assis", w:391, h:900},
  {nome:"Santa Rita de Cássia", texto:"Com a cruz e a rosa.", foto:"proxima-santa-rita-de-cassia", w:495, h:900},
  {nome:"São Jorge", texto:"O santo guerreiro e o dragão.", foto:"proxima-sao-jorge", w:680, h:898},
  {nome:"São Carlo Acutis", texto:"O jovem que levou a fé para a internet.", foto:"proxima-sao-carlo-acutis", w:349, h:900},
  {nome:"Santa Cecília", ex:1, texto:"Padroeira dos músicos.", foto:"proxima-cecilia", w:900, h:900},
  {nome:"Sagrada Família em peça única", texto:"José, Maria e o Menino Jesus no colo.", foto:"proxima-sagrada-familia", w:680, h:750},
  {nome:"Os quatro Evangelistas", ex:1, texto:"Mateus, Marcos, Lucas e João, cada um com o seu símbolo.", foto:"proxima-evangelistas", w:1400, h:729, largo:true},
  {nome:"Nossa Senhora de Guadalupe"},
  {nome:"Padre Pio", ex:1, texto:"Com o hábito e a estola.", foto:"proxima-padre-pio", w:900, h:1125},
  {nome:"Divino Pai Eterno", ex:1, texto:"O Pai, o Filho e o Espírito Santo com Maria.", foto:"proxima-divino-pai-eterno", w:900, h:1125}
];
const VERSOES = [
  ["bronzebranco","Clássica","linear-gradient(#fff 58%,#A8622B 58%)"],["amarelo","Tribos, amarelo","#EBCF16"],["laranja","Tribos, laranja","#E8641A"],
  ["vermelho","Tribos, vermelho","#C62828"],["rosa","Tribos, rosa","#E86D9A"],["verde","Tribos, verde","#1E8449"],["azul","Tribos, azul","#2A62C4"],
  ["marrom","Tribos, marrom","#6B4429"],["cinza","Tribos, cinza","#8A8D8F"],["preto","Tribos, preto","#242424"]
];

const $ = id => document.getElementById(id);
const brl = v => "R$ " + v.toFixed(2).replace(".", ",");
const PROD = {};
MINIS.forEach(m => PROD["p-"+m.id] = {nome:"Presença | "+m.nome, preco:PRESENCA, foto:`${BASE}imagens/presenca-${m.id}.webp`});
VERSOES.forEach(([s,n]) => PROD["v-"+s] = {nome:"Viva Intensamente, "+n, preco:VIVA, foto:`${BASE}imagens/viva-${s}-1.webp`});

PROD["c-calendario"] = {nome:"Calendário Meus dias com Jesus", preco:CALENDARIO, foto:"/home/img/calendario-angulo.webp"};

/* sacola: guardada só no aparelho de quem visita */
let sacola = {};
try {
  const s = JSON.parse(localStorage.getItem("talharia-sacola")) || {};
  for (const k in s) if (PROD[k] && Number.isInteger(s[k]) && s[k] > 0) sacola[k] = Math.min(s[k], 999);
} catch (e) {}

function desenhar(){
  const ks = Object.keys(sacola);
  $("conta").textContent = ks.reduce((t,k) => t + sacola[k], 0);
  $("itens").innerHTML = ks.length ? ks.map(k => {
    const p = PROD[k];
    return `<div class="item"><img src="${p.foto}" alt=""><div><b>${p.nome}</b>
      <div class="qtd"><button type="button" data-k="${k}" data-d="-1" aria-label="Tirar um: ${p.nome}">−</button><span>${sacola[k]}</span><button type="button" data-k="${k}" data-d="1" aria-label="Mais um: ${p.nome}">+</button></div></div>
      <span>${brl(p.preco*sacola[k])}</span></div>`;
  }).join("") : `<p style="padding:32px 0">Sua sacola está vazia.</p>`;
  $("dados").hidden = $("g-pe").hidden = !ks.length;
  $("total").textContent = brl(ks.reduce((t,k) => t + sacola[k]*PROD[k].preco, 0));
  try { localStorage.setItem("talharia-sacola", JSON.stringify(sacola)); } catch (e) {}
}
function por(ids){
  ids.forEach(k => sacola[k] = Math.min((sacola[k]||0) + 1, 999));
  desenhar(); aviso(); if (!$("gaveta").open) $("gaveta").showModal();
}
function aviso(erro){
  $("aviso").textContent = erro || "Entrega e pagamento são combinados pelo WhatsApp.";
  $("aviso").className = erro ? "erro" : "";
}
const zap = t => {
  const u = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t);
  if (!window.open(u, "_blank")) location.href = u;
};

document.body.insertAdjacentHTML("beforeend", `<dialog id="gaveta" aria-labelledby="g-tit">
  <div class="gav">
    <header><h3 id="g-tit">Sua sacola</h3><button id="fechar" type="button">Fechar</button></header>
    <div class="corpo">
      <div id="itens"></div>
      <form id="dados" hidden>
        <label for="c-nome">Seu nome<input id="c-nome" name="nome" autocomplete="name"></label>
        <label for="c-ent">Entrega
          <select id="c-ent" name="ent"><option value="gyn">Estou em Goiânia ou região</option><option value="env">Enviar para outra cidade</option></select></label>
        <label for="c-cep" id="l-cep" hidden>CEP<input id="c-cep" name="cep" inputmode="numeric" autocomplete="postal-code" maxlength="9" placeholder="00000-000"></label>
      </form>
    </div>
    <footer id="g-pe" hidden>
      <div class="tot"><span>Total das peças</span><span class="preco" id="total"></span></div>
      <button class="btn wide" id="enviar" type="button">Enviar pedido no WhatsApp</button>
      <p id="aviso" role="status">Entrega e pagamento são combinados pelo WhatsApp.</p>
    </footer>
  </div>
</dialog>`);

$("abrir").onclick = () => { aviso(); $("gaveta").showModal(); };
$("fechar").onclick = () => $("gaveta").close();
$("gaveta").onclick = e => { if (e.target === $("gaveta")) $("gaveta").close(); };
$("itens").onclick = e => {
  const b = e.target.closest("[data-k]"); if (!b) return;
  const {k,d} = b.dataset;
  sacola[k] = Math.min(sacola[k] + +d, 999);
  if (sacola[k] < 1) delete sacola[k];
  desenhar();
  (document.querySelector(`[data-k="${k}"][data-d="${d}"]`) || $("fechar")).focus();
};
$("c-ent").onchange = () => $("l-cep").hidden = $("c-ent").value !== "env";
$("dados").onsubmit = e => { e.preventDefault(); $("enviar").click(); };
$("enviar").onclick = () => {
  const nome = $("c-nome").value.trim(), envio = $("c-ent").value === "env", cep = $("c-cep").value.replace(/\D/g, "");
  if (!nome) { aviso("Escreva seu nome para enviar o pedido."); return $("c-nome").focus(); }
  if (envio && cep.length !== 8) { aviso("Informe o CEP com 8 números."); return $("c-cep").focus(); }
  aviso();
  const ks = Object.keys(sacola);
  zap("Olá! Vim pelo catálogo da Talharia e quero fazer um pedido.\n\n"
    + ks.map(k => `${sacola[k]}x ${PROD[k].nome}: ${brl(PROD[k].preco*sacola[k])}`).join("\n")
    + `\n\nTotal das peças: ${$("total").textContent}\nNome: ${nome}\nEntrega: ${envio ? "enviar para o CEP " + cep : "Goiânia ou região"}`);
};
desenhar();
return {OFERTA, CALENDARIO, PROD, MINIS, TRIO, PROXIMAS, VERSOES, PRESENCA, brl, por, zap};
})();
