import Reveal from './Reveal'
import { INSTAGRAM, WHATSAPP, whatsappLink } from '../site'

const SERVICES = [
  {
    title: 'Modelagem 3D',
    body: 'Foto, desenho ou só a ideia na cabeça. A gente modela e valida antes de imprimir.',
  },
  {
    title: 'Impressão sob medida',
    body: 'Tamanho, material e resistência escolhidos para o uso real da peça.',
  },
  {
    title: 'Pintura e acabamento',
    body: 'Lixamento, pintura e montagem. Sai da bancada pronta para usar.',
  },
]

/**
 * Cada categoria abre o WhatsApp com o pedido ja escrito. Nao ha galeria: o
 * catalogo do site antigo esta vazio, e galeria vazia e pior que nenhuma.
 */
const CATEGORIES = [
  { label: 'Action figures', ask: 'uma action figure' },
  { label: 'Modelos articulados', ask: 'um modelo articulado' },
  { label: 'Chaveiros', ask: 'chaveiros' },
  { label: 'Luminárias', ask: 'uma luminária' },
  { label: 'Vasos e decoração', ask: 'vasos e peças de decoração' },
  { label: 'Organizadores', ask: 'organizadores' },
]

const STEPS = [
  {
    n: '01',
    title: 'Manda a ideia',
    body: 'Chama no WhatsApp ou no Instagram com a foto, o arquivo ou a descrição.',
  },
  {
    n: '02',
    title: 'A gente orienta',
    body: 'Indicamos tamanho, material e acabamento, com preço e prazo fechados.',
  },
  {
    n: '03',
    title: 'Imprime e entrega',
    body: 'Aprovou, entra na fila de produção. Enviamos para todo o Brasil.',
  },
]

const PROOFS = ['Prazo de 2 a 15 dias', 'STL, OBJ ou modelagem do zero', 'Envio para todo o Brasil']

export default function Sections() {
  return (
    <div className="relative z-[2]">
      {/* faixa de garantias */}
      <section className="border-y border-white/10 bg-ink/60 backdrop-blur-sm">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {PROOFS.map((p) => (
            <span key={p} className="flex items-center gap-2 text-sm text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-lime shadow-[0_0_10px_#b8f75a]" />
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* o que a gente faz */}
      <section id="servicos" className="relative">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal>
            <span className="tag">O que a gente faz</span>
            <h2 className="mt-6 font-display font-extrabold tracking-tight text-white text-4xl md:text-6xl leading-[1.02] max-w-3xl">
              Três etapas entre a sua ideia e a{' '}
              <span className="text-gradient">peça na mão.</span>
            </h2>
          </Reveal>

          <div className="mt-14 md:mt-20 grid gap-5 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <article className="panel h-full p-7 md:p-8">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-lime/10 border border-lime/35 text-lime text-xs font-bold tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display font-bold tracking-tight text-white text-xl mt-5 mb-3">
                    {s.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* o que da pra imprimir */}
      <section id="pecas" className="relative border-t border-white/10">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal>
            <span className="tag">O que dá para imprimir</span>
          </Reveal>

          <ul className="mt-10">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.label} delay={i * 70}>
                <li className="group border-b border-white/10">
                  <a
                    href={whatsappLink(
                      `Oi! Vim pelo site e queria um orçamento de ${c.ask}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pedir orçamento de ${c.label} no WhatsApp`}
                    className="flex items-center gap-5 md:gap-8 py-5 md:py-7"
                  >
                    <span className="text-xs tabular-nums text-lime/70 w-8 shrink-0 font-bold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-extrabold tracking-tight text-white text-2xl md:text-4xl leading-none transition-all duration-500 ease-entrance group-hover:text-lime group-hover:translate-x-3">
                      {c.label}
                    </span>
                    <span className="ml-auto flex items-center gap-2 shrink-0 text-xs md:text-sm font-bold text-lime/55 transition-all duration-500 ease-entrance group-hover:text-lime group-hover:translate-x-1">
                      <span className="hidden sm:inline">Pedir orçamento</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <p className="mt-10 text-slate-400 text-sm md:text-base max-w-md">
              Clique numa categoria e o WhatsApp já abre com o pedido escrito. Não achou o que
              queria? A maior parte dos pedidos é peça única, feita do zero.
            </p>
          </Reveal>
        </div>
      </section>

      {/* como funciona */}
      <section id="processo" className="relative border-t border-white/10">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal>
            <span className="tag">Como funciona</span>
            <h2 className="mt-6 font-display font-extrabold tracking-tight text-white text-4xl md:text-6xl leading-[1.02] max-w-3xl">
              Sem burocracia, <span className="text-gradient">sem enrolação.</span>
            </h2>
          </Reveal>

          <div className="mt-14 md:mt-20 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 140}>
                <article className="panel h-full p-7 md:p-8">
                  <span className="font-display text-5xl md:text-6xl font-extrabold text-gradient leading-none">
                    {s.n}
                  </span>
                  <h3 className="font-display font-bold tracking-tight text-white text-xl mt-5 mb-3">
                    {s.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* contato */}
      <section id="contato" className="relative border-t border-white/10">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal>
            <div className="panel relative overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center">
              {/* brilho da marca dentro do bloco */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(184,247,90,0.22), rgba(143,87,255,0.16) 55%, transparent 72%)',
                }}
              />
              <div className="relative">
                <h2 className="font-display font-extrabold tracking-tight text-white text-4xl sm:text-5xl md:text-6xl leading-[1.02] max-w-3xl mx-auto">
                  Sua peça pode entrar na fila{' '}
                  <span className="text-gradient">hoje mesmo.</span>
                </h2>
                <p className="mt-6 text-slate-300 text-base md:text-lg max-w-md mx-auto">
                  Orçamento sem compromisso, direto no WhatsApp.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-lime">
                    Pedir orçamento
                  </a>
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    Ver no Instagram
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="max-w-bar mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-xs">
          <p>
            <span className="font-display font-extrabold text-lime">GM Figures</span> — impressão 3D
            personalizada no Brasil
          </p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
