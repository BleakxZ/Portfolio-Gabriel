const telas = document.querySelectorAll('.tela');
const titulos = {
  'inicio': 'Portfólio',
  'indice': 'Índice',
  'quem-sou-eu': 'Quem sou eu?',
  'experiencias': 'Minhas experiências',
  'habilidades': 'Minhas habilidades',
  'interesses': 'Meus interesses',
  'projetos': 'Projetos',
  'artes': 'Artes',
  'videos-editados': 'Vídeos editados',
  'fotografias': 'Fotografias',
  'reconhecimento': 'Reconhecimentos',
  'formacao': 'Formação acadêmica e cursos complementares',
  'comida-de-santo': 'Comida de santo',
  'kolai': 'Kolaí',
  'light-painting': 'Produção Light Painting',
  'agradecimento': 'Agradecimento',
  'contatos': 'Contatos'
};

function mostrarTela() {
  let id = location.hash.replace('#', '');
  if (!document.getElementById(id) || !document.getElementById(id).classList.contains('tela')) {
    id = 'inicio';
  }

  telas.forEach(t => t.classList.toggle('ativa', t.id === id));

  document.querySelectorAll('.tela:not(.ativa) video').forEach(v => v.pause());
  document.title = (titulos[id] || 'Portfólio') + ' | Gabriel Oliveira';
  window.scrollTo(0, 0);

  const titulo = document.querySelector('#' + id + ' h1, #' + id + ' h2');
  if (titulo) { titulo.setAttribute('tabindex', '-1'); titulo.focus({ preventScroll: true }); }
}

window.addEventListener('hashchange', mostrarTela);
window.addEventListener('DOMContentLoaded', mostrarTela);

document.addEventListener('keydown', e => {
  const atual = location.hash.replace('#', '');
  if (e.key === 'Escape' && atual && atual !== 'inicio' && atual !== 'indice') {

    const categorias = ['artes', 'videos-editados', 'fotografias', 'reconhecimento', 'comida-de-santo', 'kolai', 'light-painting'];
    location.hash = categorias.includes(atual) ? '#projetos' : '#indice';
  }
});

function animarLetras(el) {
  if (!el) return;
  const texto = el.textContent.trim();
  el.textContent = '';
  if (/^H[1-6]$/.test(el.tagName)) {
    el.setAttribute('aria-label', texto);
  } else {
    const leitor = document.createElement('span');
    leitor.className = 'so-leitor';
    leitor.textContent = texto;
    el.appendChild(leitor);
  }
  texto.split(/\s+/).forEach((palavra, i, todas) => {
    const grupo = document.createElement('span');
    grupo.className = 'palavra';
    [...palavra].forEach(letra => {
      const externo = document.createElement('span');
      const interno = document.createElement('span');
      externo.className = 'letra';
      externo.setAttribute('aria-hidden', 'true');
      interno.textContent = letra;
      externo.appendChild(interno);
      grupo.appendChild(externo);
    });
    el.appendChild(grupo);
    if (i < todas.length - 1) el.appendChild(document.createTextNode(' '));
  });
}

animarLetras(document.getElementById('titulo-inicio'));
animarLetras(document.querySelector('#inicio .nome'));
animarLetras(document.querySelector('#inicio .cargo'));
animarLetras(document.querySelector('#indice h1'));

document.querySelectorAll('.tela .titulo').forEach(animarLetras);

document.querySelectorAll('.tela .titulo-card, .tela .experiencia h3').forEach(animarLetras);

function medirAlinhamento() {
  const titulo = document.getElementById('titulo-inicio');
  const nome = document.querySelector('#inicio .nome');
  const cargo = document.querySelector('#inicio .cargo');
  if (!titulo || !nome || !cargo) return;

  const ctx = document.createElement('canvas').getContext('2d');
  const TAM = 200;
  const medir = (el, caractere) => {
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${TAM}px ${cs.fontFamily}`;
    const m = ctx.measureText(caractere);
    return {
      esq: -m.actualBoundingBoxLeft / TAM,
      dir: (m.width - m.actualBoundingBoxRight) / TAM
    };
  };

  const visivel = el => [...el.querySelectorAll('.letra > span')].map(s => s.textContent).join('');
  const primeira = el => visivel(el)[0];
  const ultima = el => { const t = visivel(el); return t[t.length - 1]; };

  const csT = getComputedStyle(titulo);
  const espacamento = (parseFloat(csT.letterSpacing) || 0) / parseFloat(csT.fontSize);

  const raiz = document.documentElement.style;
  raiz.setProperty('--t-esq', medir(titulo, primeira(titulo)).esq.toFixed(4));
  raiz.setProperty('--t-dir', (medir(titulo, ultima(titulo)).dir + espacamento).toFixed(4));
  raiz.setProperty('--n-esq', medir(nome, primeira(nome)).esq.toFixed(4));
  raiz.setProperty('--c-dir', medir(cargo, ultima(cargo)).dir.toFixed(4));
}
medirAlinhamento();

function medirFrase() {
  const frase = document.querySelector('#indice h1');
  if (!frase) return;
  const teste = frase.cloneNode(true);
  teste.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;width:auto;white-space:nowrap;font-size:100px;margin:0';
  document.body.appendChild(teste);
  const largura = teste.getBoundingClientRect().width / 100;
  teste.remove();
  if (largura > 0) document.documentElement.style.setProperty('--frase-larg', largura.toFixed(4));
}
medirFrase();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirFrase);

if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirAlinhamento);
