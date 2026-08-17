/* ============================================================
   RH PLATFORM — quiz.js
   Quiz interativo com feedback e resultado
   ============================================================ */

'use strict';

const MOCK_QUIZ = {
  titulo: 'Quiz — Rescisões Contratuais',
  trilha: 'Legislação Trabalhista',
  modulo: 'Módulo 5',
  perguntas: [
    {
      id: 1,
      texto: 'De acordo com o Art. 482 da CLT, qual das alternativas a seguir NÃO é considerada motivo para rescisão por justa causa do empregado?',
      opcoes: [
        'Improbidade',
        'Abandono de emprego',
        'Eliminação do posto de trabalho por automação',
        'Embriaguez habitual ou em serviço',
      ],
      correta: 2,
      explicacao: 'A eliminação do posto de trabalho por automação não é hipótese de justa causa do empregado — é situação que pode ensejar indenização (art. 7º, I da CF). As demais estão listadas no art. 482 da CLT.',
    },
    {
      id: 2,
      texto: 'Na rescisão por justa causa, quais verbas rescisórias o empregado tem direito a receber?',
      opcoes: [
        'Saldo de salário e 13º proporcional',
        'Saldo de salário, 13º proporcional e férias vencidas + 1/3',
        'Todos os itens anteriores mais FGTS',
        'Nenhuma verba, pois perdeu todos os direitos',
      ],
      correta: 1,
      explicacao: 'Na justa causa, o empregado recebe: saldo de salário, férias vencidas (se houver) + 1/3 e 13º salário proporcional. Não tem direito a aviso prévio indenizado, multa de 40% do FGTS nem seguro-desemprego.',
    },
    {
      id: 3,
      texto: 'O abandono de emprego, como hipótese de justa causa, geralmente é caracterizado pela ausência injustificada por quantos dias consecutivos?',
      opcoes: [
        '7 dias',
        '15 dias',
        '30 dias',
        '60 dias',
      ],
      correta: 2,
      explicacao: 'Embora a CLT não fixe prazo expresso, a jurisprudência majoritária consolidou o entendimento de que 30 dias de ausência injustificada caracterizam o abandono de emprego.',
    },
    {
      id: 4,
      texto: 'A rescisão indireta ocorre quando:',
      opcoes: [
        'O empregador demite o empregado sem justa causa',
        'O empregado pede demissão por vontade própria',
        'O empregador comete falta grave, dando ao empregado o direito de rescisão com todos os direitos',
        'As partes chegam a um acordo mútuo de rescisão',
      ],
      correta: 2,
      explicacao: 'A rescisão indireta (art. 483 da CLT) é a justa causa praticada pelo empregador. Nesse caso, o empregado pode rescindir o contrato e receber todos os direitos como se tivesse sido demitido sem justa causa.',
    },
    {
      id: 5,
      texto: 'Na rescisão por acordo entre empregado e empregador (art. 484-A da CLT, incluído pela Reforma Trabalhista de 2017), qual é a multa do FGTS que o empregado recebe?',
      opcoes: [
        '0% — não há multa',
        '20% sobre o saldo do FGTS',
        '40% sobre o saldo do FGTS',
        '50% sobre o saldo do FGTS',
      ],
      correta: 1,
      explicacao: 'Na rescisão por acordo mútuo (art. 484-A), o empregado recebe 20% de multa sobre o FGTS (metade dos 40%), pode sacar 80% do FGTS, mas não tem direito ao seguro-desemprego.',
    },
    {
      id: 6,
      texto: 'Qual é o prazo para o empregador pagar as verbas rescisórias após a rescisão do contrato?',
      opcoes: [
        'No dia imediato ao término do contrato',
        'Em até 5 dias corridos após o término do contrato',
        'Em até 10 dias corridos após o término do contrato',
        'Em até 30 dias corridos após o término do contrato',
      ],
      correta: 2,
      explicacao: 'De acordo com o art. 477, §6º da CLT (com redação da Reforma Trabalhista), as verbas rescisórias devem ser pagas em até 10 dias corridos a partir do término do contrato.',
    },
    {
      id: 7,
      texto: 'Na demissão sem justa causa, qual é o percentual da multa sobre o FGTS a que o empregado tem direito?',
      opcoes: [
        '10%',
        '20%',
        '40%',
        '50%',
      ],
      correta: 2,
      explicacao: 'Na rescisão sem justa causa, o empregado tem direito à multa de 40% sobre o saldo do FGTS, conforme art. 18, §1º da Lei 8.036/1990.',
    },
    {
      id: 8,
      texto: 'Qual das situações abaixo configura uma falta grave cometida pelo empregador (rescisão indireta)?',
      opcoes: [
        'Redução temporária do salário por crise econômica, com prévio acordo coletivo',
        'Exigir do empregado serviços superiores às suas forças, defesos por lei ou contrários ao contrato',
        'Alterar o horário de trabalho conforme necessidade do negócio',
        'Transferência de local de trabalho na mesma cidade',
      ],
      correta: 1,
      explicacao: 'O art. 483, "a" da CLT prevê que o empregado pode rescindir o contrato se forem exigidos serviços superiores às suas forças, defesos por lei, contrários à moral ou não previstos no contrato.',
    },
    {
      id: 9,
      texto: 'Empregado gestante pode ser dispensada por justa causa?',
      opcoes: [
        'Não, a gestante tem estabilidade absoluta e não pode ser dispensada em hipótese alguma',
        'Sim, a estabilidade da gestante não impede a dispensa por justa causa comprovada',
        'Não, mesmo com justa causa a gestante só pode ser dispensada após o nascimento do bebê',
        'Sim, mas somente se a justa causa for abandono de emprego',
      ],
      correta: 1,
      explicacao: 'A estabilidade da gestante (art. 10, II, "b" do ADCT) protege contra dispensa arbitrária ou sem justa causa. A dispensa por justa causa devidamente comprovada é permitida, pois não é arbitrária.',
    },
    {
      id: 10,
      texto: 'O pedido de demissão de empregado com mais de 1 ano de empresa deve ser:',
      opcoes: [
        'Formalizado apenas por e-mail corporativo',
        'Assistido pelo sindicato da categoria ou pela autoridade do Ministério do Trabalho',
        'Homologado obrigatoriamente no Ministério do Trabalho e Emprego',
        'Registrado em cartório de notas',
      ],
      correta: 1,
      explicacao: 'Antes da Reforma Trabalhista de 2017 era obrigatória a homologação no MTE. Após a Reforma, o art. 477 passou a exigir assistência do sindicato da categoria ou autoridade do MTE apenas para empregados com mais de 1 ano no emprego, garantindo que os direitos sejam observados.',
    },
  ],
};

// --- State ---
let estado = {
  perguntaAtual: 0,
  respostas: [],
  respondida: false,
  finalizado: false,
};

// --- Init ---
document.addEventListener('DOMContentLoaded', function () {
  if (!requireLogin()) return;
  initSidebarGlobal();
  renderQuiz();
});

function renderQuiz() {
  if (estado.finalizado) {
    renderResultado();
    return;
  }

  const q = MOCK_QUIZ.perguntas[estado.perguntaAtual];
  const total = MOCK_QUIZ.perguntas.length;
  const area = document.getElementById('quizArea');

  const letras = ['A', 'B', 'C', 'D'];

  const dotsHtml = MOCK_QUIZ.perguntas.map((_, i) => {
    let cls = '';
    if (i === estado.perguntaAtual) cls = 'current';
    else if (estado.respostas[i] !== undefined) {
      cls = estado.respostas[i] === MOCK_QUIZ.perguntas[i].correta ? 'correct' : 'wrong';
    }
    return `<div class="q-dot ${cls}">${i + 1}</div>`;
  }).join('');

  area.innerHTML = `
    <div class="quiz-progress-header">
      <div class="quiz-progress-top">
        <div>
          <div class="quiz-title-label">${MOCK_QUIZ.titulo}</div>
          <div style="font-size:.78rem;color:var(--text-muted);">📁 ${MOCK_QUIZ.trilha} · ${MOCK_QUIZ.modulo}</div>
        </div>
        <div class="quiz-counter">Questão ${estado.perguntaAtual + 1} de ${total}</div>
      </div>
      <div class="progress-bar" style="height:5px;margin-bottom:12px;">
        <div class="progress-fill indigo" style="width:${((estado.perguntaAtual) / total) * 100}%;"></div>
      </div>
      <div class="questions-dots">${dotsHtml}</div>
    </div>

    <div class="question-card">
      <div class="question-number">Questão ${estado.perguntaAtual + 1}</div>
      <div class="question-text">${q.texto}</div>

      <div class="options-list" id="optionsList">
        ${q.opcoes.map((op, i) => `
          <button class="option-btn" data-index="${i}" onclick="selecionarOpcao(${i})">
            <span class="opt-letter">${letras[i]}</span>
            <span class="opt-text">${op}</span>
          </button>
        `).join('')}
      </div>

      <div class="feedback-box" id="feedbackBox"></div>
    </div>

    <div class="quiz-actions">
      <div style="font-size:.82rem;color:var(--text-muted);">
        ${Object.keys(estado.respostas).length} respondidas · 
        ${Object.values(estado.respostas).filter((r, i) => r === MOCK_QUIZ.perguntas[i]?.correta).length} corretas
      </div>
      <button class="btn btn-primary" id="btnProxima" onclick="proximaPergunta()" style="display:none;">
        ${estado.perguntaAtual < total - 1 ? 'Próxima questão →' : 'Ver resultado 🏆'}
      </button>
    </div>
  `;
}

function selecionarOpcao(idx) {
  if (estado.respondida) return;
  estado.respondida = true;

  const q = MOCK_QUIZ.perguntas[estado.perguntaAtual];
  estado.respostas[estado.perguntaAtual] = idx;

  const botoes = document.querySelectorAll('.option-btn');
  botoes.forEach(btn => { btn.disabled = true; });

  const btnSelecionado = document.querySelector(`.option-btn[data-index="${idx}"]`);
  const btnCorreto    = document.querySelector(`.option-btn[data-index="${q.correta}"]`);
  const feedback      = document.getElementById('feedbackBox');
  const btnProxima    = document.getElementById('btnProxima');

  if (idx === q.correta) {
    btnSelecionado.classList.add('correct');
    feedback.className = 'feedback-box correct-fb show';
    feedback.innerHTML = `✅ <strong>Correto!</strong> ${q.explicacao}`;
  } else {
    btnSelecionado.classList.add('wrong');
    btnCorreto.classList.add('correct');
    feedback.className = 'feedback-box wrong-fb show';
    feedback.innerHTML = `❌ <strong>Incorreto.</strong> ${q.explicacao}`;
  }

  if (btnProxima) btnProxima.style.display = 'inline-flex';
}

function proximaPergunta() {
  estado.respondida = false;

  if (estado.perguntaAtual < MOCK_QUIZ.perguntas.length - 1) {
    estado.perguntaAtual++;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    estado.finalizado = true;
    salvarResultado();
    renderResultado();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function salvarResultado() {
  const acertos = Object.values(estado.respostas).filter((r, i) => r === MOCK_QUIZ.perguntas[i]?.correta).length;
  // Usa a função centralizada de app.js — salva no estado do aluno
  registrarQuiz(MOCK_QUIZ.titulo, MOCK_QUIZ.trilha, acertos, MOCK_QUIZ.perguntas.length);
}

function renderResultado() {
  const total   = MOCK_QUIZ.perguntas.length;
  const acertos = Object.values(estado.respostas).filter((r, i) => r === MOCK_QUIZ.perguntas[i]?.correta).length;
  const pct     = Math.round((acertos / total) * 100);
  const erros   = total - acertos;
  const xp      = acertos * 50;

  let msg, emoji;
  if (pct >= 90)      { msg = 'Excelente! Você domina o assunto.';       emoji = '🏆'; }
  else if (pct >= 70) { msg = 'Muito bom! Continue praticando.';          emoji = '🎯'; }
  else if (pct >= 50) { msg = 'Bom esforço! Vale revisar alguns pontos.'; emoji = '📚'; }
  else                { msg = 'Continue estudando, você vai melhorar!';   emoji = '💪'; }

  const area = document.getElementById('quizArea');

  area.innerHTML = `
    <div class="result-card fade-in-up">
      <div style="font-size:2.5rem;margin-bottom:8px;">${emoji}</div>
      <h2 class="result-msg">${msg}</h2>
      <p>Você concluiu o quiz <strong>${MOCK_QUIZ.titulo}</strong></p>

      <div class="result-score-circle" style="--pct:${pct}%;">
        <div class="result-score-inner">
          <span class="score-num">${acertos}/${total}</span>
          <span class="score-denom">${pct}%</span>
        </div>
      </div>

      <div class="result-badges">
        <div class="result-stat">
          <div class="rs-value" style="color:var(--success);">${acertos}</div>
          <div class="rs-label">Corretas</div>
        </div>
        <div class="result-stat">
          <div class="rs-value" style="color:var(--danger);">${erros}</div>
          <div class="rs-label">Erradas</div>
        </div>
        <div class="result-stat">
          <div class="rs-value" style="color:var(--warning);">+${xp}</div>
          <div class="rs-label">XP ganhos</div>
        </div>
        <div class="result-stat">
          <div class="rs-value" style="color:var(--primary);">${pct}%</div>
          <div class="rs-label">Aproveitamento</div>
        </div>
      </div>

      <div class="result-actions">
        <button class="btn btn-secondary" onclick="reiniciarQuiz()">🔁 Refazer quiz</button>
        <a href="progresso.html" class="btn btn-secondary">📊 Ver progresso</a>
        <a href="trilhas.html" class="btn btn-primary">🗺️ Continuar trilha</a>
      </div>
    </div>
  `;
}

function reiniciarQuiz() {
  estado = { perguntaAtual: 0, respostas: [], respondida: false, finalizado: false };
  renderQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
