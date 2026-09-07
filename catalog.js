const categoryTitle = {
  "action-figure": "Action Figure",
  chaveiros: "Chaveiros",
  articulados: "Modelos Articulados",
  interiores: "Design de Interiores",
  luminarias: "Luminarias",
  organizadores: "Organizadores"
};

const params = new URLSearchParams(window.location.search);
const category = params.get("cat") || "action-figure";

const catalogTitle = document.getElementById("catalog-title");
const catalogSubtitle = document.getElementById("catalog-subtitle");
const catalogGrid = document.getElementById("catalog-grid");

function renderItems(items) {
  catalogGrid.innerHTML = "";

  if (!items || items.length === 0) {
    catalogSubtitle.textContent = "Nenhum item cadastrado ainda nessa categoria.";
    return;
  }

  catalogSubtitle.textContent = `${items.length} modelos nessa categoria.`;

  items.forEach((item) => {
    const figure = document.createElement("figure");
    figure.className = "catalog-item";
    const y = Number(item.positionY ?? 20);
    const zoom = Number(item.zoomPct ?? 100);
    // montado por API do DOM, nao por innerHTML: titulo e URL vem do banco
    // e nao podem virar HTML executavel
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.label || "";
    img.loading = "lazy";
    img.style.objectPosition = `center ${y}%`;
    img.style.transform = `scale(${zoom / 100})`;

    const caption = document.createElement("figcaption");
    caption.textContent = item.label || "";

    figure.append(img, caption);
    img.addEventListener("load", () => {
      const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
      if (ratio < 0.78 || ratio > 1.9) {
        img.classList.add("fit-contain");
      }
    });

    catalogGrid.appendChild(figure);
  });
}

async function loadCatalog() {
  catalogTitle.textContent = categoryTitle[category] || "Categoria";

  if (!window.sb) {
    catalogSubtitle.textContent = "Configure o Supabase em supabase.config.js.";
    return;
  }

  const { data, error } = await window.sb
    .from("catalog_items")
    .select("title, image_url, position_y, zoom_pct")
    .eq("category", category)
    .order("created_at", { ascending: false });

  if (error) {
    catalogSubtitle.textContent = "Erro ao carregar catalogo.";
    return;
  }

  const normalized = (data || []).map((item) => ({
    label: item.title,
    image: item.image_url,
    positionY: item.position_y,
    zoomPct: item.zoom_pct
  }));

  renderItems(normalized);
}

loadCatalog();
