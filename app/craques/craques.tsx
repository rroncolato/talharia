"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

/* ---------- Dados que mudam com frequência ---------- */
const WHATSAPP = "5562985928423";
const WHATSAPP_TEXTO = "(62) 98592-8423";
const PRECO = 20;

type Id = "dragolino" | "tigre" | "periquito";
type Craque = {
  id: Id;
  nome: string;
  torcida: string;
  disponivel: boolean; // false mostra "Em breve" e troca a compra por aviso
  cor: string;
  brilho: string;
  frase: string;
  perto: string;
};

const CRAQUES: Craque[] = [
  {
    id: "dragolino",
    nome: "Mini Dragolino",
    torcida: "Atlético Goianiense",
    disponivel: true,
    cor: "#c3131b",
    brilho: "#ff3b3f",
    frase: "Sorriso de quem já sabe o resultado.",
    perto: "Faixa no peito e asas abertas.",
  },
  {
    id: "tigre",
    nome: "Mini Tigre",
    torcida: "Vila Nova",
    disponivel: true,
    cor: "#e8590c",
    brilho: "#ff8a2b",
    frase: "Cara de clássico, do primeiro ao último minuto.",
    perto: "Listras, juba e olhar fechado.",
  },
  {
    id: "periquito",
    nome: "Mini Periquito",
    torcida: "Goiás",
    disponivel: true,
    cor: "#0b7a3b",
    brilho: "#23c466",
    frase: "Aquecendo na beira do campo.",
    perto: "Penas no alto e bico afiado.",
  },
];

const img = (nome: string) => `/craques/${nome}.webp`;
const zap = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const reais = (v: number) => v.toFixed(2).replace(".", ",");
const cores = (c: Craque) => ({ "--cor": c.cor, "--brilho": c.brilho }) as CSSProperties;
const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Papel picado nas cores do craque, no ponto do toque */
function papelPicado(alvo: HTMLElement, tons: string[]) {
  if (semMovimento()) return;
  const r = alvo.getBoundingClientRect();
  for (let i = 0; i < 22; i++) {
    const p = document.createElement("i");
    p.className = "c-papel";
    p.style.left = `${r.left + r.width / 2}px`;
    p.style.top = `${r.top}px`;
    p.style.background = tons[i % tons.length];
    document.body.appendChild(p);
    const x = (Math.random() - 0.5) * 260;
    const y = -90 - Math.random() * 170;
    p.animate(
      [
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${x * 0.7}px,${y}px) rotate(${x * 2}deg)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${x}px,${y + 330}px) rotate(${x * 5}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.4,1)" },
    ).onfinish = () => p.remove();
  }
}

/* ---------- Painel de LED da beira do campo ---------- */
function Led({ textos }: { textos: string[] }) {
  const fita = [...textos, ...textos, ...textos];
  return (
    <div className="c-led" aria-hidden="true">
      <div>
        {[0, 1].map((n) => (
          <span key={n}>
            {fita.map((t, i) => (
              <b key={i}>{t}</b>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Lupa ---------- */
function Lupa() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState({ x: 64, y: 40 });
  const quadro = useRef<HTMLDivElement>(null);
  const c = CRAQUES[i];
  const limite = (v: number) => Math.max(6, Math.min(94, v));

  const mover = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" && !(e.currentTarget as HTMLElement).hasPointerCapture?.(e.pointerId)) return;
    const r = quadro.current!.getBoundingClientRect();
    setPos({ x: limite(((e.clientX - r.left) / r.width) * 100), y: limite(((e.clientY - r.top) / r.height) * 100) });
  };
  const teclas = (e: KeyboardEvent) => {
    const d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
    if (!d) return;
    e.preventDefault();
    setPos((p) => ({ x: limite(p.x + d[0]), y: limite(p.y + d[1]) }));
  };

  return (
    <section className="c-lupa" style={cores(c)}>
      <div className="c-texto">
        <h2>Chegue mais perto</h2>
        <p>Cada mascote nasce camada por camada, em PLA. Arraste a lupa e veja a textura da impressão 3D.</p>
        <div className="c-abas" role="group" aria-label="Escolha o mascote para ver de perto">
          {CRAQUES.map((k, n) => (
            <button key={k.id} type="button" aria-pressed={n === i} onClick={() => setI(n)} style={cores(k)}>
              {k.nome.replace("Mini ", "")}
            </button>
          ))}
        </div>
        <p className="c-nota">Imagens de divulgação com tratamento artístico. A textura e o tom podem variar na peça física.</p>
      </div>
      <div className="c-quadro" ref={quadro} onPointerMove={mover}>
        <img src={img(`${c.id}-rosto`)} alt={`Rosto do ${c.nome} em detalhe`} width={941} height={1020} loading="lazy" />
        <button
          type="button"
          className="c-lente"
          aria-label="Lupa. Arraste ou use as setas do teclado para mover."
          onKeyDown={teclas}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={mover}
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            backgroundImage: `url(${img(`${c.id}-rosto`)})`,
            backgroundPosition: `${pos.x}% ${pos.y}%`,
          }}
        />
      </div>
    </section>
  );
}

/* ---------- Bola oficial tem cerca de 22 cm. O mascote, 5 cm. Desenho em escala. ---------- */
function Bola() {
  const p = (r: number, g: number) => {
    const a = ((g - 90) * Math.PI) / 180;
    return `${(110 + r * Math.cos(a)).toFixed(1)},${(110 + r * Math.sin(a)).toFixed(1)}`;
  };
  const cinco = [0, 72, 144, 216, 288];
  return (
    <svg className="c-bola" viewBox="0 0 220 220" aria-hidden="true">
      <defs>
        <radialGradient id="bola-luz" cx=".36" cy=".28" r=".85">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#dfe3df" />
          <stop offset="1" stopColor="#7f8a83" />
        </radialGradient>
        <clipPath id="bola-corte"><circle cx="110" cy="110" r="110" /></clipPath>
      </defs>
      <g clipPath="url(#bola-corte)">
        <circle cx="110" cy="110" r="110" fill="url(#bola-luz)" />
        <g fill="#161a18">
          <polygon points={cinco.map((g) => p(34, g)).join(" ")} />
          {cinco.map((g) => (
            <polygon key={g} points={[p(82, g), p(96, g + 17), p(125, g + 13), p(125, g - 13), p(96, g - 17)].join(" ")} />
          ))}
        </g>
        <g stroke="#161a18" strokeWidth="2.4" fill="none">
          {cinco.map((g) => (
            <g key={g}>
              <polyline points={`${p(34, g)} ${p(62, g)}`} />
              <polyline points={`${p(82, g)} ${p(62, g)}`} />
              <polyline points={`${p(96, g + 17)} ${p(80, g + 36)} ${p(96, g + 55)}`} />
              <polyline points={`${p(80, g + 36)} ${p(110, g + 36)}`} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function Craques() {
  const raiz = useRef<HTMLDivElement>(null);
  const [viradas, setViradas] = useState<Partial<Record<Id, boolean>>>({});
  const [qtd, setQtd] = useState<Record<Id, number>>({ dragolino: 0, tigre: 0, periquito: 0 });
  const [ola, setOla] = useState(0);

  /* Um único laço de rolagem grava o avanço de cada cena em --p (0 a 1) */
  useEffect(() => {
    const cenas = [...raiz.current!.querySelectorAll<HTMLElement>("[data-cena]")];
    const barra = raiz.current!.querySelector<HTMLElement>(".c-barra")!;
    const pedido = raiz.current!.querySelector<HTMLElement>("#pedido")!;
    const parado = semMovimento();
    let pedidoDeQuadro = 0;
    const pintar = () => {
      pedidoDeQuadro = 0;
      const h = window.innerHeight;
      if (!parado)
        for (const c of cenas) {
          const r = c.getBoundingClientRect();
          if (r.bottom < -h || r.top > h * 2) continue;
          const curso = r.height - h;
          c.style.setProperty("--p", Math.max(0, Math.min(1, -r.top / curso)).toFixed(4));
        }
      const o = pedido.getBoundingClientRect();
      barra.toggleAttribute("data-on", window.scrollY > h * 0.9 && !(o.top < h * 0.8 && o.bottom > 0));
    };
    const rolar = () => {
      if (!pedidoDeQuadro) pedidoDeQuadro = requestAnimationFrame(pintar);
    };
    pintar();
    window.addEventListener("scroll", rolar, { passive: true });
    window.addEventListener("resize", rolar);
    return () => {
      cancelAnimationFrame(pedidoDeQuadro);
      window.removeEventListener("scroll", rolar);
      window.removeEventListener("resize", rolar);
    };
  }, []);

  const mudar = (c: Craque, d: number, alvo?: HTMLElement) => {
    setQtd((q) => ({ ...q, [c.id]: Math.max(0, Math.min(c.disponivel ? 20 : 1, q[c.id] + d)) }));
    if (d > 0 && alvo) papelPicado(alvo, [c.cor, c.brilho, "#e9b233", "#fff"]);
  };

  const comprados = CRAQUES.filter((c) => c.disponivel && qtd[c.id] > 0);
  const avisos = CRAQUES.filter((c) => !c.disponivel && qtd[c.id] > 0);
  const unidades = comprados.reduce((s, c) => s + qtd[c.id], 0);
  const mensagem = [
    "Olá! Vim pela página Banco dos Craques.",
    comprados.length ? "Quero:\n" + comprados.map((c) => `${qtd[c.id]} x ${c.nome}`).join("\n") : "",
    comprados.length ? `Total das peças: R$ ${reais(unidades * PRECO)}, sem entrega.` : "",
    avisos.length ? `Quero ser avisado quando chegar: ${avisos.map((c) => c.nome).join(", ")}.` : "",
    !comprados.length && !avisos.length ? "Quero saber mais sobre os mini mascotes." : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <div ref={raiz}>
      <main>
        {/* 1. Abertura: a câmera sai do gramado e chega nos craques */}
        <section className="c-abre" data-cena>
          <div className="c-palco">
            <div className="c-foto">
              <img
                src={img("trio")}
                alt="Mini Dragolino, Mini Tigre e Mini Periquito sentados lado a lado em um banco preto, no gramado"
                width={1152}
                height={2048}
                fetchPriority="high"
              />
            </div>
            <div className="c-abre-texto">
              <img className="c-selo" src={img("selo")} alt="Coleção Banco dos Craques" width={720} height={576} />
              <h1>
                <span>Pequenos no tamanho.</span> <span>Gigantes na torcida.</span>
              </h1>
              <div className="c-abre-pe">
                <p>Mini mascotes de futebol com 5 cm, impressos em 3D. A coleção começa com a paixão das torcidas goianas.</p>
                <div className="c-botoes">
                  <a className="c-botao" href="#pedido">Quero o meu</a>
                  <a className="c-botao c-vazado" href="#craques">Conheça os craques</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Led textos={["Três torcidas", "Uma só paixão", "R$ 20,00 a unidade", "Valor de lançamento"]} />

        {/* 2. Entrada em campo: um zoom para cada craque */}
        {CRAQUES.map((c) => (
          <section className="c-cena" data-cena key={c.id} style={cores(c)} aria-label={c.nome}>
            <div className="c-palco">
              <i className="c-luz" />
              <img className="c-corpo" src={img(`${c.id}-corpo`)} alt={`${c.nome} sentado, de corpo inteiro`} width={941} height={900} loading="lazy" />
              <img className="c-rosto" src={img(`${c.id}-rosto`)} alt="" width={941} height={1020} loading="lazy" />
              <div className="c-placa">
                <h2>{c.nome}</h2>
                <div className="c-falas">
                  <p>{c.frase}</p>
                  <p>{c.perto}</p>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* 3. Figurinhas */}
        <section className="c-album" id="craques">
          <div className="c-texto">
            <h2>Escolha seu craque</h2>
            <p>Toque na figurinha para ver as costas do mascote.</p>
          </div>
          <div className="c-figurinhas" tabIndex={0} role="group" aria-label="Figurinhas dos mascotes">
            {CRAQUES.map((c) => (
              <article key={c.id} style={cores(c)}>
                <button
                  type="button"
                  className="c-carta"
                  aria-pressed={!!viradas[c.id]}
                  aria-label={`${c.nome}: virar figurinha`}
                  onClick={() => setViradas((v) => ({ ...v, [c.id]: !v[c.id] }))}
                >
                  <span className="c-gira">
                    <span className="c-face">
                      <span className="c-campo">
                        <img src={img(`${c.id}-frente`)} alt={`${c.nome} de frente`} loading="lazy" />
                        <img className="c-original" src={img("selo-original")} alt="Selo Coleção Original Talharia" width={191} height={194} loading="lazy" />
                      </span>
                      <strong>{c.nome}</strong>
                    </span>
                    <span className="c-face c-verso">
                      <span className="c-campo"><img src={img(`${c.id}-costas`)} alt={`${c.nome} de costas`} loading="lazy" /></span>
                      <strong>De costas</strong>
                    </span>
                  </span>
                </button>
                <dl>
                  <div><dt>Torcida</dt><dd>{c.torcida}</dd></div>
                  <div><dt>Altura</dt><dd>5 cm</dd></div>
                  <div><dt>Material</dt><dd>PLA, impressão 3D</dd></div>
                  <div><dt>{c.disponivel ? "Lançamento" : "Situação"}</dt><dd>{c.disponivel ? `R$ ${reais(PRECO)}` : "Em breve"}</dd></div>
                </dl>
                <button
                  type="button"
                  className="c-botao"
                  onClick={(e) => mudar(c, 1, e.currentTarget)}
                >
                  {c.disponivel ? "Convocar" : "Quero ser avisado"}
                  {qtd[c.id] > 0 && <span className="c-conta">{qtd[c.id]}</span>}
                </button>
              </article>
            ))}
          </div>
          <p className="c-nota c-centro">Figurinhas feitas a partir do modelo 3D dos mascotes.</p>
        </section>

        <Lupa />

        {/* 4. Escala real contra a bola */}
        <section className="c-escala">
          <div className="c-cenario">
            <Bola />
            <div className="c-mini">
              <img src={img("tigre-frente")} alt="Mini Tigre desenhado em escala ao lado de uma bola de futebol" loading="lazy" />
              <span>5 cm</span>
            </div>
          </div>
          <div className="c-texto">
            <h2>Cabe na palma da mão</h2>
            <p>Ao lado de uma bola oficial, que tem cerca de 22 cm, dá para entender o tamanho: são 5 cm de altura.</p>
            <p>Sentado, ele acompanha o jogo da estante, da mesa de trabalho ou da beirada da TV.</p>
          </div>
        </section>

        {/* 5. O banco */}
        <section className="c-banco">
          <div className="c-texto">
            <h2>Três torcidas. Uma só paixão.</h2>
            <p>A primeira formação é goiana: Atlético Goianiense, Vila Nova e Goiás. O próximo passo é levar os gigantes do futebol brasileiro para o banco.</p>
          </div>
          <button type="button" className="c-fila" onClick={() => setOla((n) => n + 1)} aria-label="Fazer a ola com os mascotes">
            <span className="c-tabua" />
            {CRAQUES.map((c, n) => (
              <img key={`${c.id}${ola}`} src={img(`${c.id}-frente`)} alt="" loading="lazy" style={{ animationDelay: `${n * 0.16}s` }} className={ola ? "c-pula" : ""} />
            ))}
            <span className="c-vaga">?</span>
          </button>
          <p className="c-dica">Toque no banco para puxar a ola.</p>
          <a className="c-botao c-vazado" href={zap("Olá! Vim pela página Banco dos Craques. O mascote que eu quero ver no banco é: ")}>
            Sugerir o próximo mascote
          </a>
        </section>

        {/* 6. Placar do pedido */}
        <section className="c-pedido" id="pedido">
          <div className="c-texto">
            <h2>Seu craque está esperando por você</h2>
            <p>Monte sua escalação e envie pelo WhatsApp.</p>
          </div>
          <div className="c-placar">
            <ul>
              {CRAQUES.map((c) => (
                <li key={c.id} style={cores(c)}>
                  <img src={img(`${c.id}-frente`)} alt="" loading="lazy" />
                  <span>
                    <strong>{c.nome}</strong>
                    <small>{c.disponivel ? `R$ ${reais(PRECO)} a unidade` : "Em breve"}</small>
                  </span>
                  {c.disponivel ? (
                    <span className="c-passo">
                      <button type="button" aria-label={`Tirar um ${c.nome}`} disabled={!qtd[c.id]} onClick={() => mudar(c, -1)}>−</button>
                      <output aria-label={`Quantidade de ${c.nome}`}>{qtd[c.id]}</output>
                      <button type="button" aria-label={`Adicionar um ${c.nome}`} onClick={(e) => mudar(c, 1, e.currentTarget)}>+</button>
                    </span>
                  ) : (
                    <button type="button" className="c-avisar" aria-pressed={qtd[c.id] > 0} onClick={(e) => mudar(c, qtd[c.id] ? -1 : 1, e.currentTarget)}>
                      {qtd[c.id] ? "Aviso marcado" : "Me avise"}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className="c-total" aria-live="polite">
              <span>{unidades === 1 ? "1 craque" : `${unidades} craques`}</span>
              <strong key={unidades}><small>R$</small> {reais(unidades * PRECO)}</strong>
            </div>
            <a className="c-botao c-grande" href={zap(mensagem)}>Quero meu mascote</a>
            <p className="c-nota">R$ 20,00 é o valor especial de lançamento, por unidade. O banco não está incluso. Pagamento à vista e entrega em até 7 dias úteis. O valor da entrega é informado no atendimento, antes de fechar o pedido.</p>
          </div>
        </section>

        {/* 7. Dúvidas */}
        <section className="c-duvidas">
          <h2>Perguntas da arquibancada</h2>
          <div>
            <details open><summary>Qual é o tamanho?</summary><p>5 cm de altura, com o mascote sentado.</p></details>
            <details><summary>De que material são feitos?</summary><p>De PLA, em impressão 3D. As linhas finas na superfície fazem parte do processo.</p></details>
            <details><summary>O banco acompanha o mascote?</summary><p>Não. O valor de R$ 20,00 é de cada mascote, e o banco aparece nas fotos como cenário.</p></details>
            <details><summary>Quais mascotes posso pedir?</summary><p>Mini Dragolino, Mini Tigre e Mini Periquito estão em lançamento.</p></details>
            <details><summary>Como faço meu pedido?</summary><p>Escolha os mascotes nesta página e toque em “Quero meu mascote”. O WhatsApp abre com o pedido escrito, e você só precisa enviar.</p></details>
            <details><summary>Como funciona a entrega?</summary><p>A entrega é feita em até 7 dias úteis. O valor é informado no atendimento, antes de você confirmar a compra.</p></details>
            <details><summary>Como é o pagamento?</summary><p>O pagamento é à vista, combinado pelo WhatsApp.</p></details>
          </div>
        </section>
      </main>

      <footer className="c-rodape">
        <img src="/craques/talharia-horizontal-branco.svg" alt="Talharia 3D Studio" width={180} height={48} />
        <p>
          Feito em Goiânia. WhatsApp <a href={zap("Olá! Vim pela página Banco dos Craques.")}>{WHATSAPP_TEXTO}</a> e Instagram{" "}
          <a href="https://www.instagram.com/talhariaoficial">@talhariaoficial</a>.
        </p>
        <p>Coleção independente, criada pela Talharia. Não é produto oficial dos clubes citados. Esta página não guarda dados pessoais: o pedido segue direto para o WhatsApp.</p>
      </footer>

      <div className="c-barra">
        <span><strong>R$ 20,00</strong> a unidade</span>
        <a className="c-botao" href="#pedido">Quero o meu{unidades > 0 && <span className="c-conta">{unidades}</span>}</a>
      </div>
    </div>
  );
}
