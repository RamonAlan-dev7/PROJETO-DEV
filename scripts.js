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
  contas: {
    nome: 'Contas',
    cor: '#ff9500',
    bg: 'rgba(255,149,0,0.12)',
    icone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h7"/></svg>'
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
  saude: ['farmacia','remedio','saude','consulta','exame','hospital','clinica','drogasil','drogaraia','pague menos','vitamina','medicamento','dentista','psicologo','plano de saude'],
  contas: ['condominio','condomínio','internet','telefone','celular','tim','vivo','claro','oi','energia','luz','agua','água','gas','gás','aluguel','boleto','fatura']
};

const CHAVE_TRANSACOES = 'controlador-gastos-transacoes';
const SUPABASE_URL = 'https://vmuwutshdraqgukiqvbd.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_a9Wan4RH0MWJFd_EjvpbwA_4SZNcEOp';
const supabaseClient = window.supabase?.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
);

function carregarTransacoes() {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE_TRANSACOES) || '[]');
    return Array.isArray(salvas) ? salvas : [];
  } catch {
    return [];
  }
}

let transacoes = carregarTransacoes();

function getElemento(id) {
  return document.getElementById(id);
}

function atualizarPerfil() {
  const saudacao = getElemento('saudacao');

  localStorage.removeItem('controlador-gastos-nome-usuario');
  if (saudacao) saudacao.textContent = 'Envie comprovantes e a IA classifica automaticamente';
}

async function excluirTransacao(transacao) {
  if (!confirm(`Excluir o lançamento "${transacao.nome}"?`)) return;

  try {
    const usuario = await usuarioAtual();
    if (usuario && transacao.id) {
      const { error } = await supabaseClient
        .from('transacoes')
        .delete()
        .eq('id', transacao.id)
        .eq('user_id', usuario.id);
      if (error) throw error;
    }

    transacoes = transacoes.filter(item => item !== transacao);
    localStorage.setItem(CHAVE_TRANSACOES, JSON.stringify(transacoes));
    atualizarTela();
  } catch (error) {
    console.error('Erro ao excluir lançamento:', error);
    alert('Não foi possível excluir este lançamento. Tente novamente.');
  }
}

function salvarTransacoes() {
  localStorage.setItem(CHAVE_TRANSACOES, JSON.stringify(transacoes));
  sincronizarNuvem();
}

async function usuarioAtual() {
  if (!supabaseClient) return null;
  const { data } = await supabaseClient.auth.getUser();
  return data.user;
}

function atualizarStatusNuvem(texto) {
  console.info(texto);
}

function mostrarAcesso() {
  getElemento('acesso').hidden = false;
}

function mostrarAplicacao() {
  getElemento('autenticacao').hidden = true;
  getElemento('aplicacao').hidden = false;
}

function mostrarAutenticacao() {
  getElemento('autenticacao').hidden = false;
  getElemento('aplicacao').hidden = true;
}

function configurarModoAuth(modo) {
  const cadastro = modo === 'cadastro';
  getElemento('campo-nome-auth').hidden = !cadastro;
  getElemento('nome-auth').required = cadastro;
  getElemento('senha-auth').autocomplete = cadastro ? 'new-password' : 'current-password';
  getElemento('aba-cadastro').classList.toggle('ativa', cadastro);
  getElemento('aba-login').classList.toggle('ativa', !cadastro);
  getElemento('auth-subtitulo').textContent = cadastro ? 'Crie sua conta para começar' : 'Entre para acessar seus gastos';
  getElemento('btn-auth-submit').textContent = cadastro ? 'Criar conta' : 'Entrar';
  getElemento('mensagem-auth').textContent = '';
}

async function sincronizarNuvem() {
  const usuario = await usuarioAtual();
  if (!usuario) return;

  try {
    const registros = transacoes.map(tx => ({
      ...(tx.id ? { id: tx.id } : {}),
      user_id: usuario.id,
      nome: tx.nome,
      valor: tx.valor,
      categoria: tx.categoria,
      data: tx.dataISO || new Date().toISOString().slice(0, 10),
      arquivo: tx.arquivo || null
    }));
    if (registros.length > 0) {
      const { error } = await supabaseClient.from('transacoes').upsert(registros);
      if (error) throw error;
    }
    atualizarStatusNuvem('Histórico sincronizado');
  } catch (error) {
    console.error('Erro ao salvar no Supabase:', error);
    atualizarStatusNuvem('Erro ao sincronizar histórico');
  }
}

async function carregarDaNuvem() {
  const usuario = await usuarioAtual();
  if (!usuario) return;

  try {
    const transacoesLocais = [...transacoes];
    const { data, error } = await supabaseClient
      .from('transacoes')
      .select('*')
      .eq('user_id', usuario.id)
      .order('data', { ascending: false });
    if (error) throw error;

    if ((!data || data.length === 0) && transacoesLocais.length > 0) {
      transacoes = transacoesLocais;
      await sincronizarNuvem();
      atualizarTela();
      atualizarStatusNuvem('Histórico local enviado para a nuvem');
      return;
    }

    transacoes = (data || []).map(tx => ({
      ...tx,
      dataISO: tx.data,
      data: new Date(`${tx.data}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    }));
    localStorage.setItem(CHAVE_TRANSACOES, JSON.stringify(transacoes));
    atualizarTela();
    atualizarStatusNuvem('Histórico carregado da nuvem');
  } catch (error) {
    console.error('Erro ao carregar do Supabase:', error);
    atualizarStatusNuvem('Erro ao carregar histórico');
  }
}

async function conectarNuvem() {
  const botao = getElemento('btn-nuvem');
  if (!supabaseClient) {
    atualizarStatusNuvem('Supabase ainda está carregando');
    return;
  }

  try {
    const usuario = await usuarioAtual();
    if (usuario) {
      await supabaseClient.auth.signOut();
      atualizarStatusNuvem('Sessão encerrada');
      if (botao) botao.textContent = 'Entrar ou criar conta';
      return;
    }
    mostrarAcesso();
  } catch (error) {
    console.error('Erro ao abrir acesso:', error);
    atualizarStatusNuvem('Não foi possível abrir o acesso');
  }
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
    contas: [30, 1500],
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
    contas: ['Condomínio','Internet','Conta de Celular','Conta de Luz','Conta de Água','Aluguel'],
    outros: ['Compra Online','Serviço','Assinatura','Manutenção','Outro Gasto','Despesa']
  };
  const lista = nomes[categoria] || nomes.outros;
  return lista[Math.floor(Math.random() * lista.length)];
}

async function converterPdfParaImagem(file) {
  if (!window.pdfjsLib) {
    throw new Error('O leitor de PDF ainda não carregou. Atualize a página e tente novamente.');
  }

  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const dados = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: dados }).promise;
  const pagina = await pdf.getPage(1);
  const escala = 2;
  const viewport = pagina.getViewport({ scale: escala });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await pagina.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Não foi possível converter o PDF em imagem.');
  return new File([blob], `${file.name}.png`, { type: 'image/png' });
}

function extrairTextoResposta(resposta) {
  if (typeof resposta === 'string') return resposta;
  return resposta?.message?.content || resposta?.content || '';
}

function comTempoLimite(promessa, milissegundos) {
  const limite = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('A análise demorou demais. Verifique o login do Puter e tente novamente.')), milissegundos);
  });
  return Promise.race([promessa, limite]);
}

function interpretarAnalise(texto) {
  const limpo = texto.replace(/```json|```/gi, '').trim();
  const objeto = JSON.parse(limpo);
  const categoriasValidas = Object.keys(categorias);
  const categoria = categoriasValidas.includes(objeto.categoria)
    ? objeto.categoria
    : 'outros';
  const valor = typeof objeto.valor === 'number'
    ? objeto.valor
    : Number(String(objeto.valor).replace(/\./g, '').replace(',', '.'));

  if (!objeto.nome || !Number.isFinite(valor) || valor <= 0) {
    throw new Error('A IA não encontrou nome e valor válidos no comprovante.');
  }

  return { nome: String(objeto.nome), categoria, valor };
}

async function analisarComPuter(file) {
  if (!window.puter?.ai?.chat) {
    throw new Error('O Puter não carregou. Verifique sua conexão com a internet.');
  }

  const ehPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  const imagem = ehPdf
    ? await converterPdfParaImagem(file)
    : file;
  const prompt = `Analise este comprovante de gasto e responda SOMENTE com JSON válido, sem markdown, neste formato:
{"nome":"nome do estabelecimento ou gasto","valor":0.00,"categoria":"mercado|restaurantes|lazer|transporte|saude|contas|outros"}
Use valor como número em reais. Classifique condomínio, internet, telefone, celular, energia, água, gás, aluguel, boletos e faturas como "contas". Se não conseguir identificar a categoria, use "outros".`;
  const resposta = await comTempoLimite(
    puter.ai.chat(prompt, imagem, { model: 'gpt-5.6-luna' }),
    60000
  );
  const texto = extrairTextoResposta(resposta);
  if (!texto) throw new Error('A IA não retornou uma análise. Tente novamente.');
  return interpretarAnalise(texto);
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
    const opcoesCategoria = Object.entries(categorias)
      .map(([key, categoria]) => `<option value="${key}" ${key === tx.categoria ? 'selected' : ''}>${categoria.nome}</option>`)
      .join('');
    item.innerHTML = `
      <div class="tx-icone" style="background: ${info.bg}; color: ${info.cor};">${info.icone}</div>
      <div class="tx-info">
        <div class="tx-nome">${tx.nome}</div>
        <div class="tx-meta">${info.nome} · ${tx.data}</div>
      </div>
      <div class="tx-valor">${formatarMoeda(tx.valor)}</div>
      <select class="tx-categoria" aria-label="Alterar categoria de ${tx.nome}">${opcoesCategoria}</select>
      <button type="button" class="tx-excluir" aria-label="Excluir ${tx.nome}">Excluir</button>
    `;
    item.querySelector('.tx-categoria').addEventListener('change', event => {
      tx.categoria = event.target.value;
      salvarTransacoes();
      atualizarTela();
    });
    item.querySelector('.tx-excluir').addEventListener('click', () => excluirTransacao(tx));
    transacoesDiv.appendChild(item);
  });
}

async function processarArquivo(file) {
  if (!validarArquivo(file)) {
    alert('Formato de arquivo não suportado. Envie uma imagem ou PDF.');
    return;
  }

  const processando = getElemento('processando');
  if (!processando) return;

  processando.classList.add('ativo');

  const etapas = ['Lendo comprovante...','Enviando para a IA...','Analisando comprovante...','Registrando gasto...'];
  let etapa = 0;
  const texto = processando.querySelector('span');
  texto.textContent = etapas[0];

  let intervalId = null;
  intervalId = setInterval(() => {
    etapa++;
    if (etapa < etapas.length) texto.textContent = etapas[etapa];
  }, 500);

  try {
    const analise = await analisarComPuter(file);
    transacoes.push({
      ...analise,
      data: formatarData(),
      dataISO: new Date().toISOString().slice(0, 10),
      arquivo: file.name
    });
    salvarTransacoes();
    atualizarTela();
  } catch (error) {
    console.error('Erro ao processar arquivo:', error);
    alert(error.message || 'Não foi possível processar o comprovante.');
  } finally {
    clearInterval(intervalId);
    processando.classList.remove('ativo');
  }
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

let modoAuth = 'cadastro';
const emailSalvo = localStorage.getItem('controlador-gastos-email');
if (emailSalvo) getElemento('email-auth').value = emailSalvo;

getElemento('aba-cadastro').addEventListener('click', () => {
  modoAuth = 'cadastro';
  configurarModoAuth(modoAuth);
});

getElemento('aba-login').addEventListener('click', () => {
  modoAuth = 'login';
  configurarModoAuth(modoAuth);
});

getElemento('form-autenticacao').addEventListener('submit', async event => {
  event.preventDefault();
  const email = getElemento('email-auth').value.trim();
  const senha = getElemento('senha-auth').value;
  const mensagem = getElemento('mensagem-auth');
  const lembrar = getElemento('lembrar-auth').checked;
  const botao = getElemento('btn-auth-submit');

  botao.disabled = true;
  mensagem.textContent = modoAuth === 'cadastro' ? 'Criando sua conta...' : 'Entrando...';

  try {
    if (!supabaseClient) {
      throw new Error('O serviço de login ainda não carregou. Atualize a página e tente novamente.');
    }

    let resultado;
    if (modoAuth === 'cadastro') {
      const nome = getElemento('nome-auth').value.trim();
      if (!nome) throw new Error('Digite seu nome.');
      resultado = await supabaseClient.auth.signUp({
        email,
        password: senha,
        options: {
          data: { full_name: nome },
          emailRedirectTo: `${window.location.origin}/index.html`
        }
      });
    } else {
      resultado = await supabaseClient.auth.signInWithPassword({ email, password: senha });
    }

    if (resultado.error) throw resultado.error;
    if (lembrar) localStorage.setItem('controlador-gastos-email', email);
    else localStorage.removeItem('controlador-gastos-email');

    if (modoAuth === 'cadastro') {
      if (resultado.data.session) await supabaseClient.auth.signOut();
      modoAuth = 'login';
      configurarModoAuth(modoAuth);
      mensagem.textContent = 'Conta criada. Confirme seu e-mail e entre com seus dados.';
    } else if (resultado.data.session) {
      mostrarAplicacao();
      await carregarDaNuvem();
    } else {
      mensagem.textContent = 'Não foi possível iniciar a sessão. Confira o e-mail e a senha.';
    }
  } catch (error) {
    console.error('Erro de autenticação:', error);
    if (error.message === 'Invalid login credentials') {
      mensagem.textContent = 'E-mail ou senha incorretos.';
    } else if (error.message === 'Email not confirmed') {
      mensagem.textContent = 'Confirme seu e-mail antes de entrar. Verifique também a pasta Spam.';
    } else if (error.message === 'email rate limit exceeded') {
      mensagem.textContent = 'Muitos cadastros foram tentados. Aguarde um pouco e use apenas um e-mail para testar.';
    } else {
      mensagem.textContent = error.message || 'Não foi possível concluir o acesso.';
    }
  } finally {
    botao.disabled = false;
  }
});

getElemento('btn-sair').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  mostrarAutenticacao();
  configurarModoAuth('login');
});

atualizarPerfil();
atualizarTela();

configurarModoAuth(modoAuth);
usuarioAtual().then(usuario => {
  if (usuario) {
    mostrarAplicacao();
    carregarDaNuvem();
  } else {
    mostrarAutenticacao();
  }
});
