# GM Figures — site animado

React 18 + TypeScript + Vite + Tailwind CSS 3, com uma cena WebGL (three.js)
guiada pela rolagem.

## A cena da impressora

A primeira seção tem 420vh de altura com um bloco `sticky` dentro. Conforme
você rola, a posição da seção vira um progresso de 0 a 1 que controla tudo:

| Progresso | O que acontece |
| --- | --- |
| 0 → 0.10 | plano aberto da máquina; o cabeçote desce até a mesa |
| 0.08 → 0.80 | a peça sobe camada por camada; o material recém-extrudado sai laranja e esfria |
| 0.80 → 1 | a máquina some, a câmera afasta e a luminária acende |

A peça é gerada em código, não é um modelo importado. `src/print/vase.ts`
fatia uma luminária espiral em 140 camadas, e cada camada numa volta de gotas
de material — igual ao "modo vaso" de uma impressora de verdade, que extruda um
cordão contínuo subindo em espiral. Todas as gotas vivem num único
`InstancedMesh`; imprimir é só aumentar o `count`, e o bico fica sempre em cima
da última gota depositada.

Para mudar o formato da peça, edite `PROFILE` (o perfil do vaso), `LOBES`,
`LOBE_DEPTH` e `TWIST_TURNS` em `src/print/vase.ts`.

### Inspecionar uma fase

Em desenvolvimento, `?p=` trava o progresso e desliga a suavização:

```
http://localhost:5173/?p=0.45
```

## Rodar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

A saída fica em `app/dist/` (com `base: './'`, funciona em qualquer pasta).
O site antigo, na raiz do repositório, continua intacto.

## Publicar no lugar do site atual

`gmstudio3d.com.br` é servido pelo GitHub Pages a partir da raiz do
repositório. Para trocar, copie o conteúdo de `app/dist/` para a raiz
(mantendo o `CNAME`) e faça o commit.

## Onde mexer

- `src/site.ts` — WhatsApp, Instagram e os links do menu.
- `src/print/vase.ts` — o formato da peça impressa.
- `src/components/PrintStage.tsx` — cena 3D, câmera, luzes e os textos do topo.
- `src/components/Sections.tsx` — serviços, peças, processo, contato e rodapé.
- `src/components/Navbar.tsx` — barra fixa e menu em tela cheia.

## Observações

- Sem fotos: todo o visual é gerado em tempo real. As fotos antigas continuam
  em `assets/images/` na raiz do repositório, fora deste projeto.
- A paleta e as fontes vêm do site antigo: verde-limão `#b8f75a`, brilhos roxo
  e ciano no fundo, Sora nos títulos e Space Grotesk no texto.
- O canvas é transparente de propósito, para os brilhos do `body` aparecerem
  atrás da cena 3D.
- `three` sai num chunk separado (~120 kB gzip). É o custo da cena 3D.
- `prefers-reduced-motion` desliga as animações ociosas; a rolagem continua
  controlando a impressão.
- O CSS usa `overflow-x: clip` em vez de `hidden` porque `hidden` no
  `html`/`body` quebra o `position: sticky` da seção da impressora.
