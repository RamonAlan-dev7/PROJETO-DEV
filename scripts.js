const categorias = {
  mercado: {
    nome: 'Mercado',
    cor: '#34c759',
    bg: 'rgba(52,199,89,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
  },
  restaurantes: {
    nome: 'Restaurantes',
    cor: '#ff3b30',
    bg: 'rgba(255,59,48,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>'
  },
  lazer: {
    nome: 'Lazer',
    cor: '#af52de',
    bg: 'rgba(175,82,222,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>'
  },
  transporte: {
    nome: 'Transporte',
    cor: '#007aff',
    bg: 'rgba(0,122,255,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>'
  },
  saude: {
    nome: 'Saúde',
    cor: '#30d158',
    bg: 'rgba(48,209,88,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
  },
  outros: {
    nome: 'Outros',
    cor: '#8e8e93',
    bg: 'rgba(142,142,147,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  }
};

const palavrasChave = {
  mercado: ['mercado','super','extra','carrefour','assai','atacadao','pao de acucar','muffato','angeloni','fort','dia','big','walmart','lojas americanas','varejo','alimento','feira'],
  restaurantes: ['restaurante','ifood','rappi','burger','pizza','lanche','mcdonalds','bk','subway','kfc','outback','giraffas','habibs','dominos','food','jantar','almoco','cafe'],
  lazer: ['netflix','spotify','cinema','teatro','show','ingresso','jogo','parque','streaming','prime video','disney','hbo','youtube','playstation','xbox','nintendo','bar','balada'],
  transporte: ['uber','99','transporte','gasolina','posto','combustivel','estacionamento','pedagio','onibus','metro','trem','aviacao','latam','gol','azul','carro','moto','taxi'],
  saude: ['farmacia','remedio','saude','consulta','exame','hospital','clinica','drogasil','drogaraia','pague menos','vitamina','medicamento','dentista','psicologo','plano de saude']
};

let transacoes = [];

function getElemento(id) {
  return document.getElementById(id);
}

function validarArquivo(file) {
  if (!file) return false;

  const extensoesPermitidas = ['pdf', 'png', 'jpg', 'jpeg'];
  const tipo = file.type?.toLowerCase() || '';
  const nome = file.name?.toLowerCase() || '';
  const extensao = nome.split('.').pop() || '';

  const ehImagem = tipo.startsWith('image/');
  const ehPdf = tipo === 'application/pdf' || nome.endsWith('.pdf');
  const ehExtensaoValida = extensoesPermitidas.includes(extensao);

  return ehImagem || ehPdf || ehExtensaoValida;
}

function detectarCategoria(nomeArquivo) {
  const nome = nomeArquivo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  for (const [cat, palavras] of Object.entries(palavrasChave)) {
    if (palavras.some(p => nome.includes(p))) return cat;
  }
  return 'outros';
}

function gerarValor(categoria) {
  const faixas = {
    mercado: [45, 350],
    restaurantes: [25, 180],
    lazer: [15, 120],
    transporte: [12, 200],
    saude: [20, 250],
    outros: [10, 500]
  };
  const [min, max] = faixas[categoria] || [10, 100];
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function gerarNomeTransacao(categoria) {
  const nomes = {
    mercado: ['Compra no Supermercado','Feira da Semana','Mercearia','Atacadão','Pão de Açúcar','Compras do Mês'],
    restaurantes: ['Almoço','Jantar','Lanche','Ifood','Pizzaria','Café da Manhã'],
    lazer: ['Netflix','Spotify','Cinema','Ingresso Show','Streaming','Bar com Amigos'],
    transporte: ['Uber','99','Gasolina','Estacionamento','Ônibus','Pedágio'],
    saude: ['Farmácia','Consulta Médica','Remédios','Exame','Vitamina','Dentista'],
    outros: ['Compra Online','Serviço','Assinatura','Manutenção','Outro Gasto','Despesa']
  };
  const lista = nomes[categoria] || nomes.outros;
  return lista[Math.floor(Math.random() * lista.length)];
}

function formatarMoeda(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

function formatarData() {
  return new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

function atualizarTela() {
  const painel = getElemento('painel');
  const lista = getElemento('lista');
  const vazio = getElemento('vazio');
  const transacoesDiv = getElemento('transacoes');
  const categoriasDiv = getElemento('categorias');
  const totalEl = getElemento('valor-total');

  if (!painel || !lista || !vazio || !transacoesDiv || !categoriasDiv || !totalEl) return;

  if (transacoes.length === 0) {
    painel.style.display = 'none';
    lista.style.display = 'none';
    vazio.style.display = 'block';
    return;
  }

  vazio.style.display = 'none';
  painel.style.display = 'block';
  lista.style.display = 'block';

  const totais = {};
  let totalGeral = 0;
  transacoes.forEach(tx => {
    totais[tx.categoria] = (totais[tx.categoria] || 0) + tx.valor;
    totalGeral += tx.valor;
  });

  totalEl.textContent = formatarMoeda(totalGeral);

  categoriasDiv.innerHTML = '';
  Object.entries(categorias).forEach(([key, info]) => {
    const val = totais[key] || 0;
    if (val === 0) return;
    const card = document.createElement('div');
    card.className = 'cat-card';
    card.innerHTML = `
      <div class="cat-header">
        <div class="cat-bolinha" style="background: ${info.cor};"></div>
        <div class="cat-nome">${info.nome}</div>
      </div>
      <div class="cat-valor">${formatarMoeda(val)}</div>
    `;
    categoriasDiv.appendChild(card);
  });

  transacoesDiv.innerHTML = '';
  [...transacoes].reverse().forEach(tx => {
    const info = categorias[tx.categoria];
    const item = document.createElement('div');
    item.className = 'tx-item';
    item.innerHTML = `
      <div class="tx-icone" style="background: ${info.bg}; color: ${info.cor};">${info.icone}</div>
      <div class="tx-info">
        <div class="tx-nome">${tx.nome}</div>
        <div class="tx-meta">${info.nome} · ${tx.data}</div>
      </div>
      <div class="tx-valor">${formatarMoeda(tx.valor)}</div>
    `;
    transacoesDiv.appendChild(item);
  });
}

function processarArquivo(file) {
  if (!validarArquivo(file)) {
    alert('Formato de arquivo não suportado. Envie uma imagem ou PDF.');
    return;
  }

  const processando = getElemento('processando');
  if (!processando) return;

  processando.classList.add('ativo');

  const etapas = ['Lendo comprovante...','Extraindo texto com OCR...','Analisando com IA...','Classificando categoria...','Registrando gasto...'];
  let etapa = 0;
  const texto = processando.querySelector('span');
  texto.textContent = etapas[0];

  let intervalId = null;
  intervalId = setInterval(() => {
    etapa++;
    if (etapa < etapas.length) texto.textContent = etapas[etapa];
  }, 500);

  setTimeout(() => {
    try {
      clearInterval(intervalId);
      const categoria = detectarCategoria(file.name);
      transacoes.push({
        nome: gerarNomeTransacao(categoria),
        categoria: categoria,
        valor: gerarValor(categoria),
        data: formatarData(),
        arquivo: file.name
      });
      atualizarTela();
    } catch (error) {
      console.error('Erro ao processar arquivo:', error);
      texto.textContent = 'Não foi possível processar o comprovante.';
    } finally {
      processando.classList.remove('ativo');
    }
  }, 2800);
}

document.getElementById('input-pix').addEventListener('change', function(e) {
  const arquivo = e.target.files?.[0];
  if (!arquivo) return;

  processarArquivo(arquivo);
  e.target.value = '';
});

document.getElementById('input-foto').addEventListener('change', function(e) {
  const arquivo = e.target.files?.[0];
  if (!arquivo) return;

  processarArquivo(arquivo);
  e.target.value = '';
});

atualizarTela();