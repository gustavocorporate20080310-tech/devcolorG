'use strict';

// ===== FUNÇÕES =====
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s; const l = (max + min) / 2;

  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > .5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

// ===== CLASSES =====
class Color {
  constructor(nome, hex, categoria) {
    this.nome = nome;
    this.hex = hex;
    this.categoria = categoria || detectarCategoria(hex);
  }

  toRgb() {
    const { r, g, b } = hexToRgb(this.hex);
    return `rgb(${r}, ${g}, ${b})`;
  }

  toHsl() {
    const { r, g, b } = hexToRgb(this.hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    return `hsl(${h}, ${s}%, ${l}%)`;
  }
}

// ===== DETECTAR CATEGORIA =====
function detectarCategoria(hex) {
  const { r, g, b } = hexToRgb(hex);
  if (r > g && r > b) return "vermelho";
  if (g > r && g > b) return "verde";
  if (b > r && b > g) return "azul";
  if (r < 60 && g < 60 && b < 60) return "neutro";
  return "outros";
}

// ===== BANCO DE CORES =====
const cores = [
  new Color("Vermelho", "#ff0000"),
  new Color("Verde", "#00ff00"),
  new Color("Azul", "#0000ff"),
  new Color("Amarelo", "#ffff00"),
  new Color("Ciano", "#00ffff"),
  new Color("Magenta", "#ff00ff"),
  new Color("Laranja", "#ff6600"),
  new Color("Roxo", "#8000ff"),
  new Color("Rosa", "#ff4da6"),
  new Color("Oliva", "#808000"),
  new Color("Coral", "#ff7f50"),
  new Color("Preto", "#000000"),
  new Color("Branco", "#ffffff"),
  new Color("Cinza", "#808080"),
  new Color("Azul Céu", "#87ceeb"),
  new Color("Verde Limão", "#99ff00"),
  new Color("Dourado", "#ffd700"),
  new Color("Prata", "#c0c0c0"),
  new Color("Neon", "#39ff14"),
  new Color("Magenta Claro", "#ff77ff"),
  new Color("Azul Marinho", "#000080"),
  new Color("Vermelho", "#ff0000"),
  new Color("Verde", "#00ff00"),
  new Color("Azul", "#0000ff"),
  new Color("Amarelo", "#ffff00"),
  new Color("Ciano", "#00ffff"),
  new Color("Magenta", "#ff00ff"),
  new Color("Laranja", "#ff6600"),
  new Color("Roxo", "#8000ff"),
  new Color("Rosa", "#ff4da6"),
  new Color("Oliva", "#808000"),
  new Color("Coral", "#ff7f50"),
  new Color("Indigo", "#4b0082"),
  new Color("Lavanda", "#e6e6fa"),
  new Color("Pêssego", "#ffcc99"),
  new Color("Salmão", "#fa8072"),
  new Color("Ametista", "#9966cc"),
  new Color("Caramelo", "#c68e17"),
  new Color("Cobre", "#b87333"),
  new Color("Grafite", "#2f4f4f"),
  new Color("Neon", "#39ff14"),
  new Color("Ciano Escuro", "#008b8b"),
  new Color("Magenta Claro", "#ff77ff"),
  new Color("Azul Marinho", "#000080"),
  new Color("Verde Floresta", "#228b22"),
  new Color("Rosa Choque", "#ff69b4"),
  new Color("Cinza Claro", "#d3d3d3"),
  new Color("Cinza Escuro", "#a9a9a9"),
  new Color("Azul Céu", "#87ceeb"),
  new Color("Rosa Bebê", "#ffb6c1"),
  new Color("Turquesa", "#40e0d0"),
  new Color("Dourado", "#ffd700"),
  new Color("Prata", "#c0c0c0"),
  new Color("Preto", "#000000"),
  new Color("Branco", "#ffffff"),
  new Color("Cinza", "#808080"),
  new Color("Azul Claro", "#3399ff"),
  new Color("Verde Limão", "#99ff00"),
  new Color("Vinho", "#800020"),
  new Color("Marrom", "#8b4513"),
  new Color("Bege", "#f5f5dc"),
  new Color("Alumino", "#e0e0e0"),
  new Color("Carvão", "#36454f"),
  new Color("Esmeralda", "#50c878"),
  new Color("Safira", "#0f52ba"),
  new Color("Topazio", "#ffcc00"),
  new Color("Granada", "#8b0000"),
  new Color("Turmalina", "#ff69b4"),
  new Color("Água-marinha", "#7fffd4"),
  new Color("Petróleo", "#3b444b"),
  new Color("Diamante", "#b9fbc0"),
  new Color("Lapislazuli", "#1e90ff"),
  new Color("Rubí", "#e0115f"),
  new Color("Hanna", "#ff6347"),
  new Color("Manga", "#ff4500"),
  new Color("Uva", "#6f2da8"),
  new Color("Abóbora", "#ff7518"),
  new Color("Cereja", "#de3163"),
  new Color("Café", "#6f4e37"),
  new Color("Canela", "#d2691e"),
  new Color("Banana", "#ffe135"),
  new Color("Abacaxi", "#ffde00"),
  new Color("Melancia", "#fc6c85"),
  new Color("Limão", "#32cd32"),
  new Color("Lima", "#bfff00"),
  new Color("Menta", "#98ff98"),
  new Color("Pistache", "#93c572"),
  new Color("Açafrão", "#f4c430"),
  new Color("Gengibre", "#b06500"),
  new Color("Canário", "#ffef00"),
  new Color("Mostarda", "#ffdb58"),
  new Color("Papoula", "#ff4500"),
  new Color("Cacto", "#567568"),
  new Color("Sálvia", "#9dc183"),
  new Color("Alecrim", "#77dd77"),
  new Color("Manjericão", "#7cfc00"),
  new Color("Orégano", "#6b8e23"),
  new Color("Tomilho", "#556b2f"),
  new Color("Hortelã", "#98ff98"),
  new Color("Coentro", "#66cdaa"),
  new Color("Endro", "#32cd32"),
  new Color("Funcho", "#c2d6d6"),
  new Color("Manjerona", "#c2d6d6"),
  new Color("Salsa", "#9dc183"),
  new Color("Curry", "#ffb300"),
  new Color("Couve", "#4caf50"),
  new Color("Papaya", "#ffefd5"),
  new Color("Abacate", "#568203"),
  new Color("Kiwi", "#8ee53f"),
  new Color("Caqui", "#e0e4cc"),
  new Color("Figo", "#d2691e"),
  new Color("Tangerina", "#ffcc00"),
  new Color("Amora", "#6f2da8"),
  new Color("Framboesa", "#e30b5d"),
  new Color("Mirtilo", "#4f86f7"),
  new Color("Chocolate", "#381619"),
  new Color("Grená", "#800000"),
  new Color("Bronze", "#cd7f32"),
  new Color("Aço", "#b0c4de"),
  new Color("Titânio", "#878681"),
  new Color("Zinco", "#7f8c8d"),
  new Color("Chumbo", "#36454f"),
  new Color("Ferro", "#b7410e"),
  new Color("Alumínio", "#e0e0e0"),
  new Color("Latão", "#b5a642"),
  new Color("Gelo", "#00ffff"),
  new Color("Neve", "#fffafa"),
  new Color("Nuvem", "#f0f8ff"),
  new Color("Fumaça", "#f5f5f5"),
  new Color("Neblina", "#d3d3d3"),
  new Color("Cinza Ardósia", "#708090"),
  new Color("Jambo", "#ff6347"),
  new Color("Azul Petróleo", "#003f5c"),
  new Color("Azul Celeste", "#87ceeb"),
  new Color("Azul Ciano", "#00bcd4"),
  new Color("Azul Royal", "#4169e1"),
  new Color("Terra Cotta", "#d2691e"),
  new Color("Tijolo", "#b22222"),
  new Color("Violeta", "#8a2be2"),
  new Color("Oclariano", "#ff4500"),
  new Color("Ocre", "#cc7722"),
  new Color("Gris", "#808080"),
  new Color("Fúcsia", "#ff00ff"),
  new Color("Malva", "#e0b0ff"),
  new Color("Escarlate", "#c72c48"),
  new Color("Damasco", "#ffb07c"),
  new Color("Burdeos", "#7c0a2d"),
  new Color("Sepia", "#704214"),
  new Color("Melado", "#f5deb3"),
  new Color("Melaço", "#7b3f00"),
  new Color("Marmelada", "#ffcc00"),
  new Color("Manteiga", "#f3e5ab"),
  new Color("Maçã", "#ff0800"),
  new Color("Pêra", "#d1e231"),
  new Color("Linho", "#faf0e6"),
  new Color("Seda", "#f8f8ff"),
  new Color("Veludo", "#800080"),
  new Color("Zinnia", "#ff6f61"),
  new Color("Orquídia", "#da70d6"),
  new Color("Dália", "#ff6347"),
];

// Atualiza categorias
cores.forEach(c => c.categoria = detectarCategoria(c.hex));

// ===== FUNÇÕES DE BUSCA =====
function selectColor(valor) {
  valor = valor.toLowerCase();
  return cores.filter(c =>
    c.nome.toLowerCase().includes(valor) ||
    c.hex.toLowerCase().includes(valor)
  );
}

function insertColor(nome, hex) {
  cores.push(new Color(nome, hex));
}

// ===== DOM =====
const list = document.getElementById("colorList");
const search = document.getElementById("search");
const addBtn = document.getElementById("addBtn");
const randomBtn = document.getElementById("randomBtn");

// ===== RENDER =====
function render(lista) {
  list.innerHTML = "";
  lista.forEach(cor => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="color-box" style="background:${cor.hex}"></div>
      <strong>${cor.nome}</strong>
      <p>${cor.hex}</p>
      <small>${cor.toRgb()}</small><br>
      <small>${cor.toHsl()}</small>
    `;
    list.appendChild(div);
  });
}

// ===== FILTRO POR CATEGORIA =====
function filtrarCategoria(cat) {
  if (cat === "todos") return render(cores);
  const filtradas = cores.filter(c => c.categoria === cat);
  render(filtradas);
}

// ===== EVENTOS =====
search.addEventListener("input", () => render(selectColor(search.value)));

addBtn.addEventListener("click", () => {
  const nome = prompt("Nome da cor:");
  const hex = prompt("Hex (#000000):");
  if (nome && hex) {
    insertColor(nome, hex);
    render(cores);
  }
});

function gerarHexAleatorio() {
  const letras = '0123456789ABCDEF';
  let cor = '#';
  for (let i = 0; i < 6; i++) cor += letras[Math.floor(Math.random() * 16)];
  return cor;
}

function gerarNomeAleatorio() {
  const nomes = ["Neo", "Pixel", "Aura", "Vibe", "Zen", "Nova", "Flux", "Glow"];
  return nomes[Math.floor(Math.random() * nomes.length)];
}

randomBtn.addEventListener("click", () => {
  const hex = gerarHexAleatorio();
  const nome = gerarNomeAleatorio();
  insertColor(nome, hex);
  render(cores);
});

// Copiar cor ao clicar
list.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  const hex = card.querySelector("p").textContent;
  navigator.clipboard.writeText(hex);
  alert("Copiado: " + hex);
});

// ===== INIT =====
render(cores);