/* ============================================================
   RH PLATFORM — app.js
   Núcleo da aplicação: catálogo de trilhas + utilitários
   Progresso real armazenado no localStorage.
   Futuramente: substituir rhLoad/rhSave por fetch() à API.
   ============================================================ */

'use strict';

// ============================================================
// CATÁLOGO — trilhas, módulos e aulas
// O PROGRESSO do aluno é salvo separadamente no localStorage.
// videoId: ID do YouTube (parte após ?v=). null = sem vídeo ainda.
// ============================================================

const CATALOGO_MODULOS = {

  legislacao: [
    {
      id: 'leg_m1',
      titulo: 'Módulo 1 — Introdução à CLT',
      aulas: [
        { id: 'leg_m1_a1', titulo: 'O que é a CLT e sua história',           duracaoMin: 12, videoId: '3mL56MszrXg' },
        { id: 'leg_m1_a2', titulo: 'Princípios do Direito do Trabalho',       duracaoMin: 15, videoId: 'Cl01ITFhlwo' },
        { id: 'leg_m1_a3', titulo: 'Fontes do Direito do Trabalho',           duracaoMin: 10, videoId: 'mxlsHd6qSok' },
        { id: 'leg_m1_a4', titulo: 'Empregado x Empregador: conceitos',       duracaoMin: 14, videoId: 'RRqUfafa_uk' },
        { id: 'leg_m1_a5', titulo: 'Relação de emprego x relação de trabalho',duracaoMin: 12, videoId: 'aOaR5nxcPpA' },
      ],
    },
    {
      id: 'leg_m2',
      titulo: 'Módulo 2 — Contrato de Trabalho',
      aulas: [
        { id: 'leg_m2_a1', titulo: 'Tipos de contrato: prazo determinado e indeterminado', duracaoMin: 16, videoId: 'WlWq56BgmQI' },
        { id: 'leg_m2_a2', titulo: 'Contrato de experiência',                 duracaoMin: 14, videoId: 'JEmL3rYmtNk' },
        { id: 'leg_m2_a3', titulo: 'Alteração do contrato de trabalho',       duracaoMin: 13, videoId: 'gcvGE62BlsU' },
        { id: 'leg_m2_a4', titulo: 'Suspensão e interrupção do contrato',     duracaoMin: 12, videoId: 'hx2wKDTC6Dk' },
        { id: 'leg_m2_a5', titulo: 'Terceirização e legislação vigente',      duracaoMin: 18, videoId: '_8ognG8eu9c' },
      ],
    },
    {
      id: 'leg_m3',
      titulo: 'Módulo 3 — Jornada de Trabalho',
      aulas: [
        { id: 'leg_m3_a1', titulo: 'Jornada normal e limite legal',           duracaoMin: 14, videoId: 'UFwpOgGOv64' },
        { id: 'leg_m3_a2', titulo: 'Horas extras: regras e cálculo',          duracaoMin: 16, videoId: 'FxfaBy7Dj2s' },
        { id: 'leg_m3_a3', titulo: 'Banco de horas e compensação',            duracaoMin: 15, videoId: 'lXXF9oXPf1g' },
        { id: 'leg_m3_a4', titulo: 'Intervalos: intra e interjornada',        duracaoMin: 12, videoId: 'TZSIjqIoT38' },
        { id: 'leg_m3_a5', titulo: 'Trabalho noturno e adicional',            duracaoMin: 13, videoId: 'cbU_vF_eg3o' },
        { id: 'leg_m3_a6', titulo: 'Teletrabalho e home office na CLT',       duracaoMin: 14, videoId: 'js9FWSKVlhE' },
      ],
    },
    {
      id: 'leg_m4',
      titulo: 'Módulo 4 — Remuneração e Salário',
      aulas: [
        { id: 'leg_m4_a1', titulo: 'Salário mínimo e piso salarial',          duracaoMin: 12, videoId: 'geIvM4kvj_Y' },
        { id: 'leg_m4_a2', titulo: 'Adicionais: periculosidade e insalubridade', duracaoMin: 16, videoId: 'Z4Q7L6kEORo' },
        { id: 'leg_m4_a3', titulo: 'Gratificações, prêmios e comissões',      duracaoMin: 14, videoId: 'SUOsdeWW8QA' },
        { id: 'leg_m4_a4', titulo: 'Décimo terceiro salário',                 duracaoMin: 15, videoId: 'RrYnFGvG0P0' },
        { id: 'leg_m4_a5', titulo: 'Férias: direito, cálculo e pagamento',    duracaoMin: 18, videoId: 'fXev1QahSYY' },
      ],
    },
    {
      id: 'leg_m5',
      titulo: 'Módulo 5 — Rescisão do Contrato',
      aulas: [
        { id: 'leg_m5_a1', titulo: 'Tipos de rescisão: visão geral',          duracaoMin: 14, videoId: 'eHvTP2a_6wQ' },
        { id: 'leg_m5_a2', titulo: 'Rescisão sem justa causa',                duracaoMin: 16, videoId: 'xo2qPW8xUQw' },
        { id: 'leg_m5_a3', titulo: 'Pedido de demissão',                      duracaoMin: 13, videoId: 'wo1xQwCe_n8' },
        { id: 'leg_m5_a4', titulo: 'Aviso prévio: trabalhado e indenizado',   duracaoMin: 15, videoId: 'AGe6UfZiBrs' },
        { id: 'leg_m5_a5', titulo: 'Rescisão por justa causa (Art. 482)',     duracaoMin: 18, videoId: '4yoFPip3TaM' },
        { id: 'leg_m5_a6', titulo: 'Rescisão indireta (Art. 483)',            duracaoMin: 14, videoId: 'z32AAbcohxc' },
        { id: 'leg_m5_a7', titulo: 'Rescisão por acordo mútuo',               duracaoMin: 12, videoId: 'Kac-vNpUhxM' },
        { id: 'leg_m5_a8', titulo: 'Verbas rescisórias: cálculo prático',     duracaoMin: 20, videoId: 'ReWFjeVfw3Q' },
      ],
    },
    {
      id: 'leg_m6',
      titulo: 'Módulo 6 — FGTS e Seguro-Desemprego',
      aulas: [
        { id: 'leg_m6_a1', titulo: 'FGTS: conceito e obrigatoriedade',        duracaoMin: 13, videoId: 'PoghZr501Kc' },
        { id: 'leg_m6_a2', titulo: 'Depósito, multa e saque do FGTS',         duracaoMin: 16, videoId: 'O8hDuG6iAUw' },
        { id: 'leg_m6_a3', titulo: 'Seguro-desemprego: quem tem direito',     duracaoMin: 14, videoId: '6uflCcsW2Ew' },
        { id: 'leg_m6_a4', titulo: 'Como calcular o seguro-desemprego',       duracaoMin: 15, videoId: 'EBhZBtryda0' },
      ],
    },
    {
      id: 'leg_m7',
      titulo: 'Módulo 7 — Estabilidades e Proteções',
      aulas: [
        { id: 'leg_m7_a1', titulo: 'Estabilidade da gestante',                duracaoMin: 14, videoId: '0MWue8SoNAg' },
        { id: 'leg_m7_a2', titulo: 'Estabilidade do cipeiro e dirigente sindical', duracaoMin: 13, videoId: 'zgQyfL2eB1w' },
        { id: 'leg_m7_a3', titulo: 'Acidente de trabalho e estabilidade',     duracaoMin: 15, videoId: 'lrVVg6lkvE8' },
        { id: 'leg_m7_a4', titulo: 'Proteção ao emprego: outros casos',       duracaoMin: 12, videoId: '-WoC7-9V3kw' },
      ],
    },
    {
      id: 'leg_m8',
      titulo: 'Módulo 8 — Processo Trabalhista',
      aulas: [
        { id: 'leg_m8_a1', titulo: 'Reclamação trabalhista: como funciona',   duracaoMin: 16, videoId: 'xSlQHgw5-Go' },
        { id: 'leg_m8_a2', titulo: 'Prescrição e decadência trabalhista',     duracaoMin: 14, videoId: 'Xe-6bWhtxEg' },
        { id: 'leg_m8_a3', titulo: 'Comissão de Conciliação Prévia (CCP)',    duracaoMin: 12, videoId: '6RneHTt8MFU' },
        { id: 'leg_m8_a4', titulo: 'Reforma Trabalhista 2017: principais mudanças', duracaoMin: 20, videoId: 'FL19PiFaOmw' },
        { id: 'leg_m8_a5', titulo: 'Revisão geral — Legislação Trabalhista',  duracaoMin: 25, videoId: 'QO0AjOz02XQ' },
      ],
    },
  ],

  folha:        [],  // a estruturar futuramente
  recrutamento: [],  // a estruturar futuramente
  gestao:       [],  // a estruturar futuramente
};

// ============================================================
// CATÁLOGO DE TRILHAS — metadados
// totalAulas é calculado automaticamente do CATALOGO_MODULOS
// ============================================================
const CATALOGO_TRILHAS = [
  {
    id: 'legislacao',
    titulo: 'Legislação Trabalhista',
    descricao: 'CLT, contratos, rescisões e direitos do trabalhador',
    emoji: '⚖️',
    cor: 'indigo',
    duracaoMin: 680,
    nivel: 'Intermediário',
    get totalModulos() { return (CATALOGO_MODULOS.legislacao || []).length; },
    get totalAulas()   { return (CATALOGO_MODULOS.legislacao || []).reduce((s, m) => s + m.aulas.length, 0); },
  },
  {
    id: 'folha',
    titulo: 'Folha de Pagamento',
    descricao: 'Cálculo de salários, encargos e benefícios',
    emoji: '💰',
    cor: 'green',
    duracaoMin: 520,
    nivel: 'Avançado',
    get totalModulos() { return (CATALOGO_MODULOS.folha || []).length || 6; },
    get totalAulas()   { return (CATALOGO_MODULOS.folha   || []).reduce((s, m) => s + m.aulas.length, 0) || 35; },
  },
  {
    id: 'recrutamento',
    titulo: 'Recrutamento & Seleção',
    descricao: 'Estratégias modernas de atração e seleção de talentos',
    emoji: '🎯',
    cor: 'cyan',
    duracaoMin: 420,
    nivel: 'Básico',
    get totalModulos() { return (CATALOGO_MODULOS.recrutamento || []).length || 5; },
    get totalAulas()   { return (CATALOGO_MODULOS.recrutamento || []).reduce((s, m) => s + m.aulas.length, 0) || 28; },
  },
  {
    id: 'gestao',
    titulo: 'Gestão de Pessoas',
    descricao: 'Liderança, engajamento e desenvolvimento de equipes',
    emoji: '👥',
    cor: 'amber',
    duracaoMin: 600,
    nivel: 'Intermediário',
    get totalModulos() { return (CATALOGO_MODULOS.gestao || []).length || 7; },
    get totalAulas()   { return (CATALOGO_MODULOS.gestao  || []).reduce((s, m) => s + m.aulas.length, 0) || 38; },
  },
];

// Helper: lista plana de todas as aulas de uma trilha (em ordem)
function getAulasTrilha(trilhaId) {
  const modulos = CATALOGO_MODULOS[trilhaId] || [];
  return modulos.flatMap(m => m.aulas.map(a => ({ ...a, moduloId: m.id, moduloTitulo: m.titulo })));
}

// Helper: retorna aula pelo id dentro de uma trilha
function getAulaPorId(trilhaId, aulaId) {
  return getAulasTrilha(trilhaId).find(a => a.id === aulaId) || null;
}

// Helper: índice da aula na lista plana
function getIndiceAula(trilhaId, aulaId) {
  return getAulasTrilha(trilhaId).findIndex(a => a.id === aulaId);
}

// ============================================================
// ESTADO INICIAL — primeiro acesso (tudo zerado)
// ============================================================
const ESTADO_INICIAL = {
  // Progresso por trilha: trilhaId -> { aulasConcluidas: [], concluida: bool }
  progresso: {
    legislacao:   { aulasConcluidas: [], concluida: false },
    folha:        { aulasConcluidas: [], concluida: false },
    recrutamento: { aulasConcluidas: [], concluida: false },
    gestao:       { aulasConcluidas: [], concluida: false },
  },
  // Histórico de quizzes realizados
  quizHistorico: [],
  // Atividades recentes
  atividades: [],
  // Stats acumulados
  stats: {
    aulasConcluidasTotal: 0,
    trilhasConcluidas: 0,
    xpTotal: 0,
    tempoEstudoMin: 0,
  },
  // Nível e XP
  nivel: 1,
  xp: 0,
  xpProximoNivel: 500,
};

// ============================================================
// UTILITÁRIOS DE ARMAZENAMENTO
// ============================================================

/** Salva dado no localStorage (namespaced) */
function rhSave(key, value) {
  try {
    localStorage.setItem(`rh_${key}`, JSON.stringify(value));
  } catch (e) {
    console.warn('[RH] Erro ao salvar no localStorage:', e);
  }
}

/** Lê dado do localStorage */
function rhLoad(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(`rh_${key}`);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

/** Remove uma chave do localStorage */
function rhRemove(key) {
  localStorage.removeItem(`rh_${key}`);
}

// ============================================================
// SESSÃO DO USUÁRIO
// ============================================================

/** Verifica se há usuário logado */
function isLoggedIn() {
  return !!rhLoad('loggedIn', false);
}

/** Retorna dados do usuário logado */
function getSessionUser() {
  return rhLoad('user', null);
}

/** Login mockado — cria sessão */
function mockLogin(email, nome, cargo) {
  const iniciais = nome.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  const user = { email, nome, cargo: cargo || 'Profissional de RH', iniciais };
  rhSave('user', user);
  rhSave('loggedIn', true);
  // Inicializa estado apenas se for primeiro acesso
  if (!rhLoad('estado')) {
    rhSave('estado', ESTADO_INICIAL);
  }
}

/** Logout — limpa sessão (mantém progresso) */
function mockLogout() {
  rhSave('loggedIn', false);
  window.location.href = 'login.html';
}

// ============================================================
// ESTADO DO ALUNO (progresso, XP, atividades)
// ============================================================

/** Retorna o estado atual do aluno */
function getEstado() {
  return rhLoad('estado', JSON.parse(JSON.stringify(ESTADO_INICIAL)));
}

/** Salva o estado do aluno */
function saveEstado(estado) {
  rhSave('estado', estado);
}

/** Retorna progresso de uma trilha */
function getProgressoTrilha(trilhaId) {
  const estado = getEstado();
  return estado.progresso[trilhaId] || { aulasConcluidas: [], concluida: false };
}

/** Retorna percentual de progresso de uma trilha */
function getPctTrilha(trilhaId) {
  const trilha = CATALOGO_TRILHAS.find(t => t.id === trilhaId);
  if (!trilha) return 0;
  const total = trilha.totalAulas;
  if (!total) return 0;
  const prog = getProgressoTrilha(trilhaId);
  if (prog.concluida) return 100;
  return Math.round((prog.aulasConcluidas.length / total) * 100);
}

/** Registra uma aula como concluída e concede XP */
function concluirAula(trilhaId, aulaId, xpGanho = 30) {
  const estado = getEstado();
  const prog = estado.progresso[trilhaId] || { aulasConcluidas: [], concluida: false };

  if (!prog.aulasConcluidas.includes(aulaId)) {
    prog.aulasConcluidas.push(aulaId);
    estado.progresso[trilhaId] = prog;
    estado.stats.aulasConcluidasTotal += 1;
    adicionarXP(estado, xpGanho);

    // Registra atividade
    registrarAtividade(estado, {
      tipo: 'aula',
      emoji: '📘',
      cor: 'indigo',
      descricao: `Concluiu uma aula`,
      trilhaId,
      tempo: 'Agora',
    });

    saveEstado(estado);
    return true;
  }
  return false;
}

/** Registra resultado de quiz e concede XP */
function registrarQuiz(titulo, trilha, acertos, total) {
  const estado = getEstado();
  const xpGanho = acertos * 50;

  estado.quizHistorico.unshift({
    titulo,
    trilha,
    acertos,
    total,
    data: new Date().toLocaleDateString('pt-BR'),
  });
  estado.quizHistorico = estado.quizHistorico.slice(0, 20);

  adicionarXP(estado, xpGanho);

  registrarAtividade(estado, {
    tipo: 'quiz',
    emoji: '✅',
    cor: 'green',
    descricao: `Completou quiz <strong>${titulo}</strong> — ${acertos}/${total}`,
    trilha,
    tempo: 'Agora',
  });

  saveEstado(estado);
  return xpGanho;
}

/** Adiciona XP e verifica subida de nível */
function adicionarXP(estado, xp) {
  estado.stats.xpTotal += xp;
  estado.xp += xp;

  // Tabela de níveis: [xpNecessário]
  const niveis = [0, 500, 1200, 2500, 4500, 7000, 10000];
  let novoNivel = 1;
  for (let i = 1; i < niveis.length; i++) {
    if (estado.xp >= niveis[i]) novoNivel = i + 1;
  }
  estado.nivel = novoNivel;
  estado.xpProximoNivel = niveis[novoNivel] || niveis[niveis.length - 1] + 5000;
}

/** Registra atividade recente (mantém últimas 10) */
function registrarAtividade(estado, atividade) {
  atividade.id = Date.now();
  estado.atividades.unshift(atividade);
  estado.atividades = estado.atividades.slice(0, 10);
}

// ============================================================
// CATÁLOGO COM PROGRESSO MESCLADO
// (usado nas telas que precisam mostrar trilhas com %)
// ============================================================
function getTrilhasComProgresso() {
  return CATALOGO_TRILHAS.map(trilha => ({
    ...trilha,
    progresso: getPctTrilha(trilha.id),
    concluida: getProgressoTrilha(trilha.id).concluida,
  }));
}

// ============================================================
// UTILITÁRIOS GERAIS
// ============================================================

/** Saudação baseada no horário */
function getSaudacao() {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

/** Formata minutos: "1h 20min" ou "45 min" */
function formataDuracao(minutos) {
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

/** Classe CSS para score de quiz */
function getScoreClass(acertos, total) {
  const pct = (acertos / total) * 100;
  if (pct >= 90) return 'excellent';
  if (pct >= 70) return 'good';
  return 'average';
}

/** Cor de fundo para cada cor de trilha */
function getCorBg(cor) {
  const map = {
    indigo: 'rgba(79,70,229,.1)',
    cyan:   'rgba(6,182,212,.1)',
    green:  'rgba(16,185,129,.1)',
    amber:  'rgba(245,158,11,.1)',
  };
  return map[cor] || 'rgba(79,70,229,.1)';
}

/** Inicializa sidebar responsiva (usada em todas as páginas) */
function initSidebarGlobal() {
  const toggle  = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (toggle && sidebar && overlay) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // Preenche info do usuário na sidebar
  const user = getSessionUser();
  if (user) {
    const av = document.getElementById('sidebarAvatar');
    const nm = document.getElementById('sidebarNome');
    const cr = document.getElementById('sidebarCargo');
    if (av) av.textContent = user.iniciais || 'RH';
    if (nm) nm.textContent = user.nome || 'Usuário';
    if (cr) cr.textContent = user.cargo || 'Profissional de RH';
  }

  // Botão logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Deseja sair da plataforma?')) mockLogout();
    });
  }
}

/** Redireciona para login se não estiver logado */
function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}
