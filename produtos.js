/* =========================================================
   CATÁLOGO GM FIGURES
   Para mudar um produto, edite só este arquivo.

   preco:      coloque o valor em reais, ex.: preco: 149.90
               deixe  preco: null  para mostrar "Sob consulta"
   categoria:  "one-piece", "anime" ou "decoracao"
   foto:       arquivo dentro da pasta img/
   Para tirar um produto do site, apague a linha dele.
   Para adicionar, copie uma linha, troque os dados e
   coloque a foto nova na pasta img/.
   ========================================================= */

const WHATSAPP = "5581993408356";
const INSTAGRAM = "https://www.instagram.com/gm_studio.3d";

const PRODUTOS = [
  { nome: "Monkey D. Luffy – Nika Selvagem", preco: null, categoria: "one-piece", foto: "img/01-monkey-d-luffy-nika-selvagem.jpg" },
  { nome: "Trafalgar Law – Mão do Cirurgião da Morte", preco: null, categoria: "one-piece", foto: "img/02-trafalgar-law-mao-do-cirurgiao-da-morte.jpg" },
  { nome: "Kuzan Aokiji – O Faisão Azul", preco: null, categoria: "one-piece", foto: "img/03-kuzan-aokiji-o-faisao-azul.jpg" },
  { nome: "Monkey D. Luffy – Gear 3", preco: null, categoria: "one-piece", foto: "img/04-monkey-d-luffy-gear-3.jpg" },
  { nome: "Rob Lucci – O Predador Desperto", preco: null, categoria: "one-piece", foto: "img/05-rob-lucci-o-predador-desperto.jpg" },
  { nome: "Monsieur Pappag – A Estrela do Mar Estilosa", preco: null, categoria: "one-piece", foto: "img/06-monsieur-pappag-a-estrela-do-mar-estilosa.jpg" },
  { nome: "Portgas D. Ace – Punho de Fogo", preco: null, categoria: "one-piece", foto: "img/07-portgas-d-ace-punho-de-fogo.jpg" },
  { nome: "Monkey D. Luffy - Postura Icônica da Gear 2", preco: null, categoria: "one-piece", foto: "img/08-monkey-d-luffy-postura-iconica-da-gear-2.jpg" },
  { nome: "Luffy Pesadelo – O Poder das 100 Sombras", preco: null, categoria: "one-piece", foto: "img/09-luffy-pesadelo-o-poder-das-100-sombras.jpg" },
  { nome: "Sogeking – O Rei dos Atiradores", preco: null, categoria: "one-piece", foto: "img/10-sogeking-o-rei-dos-atiradores.jpg" },
  { nome: "Monkey D. Luffy – Aura do Conquistador", preco: null, categoria: "one-piece", foto: "img/11-monkey-d-luffy-aura-do-conquistador.jpg" },
  { nome: "Roronoa Zoro – O Rei Demônio", preco: null, categoria: "one-piece", foto: "img/12-roronoa-zoro-o-rei-demonio.jpg" },
  { nome: "Soldado Trovão - Kyros", preco: null, categoria: "one-piece", foto: "img/13-soldado-trovao-kyros.jpg" },
  { nome: "Zeus – Nuvem da Nami", preco: null, categoria: "one-piece", foto: "img/14-zeus-nuvem-da-nami.jpg" },
  { nome: "Tony Tony Chopper – Ponto Chifre", preco: null, categoria: "one-piece", foto: "img/15-tony-tony-chopper-ponto-chifre.jpg" },
  { nome: "Tigela Giratória Lazy Susan – 2 Níveis", preco: null, categoria: "decoracao", foto: "img/16-snu-tigela-lazy-susan-de-2-niveis-fuzzy-sem-suportes.jpg" },
  { nome: "Bartholomew Kuma – O Tirano", preco: null, categoria: "one-piece", foto: "img/17-bartholomew-kuma-o-tirano.jpg" },
  { nome: "Shanks o Ruivo", preco: null, categoria: "one-piece", foto: "img/18-shanks-o-ruivo.jpg" },
  { nome: "Luffy Falso – O \"Verdadeiro\" Capitão do Chapéu de Palha", preco: null, categoria: "one-piece", foto: "img/19-luffy-falso-o-verdadeiro-capitao-do-chapeu-de-palha.jpg" },
  { nome: "Yuichiro Hanma – O Pai do Ogro", preco: null, categoria: "anime", foto: "img/20-yuichiro-hanma-o-pai-do-ogro.jpg" },
  { nome: "Suporte de Mesa com Tela – Controle de Mídia", preco: null, categoria: "decoracao", foto: "img/21-desktopstand-esp32-c6-touch-lcd-1-9-mediaremote.jpg" },
  { nome: "Gaimon da Floresta", preco: null, categoria: "one-piece", foto: "img/22-gaimon-da-floresta.jpg" },
  { nome: "Brushbuddy – Witch Hat Atelier", preco: null, categoria: "anime", foto: "img/23-brushbuddy-witch-hat-atelier.jpg" },
  { nome: "Macaco Articulado – Articulado por Esferas, Várias Peças", preco: null, categoria: "decoracao", foto: "img/24-macaco-articulado-articulado-por-esferas-varias-pecas.jpg" },
  { nome: "Bamboo Vergo – Haki de Corpo Completo", preco: null, categoria: "one-piece", foto: "img/25-bamboo-vergo-haki-de-corpo-completo.jpg" },
  { nome: "Fantasma Negativo (Oco) – Perona", preco: null, categoria: "one-piece", foto: "img/26-fantasma-negativo-oco-perona.jpg" },
  { nome: "Deidara - Aranha de Argila", preco: null, categoria: "anime", foto: "img/27-deidara-aranha-de-argila.jpg" },
  { nome: "Yuujiro Hanma - Criatura Mais Forte da Terra", preco: null, categoria: "anime", foto: "img/28-yuujiro-hanma-criatura-mais-forte-da-terra.jpg" },
  { nome: "Garp - Herói da Marinha", preco: null, categoria: "one-piece", foto: "img/29-garp-heroi-da-marinha.jpg" },
  { nome: "Baki Hanma - A Pose de Aquecimento", preco: null, categoria: "anime", foto: "img/30-baki-hanma-a-pose-de-aquecimento.jpg" },
  { nome: "Galdino \"Sr.3\" - Faixa de Cabelo", preco: null, categoria: "one-piece", foto: "img/31-galdino-sr-3-faixa-de-cabelo.jpg" },
  { nome: "Pandaman – A Lenda Elusiva", preco: null, categoria: "one-piece", foto: "img/32-pandaman-a-lenda-elusiva.jpg" },
  { nome: "Mão de Deidara - Suporte de Manga Akatsuki", preco: null, categoria: "anime", foto: "img/33-mao-de-deidara-suporte-de-manga-akatsuki.jpg" },
  { nome: "Cabaça de Areia de Gaara - 4 Compartimentos", preco: null, categoria: "anime", foto: "img/34-cabaca-de-areia-de-gaara-4-compartimentos.jpg" },
  { nome: "Zoro Lua de Sangue - Pôster com Moldura", preco: null, categoria: "one-piece", foto: "img/35-zoro-lua-de-sangue-poster-com-moldura.jpg" },
  { nome: "Sanji – Diable Jambe", preco: null, categoria: "one-piece", foto: "img/36-sanji-diable-jambe.jpg" },
  { nome: "Tony Tony Chopper - Ponto Muscular", preco: null, categoria: "one-piece", foto: "img/37-tony-tony-chopper-ponto-muscular.jpg" },
  { nome: "Barba Branca Edição LED - Efeito Tremor", preco: null, categoria: "one-piece", foto: "img/38-barba-branca-edicao-led-efeito-tremor.jpg" },
  { nome: "Laboon - Impressão Multipartes", preco: null, categoria: "one-piece", foto: "img/39-laboon-impressao-multipartes.jpg" },
  { nome: "Brinco do Zoro", preco: null, categoria: "one-piece", foto: "img/40-brinco-do-zoro.jpg" },
  { nome: "Cachimbo de Bolhas de Mago Enraizado", preco: null, categoria: "decoracao", foto: "img/41-cachimbo-de-bolhas-de-mago-enraizado.jpg" },
];
