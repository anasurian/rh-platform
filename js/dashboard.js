/* ============================================================
   RH PLATFORM — dashboard.js
   Lê tudo do localStorage via app.js.
   Primeiro acesso: todos os valores zerados.
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function () {
  if (!requireLogin()) return;

  initSidebarGlobal();
  renderGreeting();
  renderStats();
  renderTrilhas();
  renderProximoEstudo();
  renderAtividades();
  renderQuizzes();
  renderDominios();
});

// ============================================================
// Saudação
// ============================================================
function renderGreeting() {
  const user = getSessionUser();
  const primeiroNome = (user?.nome || 'Profissional').split(' ')[0];
  const el = document.getElementById('greetingText');
  if (el) el.textContent = `${getSaudacao()}, ${primeiroNome}! 👋`;

  // Subtítulo dinâmico
  const sub = document.getElementById('greetingSub');
  if (!sub) return;
  const estado = getEstado();
  const total = estado.stats.aulasConcluidasTotal;
  if (total === 0) {
    sub.innerHTML = 'Bem-vindo à plataforma! <strong>Escolha uma trilha</strong> para começar.';
  } else {
    sub.innerHTML = `Você já concluiu <strong>${total} aula${total > 1 ? 's' : ''}</strong>. Continue assim!`;
  }
}

// ============================================================
// Cards de stats — lidos do localStorage
// ============================================================
function renderStats() {
  const estado = getEstado();
  const s = estado.stats;

  _setEl('statAulas',   s.aulasConcluidasTotal || 0);
  _setEl('statTrilhas', s.trilhasConcluidas || 0);
  _setEl('statXP',      (s.xpTotal || 0).toLocaleString('pt-BR'));
  _setEl('statTempo',   formataDuracao(s.tempoEstudoMin || 0));
}

// ============================================================
// Trilhas — progresso real
// ============================================================
function renderTrilhas() {
  const container = document.getElementById('trilhasList');
  if (!container) return;

  const trilhas = getTrilhasComProgresso();

  container.innerHTML = trilhas.map(trilha => {
    const pct = trilha.progresso;
    const concluida = trilha.concluida;

    const textoStatus = concluida
      ? '✅ Trilha concluída'
      : pct === 0
        ? 'Não iniciada — clique para começar'
        : `${pct}% concluído`;

    const badge = concluida
      ? `<span class="badge-pill success">✅ Concluída</span>`
      : pct === 0
        ? `<span class="badge-pill neutral">${trilha.nivel}</span>`
        : `<span class="badge-pill primary">Em andamento</span>`;

    return `
      <a href="trilhas.html" class="trilha-card">
        <div class="trilha-icon" style="background:${getCorBg(trilha.cor)};">${trilha.emoji}</div>
        <div class="trilha-info">
          <h4>${trilha.titulo}</h4>
          <div class="trilha-meta">
            <span>${trilha.totalModulos} módulos · ${trilha.totalAulas} aulas</span>
            <span class="trilha-progress-text">${pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill ${trilha.cor}" style="width:${pct}%;"></div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
            <span style="font-size:.73rem;color:var(--text-muted);">${textoStatus}</span>
            ${badge}
          </div>
        </div>
      </a>
    `;
  }).join('');
}

// ============================================================
// Próximo estudo — primeiro disponível não concluído
// ============================================================
function renderProximoEstudo() {
  const card = document.getElementById('nextStudyCard');
  if (!card) return;

  const trilhas = getTrilhasComProgresso();
  const proxima = trilhas.find(t => !t.concluida);

  if (!proxima) {
    // Tudo concluído
    card.innerHTML = `
      <div class="label">🏆 PARABÉNS</div>
      <h3>Você concluiu todas as trilhas!</h3>
      <p>Incrível! Continue revisando ou aguarde novas trilhas.</p>
      <a href="progresso.html" class="btn-continue">📊 Ver meu progresso</a>
    `;
    return;
  }

  const pct = proxima.progresso;
  const labelAcao = pct === 0 ? '▶ Começar trilha' : '▶ Continuar trilha';

  card.innerHTML = `
    <div class="label">⏭ ${pct === 0 ? 'SUGESTÃO DE INÍCIO' : 'CONTINUAR DE ONDE PAROU'}</div>
    <h3>${proxima.titulo}</h3>
    <p>${proxima.descricao}</p>
    <div class="next-study-meta">
      <span>📚 ${proxima.totalModulos} módulos</span>
      <span>⏱ ${formataDuracao(proxima.duracaoMin)}</span>
      <span>🎯 ${proxima.nivel}</span>
    </div>
    <div style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;font-size:.75rem;color:rgba(255,255,255,.7);margin-bottom:6px;">
        <span>Progresso</span>
        <span>${pct}%</span>
      </div>
      <div class="progress-bar" style="background:rgba(255,255,255,.2);">
        <div class="progress-fill" style="background:rgba(255,255,255,.8);width:${pct || 2}%;"></div>
      </div>
    </div>
    <a href="aula.html?trilha=${proxima.id}" class="btn-continue">${labelAcao}</a>
  `;
}

// ============================================================
// Atividades recentes — do localStorage
// ============================================================
function renderAtividades() {
  const container = document.getElementById('activityList');
  if (!container) return;

  const estado = getEstado();
  const atividades = estado.atividades || [];

  if (atividades.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:32px 16px;">
        <div style="font-size:2rem;margin-bottom:10px;">📋</div>
        <p style="font-size:.85rem;color:var(--text-muted);">Nenhuma atividade ainda.<br>Comece uma trilha para ver seu histórico aqui.</p>
        <a href="trilhas.html" class="btn btn-primary btn-sm" style="margin-top:14px;display:inline-flex;">Explorar trilhas</a>
      </div>
    `;
    return;
  }

  container.innerHTML = atividades.map(a => `
    <div class="activity-item">
      <div class="activity-icon" style="background:${getCorBg(a.cor || 'indigo')};">${a.emoji}</div>
      <div class="activity-body">
        <p>${a.descricao}${a.trilha ? ` <em style="color:var(--text-muted);font-style:normal;">· ${a.trilha}</em>` : ''}</p>
        <span class="activity-time">🕒 ${a.tempo}</span>
      </div>
    </div>
  `).join('');
}

// ============================================================
// Desempenho em quizzes — do localStorage
// ============================================================
function renderQuizzes() {
  const container = document.getElementById('quizList');
  if (!container) return;

  const estado = getEstado();
  const historico = estado.quizHistorico || [];

  if (historico.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:32px 16px;">
        <div style="font-size:2rem;margin-bottom:10px;">🧪</div>
        <p style="font-size:.85rem;color:var(--text-muted);">Nenhum quiz realizado ainda.<br>Complete uma aula para desbloquear os quizzes.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = historico.slice(0, 5).map(q => {
    const pct = Math.round((q.acertos / q.total) * 100);
    const cls = getScoreClass(q.acertos, q.total);
    return `
      <div class="quiz-performance">
        <div class="quiz-perf-left">
          <div class="quiz-title">${q.titulo}</div>
          <div class="quiz-info">📁 ${q.trilha} &nbsp;·&nbsp; 📅 ${q.data}</div>
        </div>
        <div class="quiz-score ${cls}">${q.acertos}/${q.total}</div>
        <span class="badge-pill ${cls === 'excellent' ? 'success' : cls === 'good' ? 'primary' : 'warning'}">${pct}%</span>
      </div>
    `;
  }).join('');
}

// ============================================================
// Indicadores de domínio — calculados do progresso real
// ============================================================
function renderDominios() {
  const container = document.getElementById('domainList');
  if (!container) return;

  const trilhas = getTrilhasComProgresso();
  const algumProgresso = trilhas.some(t => t.progresso > 0);

  if (!algumProgresso) {
    container.innerHTML = `
      <div style="text-align:center;padding:24px 16px;">
        <p style="font-size:.85rem;color:var(--text-muted);">Os indicadores de domínio aparecerão conforme você avançar nas trilhas.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = trilhas.map(t => `
    <div class="domain-item">
      <div class="domain-header">
        <span class="domain-name">${t.emoji} ${t.titulo}</span>
        <span class="domain-pct">${t.progresso}%</span>
      </div>
      <div class="progress-bar" style="height:8px;">
        <div class="progress-fill ${t.cor}" style="width:${t.progresso || 0}%;transition:width .6s ease;"></div>
      </div>
    </div>
  `).join('');
}

// ============================================================
// Helper interno
// ============================================================
function _setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
