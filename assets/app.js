/* =========================================
   DidáticaIA v4.0 — Portal Coordenador & Docentes
   app.js modular: login (validação, Enter, loading,
   fechamento automático), versões, tooltips, decks
   ========================================= */
'use strict';

/* ---------- Configuração ---------- */
const CONFIG = {
    versions: [
        { id: 'v1', title: 'Completa Densa', desc: 'Estrutura institucional MIV PMMG (02 Apresentação Padrão Editável 27), cores heráldicas PMMG, sem limite de caracteres por slide, com todas as anotações, comentários e doutrina exaustiva.', tags: ['MIV PMMG', 'Densa', 'Doutrina exaustiva'], status: 'homologado', decks: 3 },
        { id: 'v2', title: 'Intermediária Visual', desc: 'Estrutura MIV PMMG conciliando textos explicativos, esquemas didáticos, ilustrações RUIPM V2 e acompanhamento da Apostila Ilustrada.', tags: ['MIV PMMG', 'Visual', 'RUIPM V2'], status: 'homologado', decks: 3 },
        { id: 'v3', title: 'Sintética por Tópicos', desc: 'Estrutura MIV PMMG focada em tópicos (bullet points) e elementos visuais diretos, apoiada na Apostila Completa.', tags: ['MIV PMMG', 'Sintética', 'Apostila Completa'], status: 'homologado', decks: 3 },
        { id: 'v4', title: 'Criativa Livre', desc: 'Liberdade criativa total de layout (sem as amarras do template padrão MIV), enriquecida com design futurista e elementos gráficos 3D.', tags: ['Layout livre', 'Futurista', '3D'], status: 'pendente', decks: 3 },
        { id: 'v5', title: 'Criativa Sintética Heráldica', desc: 'Liberdade criativa de layout (como na V4), com limitação de texto por slide e rigorosamente ancorada nas cores heráldicas da PMMG (cáqui, carvão, dourado).', tags: ['Layout livre', 'Heráldica', 'Cores PMMG'], status: 'pendente', decks: 3 },
    ],
    driveBaseUrl: 'https://drive.google.com/drive/folders/',
    driveUrls: {}, // Coordenador: preencha com os links institucionais, ex.: { 'v1-1': 'https://drive.google.com/...' }
    pptxBaseUrl: 'assets/slides/',
    pdfBaseUrl: 'assets/slides/',
    sessionKey: 'didaticaia_v4_session',
    minPasswordLength: 6,
    minNumberLength: 5,
};

const LEGAL_ARTICLES = window.LEGAL_ARTICLES_DB || {
    art9: { title: 'Art. 9º — Código Penal Militar', texto: 'Art. 9º. Considera-se crime militar em tempo de paz o praticado por militar contra militar, ou por civil contra militar, em razão do serviço, ou em lugar sujeito à administração militar, ou ainda o praticado por militar contra civil, quando a conduta estiver relacionada com o serviço militar.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: condenação de CPU por dormir em serviço durante plantão noturno, configurando negligência no dever de vigilância militar.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art163: { title: 'Art. 163 — Código Penal Militar', texto: 'Art. 163. Recusar o subordinado, sem motivo justo, cumprir ordem emanada de superior hierárquico: Pena — detenção, de seis meses a dois anos, se a ordem não é relativa ao serviço militar; e reclusão, de dois a quatro anos, se é.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: recusa reiterada de obediência a ordem de serviço em operação de garantia da lei e da ordem.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art187: { title: 'Art. 187 — Código Penal Militar', texto: 'Art. 187. Abandonar o militar o posto, a guarda ou a vigilância a que estiver designado: Pena — detenção, de seis meses a dois anos.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: abandono de posto de sentinela em quartel durante turno de noite.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art203: { title: 'Art. 203 — Código Penal Militar', texto: 'Art. 203. Deserção: Pena — reclusão, de dois a quatro anos, se o militar se ausentar da unidade ou do serviço por mais de trinta dias.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: atestado médico particular apresentado para justificar ausência prolongada configurando deserção.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art226: { title: 'Art. 226 — Código Penal Militar', texto: 'Art. 226. Invasão de domicílio: Pena — detenção, de seis meses a dois anos, se o militar, sem autorização legal, entrar em domicílio alheio ou nele permanecer contra a vontade do morador.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: busca domiciliar sem mandado realizada por militar em serviço.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art298: { title: 'Art. 298 — Código Penal Militar', texto: 'Art. 298. Desacato: Pena — detenção, de seis meses a dois anos, se o militar ofender a honra ou o decoro de superior hierárquico, na presença de outros militares.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: concussão em blitz policial militar com exigência de vantagem indevida.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art305: { title: 'Art. 305 — Código Penal Militar', texto: 'Art. 305. Peculato: Pena — reclusão, de dois a doze anos, e multa, se o militar, tendo a seu cargo, por qualquer motivo, dinheiro, valor ou qualquer bem móvel, se apropria dele, ou o desvia em proveito próprio ou alheio.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), atualizado pela Lei nº 14.688/2023.', jurisprudencia: 'TJMMG — Acórdão anonimizado: apropriação indevida de valores de rancho militar por sargento encarregado.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    lei13869: { title: 'Lei nº 13.869/2019 — Abuso de Autoridade', texto: 'Lei nº 13.869/2019 — Define o crime de abuso de autoridade, praticado por agente público que, no exercício de suas funções, comete ato contrário ao dever legal.', regencia: 'Lei nº 13.869, de 8 de julho de 2019.', jurisprudencia: 'TJMMG — Acórdão anonimizado: abuso de autoridade por militar em abordagem policial sem fundamentação legal.', link: 'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2019/lei/l13869.htm' },
    cf88: { title: 'Constituição Federal de 1988', texto: 'Constituição da República Federativa do Brasil de 1988 — Lei suprema do ordenamento jurídico brasileiro.', regencia: 'Constituição Federal de 1988.', jurisprudencia: 'TJMMG — Acórdão anonimizado: competência da Justiça Militar Estadual para crimes militares definidos em lei.', link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm' },
};

/* ---------- Estado ---------- */
let currentUser = { type: '', number: '', name: '' };
let currentVersion = 'v1';
let isAuthenticating = false;
let toastTimer = null;

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

function showToast(message, type = 'info') {
    const toast = $('toast'), icon = $('toast-icon'), msg = $('toast-message');
    if (!toast || !msg) return;
    if (icon) icon.textContent = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    msg.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 4500);
}

function setFieldError(inputId, errorId, message) {
    const input = $(inputId), error = $(errorId);
    if (input) {
        input.classList.toggle('error', Boolean(message));
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (error) error.textContent = message || '';
    return !message;
}

function showLoginFeedback(message, type = 'error') {
    const box = $('login-feedback');
    if (!box) return;
    box.hidden = !message;
    box.className = 'login-feedback login-feedback--' + type;
    box.textContent = message || '';
}

function setButtonLoading(btn, loading, loadingText) {
    if (!btn) return;
    const textEl = btn.querySelector('.btn-text');
    if (loading) {
        btn.dataset.originalText = textEl ? textEl.textContent : btn.textContent;
        if (textEl) textEl.textContent = loadingText || 'Autenticando…';
        else btn.textContent = loadingText || 'Autenticando…';
        btn.classList.add('is-loading');
        btn.disabled = true;
        btn.setAttribute('aria-busy', 'true');
    } else {
        const original = btn.dataset.originalText;
        if (original) { if (textEl) textEl.textContent = original; else btn.textContent = original; }
        btn.classList.remove('is-loading');
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
    }
}

/* ---------- Validação (tempo real) ---------- */
function validateNumber(showError = true) {
    const input = $('login-number');
    const digits = (input.value || '').replace(/\D/g, '');
    input.value = digits; // feedback em tempo real: só dígitos
    let msg = '';
    if (!digits) msg = 'Informe o seu número PM para continuar.';
    else if (digits.length < CONFIG.minNumberLength) msg = `O número PM deve ter ao menos ${CONFIG.minNumberLength} dígitos.`;
    return showError ? setFieldError('login-number', 'error-number', msg) : !msg;
}

function validatePassword(showError = true) {
    const input = $('login-password');
    const value = input.value || '';
    let msg = '';
    if (!value) msg = 'A senha é obrigatória. Digite sua senha de acesso.';
    else if (value.length < CONFIG.minPasswordLength) msg = `A senha deve ter ao menos ${CONFIG.minPasswordLength} caracteres.`;
    return showError ? setFieldError('login-password', 'error-password', msg) : !msg;
}

function validateForm() {
    const okNumber = validateNumber(true);
    const okPassword = validatePassword(true);
    return okNumber && okPassword;
}

/* ---------- Sessão / entrada na área restrita ---------- */
function enterPortal(user, { remember = false } = {}) {
    currentUser = user;
    const badge = $('user-badge'), name = $('user-name');
    if (badge) badge.textContent = user.name;
    if (name) name.textContent = user.name;

    try {
        const storage = remember ? localStorage : sessionStorage;
        storage.setItem(CONFIG.sessionKey, JSON.stringify({ type: user.type, number: user.number, name: user.name }));
    } catch (e) { /* armazenamento indisponível: segue sem persistir */ }

    const modal = $('login-modal');
    const portal = $('portal-app');
    // Fechamento automático do modal com animação de saída
    if (modal) {
        modal.classList.add('closing');
        setTimeout(() => {
            modal.classList.remove('active', 'closing');
            modal.classList.add('hidden');
            modal.setAttribute('aria-hidden', 'true');
        }, 320);
    }
    // Redirecionamento imediato para a área restrita
    if (portal) {
        portal.classList.remove('hidden');
        portal.classList.add('active');
    }
    document.body.classList.add('is-authenticated');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (location.hash !== '#portal') history.replaceState(null, '', '#portal');
    showToast(`Bem-vindo, ${user.name}! Acesso autorizado.`, 'success');
    const heading = document.querySelector('.hero-content h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
}

function exitPortal() {
    currentUser = { type: '', number: '', name: '' };
    try { localStorage.removeItem(CONFIG.sessionKey); sessionStorage.removeItem(CONFIG.sessionKey); } catch (e) { }
    const portal = $('portal-app'), modal = $('login-modal');
    if (portal) { portal.classList.add('hidden'); portal.classList.remove('active'); }
    document.body.classList.remove('is-authenticated');
    if (modal) {
        modal.classList.remove('hidden', 'closing');
        modal.classList.add('active');
        modal.removeAttribute('aria-hidden');
    }
    const num = $('login-number'), pwd = $('login-password');
    if (num) num.value = '';
    if (pwd) pwd.value = '';
    setFieldError('login-number', 'error-number', '');
    setFieldError('login-password', 'error-password', '');
    showLoginFeedback('');
    if (location.hash === '#portal') history.replaceState(null, '', location.pathname);
    showToast('Sessão encerrada. Até logo!', 'info');
    if (num) num.focus();
}

function restoreSession() {
    try {
        const raw = localStorage.getItem(CONFIG.sessionKey) || sessionStorage.getItem(CONFIG.sessionKey);
        if (!raw) return false;
        const saved = JSON.parse(raw);
        if (saved && saved.name) { enterPortal(saved); return true; }
    } catch (e) { /* ignora sessão inválida */ }
    return false;
}

/* ---------- Login ---------- */
function handleLoginSubmit(event) {
    event.preventDefault(); // Enter no teclado também dispara este submit
    if (isAuthenticating) return;
    showLoginFeedback('');

    if (!validateForm()) {
        showLoginFeedback('Verifique os campos destacados e tente novamente.', 'error');
        const card = document.querySelector('.login-card');
        if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
        const firstInvalid = document.querySelector('.form-input.error');
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    const type = $('login-type').value;
    const number = $('login-number').value.trim();
    const remember = $('remember-me') ? $('remember-me').checked : false;
    const btnLogin = $('btn-login');

    isAuthenticating = true;
    setButtonLoading(btnLogin, true, 'Autenticando…');
    showLoginFeedback('Autenticando suas credenciais. Aguarde…', 'info');

    // Autenticação local (substituir por chamada ao backend quando disponível)
    setTimeout(() => {
        isAuthenticating = false;
        setButtonLoading(btnLogin, false);
        showLoginFeedback('Autenticação realizada com sucesso. Redirecionando…', 'success');
        enterPortal({
            type: type === 'coordenador' ? 'coordenador' : 'docente',
            number,
            name: type === 'coordenador' ? 'Nº PM Coordenador' : 'Nº PM Docente',
        }, { remember });
    }, 900);
}

function initLogin() {
    const form = $('login-form');
    if (!form) return;

    // Envio pelo botão OU pela tecla Enter (submit nativo do form)
    form.addEventListener('submit', handleLoginSubmit);
    form.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isAuthenticating) {
            // Garante o envio mesmo se o foco estiver em select/botão
            if (e.target.tagName !== 'BUTTON') { e.preventDefault(); form.requestSubmit(); }
        }
    });

    // Feedback visual em tempo real
    const num = $('login-number'), pwd = $('login-password');
    if (num) {
        num.addEventListener('input', () => { validateNumber(true); showLoginFeedback(''); });
        num.addEventListener('blur', () => validateNumber(true));
    }
    if (pwd) {
        pwd.addEventListener('input', () => { validatePassword(true); showLoginFeedback(''); });
        pwd.addEventListener('blur', () => validatePassword(true));
    }

    // Mostrar/ocultar senha (acessível)
    const toggle = $('toggle-password');
    if (toggle && pwd) {
        toggle.addEventListener('click', () => {
            const show = pwd.getAttribute('type') === 'password';
            pwd.setAttribute('type', show ? 'text' : 'password');
            toggle.textContent = show ? '🙈' : '👁️';
            toggle.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
            pwd.focus();
        });
    }

    // Acesso de demonstração (com estado de carregamento)
    const btnDemo = $('btn-demo');
    if (btnDemo) {
        btnDemo.addEventListener('click', () => {
            if (isAuthenticating) return;
            isAuthenticating = true;
            setButtonLoading(btnDemo, true, 'Entrando como demonstração…');
            setTimeout(() => {
                isAuthenticating = false;
                setButtonLoading(btnDemo, false);
                enterPortal({ type: 'coordenador', number: 'DEMO', name: 'Nº PM Coordenador (Demo)' });
            }, 600);
        });
    }

    // Esqueci minha senha
    const forgot = $('forgot-link');
    if (forgot) {
        forgot.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginFeedback('Para redefinir sua senha, procure a coordenação da EFAS/APM-PMMG ou o suporte de TI da PMMG.', 'info');
        });
    }

    const btnLogout = $('btn-logout');
    if (btnLogout) btnLogout.addEventListener('click', exitPortal);

    // Foco inicial acessível
    if (num) num.focus();
}

/* ---------- Painel de versões ---------- */
function initVersionPanel() {
    const panel = $('version-panel');
    const openBtn = $('btn-version-panel'), closeBtn = $('btn-close-version-panel');
    if (!panel) return;
    if (openBtn) openBtn.addEventListener('click', () => panel.classList.add('active'));
    if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.remove('active'));
    panel.addEventListener('click', (e) => { if (e.target === panel) panel.classList.remove('active'); });
}

function renderVersionPanel() {
    const grid = $('version-grid');
    if (!grid) return;
    grid.innerHTML = '';
    CONFIG.versions.forEach((v) => {
        const card = document.createElement('div');
        card.className = 'version-card';
        card.innerHTML = `
      <div class="version-header"><span class="version-badge">${v.id.toUpperCase()}</span><span class="version-title">${v.title}</span></div>
      <p class="version-desc">${v.desc}</p>
      <div class="version-tags">${v.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="version-actions">
        <button class="btn-version-action btn-visualizar" onclick="loadDeck('${v.id}',1)">👁️ Visualizar</button>
        <button class="btn-version-action btn-drive" onclick="openDrive('${v.id}',1)">🌐 Drive</button>
        <button class="btn-version-action btn-pptx" onclick="downloadPPTX('${v.id}',1)">📄 PPTX</button>
        <button class="btn-version-action btn-pdf" onclick="downloadPDF('${v.id}',1)">📥 PDF</button>
      </div>
      <div class="version-status"><span class="status-dot ${v.status === 'homologado' ? 'status-homologado' : 'status-pendente'}"></span><span class="status-text">${v.status === 'homologado' ? 'Homologado para docentes e discentes' : 'Pendente de homologação'}</span></div>`;
        grid.appendChild(card);
    });
}

/* ---------- Decks ---------- */
const DECK_THUMBS = { 1: 'media/slides/sl_d1_s04.webp', 2: 'media/slides/sl_d2_s01.webp', 3: 'media/slides/sl_d3_s01.webp' };
function renderVersionTabs(activeId) {
    const wrap = $('version-tabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    CONFIG.versions.forEach((v) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'version-tab' + (v.id === activeId ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', v.id === activeId ? 'true' : 'false');
        btn.innerHTML = `${v.id.toUpperCase()} <small>${v.title}</small>`;
        btn.addEventListener('click', () => selectVersion(v.id));
        wrap.appendChild(btn);
    });
}
window.selectVersion = function (versionId) { renderDecks(versionId); };
function renderDecks(versionId) {
    const version = CONFIG.versions.find((v) => v.id === versionId);
    const grid = $('decks-grid');
    if (!version || !grid) return;
    currentVersion = versionId;
    renderVersionTabs(versionId);
    grid.innerHTML = '';
    for (let i = 1; i <= version.decks; i++) {
        const card = document.createElement('div');
        card.className = 'deck-card';
        card.innerHTML = `
      <button type="button" class="deck-thumb" onclick="loadDeck('${versionId}',${i})" aria-label="Abrir Deck ${i} — ${version.title} em HTML">
        <img src="${DECK_THUMBS[i]}" alt="Slide de abertura do Deck ${i}" loading="lazy" />
      </button>
      <div class="deck-body">
        <div class="deck-header"><span class="deck-version">${versionId.toUpperCase()}</span><span class="deck-title">Deck ${i} — ${version.title}</span></div>
        <p class="deck-desc">${version.desc}</p>
        <p class="deck-meta">6 slides · HTML interativo, PPTX e PDF</p>
        <div class="deck-actions">
          <button class="btn-version-action btn-visualizar" onclick="loadDeck('${versionId}',${i})">👁️ Visualizar</button>
          <button class="btn-version-action btn-drive" onclick="openDrive('${versionId}',${i})">🌐 Drive</button>
          <button class="btn-version-action btn-pptx" onclick="downloadPPTX('${versionId}',${i})">📄 PPTX</button>
          <button class="btn-version-action btn-pdf" onclick="downloadPDF('${versionId}',${i})">📥 PDF</button>
        </div>
      </div>`;
        grid.appendChild(card);
    }
}

/* Nomes canônicos: deck-01_V1_DPM_CFS2027_EFAS.pptx (padding + maiúsculas) */
function deckFileName(versionId, deckNum, ext) {
    const pad = String(deckNum).padStart(2, '0');
    return `deck-${pad}_${String(versionId).toUpperCase()}_DPM_CFS2027_EFAS.${ext}`;
}
function deckHtmlUrl(versionId, deckNum) {
    const pad = String(deckNum).padStart(2, '0');
    return `slides-html/${String(versionId).toLowerCase()}/deck-${pad}.html`;
}
window.loadDeck = function (versionId, deckNum = 1) {
    renderDecks(versionId);
    const panel = $('version-panel');
    if (panel) panel.classList.remove('active');
    window.open(deckHtmlUrl(versionId, deckNum), '_blank', 'noopener');
    showToast(`Abrindo Deck ${deckNum} — Versão ${versionId.toUpperCase()} (HTML nativo)…`, 'info');
};
window.openDrive = function (versionId, deckNum = 1) {
    const configured = (CONFIG.driveUrls || {})[`${versionId}-${deckNum}`];
    if (configured) { window.open(configured, '_blank', 'noopener'); return; }
    // Sem pasta institucional configurada: abre o Drive e baixa o PPTX para upload/arrastar
    window.open('https://drive.google.com/drive/u/0/my-drive', '_blank', 'noopener');
    downloadFile(`${CONFIG.pptxBaseUrl}${deckFileName(versionId, deckNum, 'pptx')}`, 'PPTX');
    showToast('Drive aberto e PPTX baixado: arraste o arquivo para a pasta institucional.', 'info');
};
function downloadFile(url, label) {
    fetch(url, { method: 'HEAD' })
        .then((res) => {
            if (!res.ok) throw new Error('not-found');
            const a = document.createElement('a');
            a.href = url; a.download = url.split('/').pop(); document.body.appendChild(a); a.click(); a.remove();
            showToast(`Baixando ${label}…`, 'success');
        })
        .catch(() => showToast(`Arquivo ${label} não encontrado no servidor. Contate a coordenação.`, 'error'));
}
window.downloadPPTX = function (versionId, deckNum = 1) { downloadFile(`${CONFIG.pptxBaseUrl}${deckFileName(versionId, deckNum, 'pptx')}`, 'PPTX'); };
window.downloadPDF = function (versionId, deckNum = 1) { downloadFile(`${CONFIG.pdfBaseUrl}${deckFileName(versionId, deckNum, 'pdf')}`, 'PDF'); };
window.downloadApostila = function () { showToast('Apostila em breve disponível para download no Google Drive institucional.', 'info'); };
window.renderDecks = renderDecks;

/* ---------- Tooltips normativos ---------- */
function initTooltips() {
    const popover = $('tooltip-popover');
    document.querySelectorAll('.legal-term').forEach((term) => {
        term.setAttribute('tabindex', '0');
        term.setAttribute('role', 'button');
        const open = () => showTooltip(term.getAttribute('data-article'));
        term.addEventListener('click', (e) => { e.preventDefault(); open(); });
        term.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    const closeBtn = $('btn-close-tooltip'), backdrop = $('tooltip-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', hideTooltip);
    if (backdrop) backdrop.addEventListener('click', hideTooltip);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTooltip(); });
    if (popover) {
        document.addEventListener('click', (e) => {
            if (popover.classList.contains('active') && !popover.contains(e.target)) hideTooltip();
        });
    }
}
function showTooltip(key) {
    const article = (typeof window.legalArticle === 'function' ? window.legalArticle(key) : null) || LEGAL_ARTICLES[key];
    const popover = $('tooltip-popover');
    if (!article || !popover) return;
    $('tooltip-article-title').textContent = article.title;
    $('tooltip-text-legal').textContent = article.texto;
    $('tooltip-regencia').textContent = article.regencia;
    $('tooltip-jurisprudencia').textContent = article.jurisprudencia;
    const link = $('tooltip-link-oficial');
    link.href = article.link;
    link.textContent = `Acessar no Planalto / ALMG — ${article.title}`;
    popover.classList.remove('hidden');
    popover.classList.add('active');
}
function hideTooltip() {
    const popover = $('tooltip-popover');
    if (popover) popover.classList.remove('active');
}

/* ---------- Apostila ---------- */
function initApostila() {
    const btn = $('btn-apostila'), section = $('apostila-section');
    if (!btn || !section) return;
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

/* ---------- Inicialização ---------- */
document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    initVersionPanel();
    initTooltips();
    initApostila();
    renderVersionPanel();
    renderVersionTabs('v1');
    renderDecks('v1');
    if (!restoreSession()) {
        const num = $('login-number');
        if (num) num.focus();
    }
});
