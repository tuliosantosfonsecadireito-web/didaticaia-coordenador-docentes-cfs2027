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
    docVisKey: 'didaticaia_doc_vis_v1',
    editorDocsKey: 'didaticaia_editor_docs_v1',
    recursosKey: 'didaticaia_recursos_v1',
    filaKey: 'didaticaia_fila_docentes_v1',
    docentesAprovadosUrl: 'assets/docentes-aprovados.json',
    coordEmail: 'tuliosantosfonseca@pmmg.mg.gov.br',
    platformVersion: 'v6.6',
    infograficosUrl: 'assets/infograficos-catalogo.json',
    flashKey: 'didaticaia_flashcards_v1',
    minPasswordLength: 6,
    minNumberLength: 5,
};

const LEGAL_ARTICLES = window.LEGAL_ARTICLES_DB || {
    art9: { title: 'Art. 9º — Crimes militares em tempo de paz — Código Penal Militar', texto: 'Art. 9º. Consideram-se crimes militares, em tempo de paz: I — os crimes de que trata este Código, quando definidos de modo diverso na lei penal comum, ou nela não previstos, qualquer que seja o agente, salvo disposição especial; II — os crimes previstos neste Código e os previstos na legislação penal, quando praticados: a) por militar da ativa contra militar na mesma situação; b) por militar da ativa, em lugar sujeito à administração militar, contra militar da reserva ou reformado ou contra civil; c) por militar em serviço ou atuando em razão da função, em comissão de natureza militar, ou em formatura, ainda que fora do lugar sujeito à administração militar, contra militar da reserva, ou reformado, ou contra civil; d) por militar durante o período de manobras ou exercício, contra militar da reserva, ou reformado, ou contra civil; e) por militar contra o patrimônio sob a administração militar, ou contra a ordem administrativa militar; III — os crimes praticados por militar da reserva, ou reformado, ou por civil, contra as instituições militares, nos casos das alíneas a a d. § 1º: os crimes dolosos contra a vida cometidos por militares contra civil são da competência do Tribunal do Júri. § 2º: hipóteses de competência da Justiça Militar da União para dolosos contra a vida de militares das Forças Armadas contra civil (texto integral no CPM compilado).', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art163: { title: 'Art. 163 — Recusa de obediência — Código Penal Militar', texto: 'Art. 163. Recusar obedecer a ordem do superior sobre assunto ou matéria de serviço, ou relativamente a dever imposto em lei, regulamento ou instrução: Pena — detenção, de 1 a 2 anos, se o fato não constitui crime mais grave.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art187: { title: 'Art. 187 — Deserção — Código Penal Militar', texto: 'Art. 187. Ausentar-se o militar, sem licença, da unidade em que serve, ou do lugar em que deve permanecer, por mais de 8 dias: Pena — detenção, de 6 meses a 2 anos; se oficial, a pena é agravada.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art203: { title: 'Art. 203 — Dormir em serviço — Código Penal Militar', texto: 'Art. 203. Dormir o militar, quando em serviço, como oficial de quarto ou de ronda, ou em situação equivalente, ou, não sendo oficial, em serviço de sentinela, vigia, plantão às máquinas, ao leme, de ronda ou em qualquer serviço de natureza semelhante: Pena — detenção, de 3 meses a 1 ano.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art226: { title: 'Art. 226 — Violação de domicílio — Código Penal Militar', texto: 'Art. 226. Entrar ou permanecer, clandestina ou astuciosamente, ou contra a vontade expressa ou tácita de quem de direito, em casa alheia ou em suas dependências: Pena — detenção, até 3 meses. Forma qualificada (§ 1º): durante o repouso noturno, ou com emprego de violência ou de arma, ou mediante arrombamento, ou por duas ou mais pessoas: Pena — detenção, de 6 meses a 2 anos, além da pena correspondente à violência. A pena é aumentada de 1/3 se o fato é cometido por militar em serviço, fora dos casos legais ou com abuso de poder (§ 2º, Lei nº 14.688/2023). Não constitui crime a entrada durante o dia, com observância das formalidades legais, para prisão ou diligência, nem a qualquer hora para acudir vítima de desastre ou diante de infração sendo praticada (§ 3º).', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art298: { title: 'Art. 298 — Desacato a superior — Código Penal Militar', texto: 'Art. 298. Desacatar superior, ofendendo-lhe a dignidade ou o decoro, ou procurando deprimir-lhe a autoridade: Pena — reclusão, até 4 anos, se o fato não constitui crime mais grave. Parágrafo único: a pena é agravada, se o superior é oficial-general ou comandante da unidade a que pertence o agente.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    art305: { title: 'Art. 305 — Concussão — Código Penal Militar', texto: 'Art. 305. Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida: Pena — reclusão, de 2 a 8 anos.', regencia: 'Código Penal Militar (Decreto-Lei nº 1.001/1969), com a redação da Lei nº 14.688/2023. Texto conferido nas fichas corrigidas do curso (16/12/2026).', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001compilado.htm' },
    lei13869: { title: 'Lei nº 13.869/2019 — Abuso de Autoridade', texto: 'Lei nº 13.869/2019 — Define o crime de abuso de autoridade, praticado por agente público que, no exercício de suas funções, comete ato contrário ao dever legal.', regencia: 'Lei nº 13.869, de 5 de setembro de 2019.', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2019/lei/l13869.htm' },
    cf88: { title: 'Constituição Federal de 1988', texto: 'Constituição da República Federativa do Brasil de 1988 — Lei suprema do ordenamento jurídico brasileiro.', regencia: 'Constituição Federal de 1988.', jurisprudencia: 'Estude o artigo na seção Aulas: o crime abre com o infográfico e segue com os slides do módulo.', link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm' },
};

/* ---------- Estado ---------- */
let currentUser = { type: '', number: '', name: '' };
let approvedDocentesCache = null; // lista publicada (assets/docentes-aprovados.json)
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
    const raw = input.value || '';
    const digits = raw.replace(/\D/g, '');
    if (digits !== raw) {
        input.value = digits;
        const nh = $('number-helper');
        if (nh) nh.textContent = 'Caracteres não numéricos foram removidos — informe somente dígitos.';
    }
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
function enterPortal(user, { remember = false, persist = true } = {}) {
    currentUser = user;
    const badge = $('user-badge'), name = $('user-name');
    if (badge) badge.textContent = user.name;
    if (name) name.textContent = user.name;

    if (persist) {
        try {
            const storage = remember ? localStorage : sessionStorage;
            storage.setItem(CONFIG.sessionKey, JSON.stringify({ type: user.type, number: user.number, name: user.name }));
        } catch (e) { /* armazenamento indisponível: segue sem persistir */ }
    }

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
    applyProfileUI(user.type);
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
}

function restoreSession() {
    try {
        const raw = localStorage.getItem(CONFIG.sessionKey) || sessionStorage.getItem(CONFIG.sessionKey);
        if (!raw) return false;
        const saved = JSON.parse(raw);
        if (saved && saved.name && saved.type !== 'visitante') {
            if (saved.type === 'docente') {
                // Sessão de docente só é restaurada se o cadastro seguir aprovado.
                findApprovedDocente(saved.number).then((approved) => {
                    if (approved) enterPortal(saved);
                    else { try { localStorage.removeItem(CONFIG.sessionKey); sessionStorage.removeItem(CONFIG.sessionKey); } catch (e) { } showLoginFeedback('Seu cadastro de docente não consta mais como aprovado. Procure a coordenação.', 'error'); }
                });
                return true;
            }
            enterPortal(saved);
            return true;
        }
    } catch (e) { /* ignora sessão inválida */ }
    return false;
}

/* ---------- Catálogo de infográficos + flashcards (v6.3) ---------- */
let infoCatalog = [];
let infoFiltered = [];
let infoPos = 0;
function driveThumb(id, w) { return `https://drive.google.com/thumbnail?id=${id}&sz=w${w || 1200}`; }
function driveDownload(id) { return `https://drive.google.com/uc?export=download&id=${id}`; }
async function loadInfoCatalog() {
    try {
        const res = await fetch(CONFIG.infograficosUrl);
        if (!res.ok) return;
        const data = await res.json();
        infoCatalog = Array.isArray(data.infograficos) ? data.infograficos : [];
    } catch (e) { infoCatalog = []; }
    renderInfoCatalog();
    renderAulas();
}

/* ---------- Aulas: sequência com abertura por infográfico (v6.6) ---------- */
let aulasData = null;
let aulasDeck = 0;
let aulasPos = 0;
async function loadAulas() {
    try {
        const res = await fetch('assets/aulas-sequencia.json');
        if (!res.ok) return;
        aulasData = await res.json();
    } catch (e) { aulasData = null; }
    renderAulas();
}
function aulasSeq() {
    return (aulasData && aulasData.decks[aulasDeck]) ? aulasData.decks[aulasDeck].sequencia : [];
}
function renderAulas() {
    const sel = $('aulas-deck'), viewer = $('aulas-viewer'), pos = $('aulas-pos');
    if (!sel || !viewer) return;
    if (!aulasData) { viewer.innerHTML = '<p>Sequência de aulas indisponível no momento.</p>'; return; }
    if (!sel.options.length) {
        const vitrine = (currentUser.type || '') === 'visitante';
        aulasData.decks.forEach((d, i) => {
            if (vitrine && i > 0) return;
            const o = document.createElement('option'); o.value = i; o.textContent = d.nome; sel.appendChild(o);
        });
        sel.addEventListener('change', () => { aulasDeck = Number(sel.value); aulasPos = 0; renderAulas(); });
        $('aulas-prev').addEventListener('click', () => { if (aulasPos > 0) { aulasPos--; renderAulas(); } });
        $('aulas-next').addEventListener('click', () => { if (aulasPos < aulasSeq().length - 1) { aulasPos++; renderAulas(); } });
        document.addEventListener('keydown', (e) => {
            const sec = $('aulas'); if (!sec) return;
            const r = sec.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            if (e.key === 'ArrowRight' && aulasPos < aulasSeq().length - 1) { aulasPos++; renderAulas(); }
            if (e.key === 'ArrowLeft' && aulasPos > 0) { aulasPos--; renderAulas(); }
        });
    }
    const seq = aulasSeq();
    if (!seq.length) { viewer.innerHTML = '<p>Sem slides nesta unidade.</p>'; return; }
    aulasPos = Math.max(0, Math.min(aulasPos, seq.length - 1));
    const item = seq[aulasPos];
    if (pos) pos.textContent = (aulasPos + 1) + ' de ' + seq.length;
    const type = currentUser.type || 'discente';
    if (item.tipo === 'infografico') {
        const infos = item.infograficos.map((inf) => {
            const cat = infoCatalog.find((c) => c.driveId === inf.driveId);
            const rotulo = cat ? cat.rotulo : inf.arquivo.replace(/_/g, ' ').replace(/\.jpg$/, '');
            return '<figure class="aulas-info"><img src="' + driveThumb(inf.driveId, 1200) + '" alt="' + rotulo + '">' +
                '<figcaption>' + rotulo + ' · <a href="' + driveDownload(inf.driveId) + '" target="_blank" rel="noopener">baixar</a></figcaption></figure>';
        }).join('');
        viewer.innerHTML = '<div class="aulas-open"><p class="aulas-kicker">Abertura do crime · Art. ' + item.artigo + ' do CPM</p>' +
            '<h3>Art. ' + item.artigo + ' — infográfico Visual Law</h3>' + infos +
            '<p class="aulas-hint">Observe a cena, a conduta típica e a pena. Avance para os slides do conteúdo.</p></div>';
        return;
    }
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const corpo = item.corpo.split(/\n\s*\n/).map((p) => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
    const notas = ((type === 'docente' || type === 'coordenador') && item.notas) ? '<aside class="aulas-notas"><strong>Notas do apresentador:</strong> ' + esc(item.notas) + '</aside>' : '';
    viewer.innerHTML = '<article class="aulas-slide"><p class="aulas-kicker">' + aulasData.decks[aulasDeck].nome + ' · Slide ' + item.n + (item.modulo ? ' · Módulo ' + String(item.modulo).padStart(2, '0') : '') + '</p>' +
        corpo + notas + '</article>';
}
function renderInfoCatalog() {
    const grid = $('info-grid'); if (!grid) return;
    const q = normalizeText(($('info-search') || {}).value || '');
    infoFiltered = infoCatalog.filter((it) => !q || normalizeText(it.rotulo + ' ' + it.artigo).includes(q));
    const count = $('info-count');
    if (count) count.textContent = infoCatalog.length ? `${infoFiltered.length} de ${infoCatalog.length} infográficos — um por conduta típica, penas conferidas no CPM vigente.` : 'Catálogo de infográficos indisponível no momento.';
    grid.innerHTML = '';
    let lastArt = null;
    infoFiltered.forEach((it, idx) => {
        if (it.artigo !== lastArt) {
            const h = document.createElement('h3'); h.className = 'info-group-title'; h.textContent = `Art. ${it.artigo} do CPM`;
            grid.appendChild(h); lastArt = it.artigo;
        }
        const card = document.createElement('button'); card.type = 'button'; card.className = 'info-card';
        const img = document.createElement('img'); img.loading = 'lazy'; img.src = driveThumb(it.driveId, 400); img.alt = it.rotulo; card.appendChild(img);
        const lab = document.createElement('span'); lab.className = 'info-card-label'; lab.textContent = it.rotulo; card.appendChild(lab);
        card.addEventListener('click', () => openInfoViewer(idx));
        grid.appendChild(card);
    });
}
function openInfoViewer(idx) {
    if (!infoFiltered.length) return;
    infoPos = Math.max(0, Math.min(idx, infoFiltered.length - 1));
    const it = infoFiltered[infoPos];
    $('info-viewer-title').textContent = it.rotulo;
    $('info-viewer-img').src = driveThumb(it.driveId, 1600);
    $('btn-info-download').href = driveDownload(it.driveId);
    $('info-viewer-pos').textContent = `${infoPos + 1} de ${infoFiltered.length} no filtro atual.`;
    $('info-viewer').classList.add('active');
}
function initInfoViewer() {
    const close = $('btn-close-info-viewer'); if (close) close.addEventListener('click', () => $('info-viewer').classList.remove('active'));
    const viewer = $('info-viewer'); if (viewer) viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.classList.remove('active'); });
    const prev = $('btn-info-prev'); if (prev) prev.addEventListener('click', () => openInfoViewer(infoPos - 1));
    const next = $('btn-info-next'); if (next) next.addEventListener('click', () => openInfoViewer(infoPos + 1));
    const search = $('info-search'); if (search) search.addEventListener('input', renderInfoCatalog);
    document.addEventListener('keydown', (e) => {
        if ($('info-viewer') && $('info-viewer').classList.contains('active')) {
            if (e.key === 'ArrowLeft') openInfoViewer(infoPos - 1);
            if (e.key === 'ArrowRight') openInfoViewer(infoPos + 1);
            if (e.key === 'Escape') $('info-viewer').classList.remove('active');
        }
    });
}

/* Flashcards: frente = artigo; verso = texto + regência. D+1/D+7/D+15. */
function flashState() { try { return JSON.parse(localStorage.getItem(CONFIG.flashKey) || '{}'); } catch (e) { return {}; } }
function saveFlashState(s) { try { localStorage.setItem(CONFIG.flashKey, JSON.stringify(s)); } catch (e) { } }
function flashDueList() {
    const st = flashState(); const now = Date.now();
    return Object.keys(LEGAL_ARTICLES).filter((k) => !st[k] || !st[k].due || st[k].due <= now);
}
let flashCurrent = null;
let flashRevealed = false;
function renderFlash() {
    const box = $('flash-card'), actions = $('flash-actions'), count = $('flash-count');
    if (!box || !actions) return;
    const keys = Object.keys(LEGAL_ARTICLES);
    const due = flashDueList();
    if (count) count.textContent = `${due.length} artigo(s) para revisar agora, de ${keys.length} no baralho.`;
    if (!flashCurrent || !due.includes(flashCurrent)) flashCurrent = due[0] || null;
    flashRevealed = false;
    actions.innerHTML = '';
    if (!flashCurrent) { box.innerHTML = '<p class="doc-note">Baralho em dia: nenhum artigo vencido para revisão.</p>'; return; }
    const a = LEGAL_ARTICLES[flashCurrent];
    box.innerHTML = '';
    const front = document.createElement('div'); front.className = 'flash-front';
    front.innerHTML = `<span class="doc-badge">Artigo prioritário</span><h3>${a.title}</h3><p>Recite a conduta típica, a pena e a regência. Depois revele para conferir.</p>`;
    box.appendChild(front);
    const reveal = document.createElement('button'); reveal.type = 'button'; reveal.className = 'btn-version-action btn-visualizar'; reveal.textContent = 'Revelar verso';
    reveal.addEventListener('click', () => {
        if (flashRevealed) return; flashRevealed = true;
        const back = document.createElement('div'); back.className = 'flash-back';
        back.innerHTML = `<p><strong>Texto:</strong> ${a.texto}</p><p><strong>Regência:</strong> ${a.regencia}</p><p><strong>Jurisprudência:</strong> ${a.jurisprudencia}</p>`;
        box.appendChild(back);
        reveal.remove();
        [['Errei — D+1', 1], ['Quase — D+7', 7], ['Acertei — D+15', 15]].forEach(([label, days]) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-version-action btn-drive'; b.textContent = label;
            b.addEventListener('click', () => {
                const st = flashState(); st[flashCurrent] = { due: Date.now() + days * 86400000, last: label };
                saveFlashState(st); flashCurrent = null; renderFlash();
            });
            actions.appendChild(b);
        });
    });
    actions.appendChild(reveal);
}

/* ---------- Fila de aprovação de docentes ---------- */
function paOptions() {
    const opts = ['A definir'];
    for (let i = 1; i <= 17; i++) opts.push('PA-' + String(i).padStart(2, '0'));
    return opts;
}
function fillPaSelects() {
    ['req-pa', 'fila-manual-pa'].forEach((id) => {
        const sel = $(id); if (!sel) return;
        sel.innerHTML = '';
        paOptions().forEach((p) => {
            const o = document.createElement('option');
            o.value = p; o.textContent = p === 'A definir' ? (id === 'req-pa' ? 'A definir com a coordenação' : 'PA a definir') : p;
            sel.appendChild(o);
        });
    });
}
function getFila() {
    try { return JSON.parse(localStorage.getItem(CONFIG.filaKey) || '[]'); } catch (e) { return []; }
}
function setFila(items) {
    try { localStorage.setItem(CONFIG.filaKey, JSON.stringify(items)); } catch (e) { }
}
function normalizeNumber(n) { return String(n || '').replace(/\D/g, ''); }
function filaFind(number) {
    const num = normalizeNumber(number);
    return getFila().find((d) => normalizeNumber(d.numero) === num) || null;
}
async function loadApprovedDocentes(force = false) {
    if (approvedDocentesCache && !force) return approvedDocentesCache;
    try {
        const resp = await fetch(CONFIG.docentesAprovadosUrl + '?v=' + Date.now(), { cache: 'no-store' });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const data = await resp.json();
        approvedDocentesCache = Array.isArray(data.docentes) ? data.docentes : [];
    } catch (e) {
        // Sem lista publicada acessível: vale apenas o que a coordenação aprovou neste navegador.
        approvedDocentesCache = getFila().filter((d) => d.status === 'aprovado')
            .map((d) => ({ numero: d.numero, nome: d.nome, pa: d.pa, status: 'ativo' }));
    }
    return approvedDocentesCache;
}
async function findApprovedDocente(number) {
    const num = normalizeNumber(number);
    const list = await loadApprovedDocentes();
    const hit = list.find((d) => normalizeNumber(d.numero) === num && (d.status || 'ativo') === 'ativo');
    if (hit) return hit;
    // Aprovado neste navegador, ainda não publicado: reconhece para não travar o fluxo local.
    const local = filaFind(num);
    if (local && local.status === 'aprovado') return { numero: local.numero, nome: local.nome, pa: local.pa, status: 'ativo', local: true };
    return null;
}
function buildRequestText(req) {
    return [
        'SOLICITAÇÃO DE CADASTRO — DOCENTE DPM CFS 2027 (DidáticaIA)',
        'Nome: ' + req.nome,
        'Nº PM: ' + req.numero,
        'E-mail: ' + req.email,
        'PA pretendido: ' + req.pa,
        'Justificativa: ' + (req.justificativa || '—'),
        'Data da solicitação: ' + new Date(req.data).toLocaleString('pt-BR'),
    ].join('\n');
}
function parseRequestText(text) {
    const grab = (re) => { const m = String(text || '').match(re); return m ? m[1].trim() : ''; };
    const nome = grab(/Nome:\s*(.+)/i);
    const numero = normalizeNumber(grab(/(?:N[ºo°.]?\s*PM|Número PM|Numero PM):\s*([\d.\-]+)/i));
    const email = grab(/E-?mail:\s*(\S+)/i);
    const pa = grab(/PA pretendido:\s*(.+)/i) || 'A definir';
    const justificativa = grab(/Justificativa:\s*(.+)/i);
    if (!nome || !numero) return null;
    return { nome, numero, email, pa, justificativa: justificativa === '—' ? '' : justificativa };
}
function addToFila(req) {
    const items = getFila();
    const existing = items.find((d) => normalizeNumber(d.numero) === normalizeNumber(req.numero));
    if (existing) {
        Object.assign(existing, req, { status: existing.status === 'aprovado' ? 'aprovado' : 'pendente', data: req.data || existing.data });
        setFila(items);
        return existing;
    }
    const entry = Object.assign({ id: 'doc-' + Date.now() + '-' + Math.floor(Math.random() * 1e4), status: 'pendente', data: new Date().toISOString() }, req);
    items.push(entry);
    setFila(items);
    return entry;
}
function setFilaStatus(id, status) {
    const items = getFila();
    const it = items.find((d) => d.id === id);
    if (!it) return;
    it.status = status;
    it.decisaoData = new Date().toISOString();
    setFila(items);
    renderFila();
    renderResumo();
}
function filaItemHtml(d, actions) {
    const when = d.data ? new Date(d.data).toLocaleString('pt-BR') : '—';
    return '<div class="fila-item"><div class="fila-item-main"><strong>' + escapeHtml(d.nome) + '</strong>' +
        '<span class="doc-folder">Nº PM ' + escapeHtml(d.numero) + (d.email ? ' · ' + escapeHtml(d.email) : '') + ' · ' + escapeHtml(d.pa || 'A definir') + '</span>' +
        (d.justificativa ? '<span class="doc-note">' + escapeHtml(d.justificativa) + '</span>' : '') +
        '<span class="doc-folder">Solicitado em ' + escapeHtml(when) + '</span></div>' +
        '<div class="fila-item-actions">' + actions + '</div></div>';
}
function renderFila() {
    const pendingEl = $('fila-pending'), approvedEl = $('fila-approved');
    if (!pendingEl || !approvedEl) return;
    const items = getFila();
    const pending = items.filter((d) => d.status === 'pendente');
    const approved = items.filter((d) => d.status === 'aprovado');
    const rejected = items.filter((d) => d.status === 'rejeitado');
    const pc = $('fila-pending-count'), ac = $('fila-approved-count');
    if (pc) pc.textContent = '(' + pending.length + ')';
    if (ac) ac.textContent = '(' + approved.length + ')';
    const navFilaBadge = $('nav-fila');
    if (navFilaBadge) navFilaBadge.textContent = pending.length ? `Fila de aprovação (${pending.length})` : 'Fila de aprovação';
    pendingEl.innerHTML = pending.length
        ? pending.map((d) => filaItemHtml(d,
            '<button type="button" class="btn-version-action btn-visualizar" data-fila-approve="' + d.id + '">Aprovar</button>' +
            '<button type="button" class="btn-version-action btn-pdf" data-fila-reject="' + d.id + '">Rejeitar</button>')).join('')
        : '<p class="doc-note">Nenhuma solicitação aguardando decisão.</p>';
    approvedEl.innerHTML = approved.length
        ? approved.map((d) => filaItemHtml(d,
            '<button type="button" class="btn-version-action btn-pdf" data-fila-revoke="' + d.id + '">Revogar</button>')).join('')
        : '<p class="doc-note">Nenhum docente aprovado ainda nesta fila.</p>';
    if (rejected.length) {
        approvedEl.innerHTML += '<p class="doc-note">Rejeitados: ' + rejected.map((d) => escapeHtml(d.nome) + ' (Nº PM ' + escapeHtml(d.numero) + ')').join('; ') + '.</p>';
    }
    pendingEl.querySelectorAll('[data-fila-approve]').forEach((b) => b.addEventListener('click', () => { setFilaStatus(b.getAttribute('data-fila-approve'), 'aprovado'); showToast('Docente aprovado. Gere e publique a lista atualizada.', 'success'); }));
    pendingEl.querySelectorAll('[data-fila-reject]').forEach((b) => b.addEventListener('click', () => { setFilaStatus(b.getAttribute('data-fila-reject'), 'rejeitado'); showToast('Solicitação rejeitada.', 'info'); }));
    approvedEl.querySelectorAll('[data-fila-revoke]').forEach((b) => b.addEventListener('click', () => { setFilaStatus(b.getAttribute('data-fila-revoke'), 'pendente'); showToast('Aprovação revogada: voltou para a fila. Republique a lista.', 'info'); }));
}
function buildApprovedJson() {
    const approved = getFila().filter((d) => d.status === 'aprovado')
        .map((d) => ({ numero: normalizeNumber(d.numero), nome: d.nome, pa: d.pa || 'A definir', status: 'ativo' }));
    return JSON.stringify({ atualizado: new Date().toISOString().slice(0, 10), docentes: approved }, null, 2);
}
function initFila() {
    fillPaSelects();
    const toggle = $('btn-request-toggle'), panel = $('request-form');
    if (toggle && panel) {
        toggle.addEventListener('click', () => {
            const open = panel.classList.toggle('hidden') === false;
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open) { const n = $('req-name'); if (n) n.focus(); }
        });
    }
    const form = $('request-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = ($('req-name').value || '').trim();
            const numero = normalizeNumber($('req-number').value);
            const email = ($('req-email').value || '').trim();
            const pa = $('req-pa').value;
            const justificativa = ($('req-note').value || '').trim();
            const fb = $('request-feedback');
            const showFb = (msg, type) => { if (fb) { fb.hidden = !msg; fb.className = 'login-feedback login-feedback--' + type; fb.textContent = msg; } };
            let ok = true;
            ok = setFieldError('req-name', 'error-req-name', nome ? '' : 'Informe o nome completo.') && ok;
            ok = setFieldError('req-number', 'error-req-number', numero.length >= CONFIG.minNumberLength ? '' : 'Informe o número PM (só dígitos).') && ok;
            ok = setFieldError('req-email', 'error-req-email', /.+@.+\..+/.test(email) ? '' : 'Informe um e-mail válido.') && ok;
            if (!ok) { showFb('Verifique os campos destacados.', 'error'); return; }
            const req = addToFila({ nome, numero, email, pa, justificativa, data: new Date().toISOString() });
            const text = buildRequestText(req);
            const out = $('request-output'), txt = $('request-text'), mail = $('request-mailto');
            if (out) out.classList.remove('hidden');
            if (txt) txt.value = text;
            if (mail) mail.href = 'mailto:' + CONFIG.coordEmail + '?subject=' + encodeURIComponent('Solicitação de cadastro de docente — DPM CFS 2027 — ' + nome) + '&body=' + encodeURIComponent(text);
            showFb('Solicitação registrada. Envie-a à coordenação pelo e-mail ou copie o texto. O acesso de docente é liberado após a aprovação e a publicação da lista.', 'success');
            showToast('Solicitação de cadastro registrada.', 'success');
        });
    }
    const copyBtn = $('btn-request-copy');
    if (copyBtn) copyBtn.addEventListener('click', async () => {
        const txt = $('request-text');
        try { await navigator.clipboard.writeText(txt.value); showToast('Solicitação copiada.', 'success'); }
        catch (e) { txt.select(); showToast('Selecione e copie o texto da solicitação.', 'info'); }
    });
    const importBtn = $('btn-fila-import');
    if (importBtn) importBtn.addEventListener('click', () => {
        const parsed = parseRequestText($('fila-import').value);
        const fb = $('fila-feedback');
        if (!parsed) { if (fb) fb.textContent = 'Não consegui ler nome e Nº PM do texto colado. Confira o formato ou use o cadastro manual.'; return; }
        addToFila(parsed);
        $('fila-import').value = '';
        if (fb) fb.textContent = 'Solicitação de ' + parsed.nome + ' importada para a fila.';
        renderFila(); renderResumo();
    });
    const addBtn = $('btn-fila-add');
    if (addBtn) addBtn.addEventListener('click', () => {
        const nome = ($('fila-manual-name').value || '').trim();
        const numero = normalizeNumber($('fila-manual-number').value);
        const email = ($('fila-manual-email').value || '').trim();
        const pa = $('fila-manual-pa').value;
        const fb = $('fila-feedback');
        if (!nome || numero.length < CONFIG.minNumberLength) { if (fb) fb.textContent = 'Informe nome completo e Nº PM válido para adicionar à fila.'; return; }
        addToFila({ nome, numero, email, pa, justificativa: '', data: new Date().toISOString() });
        $('fila-manual-name').value = ''; $('fila-manual-number').value = ''; $('fila-manual-email').value = '';
        if (fb) fb.textContent = nome + ' adicionado(a) à fila de aprovação.';
        renderFila(); renderResumo();
    });
    const exportBtn = $('btn-fila-export');
    if (exportBtn) exportBtn.addEventListener('click', () => { $('fila-export').value = buildApprovedJson(); showToast('Lista aprovada gerada. Copie e publique no repositório.', 'success'); });
    const filaCopy = $('btn-fila-copy');
    if (filaCopy) filaCopy.addEventListener('click', async () => {
        const out = $('fila-export');
        if (!out.value) out.value = buildApprovedJson();
        try { await navigator.clipboard.writeText(out.value); showToast('Lista aprovada copiada.', 'success'); }
        catch (e) { out.select(); showToast('Selecione e copie a lista gerada.', 'info'); }
    });
    renderFila();
}

/* ---------- Resumo geral ---------- */
function resumoCard(title, items) {
    return '<div class="resumo-card"><h3>' + escapeHtml(title) + '</h3><ul>' +
        items.map((i) => '<li>' + i + '</li>').join('') + '</ul></div>';
}
function renderResumo() {
    const box = $('resumo-content');
    if (!box) return;
    const type = currentUser.type || 'discente';
    const isCoord = type === 'coordenador';
    const fila = getFila();
    const pending = fila.filter((d) => d.status === 'pendente').length;
    const approvedLocal = fila.filter((d) => d.status === 'aprovado').length;
    const approvedCount = approvedDocentesCache ? approvedDocentesCache.length : approvedLocal;
    const upd = $('resumo-updated');
    if (upd) upd.textContent = 'DidáticaIA ' + CONFIG.platformVersion + ' · perfil: ' + (PROFILE_LABELS[type] || type);
    const estado = [
        'Plataforma <strong>' + CONFIG.platformVersion + '</strong> no ar (deploy verificado).',
        'Infográficos Visual Law CPM: <strong>136/136</strong> publicados, com <a href="#infograficos">catálogo e leitor</a> nesta plataforma.',
        'Materiais de edições anteriores e conteúdos sensíveis: restritos à coordenação.',
        'Banco de questões das provas: <strong>42 de 42</strong> inseridas e auditadas (IEPM 008/2024), em revisão para publicação.',
        'Docentes aprovados: <strong>' + approvedCount + '</strong>' + (isCoord && pending ? ' · <strong>' + pending + ' solicitação(ões) aguardando decisão</strong>' : '') + '.',
        'Professores PA-01 a PA-17: ainda incompletos.',
    ];
    const decisoes = isCoord ? [
        pending ? '<a href="#fila-aprovacao">Decidir ' + pending + ' cadastro(s) de docente na fila de aprovação</a>.' : 'Fila de aprovação de docentes: nenhuma solicitação aguardando.',
        'Aval e publicação das 42 questões (3 provas × 14, 3 fáceis, 7 médias e 4 difíceis cada).',
        'Enviar o site e os materiais à Supervisão de Ensino da EFAS (a vigia de cadastros ativa a partir do envio).',
        'Completar os professores PA-01 a PA-17.',
        'Após aprovar docentes, publicar a lista atualizada para o acesso valer.',
    ] : type === 'docente' ? [
        'Conferir seu PA e os materiais do seu plano em <a href="#documentos">Documentos</a>.',
        'Estudar as <a href="#fichas">fichas por artigo</a> com questões formativas.',
        'Provas e gabaritos (pasta 07) são restritos ao coordenador.',
    ] : [
        'Estudar pelas <a href="#fichas">fichas por artigo</a> e pelos <a href="#decks">decks de slides</a>.',
        'A <a href="#apostila-section">apostila</a> reúne o material completo do componente.',
        'Notas de aula dos docentes e provas não são exibidas ao discente.',
    ];
    const prazos = [
        'CFS 2027 · DPM: 30 h/a em 17 planos de aula (PA-01 a PA-17).',
        'Banco de 42 questões fechado antes da aplicação das 3 provas restritas.',
        'Cadastro de docente: acesso liberado após aprovação da coordenação e publicação da lista.',
    ];
    const numeros = [
        '<strong>30 h/a</strong> · <strong>17</strong> planos (PA-01–PA-17)',
        '<strong>136</strong> infográficos · <strong>15</strong> decks · <strong>5</strong> versões de slides',
        '<strong>42</strong> questões (meta) · <strong>60</strong> questões no Simulado Espelho',
        '<strong>' + approvedCount + '</strong> docente(s) aprovado(s)',
    ];
    const links = [
        '<a href="#documentos">Documentos do Drive</a> · <a href="#fichas">Fichas & Questões</a>',
        '<a href="#decks">Slides</a> · <a href="#apostila-section">Apostila</a> · <a href="#temas">Temas</a>',
        isCoord ? '<a href="#fila-aprovacao">Fila de aprovação</a> · <a href="#editor-section">Editor do Coordenador</a> · <a href="#recursos">Ata de Recursos</a>' : '<a href="#galeria">Galeria</a> · <a href="#animacoes">Animações</a>',
    ];
    box.innerHTML =
        resumoCard('Estado atual', estado) +
        (isCoord ? copiarInfoCard() : '') +
        resumoCard(isCoord ? 'Decisões pendentes' : 'Seu próximo passo', decisoes) +
        resumoCard('Prazos e regras', prazos) +
        resumoCard('Números-chave', numeros) +
        resumoCard('Links principais', links);
    if (isCoord) bindCopiarInfo();
}

/* ---------- Card COPIAR INFO ATUAL (coordenador) ---------- */
let copiarCenario = 'atual';
function copiarInfoTexto() {
    const fila = getFila();
    const pending = fila.filter((d) => d.status === 'pendente').length;
    const approvedLocal = fila.filter((d) => d.status === 'aprovado').length;
    const approvedCount = approvedDocentesCache ? approvedDocentesCache.length : approvedLocal;
    const hoje = new Date();
    const data = String(hoje.getDate()).padStart(2, '0') + '/' + String(hoje.getMonth() + 1).padStart(2, '0') + '/' + hoje.getFullYear();
    const meses = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
    const mesAtual = meses[hoje.getMonth()] + ' DE ' + hoje.getFullYear();
    if (copiarCenario === 'jan2027') {
        return [
            'Coordenação DPM — CFS 2027',
            '',
            'CENÁRIO PROSPECTIVO — JANEIRO DE 2027',
            '(projeção com as informações disponíveis hoje)',
            '',
            'ESTADO PROJETADO',
            '- Site DidáticaIA e materiais de Direito Penal Militar enviados à Supervisão de Ensino da EFAS.',
            '- Vigia horária de cadastros de docentes ativa a partir do envio (avisos no aplicativo, WhatsApp e e-mail).',
            '- Banco de 42 questões auditado pela IEPM 008/2024 e publicado para as 3 provas (14 questões cada).',
            '- Docentes dos PA-01 a PA-17 sendo definidos pela fila de aprovação.',
            '',
            'PRÓXIMOS PASSOS',
            '- Apreciar eventuais ajustes pedidos pela Supervisão de Ensino.',
            '- Concluir a definição dos docentes e publicar a lista aprovada.',
            '- Preparar o início das aulas do CFS 2027 (30 h/a, PA-01 a PA-17).',
            '',
            'Atualizado em ' + data,
        ].join('\n');
    }
    return [
        'Coordenação DPM — CFS 2027',
        '',
        'ESTADO ATUAL — ' + mesAtual,
        '- Banco de questões: 42 de 42 inseridas e auditadas pela IEPM 008/2024 (3 provas de 14; 3 fáceis, 7 médias, 4 difíceis), aguardando publicação.',
        '- Fila de aprovação de docentes: ' + pending + ' solicitação(ões) aguardando decisão; ' + approvedCount + ' docente(s) aprovado(s).',
        '- Infográficos Visual Law CPM: 136/136 publicados, com catálogo e leitor na plataforma.',
        '- Plataformas fundidas: espaço de coordenação (produção e revisão) + site DidáticaIA (face pública); materiais antigos e sensíveis restritos à coordenação.',
        '',
        'PRÓXIMOS PASSOS',
        '- Aval e publicação das 42 questões.',
        '- Envio do site e dos materiais à Supervisão de Ensino da EFAS.',
        '- Ativação da vigia de cadastros de docentes a partir do envio.',
        '- Definição dos docentes dos PA-01 a PA-17 pela fila de aprovação.',
        '',
        'Atualizado em ' + data,
    ].join('\n');
}
function copiarInfoCard() {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return '<div class="resumo-card copiar-info-card"><h3>Mensagem de atualização</h3>' +
        '<div class="copiar-cenarios">' +
        '<button type="button" class="cenario-chip' + (copiarCenario === 'atual' ? ' active' : '') + '" data-cenario="atual">Mês atual</button>' +
        '<button type="button" class="cenario-chip' + (copiarCenario === 'jan2027' ? ' active' : '') + '" data-cenario="jan2027">Janeiro de 2027</button>' +
        '</div>' +
        '<pre id="copiar-info-preview" class="copiar-info-preview">' + esc(copiarInfoTexto()) + '</pre>' +
        '<button type="button" id="copiar-info-btn" class="copiar-info-btn">COPIAR INFO ATUAL</button>' +
        '<span id="copiar-info-feedback" class="copiar-info-feedback" aria-live="polite"></span></div>';
}
function bindCopiarInfo() {
    document.querySelectorAll('.cenario-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            copiarCenario = chip.getAttribute('data-cenario');
            renderResumo();
        });
    });
    const btn = $('copiar-info-btn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
        const texto = copiarInfoTexto();
        const fb = $('copiar-info-feedback');
        try {
            await navigator.clipboard.writeText(texto);
            if (fb) fb.textContent = 'Copiado!';
        } catch (e) {
            const pre = $('copiar-info-preview');
            if (pre) {
                const range = document.createRange();
                range.selectNodeContents(pre);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
            }
            if (fb) fb.textContent = 'Texto selecionado — copie com Ctrl+C.';
        }
    });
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

    // Autenticação local (substituir por chamada ao backend quando disponível).
    // Docente: somente com cadastro aprovado pela coordenação (lista publicada).
    setTimeout(async () => {
        const labels = { coordenador: 'Nº PM Coordenador', docente: 'Nº PM Docente', discente: 'Nº PM Discente' };
        const finalType = labels[type] ? type : 'discente';
        if (finalType === 'docente') {
            const approved = await findApprovedDocente(number);
            if (!approved) {
                isAuthenticating = false;
                setButtonLoading(btnLogin, false);
                const local = filaFind(number);
                const msg = local && local.status === 'pendente'
                    ? 'Seu cadastro de docente está aguardando aprovação da coordenação. Você será liberado após a aprovação e a publicação da lista.'
                    : local && local.status === 'rejeitado'
                        ? 'Seu cadastro de docente não foi aprovado. Procure a coordenação do componente para esclarecimentos.'
                        : 'Cadastro de docente não encontrado na lista aprovada. Solicite o cadastro no botão "Solicitar cadastro de docente" abaixo e aguarde a aprovação da coordenação.';
                showLoginFeedback(msg, 'error');
                const card = document.querySelector('.login-card');
                if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
                const toggle = $('btn-request-toggle'), panel = $('request-form');
                if (toggle && panel && panel.classList.contains('hidden')) toggle.click();
                const rn = $('req-number'); if (rn) rn.value = number;
                return;
            }
            isAuthenticating = false;
            setButtonLoading(btnLogin, false);
            showLoginFeedback('Cadastro aprovado localizado. Redirecionando…', 'success');
            enterPortal({ type: 'docente', number, name: approved.nome || labels.docente }, { remember });
            return;
        }
        isAuthenticating = false;
        setButtonLoading(btnLogin, false);
        showLoginFeedback('Autenticação realizada com sucesso. Redirecionando…', 'success');
        enterPortal({
            type: finalType,
            number,
            name: labels[finalType],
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
        num.addEventListener('input', () => { num.dataset.touched = '1'; validateNumber(true); showLoginFeedback(''); });
        num.addEventListener('blur', () => { if (num.dataset.touched) validateNumber(true); });
    }
    if (pwd) {
        pwd.addEventListener('input', () => { pwd.dataset.touched = '1'; validatePassword(true); showLoginFeedback(''); });
        pwd.addEventListener('blur', () => { if (pwd.dataset.touched) validatePassword(true); });
    }

    // Mostrar/ocultar senha (acessível)
    const toggle = $('toggle-password');
    if (toggle && pwd) {
        toggle.addEventListener('click', () => {
            const show = pwd.getAttribute('type') === 'password';
            pwd.setAttribute('type', show ? 'text' : 'password');
            toggle.innerHTML = show
                ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 3.7M6.6 6.9A16.9 16.9 0 0 0 2 12s3.5 7 10 7c1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
                : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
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
            setButtonLoading(btnDemo, true, 'Abrindo a vitrine…');
            setTimeout(() => {
                isAuthenticating = false;
                setButtonLoading(btnDemo, false);
                enterPortal({ type: 'visitante', number: '', name: 'Visitante (vitrine)' }, { persist: false });
            }, 600);
        });
    }

    // Esqueci minha senha
    const forgot = $('forgot-link');
    const forgotPanel = $('forgot-panel');
    if (forgot && forgotPanel) {
        forgot.addEventListener('click', (e) => {
            e.preventDefault();
            forgotPanel.classList.remove('hidden');
            forgotPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            const t = $('forgot-title'); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
        });
        const fc = $('forgot-close');
        if (fc) fc.addEventListener('click', () => { forgotPanel.classList.add('hidden'); forgot.focus(); });
    }
    // Perfil: orientação dinâmica; solicitação de cadastro só no contexto docente
    const typeSel = $('login-type');
    const profileHelpers = {
        discente: 'Discente: acesso com seu número PM e senha aos materiais do CFS 2027.',
        docente: 'Docente: acesso somente com cadastro aprovado pela coordenação. Sem cadastro, solicite abaixo e aguarde a aprovação.',
        coordenador: 'Coordenador: acesso completo à coordenação do componente.'
    };
    function applyLoginProfile() {
        const t = typeSel ? typeSel.value : 'discente';
        const ph = $('profile-helper'); if (ph) ph.textContent = profileHelpers[t] || profileHelpers.discente;
        const toggleReq = $('btn-request-toggle');
        if (toggleReq) toggleReq.classList.toggle('hidden', t !== 'docente');
        if (t !== 'docente') {
            const panel = $('request-form');
            if (panel) panel.classList.add('hidden');
            if (toggleReq) toggleReq.setAttribute('aria-expanded', 'false');
        }
    }
    if (typeSel) { typeSel.addEventListener('change', applyLoginProfile); applyLoginProfile(); }

    const btnLogout = $('btn-logout');
    if (btnLogout) btnLogout.addEventListener('click', exitPortal);

    // Sem autofoco: o cartão nasce inteiro visível, sem abrir o teclado no celular.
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
window.downloadApostila = function () { downloadFile('assets/apostila_dpm_cfs2027.pdf', 'Apostila'); };
window.renderDecks = renderDecks;

/* ---------- Tooltips normativos ---------- */
function initTooltips() {
    const popover = $('tooltip-popover');
    document.querySelectorAll('.legal-term').forEach((term) => {
        term.setAttribute('tabindex', '0');
        term.setAttribute('role', 'button');
        const open = () => showTooltip(term.getAttribute('data-article'));
        term.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); open(); });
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

/* ---------- Plataforma unificada: documentos, editor e fardamento ---------- */
const UNIFORM_PROMPT = 'Militar da PMMG em serviço operacional, usando colete balístico preto SOBRE camisa de combate (combat shirt) caqui/areia de manga longa, gola alta com zíper frontal curto, painéis laterais pretos sob as axilas, bolso no braço com velcro e insígnia no ombro, calça caqui de combate com bolsos cargo, cinto preto e boné preto com inscrição PMMG. Nunca camisa social, camiseta ou boina sob o colete. Fardamento idêntico ao da foto de referência institucional.';
const PROFILE_LABELS = { coordenador: 'Coordenador', docente: 'Docente', discente: 'Discente', visitante: 'Visitante (vitrine)' };

function normalizeText(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function isOldMaterial(item) {
    // Materiais de edições anteriores (acervo 2026 e legados): somente coordenador.
    const s = (item.name || '') + ' ' + (item.folder || '');
    return /2026/.test(s) || /acervo|arquivo hist|legado|edi[çc][ãa]o anterior/i.test(s);
}
function isSensitiveMaterial(item) {
    const folder = item.folder || '', name = item.name || '';
    const root = (folder || name).slice(0, 2);
    if (root === '07' || folder.startsWith('07')) return true;
    if (/gabarito/i.test(name)) return true;
    if (/prova/i.test(name) && !/proposta/i.test(name)) return true;
    return false;
}
function defaultVisibility(item) {
    const folder = item.folder || '', name = item.name || '';
    const root = (folder || name).slice(0, 2);
    // Piso rígido: antigo ou sensível nunca sai do coordenador.
    if (isOldMaterial(item) || isSensitiveMaterial(item)) return 'coordenador';
    if (/manual do professor|caderno de media|plano de tutoria|guia de nivelamento/i.test(name)) return 'docente';
    if (/planos de aula/i.test(folder) || /caderno de planos de aula/i.test(name)) return 'docente';
    if (['00', '04', '08', '09'].includes(root)) return 'docente';
    return 'todos';
}
function getVisibility(item) {
    // O piso de antigo/sensível prevalece sobre qualquer ajuste manual.
    if (isOldMaterial(item) || isSensitiveMaterial(item)) return 'coordenador';
    try { const ov = JSON.parse(localStorage.getItem(CONFIG.docVisKey) || '{}'); if (ov[item.id]) return ov[item.id]; } catch (e) { }
    return defaultVisibility(item);
}
function canAccess(profile, vis) {
    if (vis === 'todos') return true;
    if (vis === 'docente') return profile !== 'discente';
    return profile === 'coordenador';
}
function visLabel(vis) { return vis === 'coordenador' ? 'Somente coordenador' : vis === 'docente' ? 'Coordenador + Docente' : 'Todos os perfis'; }
function visBadgeClass(vis) { return vis === 'coordenador' ? 'doc-badge restricted' : vis === 'docente' ? 'doc-badge teacher' : 'doc-badge'; }
function editionOf(item) {
    const s = (item.name || '') + ' ' + (item.folder || '');
    if (/2026/.test(s)) return '2026';
    if (/2027/.test(s)) return '2027';
    return 'geral';
}
function editionLabel(ed) { return ed === '2026' ? 'Edição anterior — só coordenador' : ed === '2027' ? 'CFS 2027' : 'Geral (2027)'; }

function applyProfileUI(type) {
    const isCoord = type === 'coordenador';
    const isVitrine = type === 'visitante';
    document.body.classList.toggle('profile-visitante', isVitrine);
    // Vitrine pública: só infográficos e amostra de aulas. Nada de documentos,
    // fichas/questões, treino, slides com download, resumo, editor, fila ou ata.
    const vitrineSections = ['resumo-geral', 'documentos', 'fichas', 'treino', 'decks', 'fardamento', 'galeria', 'animacoes', 'temas', 'tooltips', 'apostila-section'];
    vitrineSections.forEach((id) => { const el = $(id); if (el) el.classList.toggle('hidden', isVitrine); });
    document.querySelectorAll('.portal-nav .nav-link, .portal-nav .nav-btn').forEach((a) => {
        const href = a.getAttribute('href') || '';
        a.classList.toggle('hidden', isVitrine && !['#infograficos', '#aulas'].includes(href));
    });
    document.querySelectorAll('[data-vitrine-hide]').forEach((el) => el.classList.toggle('hidden', isVitrine));
    const vn = $('vitrine-note'); if (vn) vn.classList.toggle('hidden', !isVitrine);
    if (isVitrine) { renderAulas(); return; }
    const navEditor = $('nav-editor'), editor = $('editor-section');
    if (navEditor) navEditor.classList.toggle('hidden', !isCoord);
    if (editor) editor.classList.toggle('hidden', !isCoord);
    const navRec = $('nav-recursos'), recSection = $('recursos');
    if (navRec) navRec.classList.toggle('hidden', !isCoord);
    if (recSection) recSection.classList.toggle('hidden', !isCoord);
    const navFila = $('nav-fila'), filaSection = $('fila-aprovacao');
    if (navFila) navFila.classList.toggle('hidden', !isCoord);
    if (filaSection) filaSection.classList.toggle('hidden', !isCoord);
    renderDocuments();
    renderFichas();
    renderResumo();
    if (isCoord) { renderEditorSavedList(); renderRecursos(); renderFila(); }
}

function renderDocuments() {
    const grid = $('docs-grid'); if (!grid) return;
    const catalog = window.DRIVE_CATALOG || [];
    const profile = currentUser.type || 'docente';
    const q = normalizeText(($('doc-search') || {}).value || '');
    const folderFilter = ($('doc-folder-filter') || {}).value || '';
    const editionFilter = ($('doc-edition-filter') || {}).value || '';
    const accessible = catalog.filter((it) => canAccess(profile, getVisibility(it)));
    const roots = [...new Set(accessible.map((it) => (it.folder || it.name).split('/')[0]))].sort();
    const sel = $('doc-folder-filter');
    if (sel && sel.dataset.roots !== roots.join('|')) {
        sel.dataset.roots = roots.join('|');
        const cur = sel.value;
        sel.innerHTML = '<option value="">Todas as pastas</option>' + roots.map((r) => `<option value="${r.replace(/"/g, '"')}">${r}</option>`).join('');
        sel.value = cur && roots.includes(cur) ? cur : '';
    }
    const items = accessible.filter((it) => {
        const root = (it.folder || it.name).split('/')[0];
        if (folderFilter && root !== folderFilter) return false;
        if (editionFilter && editionOf(it) !== editionFilter) return false;
        return !q || normalizeText(it.name + ' ' + it.folder).includes(q);
    });
    const count = $('doc-count');
    if (count) count.textContent = `${items.length} documento(s) visível(is) para ${PROFILE_LABELS[profile] || profile} — de ${catalog.length} no catálogo do Drive. Materiais de edições anteriores e conteúdos sensíveis (pasta 07, provas, gabaritos): ${profile === 'coordenador' ? 'visíveis só para você' : 'restritos à coordenação'}.`;
    grid.innerHTML = '';
    if (!items.length) { grid.innerHTML = '<p class="doc-note">Nenhum documento para este perfil/filtro.</p>'; return; }
    const isCoord = profile === 'coordenador';
    items.forEach((it) => {
        const vis = getVisibility(it);
        const card = document.createElement('div'); card.className = 'doc-card';
        const title = document.createElement('h3'); title.textContent = it.name; card.appendChild(title);
        const folder = document.createElement('div'); folder.className = 'doc-folder'; folder.textContent = it.folder || 'Raiz do Drive'; card.appendChild(folder);
        const badge = document.createElement('span'); badge.className = visBadgeClass(vis); badge.textContent = visLabel(vis); card.appendChild(badge);
        const ed = editionOf(it);
        const edBadge = document.createElement('span'); edBadge.className = 'doc-badge edition-badge' + (ed === '2026' ? ' acervo' : ''); edBadge.textContent = editionLabel(ed); card.appendChild(edBadge);
        const actions = document.createElement('div'); actions.className = 'doc-actions';
        const open = document.createElement('a'); open.className = 'btn-version-action btn-visualizar'; open.href = it.url; open.target = '_blank'; open.rel = 'noopener'; open.textContent = it.folderItem ? 'Abrir pasta ↗' : 'Abrir documento ↗'; actions.appendChild(open);
        card.appendChild(actions);
        if (isCoord) {
            const wrap = document.createElement('div');
            const lab = document.createElement('label'); lab.className = 'form-label'; lab.textContent = 'Visibilidade (coordenador)'; wrap.appendChild(lab);
            const s = document.createElement('select'); s.className = 'form-select doc-vis-select'; s.setAttribute('aria-label', 'Visibilidade de ' + it.name);
            [['todos', 'Todos'], ['docente', 'Coord. + Docente'], ['coordenador', 'Só coordenador']].forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; if (v === vis) o.selected = true; s.appendChild(o); });
            s.addEventListener('change', () => {
                try { const ov = JSON.parse(localStorage.getItem(CONFIG.docVisKey) || '{}'); ov[it.id] = s.value; localStorage.setItem(CONFIG.docVisKey, JSON.stringify(ov)); } catch (e) { }
                showToast(`Visibilidade de "${it.name}" alterada para ${visLabel(s.value)}.`, 'success'); renderDocuments();
            });
            wrap.appendChild(s); card.appendChild(wrap);
        }
        grid.appendChild(card);
    });
}
function initDocuments() {
    const search = $('doc-search'), filter = $('doc-folder-filter'), edition = $('doc-edition-filter');
    if (search) search.addEventListener('input', renderDocuments);
    if (filter) filter.addEventListener('change', renderDocuments);
    if (edition) edition.addEventListener('change', renderDocuments);
}

/* ---------- Fichas por artigo + questões formativas (todos os perfis) ---------- */
function getFichaDB() { return window.LEGAL_ARTICLES_DB || LEGAL_ARTICLES || {}; }
function getFichaExtra(key) { return (window.FICHA_EXTRA || {})[key] || {}; }
function linkedWorks(key, profile) {
    const extra = getFichaExtra(key);
    const keys = (extra.trabalhos || []).map(normalizeText).filter(Boolean);
    const catalog = window.DRIVE_CATALOG || [];
    return catalog.filter((it) => canAccess(profile, getVisibility(it)) && keys.some((k) => normalizeText(it.name + ' ' + it.folder).includes(k)) && /trabalho|proposta|estudo|caso|simulado|apostila/i.test(it.name + ' ' + (it.folder || ''))).slice(0, 6);
}
function renderFichas() {
    const grid = $('fichas-grid'); if (!grid) return;
    const db = getFichaDB();
    const q = normalizeText(($('ficha-search') || {}).value || '');
    const keys = Object.keys(db).filter((k) => !q || normalizeText(db[k].title + ' ' + (getFichaExtra(k).tema || '')).includes(q));
    const count = $('ficha-count');
    if (count) count.textContent = keys.length + ' ficha(s) por artigo/dispositivo — acessível(is) a coordenador, docentes e discentes. Questões formativas com feedback imediato, independentes das provas da pasta 07.';
    grid.innerHTML = '';
    if (!keys.length) { grid.innerHTML = '<p class="doc-note">Nenhuma ficha para a busca.</p>'; return; }
    keys.forEach((k) => {
        const a = db[k], ex = getFichaExtra(k);
        const card = document.createElement('div'); card.className = 'ficha-card';
        const h = document.createElement('h3'); h.textContent = a.title; card.appendChild(h);
        const tema = document.createElement('div'); tema.className = 'doc-folder'; tema.textContent = ex.tema || 'Ficha do artigo'; card.appendChild(tema);
        const p = document.createElement('p'); p.className = 'ficha-preview'; p.textContent = a.texto; card.appendChild(p);
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn-version-action btn-visualizar'; btn.textContent = ex.questao ? 'Abrir ficha + questão' : 'Abrir ficha';
        btn.addEventListener('click', () => openFicha(k)); card.appendChild(btn);
        grid.appendChild(card);
    });
}
function openFicha(key) {
    const db = getFichaDB(), a = db[key]; if (!a) return;
    const ex = getFichaExtra(key); const profile = currentUser.type || 'docente';
    const detail = $('ficha-detail'); if (!detail) return;
    detail.classList.remove('hidden');
    const works = linkedWorks(key, profile);
    const worksHtml = works.length ? '<ul>' + works.map((w) => '<li><a href="' + escapeHtml(w.url) + '" target="_blank" rel="noopener">' + escapeHtml(w.name) + '</a> <span class="doc-folder">' + escapeHtml(w.folder || '') + '</span></li>').join('') + '</ul>' : '<p class="doc-note">Nenhum trabalho/proposta vinculado encontrado no catálogo para este perfil.</p>';
    let quizHtml = '';
    if (ex.questao) {
        const opts = ex.questao.alternativas.map((alt, i) => '<label class="quiz-option"><input type="radio" name="quiz-' + escapeHtml(key) + '" value="' + i + '"> ' + escapeHtml(alt) + '</label>').join('');
        quizHtml = '<h4>Questão formativa — feedback imediato</h4><p><strong>' + escapeHtml(ex.questao.enunciado) + '</strong></p>' + opts + '<button type="button" class="btn-version-action btn-visualizar" id="btn-quiz-answer">Responder</button><div id="quiz-feedback" class="quiz-feedback" role="status"></div><p class="doc-note">Questão formativa independente das provas da pasta 07. Tentativas ilimitadas, sem registro.</p>';
    }
    detail.innerHTML = '<h3>' + escapeHtml(a.title) + '</h3>'
        + '<p class="doc-folder">' + escapeHtml(ex.tema || 'Ficha do artigo') + ' · Todos os perfis</p>'
        + '<h4>Texto legal</h4><blockquote>' + escapeHtml(a.texto) + '</blockquote>'
        + '<h4>Regência</h4><p>' + escapeHtml(a.regencia || '') + '</p>'
        + '<h4>Comentário</h4><p>' + escapeHtml(ex.comentario || 'Comentário em elaboração pelo coordenador. Texto legal, regência e jurisprudência abaixo já estão disponíveis para estudo.') + '</p>'
        + '<h4>Jurisprudência</h4><p>' + escapeHtml(a.jurisprudencia || 'A pesquisar nos tribunais (TJMMG/STJ/STF) com link oficial.') + '</p>'
        + (ex.caso ? '<h4>Caso prático</h4><p>' + escapeHtml(ex.caso) + '</p>' : '')
        + '<h4>Trabalhos e propostas vinculados (Drive)</h4>' + worksHtml
        + quizHtml
        + '<p><a href="' + escapeHtml(a.link || '#') + '" target="_blank" rel="noopener">Fonte oficial (Planalto) ↗</a></p>';
    const btn = $('btn-quiz-answer');
    if (btn && ex.questao) btn.addEventListener('click', () => {
        const sel = document.querySelector('input[name="quiz-' + key + '"]:checked');
        const fb = $('quiz-feedback'); if (!fb) return;
        if (!sel) { fb.className = 'quiz-feedback wrong'; fb.textContent = 'Escolha uma alternativa e clique em Responder.'; return; }
        const ok = Number(sel.value) === ex.questao.correta;
        fb.className = 'quiz-feedback ' + (ok ? 'correct' : 'wrong');
        fb.innerHTML = (ok ? '<strong>Correta.</strong> ' : '<strong>Não é essa.</strong> ') + escapeHtml(ex.questao.explicacao) + ' <a href="' + escapeHtml(a.link || '#') + '" target="_blank" rel="noopener">Fonte oficial ↗</a>';
    });
    detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function initFichas() { const s = $('ficha-search'); if (s) s.addEventListener('input', renderFichas); renderFichas(); }

/* ---------- Ata de Recursos: questões questionadas moduladas pelo coordenador (somente coordenador, pasta 07) ---------- */
function recursoDecisaoLabel(d) {
    return {
        'pendente': 'Pendente — aguardando análise',
        'deferido-anular': 'Deferido — anular a questão',
        'deferido-alterar': 'Deferido — alterar o gabarito',
        'indeferido': 'Indeferido — manter o gabarito',
    }[d] || 'Pendente — aguardando análise';
}
function recursoEfeito(r) {
    if (!r) return 'Aguardando decisão do coordenador';
    if (r.decisao === 'deferido-anular') return 'Questão anulada — desconsiderada da pontuação de todos os candidatos';
    if (r.decisao === 'deferido-alterar') return 'Gabarito alterado para a alternativa ' + (r.novoGabarito || '—');
    if (r.decisao === 'indeferido') return 'Gabarito mantido (' + (r.gabaritoPreliminar || '—') + ')';
    return 'Aguardando decisão do coordenador';
}
function normalizeRecurso(raw) {
    const r = raw || {};
    return {
        id: r.id || ('rec-' + Date.now() + '-' + Math.floor(Math.random() * 1e6)),
        prova: String(r.prova || '').trim(),
        numero: String(r.numero || '').trim(),
        enunciado: String(r.enunciado || '').trim(),
        gabaritoPreliminar: r.gabaritoPreliminar || 'A',
        alegacao: String(r.alegacao || '').trim(),
        recorrente: String(r.recorrente || '').trim(),
        decisao: r.decisao || 'pendente',
        novoGabarito: r.decisao === 'deferido-alterar' ? (r.novoGabarito || '') : (r.novoGabarito || ''),
        justificativa: String(r.justificativa || '').trim(),
        createdAt: r.createdAt || new Date().toISOString(),
    };
}
function sortRecursos(items) {
    return [...(items || [])].sort((a, b) => {
        const na = parseInt(a.numero, 10), nb = parseInt(b.numero, 10);
        if (!isNaN(na) && !isNaN(nb) && na !== nb) return na - nb;
        return String(a.numero).localeCompare(String(b.numero));
    });
}
function buildAtaRecursos(items, meta) {
    const m = meta || {};
    const sorted = sortRecursos(items || []);
    const prova = m.prova || (sorted[0] && sorted[0].prova) || 'Prova — DPM CFS 2027';
    const data = m.data || new Date().toLocaleDateString('pt-BR');
    let out = 'POLÍCIA MILITAR DE MINAS GERAIS\nEscola de Formação de Sargentos (EFAS) / APM-PMMG\nDireito Penal Militar — CFS 2027\nCoordenação do Componente Curricular\n\n';
    out += 'ATA DE ANÁLISE DE RECURSOS\n\nProva: ' + prova + '\nData: ' + data + '\n\n';
    if (!sorted.length) out += 'Nenhuma questão questionada registrada.\n\n';
    sorted.forEach((r, i) => {
        out += (i + 1) + '. Questão nº ' + r.numero + '\n';
        out += 'Enunciado questionado: ' + (r.enunciado || '—') + '\n';
        out += 'Gabarito preliminar: ' + (r.gabaritoPreliminar || '—') + '\n';
        if (r.recorrente) out += 'Recorrente: ' + r.recorrente + '\n';
        out += 'Alegação do recurso: ' + (r.alegacao || '—') + '\n';
        out += 'Decisão do coordenador: ' + recursoDecisaoLabel(r.decisao) + '\n';
        out += 'Efeito: ' + recursoEfeito(r) + '\n';
        out += 'Justificativa: ' + (r.justificativa || '—') + '\n\n';
    });
    out += 'Efeitos gerais: questões anuladas serão desconsideradas da pontuação; gabaritos alterados passam a valer conforme esta ata; gabaritos mantidos permanecem inalterados.\n\n';
    out += '________________________________________\nCoordenador do Componente Curricular — DPM CFS 2027\n';
    return out;
}
function getRecursos() { try { return JSON.parse(localStorage.getItem(CONFIG.recursosKey) || '[]').map(normalizeRecurso); } catch (e) { return []; } }
function setRecursos(items) { try { localStorage.setItem(CONFIG.recursosKey, JSON.stringify(items)); } catch (e) { } }
function recFeedback(msg) { const el = $('recursos-feedback'); if (el) el.textContent = msg || ''; }
function recursoBadgeClass(d) {
    if (d === 'deferido-anular' || d === 'deferido-alterar') return 'doc-badge rec-badge deferido';
    if (d === 'indeferido') return 'doc-badge rec-badge indeferido';
    return 'doc-badge rec-badge pendente';
}
function renderRecursos() {
    const list = $('recursos-list'); if (!list) return;
    const items = sortRecursos(getRecursos());
    const count = $('recursos-count');
    if (count) count.textContent = items.length + ' questão(ões) questionada(s) registrada(s) — somente o coordenador vê esta seção (pasta 07).';
    list.innerHTML = '';
    if (!items.length) { list.innerHTML = '<p class="doc-note">Nenhuma questão questionada registrada ainda. Adicione a primeira questão no formulário acima.</p>'; return; }
    items.forEach((r) => {
        const card = document.createElement('div'); card.className = 'recurso-card';
        const head = document.createElement('div'); head.className = 'recurso-head';
        const title = document.createElement('strong'); title.textContent = 'Questão nº ' + r.numero; head.appendChild(title);
        const badge = document.createElement('span'); badge.className = recursoBadgeClass(r.decisao); badge.textContent = recursoDecisaoLabel(r.decisao); head.appendChild(badge);
        card.appendChild(head);
        const body = document.createElement('p'); body.className = 'recurso-body'; body.textContent = r.enunciado; card.appendChild(body);
        const meta = document.createElement('div'); meta.className = 'doc-folder';
        meta.textContent = 'Gabarito preliminar: ' + r.gabaritoPreliminar + (r.recorrente ? ' · Recorrente: ' + r.recorrente : '') + ' · Efeito: ' + recursoEfeito(r);
        card.appendChild(meta);
        if (r.alegacao) { const p = document.createElement('p'); p.className = 'doc-note'; p.textContent = 'Alegação: ' + r.alegacao; card.appendChild(p); }
        const mod = document.createElement('div'); mod.className = 'recurso-mod';
        const lab = document.createElement('label'); lab.className = 'form-label'; lab.textContent = 'Modular decisão (coordenador)'; mod.appendChild(lab);
        const sel = document.createElement('select'); sel.className = 'form-select'; sel.setAttribute('aria-label', 'Decisão da questão ' + r.numero);
        [['pendente', 'Pendente'], ['deferido-anular', 'Deferido — anular'], ['deferido-alterar', 'Deferido — alterar gabarito'], ['indeferido', 'Indeferido — manter']].forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; if (v === r.decisao) o.selected = true; sel.appendChild(o); });
        sel.addEventListener('change', () => {
            const all = getRecursos().map((x) => x.id === r.id ? normalizeRecurso({ ...x, decisao: sel.value, novoGabarito: sel.value === 'deferido-alterar' ? (x.novoGabarito || x.gabaritoPreliminar) : x.novoGabarito }) : x);
            setRecursos(all); renderRecursos(); recFeedback('Questão nº ' + r.numero + ' modulada: ' + recursoDecisaoLabel(sel.value) + '.');
        });
        mod.appendChild(sel);
        if (r.decisao === 'deferido-alterar') {
            const sel2 = document.createElement('select'); sel2.className = 'form-select'; sel2.setAttribute('aria-label', 'Novo gabarito da questão ' + r.numero);
            ['A', 'B', 'C', 'D', 'E'].forEach((v) => { const o = document.createElement('option'); o.value = v; o.textContent = 'Novo gabarito: ' + v; if (v === r.novoGabarito) o.selected = true; sel2.appendChild(o); });
            sel2.addEventListener('change', () => { setRecursos(getRecursos().map((x) => x.id === r.id ? normalizeRecurso({ ...x, novoGabarito: sel2.value }) : x)); renderRecursos(); });
            mod.appendChild(sel2);
        }
        const just = document.createElement('textarea'); just.className = 'form-input rec-textarea'; just.rows = 2; just.value = r.justificativa || '';
        just.placeholder = 'Justificativa da decisão…'; just.setAttribute('aria-label', 'Justificativa da questão ' + r.numero);
        just.addEventListener('change', () => { setRecursos(getRecursos().map((x) => x.id === r.id ? normalizeRecurso({ ...x, justificativa: just.value }) : x)); recFeedback('Justificativa da questão nº ' + r.numero + ' atualizada.'); });
        mod.appendChild(just);
        const del = document.createElement('button'); del.type = 'button'; del.className = 'btn-version-action btn-pdf'; del.textContent = 'Excluir';
        del.addEventListener('click', () => { setRecursos(getRecursos().filter((x) => x.id !== r.id)); renderRecursos(); recFeedback('Questão nº ' + r.numero + ' removida da ata.'); });
        mod.appendChild(del);
        card.appendChild(mod);
        list.appendChild(card);
    });
}
function addRecursoFromForm(ev) {
    if (ev) ev.preventDefault();
    const val = (id) => (($(id) || {}).value || '').trim();
    const numero = val('rec-numero'), enunciado = val('rec-enunciado');
    if (!numero || !enunciado) { recFeedback('Informe o nº da questão e o enunciado questionado.'); return; }
    const decisao = val('rec-decisao') || 'pendente';
    const item = normalizeRecurso({
        prova: val('rec-prova'), numero, enunciado,
        gabaritoPreliminar: val('rec-gabarito-preliminar') || 'A',
        alegacao: val('rec-alegacao'), recorrente: val('rec-recorrente'),
        decisao, novoGabarito: decisao === 'deferido-alterar' ? (val('rec-novo-gabarito') || 'A') : '',
        justificativa: val('rec-justificativa'),
    });
    const items = getRecursos(); items.push(item); setRecursos(items);
    renderRecursos(); clearRecForm(true);
    recFeedback('Questão nº ' + numero + ' adicionada à ata (' + recursoDecisaoLabel(decisao) + ').');
    showToast('Questão questionada registrada na ata de recursos.', 'success');
}
function clearRecForm(keepProva) {
    ['rec-numero', 'rec-enunciado', 'rec-alegacao', 'rec-recorrente', 'rec-justificativa'].forEach((id) => { const el = $(id); if (el) el.value = ''; });
    if (!keepProva) { const p = $('rec-prova'); if (p) p.value = ''; }
    const d = $('rec-decisao'); if (d) d.value = 'pendente';
    toggleNovoGabarito();
}
function toggleNovoGabarito() {
    const wrap = $('rec-novo-gabarito-wrap'), sel = $('rec-decisao');
    if (wrap && sel) wrap.classList.toggle('hidden', sel.value !== 'deferido-alterar');
}
function currentAtaText() {
    const prova = (($('rec-prova') || {}).value || '').trim();
    return buildAtaRecursos(getRecursos(), { prova: prova || undefined });
}
function generateAta() {
    const preview = $('ata-preview'); const text = currentAtaText();
    if (preview) preview.value = text;
    recFeedback('Ata gerada com ' + getRecursos().length + ' questão(ões) questionada(s). Revise a prévia antes de exportar.');
    return text;
}
function ataDocObject() {
    const preview = $('ata-preview');
    const content = (preview && preview.value.trim()) ? preview.value : generateAta();
    return { title: 'Ata de Análise de Recursos — DPM CFS 2027', folder: '07 — Avaliações e gabaritos restritos', visibility: 'coordenador', content };
}
function printAta() {
    const doc = ataDocObject();
    const w = window.open('', '_blank'); if (!w) { showToast('Permita pop-ups para imprimir/PDF.', 'error'); return; }
    w.document.write(`<html><head><title>${escapeHtml(doc.title)}</title><style>body{font-family:Georgia,serif;margin:40px;line-height:1.6}pre{white-space:pre-wrap;font-family:inherit}</style></head><body><h1>${escapeHtml(doc.title)}</h1><pre>${escapeHtml(doc.content)}</pre></body></html>`);
    w.document.close(); w.focus(); w.print();
}
function initRecursos() {
    const form = $('rec-form');
    if (form) form.addEventListener('submit', addRecursoFromForm);
    const bind = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    bind('btn-rec-clear', () => { clearRecForm(false); recFeedback('Formulário limpo.'); });
    bind('btn-ata-gerar', generateAta);
    bind('btn-ata-copiar', async () => {
        const text = generateAta();
        try { await navigator.clipboard.writeText(text); recFeedback('Ata copiada para a área de transferência.'); }
        catch (e) { recFeedback('Copie manualmente a partir da prévia da ata.'); }
    });
    bind('btn-ata-doc', () => exportEditorDoc(ataDocObject(), 'doc'));
    bind('btn-ata-md', () => exportEditorDoc(ataDocObject(), 'md'));
    bind('btn-ata-print', printAta);
    bind('btn-ata-editor', () => {
        const doc = ataDocObject();
        if ($('editor-template')) $('editor-template').value = 'ata-recursos';
        if ($('editor-title')) $('editor-title').value = doc.title;
        if ($('editor-folder')) $('editor-folder').value = doc.folder;
        if ($('editor-visibility')) $('editor-visibility').value = doc.visibility;
        if ($('editor-content')) $('editor-content').value = doc.content;
        editorFeedback('Ata de recursos carregada no Editor (pasta 07, somente coordenador). Salve/exporte por aqui.');
        const sec = $('editor-section'); if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    });
    const dec = $('rec-decisao'); if (dec) dec.addEventListener('change', toggleNovoGabarito);
    toggleNovoGabarito();
    renderRecursos();
}

/* ---------- Editor do Coordenador ---------- */
function editorTemplate(kind) {
    const head = 'POLÍCIA MILITAR DE MINAS GERAIS\nEscola de Formação de Sargentos (EFAS) / APM-PMMG\nDireito Penal Militar — CFS 2027\nCoordenação do Componente Curricular\n\n';
    const uniform = '\n\n[INSTRUÇÃO DE IMAGENS — FARDAMENTO SOB O COLETE]\nEm todas as imagens/slides com militares usando colete, aplicar: camisa de combate caqui de manga longa, gola alta com zíper frontal, painéis laterais pretos, bolso no braço com velcro/insígnia, calça caqui de combate, cinto preto e boné preto PMMG sob o colete. Vedado camisa social, camiseta ou boina sob o colete. Prompt completo na seção Fardamento.\n';
    const T = {
        'pcc': { title: 'PCC — Direito Penal Militar — CFS 2027', folder: '06 — Produção DPM CFS 2027/01 — Planejamento Curricular (PCC, Matriz Bloom e Tutoria)', vis: 'todos', body: head + 'PROGRAMA DE COMPONENTE CURRICULAR\n\n1. Identificação: componente, carga horária (30 h/a), turma e coordenação.\n2. Ementa e objetivos (perfil profissiográfico do sargento PMMG).\n3. Conteúdo programático por unidade (Unidade I — PA-01 a PA-05; Unidade II — PA-06 a PA-17).\n4. Metodologia, avaliação (proposta de prova/trabalho) e referências ABNT NBR 6023.\n5. Matriz de alinhamento construtivo (Bloom × perfil × PA).\n' + uniform },
        'plano-aula': { title: 'Plano de Aula PA-__ — DPM CFS 2027 (notas do docente)', folder: '06 — Produção DPM CFS 2027/02 — Planos de Aula (PA-01 a PA-17)', vis: 'docente', body: head + 'PLANO DE AULA PA-__ (NOTAS DE AULA DO DOCENTE — não exibir ao discente)\n\nTema, objetivos, sequência didática, mediação, exemplos operacionais, atividade e avaliação formativa.\nRoteiro de fala do docente, armadilhas conceituais e fechamento.\n' + uniform },
        'proposta-prova': { title: 'Proposta de Prova — Modelo EFAS — DPM CFS 2027', folder: '01 — Normas e modelos institucionais', vis: 'todos', body: head + 'PROPOSTA DE PROVA (modelo — visível ao discente; a prova aplicada fica na pasta 07)\n\nInstruções, distribuição por dificuldade (IEPM 008), questões e critérios.\n' },
        'prova': { title: 'Prova — DPM CFS 2027 (RESTRITA — pasta 07)', folder: '07 — Avaliações e gabaritos restritos', vis: 'coordenador', body: head + 'PROVA / GABARITO — DOCUMENTO RESTRITO (somente coordenador)\n\nNão compartilhar com docentes/discentes. Gravar somente na pasta 07 do Drive.\n\nQuestões, gabarito comentado e ata de análise de recursos.\n' },
        'ata-recursos': { title: 'Ata de Análise de Recursos — DPM CFS 2027 (RESTRITA — pasta 07)', folder: '07 — Avaliações e gabaritos restritos', vis: 'coordenador', body: head + 'ATA DE ANÁLISE DE RECURSOS — DOCUMENTO RESTRITO (somente coordenador)\n\nProva: ___\nData: ___\n\nQuestões questionadas, decisões moduladas pelo coordenador (anulação / alteração de gabarito / manutenção), justificativas e efeitos.\n\nGravar somente na pasta 07 do Drive.\n' },
        'proposta-trabalho': { title: 'Proposta de Trabalho Acadêmico — DPM CFS 2027', folder: '06 — Produção DPM CFS 2027/06 — Aprendizagem Ativa (Casos, Simulado e Trabalho Acadêmico)', vis: 'todos', body: head + 'PROPOSTA DE TRABALHO ACADÊMICO\n\nTema, formato, prazos, critérios e guia de apresentação para discentes.\n' + uniform },
        'estudo-dirigido': { title: 'Estudo Dirigido — DPM CFS 2027', folder: '06 — Produção DPM CFS 2027/03 — Apostila, Estudo Dirigido e Manual do Professor', vis: 'todos', body: head + 'ESTUDO DIRIGIDO\n\nQuestões orientadoras, quadros comparativos, súmulas e árvores de bolso.\n' + uniform },
        'manual-professor': { title: 'Manual do Professor — Mediação Pedagógica — DPM CFS 2027', folder: '06 — Produção DPM CFS 2027/03 — Apostila, Estudo Dirigido e Manual do Professor', vis: 'docente', body: head + 'MANUAL DO PROFESSOR / CADERNO DE MEDIAÇÃO (notas do docente — não exibir ao discente)\n\nOrientações de mediação por PA, respostas esperadas, gestão de turma e avaliação.\n' + uniform },
        'blank': { title: 'Novo documento — DPM CFS 2027', folder: '06 — Produção DPM CFS 2027/01 — Planejamento Curricular (PCC, Matriz Bloom e Tutoria)', vis: 'todos', body: head },
    };
    return T[kind] || T.blank;
}
function loadEditorTemplate() {
    const kind = ($('editor-template') || {}).value || 'blank';
    const t = editorTemplate(kind);
    if ($('editor-title')) $('editor-title').value = t.title;
    if ($('editor-folder')) $('editor-folder').value = t.folder;
    if ($('editor-visibility')) $('editor-visibility').value = t.vis;
    if ($('editor-content')) $('editor-content').value = t.body;
    editorFeedback('Modelo carregado. Adapte o conteúdo e salve/exporte.');
}
function editorFeedback(msg) { const el = $('editor-feedback'); if (el) el.textContent = msg || ''; }
function getEditorDocs() { try { return JSON.parse(localStorage.getItem(CONFIG.editorDocsKey) || '[]'); } catch (e) { return []; } }
function setEditorDocs(docs) { try { localStorage.setItem(CONFIG.editorDocsKey, JSON.stringify(docs)); } catch (e) { } }
function saveEditorDoc() {
    const title = (($('editor-title') || {}).value || '').trim();
    const content = ($('editor-content') || {}).value || '';
    if (!title) { editorFeedback('Informe o título do documento.'); return; }
    const docs = getEditorDocs();
    docs.unshift({ id: 'doc-' + Date.now(), title, folder: ($('editor-folder') || {}).value || '', visibility: ($('editor-visibility') || {}).value || 'todos', content, updatedAt: new Date().toISOString() });
    setEditorDocs(docs); renderEditorSavedList();
    editorFeedback(`Versão salva: "${title}". Exporte (.doc/.md) e arraste para a pasta de destino no Drive.`);
    showToast('Documento salvo pelo coordenador.', 'success');
}
function renderEditorSavedList() {
    const list = $('editor-saved-list'); if (!list) return;
    const docs = getEditorDocs(); list.innerHTML = '';
    if (!docs.length) { list.innerHTML = '<p class="doc-note">Nenhum documento salvo ainda.</p>'; return; }
    docs.forEach((d) => {
        const item = document.createElement('div'); item.className = 'editor-saved-item';
        const strong = document.createElement('strong'); strong.textContent = d.title; item.appendChild(strong);
        const meta = document.createElement('div'); meta.className = 'doc-folder'; meta.textContent = `${d.folder} · ${visLabel(d.visibility)}`; item.appendChild(meta);
        const actions = document.createElement('div'); actions.className = 'doc-actions';
        const mk = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-version-action ' + cls; b.textContent = label; b.addEventListener('click', fn); actions.appendChild(b); };
        mk('Abrir p/ adaptar', 'btn-visualizar', () => { $('editor-title').value = d.title; $('editor-folder').value = d.folder; $('editor-visibility').value = d.visibility; $('editor-content').value = d.content; editorFeedback('Documento carregado para adaptação.'); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        mk('Exportar .doc', 'btn-drive', () => exportEditorDoc(d, 'doc'));
        mk('Excluir', 'btn-pdf', () => { setEditorDocs(getEditorDocs().filter((x) => x.id !== d.id)); renderEditorSavedList(); });
        item.appendChild(actions); list.appendChild(item);
    });
}
function escapeHtml(s) { return String(s).replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>'); }
function downloadBlob(content, filename, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function exportEditorDoc(doc, format) {
    const title = doc.title || 'documento', content = doc.content || '';
    const safe = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'documento';
    if (format === 'md') { downloadBlob(`# ${title}\n\nPasta: ${doc.folder}\nVisibilidade: ${visLabel(doc.visibility)}\n\n${content}`, safe + '.md', 'text/markdown;charset=utf-8'); return; }
    const paras = content.split(/\n{2,}/).map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`).join('');
    downloadBlob(`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head><body><h1>${escapeHtml(title)}</h1>${paras}</body></html>`, safe + '.doc', 'application/msword;charset=utf-8');
}
function printEditorDoc() {
    const title = ($('editor-title') || {}).value || 'Documento', content = ($('editor-content') || {}).value || '';
    const w = window.open('', '_blank'); if (!w) { showToast('Permita pop-ups para imprimir/PDF.', 'error'); return; }
    w.document.write(`<html><head><title>${escapeHtml(title)}</title><style>body{font-family:Georgia,serif;margin:40px;line-height:1.6}pre{white-space:pre-wrap;font-family:inherit}</style></head><body><h1>${escapeHtml(title)}</h1><pre>${escapeHtml(content)}</pre></body></html>`);
    w.document.close(); w.focus(); w.print();
}
function initEditor() {
    const tpl = $('editor-template'); if (tpl) tpl.addEventListener('change', loadEditorTemplate);
    const bind = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    bind('btn-editor-new', loadEditorTemplate);
    bind('btn-editor-save', saveEditorDoc);
    bind('btn-editor-doc', () => exportEditorDoc({ title: ($('editor-title') || {}).value, folder: ($('editor-folder') || {}).value, visibility: ($('editor-visibility') || {}).value, content: ($('editor-content') || {}).value }, 'doc'));
    bind('btn-editor-md', () => exportEditorDoc({ title: ($('editor-title') || {}).value, folder: ($('editor-folder') || {}).value, visibility: ($('editor-visibility') || {}).value, content: ($('editor-content') || {}).value }, 'md'));
    bind('btn-editor-print', printEditorDoc);
    if ($('editor-content') && !$('editor-content').value) loadEditorTemplate();
    renderEditorSavedList();
}
function initUniform() {
    const btn = $('btn-copy-uniform-prompt'); if (!btn) return;
    btn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(UNIFORM_PROMPT); showToast('Prompt de fardamento copiado. Use em toda nova imagem/slide.', 'success'); }
        catch (e) { showToast('Copie manualmente: ' + UNIFORM_PROMPT, 'info'); }
    });
}

/* ---------- Inicialização ---------- */
document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    initFila();
    initInfoViewer();
    loadInfoCatalog();
    loadAulas();
    renderFlash();
    loadApprovedDocentes().then(() => renderResumo());
    initVersionPanel();
    initTooltips();
    initApostila();
    initDocuments();
    initFichas();
    initRecursos();
    initEditor();
    initUniform();
    renderVersionPanel();
    renderVersionTabs('v1');
    renderDecks('v1');
    restoreSession();
});
