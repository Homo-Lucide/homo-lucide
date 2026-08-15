const SUPABASE_URL = "https://tcdcpticpllaeskynblk.supabase.co";
const SUPABASE_KEY = "sb_publishable_-_iiUpd8Y0dsSIwf7RFi6g_oTypfX_d";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const HOME_HTML = "\n  <div class=\"container hero\">\n    <div>\n      <div class=\"eyebrow\">Analyse \u00b7 donn\u00e9es \u00b7 compr\u00e9hension</div>\n      <h1>Voir le monde <em>plus clairement.</em></h1>\n      <p class=\"hero-copy\">\n        Homo Lucide d\u00e9crypte l\u2019\u00e9conomie, la soci\u00e9t\u00e9, la g\u00e9opolitique et les technologies\n        \u00e0 partir des donn\u00e9es, des sources et d\u2019une m\u00e9thode transparente.\n      </p>\n      <div class=\"hero-actions\">\n        <a class=\"btn btn-primary\" href=\"#publications\">Voir les \u00e9pisodes</a>\n        <a class=\"btn btn-secondary\" href=\"#projet\">D\u00e9couvrir le projet</a>\n      </div>\n    </div>\n\n    <div class=\"hero-visual\" aria-hidden=\"true\">\n      <div class=\"hero-glow\"></div>\n      <img class=\"big-mark big-mark-img\" src=\"assets/homo-lucide-logo.webp\" alt=\"\" aria-hidden=\"true\">\n    </div>\n  </div>\n\n  <section id=\"publications\">\n    <div class=\"container publications-block\">\n      <div class=\"section-head publications-head\">\n        <div>\n          <p class=\"section-kicker\">Homo Lucide</p>\n          <h2>Dernier \u00e9pisode</h2>\n        </div>\n        <a class=\"section-link\" href=\"#bibliotheque\">Voir toute la biblioth\u00e8que \u2192</a>\n      </div>\n\n      <article class=\"featured publication-featured\" id=\"latestEpisodeCard\">\n        <a class=\"featured-media\" id=\"latestEpisodeMedia\" href=\"#bibliotheque\">\n          <div class=\"play\">\u25b6</div>\n          <span class=\"featured-label\">Dernier \u00e9pisode</span>\n        </a>\n\n        <div class=\"featured-copy\">\n          <span class=\"tag\" id=\"latestEpisodeCategory\">\u00c9conomie</span>\n          <h3 id=\"latestEpisodeTitle\">Pourquoi la France s\u2019endette-t-elle ?</h3>\n          <p id=\"latestEpisodeSummary\">Dette, croissance, d\u00e9penses publiques, comp\u00e9titivit\u00e9 : on d\u00e9monte les principaux m\u00e9canismes derri\u00e8re la situation fran\u00e7aise, sans raccourcis ni slogans.</p>\n          <div>\n            <a class=\"btn btn-primary\" id=\"latestEpisodeYoutube\" href=\"https://www.youtube.com/@HomoLucide\" target=\"_blank\" rel=\"noopener\">Voir l\u2019\u00e9pisode sur YouTube</a>\n          </div>\n        </div>\n      </article>\n</section>\n\n  <section id=\"projet\">\n    <div class=\"container project-strip\">\n      <div class=\"project-panel\">\n        <p class=\"section-kicker\">Homo Lucide</p>\n        <h2>Le projet</h2>\n        \n        <div class=\"project-manifesto\">\n          <p>\n            Nous avons cr\u00e9\u00e9 Homo Lucide \u00e0 partir d\u2019un constat simple : dans un espace public de plus en plus satur\u00e9 par l\u2019intelligence artificielle, les deepfakes, la polarisation et les d\u00e9bats politiques permanents, il devient parfois difficile de distinguer l\u2019information, l\u2019interpr\u00e9tation et la conviction.\n          </p>\n          <p>\n            Notre objectif est de proposer une autre mani\u00e8re d\u2019aborder les sujets complexes. Nous nous appuyons sur des sources accessibles, des donn\u00e9es v\u00e9rifiables et des m\u00e9thodes que chacun peut examiner. Nous cherchons \u00e0 expliquer les m\u00e9canismes \u00e9conomiques, sociaux, g\u00e9opolitiques ou technologiques qui se trouvent derri\u00e8re les \u00e9v\u00e9nements, sans dicter au public la conclusion qu\u2019il devrait en tirer.\n          </p>\n          <p>\n            Homo Lucide ne d\u00e9fend aucun parti ni aucune doctrine politique. Le projet n\u2019a pas vocation \u00e0 convaincre, mais \u00e0 donner \u00e0 chacun les outils n\u00e9cessaires pour comprendre les faits, \u00e9valuer les arguments et construire sa propre opinion.\n          </p>\n        </div>\n\n\n        <div class=\"charte\">\n<div class=\"charte-pyramid\">\n\n          <div class=\"charte-level tone-foundations\">\n            <div class=\"charte-stage\">3 fondations</div>\n            <div class=\"charte-row\">\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Donn\u00e9es \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 18V10\"/><path d=\"M12 18V6\"/><path d=\"M19 18v-4\"/><path d=\"M3 18h18\"/></svg></div>\n                    <h3>Donn\u00e9es</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>Des faits v\u00e9rifiables.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Transparence \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 4l7 4v8l-7 4-7-4V8z\"/><path d=\"M12 8l7 4\"/><path d=\"M12 8L5 12\"/></svg></div>\n                    <h3>Transparence</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>M\u00e9thodes et limites visibles.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Ind\u00e9pendance \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14\"/><path d=\"M7 8h10\"/><path d=\"M7 8l-3 5h6z\"/><path d=\"M17 8l-3 5h6z\"/><path d=\"M8 19h8\"/></svg></div>\n                    <h3>Ind\u00e9pendance</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>Aucun camp ne d\u00e9cide.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n            </div>\n          </div>\n\n          <div class=\"charte-level tone-rules\">\n            <div class=\"charte-stage\">2 r\u00e8gles d\u2019analyse</div>\n            <div class=\"charte-row\">\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Honn\u00eatet\u00e9 intellectuelle \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 17.5c-2.5 0-4.5-2-4.5-4.5 0-1.9 1.2-3.6 3-4.2.2-2.6 2.4-4.8 5-4.8 2.8 0 5 2.2 5 5 0 .9-.2 1.7-.6 2.4 1.5.8 2.6 2.3 2.6 4.1 0 2.5-2 4.5-4.5 4.5\"/><path d=\"M9 14l2 2 4-4\"/></svg></div>\n                    <h3>Honn\u00eatet\u00e9 intellectuelle</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>S\u00e9parer faits et interpr\u00e9tations.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Assumer l\u2019incertitude \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 18v.01\"/><path d=\"M9.2 9.2a3.5 3.5 0 1 1 5.6 2.8c-.9.7-1.8 1.3-1.8 2.5\"/></svg></div>\n                    <h3>Assumer l\u2019incertitude</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>Nommer ce qui est incertain.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n            </div>\n          </div>\n\n          <div class=\"charte-level tone-finality\">\n            <div class=\"charte-stage\">1 finalit\u00e9</div>\n            <div class=\"charte-row\">\n              <article class=\"flip-card\" role=\"button\" tabindex=\"0\" aria-label=\"Comprendre, pas convaincre \u2014 retourner la carte\">\n                <div class=\"flip-card-inner\">\n                  <div class=\"flip-face flip-front\">\n                    <div class=\"card-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 12s3.5-5 9-5 9 5 9 5-3.5 5-9 5-9-5-9-5z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></svg></div>\n                    <h3>Comprendre, pas convaincre</h3>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                  <div class=\"flip-face flip-back\">\n                    <p>Former sa propre conclusion.</p>\n                    <span class=\"flip-hint\">\u21bb</span>\n                  </div>\n                </div>\n              </article>\n            </div>\n          </div>\n\n        </div>\n      </div>\n    </div>\n  </section>\n";
let allEpisodes = [];
let currentEpisodeId = null;
let currentEpisodesAdmin = [];
let currentThumbnailUrl = null;
let removeCurrentThumbnail = false;
let existingFiles = [];

function esc(v='') {
  return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'","&#039;");
}
function fmtDate(iso) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('fr-FR', {day:'numeric',month:'long',year:'numeric'})
    .format(new Date(iso+'T12:00:00'));
}
function youtubeId(url='') {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split('/')[0];
    if (u.searchParams.get('v')) return u.searchParams.get('v');
    const p=u.pathname.split('/').filter(Boolean), i=p.findIndex(x=>x==='embed'||x==='shorts');
    if(i>=0&&p[i+1]) return p[i+1];
  } catch(e) {}
  return '';
}
function youtubeThumb(url='') {
  const id=youtubeId(url); return id?`https://img.youtube.com/vi/${id}/hqdefault.jpg`:'';
}
async function api(path) {
  const r=await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers:{apikey:SUPABASE_KEY,Authorization:`Bearer ${SUPABASE_KEY}`}
  });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}
async function loadEpisodes() {
  const [eps,srcs]=await Promise.all([
    api('episodes?select=id,title,slug,publication_date,category,summary,youtube_url,thumbnail_url,published&published=eq.true&order=publication_date.desc,id.desc'),
    api('sources?select=id,episode_id')
  ]);
  const counts=srcs.reduce((a,s)=>{a[s.episode_id]=(a[s.episode_id]||0)+1;return a;},{});
  allEpisodes=eps.map(e=>({...e,source_count:counts[e.id]||0}));
}

function renderHome() {
  document.getElementById('spaView').innerHTML = HOME_HTML;
  setTimeout(() => {
    initHomeInteractions();
    loadLatestHome();
  }, 0);
}

function initHomeInteractions() {
  document.querySelectorAll('#spaView .flip-card').forEach((card) => {
    const toggle = () => {
      card.classList.toggle('is-flipped');
      card.setAttribute(
        'aria-pressed',
        card.classList.contains('is-flipped') ? 'true' : 'false'
      );
    };

    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });

  // Accueil section buttons use in-page scrolling, not the SPA hash router.
  document.querySelectorAll('#spaView a[href="#publications"], #spaView a[href="#projet"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const selector = link.getAttribute('href');
      const target = document.querySelector(`#spaView ${selector}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
async function loadLatestHome() {
  try {
    if(!allEpisodes.length) await loadEpisodes();
    const ep=allEpisodes[0]; if(!ep) return;
    const media=document.getElementById('latestEpisodeMedia');
    const title=document.getElementById('latestEpisodeTitle');
    const summary=document.getElementById('latestEpisodeSummary');
    const cat=document.getElementById('latestEpisodeCategory');
    const yt=document.getElementById('latestEpisodeYoutube');
    if(media) {
      media.href=`#episode/${encodeURIComponent(ep.slug)}`;
      if(ep.thumbnail_url) {
        media.style.backgroundImage=`url('${ep.thumbnail_url}')`;
        media.style.backgroundSize='cover';media.style.backgroundPosition='center';
      }
    }
    if(title) title.textContent=ep.title||'';
    if(summary) summary.textContent=ep.summary||'';
    if(cat) cat.textContent=ep.category||'Analyse';
    if(yt&&ep.youtube_url) yt.href=ep.youtube_url;
  } catch(e) {console.error(e)}
}

async function renderLibrary() {
  if(!allEpisodes.length) await loadEpisodes();
  const view=document.getElementById('spaView');
  view.innerHTML=`
  <section class="hl-library"><div class="hl-shell">
    <h1>Bibliothèque</h1>
    <p class="hl-intro">Toutes nos analyses réunies au même endroit. Retrouvez les épisodes, les sources, les données et les méthodes utilisées pour comprendre ce qui se cache derrière les sujets.</p>
    <div class="hl-tools">
      <input id="libSearch" placeholder="Rechercher une analyse...">
      <select id="libSort"><option value="recent">Plus récents</option><option value="old">Plus anciens</option><option value="az">A–Z</option><option value="za">Z–A</option></select>
    </div>
    <div class="hl-filters">
      <button class="hl-filter active" data-cat="">Tous</button>
      <button class="hl-filter" data-cat="Économie">Économie</button>
      <button class="hl-filter" data-cat="Société">Société</button>
      <button class="hl-filter" data-cat="Géopolitique">Géopolitique</button>
      <button class="hl-filter" data-cat="Technologie">Technologie</button>
    </div>
    <div id="libCount" class="hl-meta"></div>
    <div id="libGrid" class="hl-grid" style="margin-top:14px"></div>
  </div></section>`;
  let cat='';
  const draw=()=>{
    const q=document.getElementById('libSearch').value.toLowerCase().trim();
    let rows=allEpisodes.filter(e=>(!cat||e.category===cat)&&(`${e.title} ${e.summary||''} ${e.category||''}`.toLowerCase().includes(q)));
    const s=document.getElementById('libSort').value;
    const dateValue = (d) => d ? new Date(d + 'T12:00:00').getTime() : 0;

    rows.sort((a,b) => {
      if (s === 'old') return dateValue(a.publication_date) - dateValue(b.publication_date);
      if (s === 'recent') return dateValue(b.publication_date) - dateValue(a.publication_date);
      if (s === 'az') return (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' });
      if (s === 'za') return (b.title || '').localeCompare(a.title || '', 'fr', { sensitivity: 'base' });
      return 0;
    });
    document.getElementById('libCount').textContent=`${rows.length} analyse${rows.length===1?'':'s'}`;
    document.getElementById('libGrid').innerHTML=rows.map(e=>`
      <article class="hl-card">
        <a class="hl-card-thumb" href="#episode/${encodeURIComponent(e.slug)}" style="${e.thumbnail_url?`background-image:url('${e.thumbnail_url}')`:''}"></a>
        <div class="hl-card-body">
          <div class="hl-meta">${esc(e.category||'Analyse')} · ${esc(fmtDate(e.publication_date))}</div>
          <h2><a href="#episode/${encodeURIComponent(e.slug)}">${esc(e.title)}</a></h2>
          <p>${esc(e.summary||'')}</p>
          <a class="hl-link" href="#episode/${encodeURIComponent(e.slug)}">Voir l’analyse →</a>
        </div>
      </article>`).join('');
  };
  draw();
  document.getElementById('libSearch').oninput=draw;
  document.getElementById('libSort').onchange=draw;
  document.querySelectorAll('.hl-filter').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('.hl-filter').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');cat=b.dataset.cat;draw();
  });
}

async function renderEpisode(slug) {
  const rows=await api(`episodes?select=*&slug=eq.${encodeURIComponent(slug)}&published=eq.true&limit=1`);
  const view=document.getElementById('spaView');
  if(!rows.length) {view.innerHTML='<div class="hl-shell"><p>Analyse introuvable.</p></div>';return;}
  const ep=rows[0];
  const [srcs,files]=await Promise.all([
    api(`sources?select=*&episode_id=eq.${ep.id}&order=id.asc`),
    api(`files?select=*&episode_id=eq.${ep.id}&order=id.asc`)
  ]);
  const thumb=ep.thumbnail_url||youtubeThumb(ep.youtube_url||'');
  view.innerHTML=`
  <article class="hl-episode"><div class="hl-shell">
    <a class="hl-back" href="#bibliotheque">← Retour à la bibliothèque</a>
    <div class="hl-meta">${esc(ep.category||'Analyse')} · ${esc(fmtDate(ep.publication_date))}</div>
    <h1>${esc(ep.title)}</h1>
    <p class="hl-lead">${esc(ep.summary||'')}</p>
    ${thumb?`<img class="hl-episode-thumb" src="${esc(thumb)}" alt="${esc(ep.title)}">`:''}
    ${ep.youtube_url?`<br><a class="hl-youtube" href="${esc(ep.youtube_url)}" target="_blank" rel="noopener">Voir l’épisode sur YouTube ↗</a>`:''}
    <div class="hl-detail-grid">
      <section>
        <div class="hl-panel"><h2>Sources utilisées</h2>
          ${srcs.length?srcs.map(s=>`<a class="hl-source" href="${esc(s.url)}" target="_blank" rel="noopener"><div class="hl-source-org">${esc(s.organisation||'Source')}</div><div class="hl-source-title">${esc(s.title)}</div></a>`).join(''):'<p>Aucune source renseignée.</p>'}
        </div>
        <div class="hl-panel"><h2>Méthodologie</h2><p>${ep.methodology?esc(ep.methodology).replaceAll('\n','<br>'):'La méthodologie sera ajoutée ici.'}</p></div>
      </section>
      <aside>
        <div class="hl-panel"><h2>Informations</h2>
          <div class="hl-row"><span>Catégorie</span><span>${esc(ep.category||'—')}</span></div>
          <div class="hl-row"><span>Publication</span><span>${esc(fmtDate(ep.publication_date))}</span></div>
          <div class="hl-row"><span>Sources</span><span>${srcs.length}</span></div>
        </div>
        <div class="hl-panel"><h2>Données</h2>${files.length?files.map(f=>`<a class="hl-source" href="${esc(f.file_url)}" target="_blank">${esc(f.name)}</a>`).join(''):'<p>Aucun fichier associé.</p>'}</div>
        <div class="hl-panel"><h2>Code</h2>${ep.github_url?`<a class="hl-source" href="${esc(ep.github_url)}" target="_blank">Voir le code sur GitHub ↗</a>`:'<p>Aucun dépôt GitHub associé.</p>'}</div>
      </aside>
    </div>
  </div></article>`;
}

async function renderContact() {
  if (!allEpisodes.length) {
    try { await loadEpisodes(); } catch(e) { console.error(e); }
  }

  const episodeOptions = allEpisodes.map(ep =>
    `<option value="${esc(ep.slug)}">${esc(ep.title)}</option>`
  ).join('');

  document.getElementById('spaView').innerHTML=`
  <section class="hl-contact"><div class="hl-shell">
    <h1>Contact</h1>
    <p class="hl-intro">
      Une remarque, une correction, une question ou un désaccord sur une analyse ?
      Écrivez-nous directement ici.
    </p>
    <div class="hl-contact-form">
      <div class="hl-field">
        <label for="feedbackType">Type de message</label>
        <select id="feedbackType">
          <option value="question">Question</option>
          <option value="correction">Correction</option>
          <option value="source">Source supplémentaire</option>
          <option value="other">Autre</option>
        </select>
      </div>

      <div class="hl-field">
        <label for="feedbackEpisode">Épisode concerné</label>
        <select id="feedbackEpisode">
          <option value="general">Question générale / aucun épisode précis</option>
          ${episodeOptions}
        </select>
      </div>

      <div class="hl-field">
        <label for="feedbackMessage">Message *</label>
        <textarea id="feedbackMessage" maxlength="5000"
          placeholder="Votre question, remarque, correction ou réaction..."></textarea>
      </div>

      <button id="feedbackSubmit" class="hl-btn primary" type="button">Envoyer</button>

      <div id="feedbackStatus" class="hl-status"></div>
      <div class="hl-contact-note">
        Pour protéger votre vie privée, aucun nom ni e-mail n’est demandé.
        Merci de ne pas inclure de données personnelles dans votre message
        (nom complet, adresse, numéro de téléphone, e-mail ou autre information permettant de vous identifier).
      </div>
    </div>
  </div></section>`;

document.getElementById('feedbackSubmit').onclick = async () => {
  const button = document.getElementById('feedbackSubmit');
  const status = document.getElementById('feedbackStatus');

  const messageType = document.getElementById('feedbackType').value;
  const episode = document.getElementById('feedbackEpisode').value;
  const message = document.getElementById('feedbackMessage').value.trim();

  if (!message) {
    status.textContent = 'Le message est obligatoire.';
    status.className = 'hl-status hl-error';
    return;
  }

  button.disabled = true;
  button.textContent = 'Envoi...';

  try {
    const { error } = await db
      .from('contact_messages')
      .insert({
        message_type: messageType,
        episode_slug: episode === 'general' ? null : episode,
        message: message
      });

    if (error) throw error;

    document.getElementById('feedbackMessage').value = '';

    status.textContent = 'Message envoyé. Merci.';
    status.className = 'hl-status hl-success';

  } catch (error) {
    console.error(error);

    status.textContent =
      'Impossible d’envoyer le message. Veuillez réessayer plus tard.';
    status.className = 'hl-status hl-error';

  } finally {
    button.disabled = false;
    button.textContent = 'Envoyer';
  }
};
  } 

function slugify(t) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
}
function setAdminStatus(msg,type='') {
  const el=document.getElementById('adminStatus'); if(!el)return;
  el.textContent=msg;el.className='hl-status '+(type==='ok'?'hl-success':type==='err'?'hl-error':'');
}
function addAdminSource(data={}) {
  const box=document.getElementById('adminSources');
  const row=document.createElement('div');row.className='hl-source-row';
  row.innerHTML=`<input class="a-org" placeholder="Organisation" value="${esc(data.organisation||'')}"><input class="a-title" placeholder="Titre" value="${esc(data.title||'')}"><input class="a-url" placeholder="URL" value="${esc(data.url||'')}"><button class="hl-btn danger" type="button">×</button>`;
  row.querySelector('button').onclick=()=>row.remove();box.appendChild(row);
}
function showThumbPreview(url) {
  const img=document.getElementById('adminThumbPreview'); if(!img)return;
  if(url){img.src=url;img.style.display='block'}else{img.removeAttribute('src');img.style.display='none'}
}
async function renderAdmin() {
  const view=document.getElementById('spaView');
  const {data:{session}}=await db.auth.getSession();
  if(!session) {
    view.innerHTML=`<section class="hl-admin"><div class="hl-shell"><div class="hl-admin-card hl-login">
      <h1>Administration</h1>
      <p class="hl-intro">Accès réservé.</p>
      <div class="hl-field"><label>Email</label><input id="aEmail" type="email"></div>
      <div class="hl-field"><label>Mot de passe</label><input id="aPass" type="password"></div>
      <button id="aLogin" class="hl-btn primary">Se connecter</button><div id="adminStatus" class="hl-status"></div>
    </div></div></section>`;
    document.getElementById('aLogin').onclick=async()=>{
      setAdminStatus('Connexion...');
      const {error}=await db.auth.signInWithPassword({email:document.getElementById('aEmail').value.trim(),password:document.getElementById('aPass').value});
      if(error){setAdminStatus(error.message,'err');return;}
      renderAdmin();
    };
    return;
  }

  const {data:eps,error}=await db.from('episodes').select('*').order('publication_date',{ascending:false}).order('id',{ascending:false});
  if(error){view.innerHTML=`<div class="hl-shell"><p>${esc(error.message)}</p></div>`;return;}
  currentEpisodesAdmin=eps||[];
  view.innerHTML=`<section class="hl-admin"><div class="hl-shell">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px">
      <h1 style="margin:0">Administration</h1><button id="aLogout" class="hl-btn secondary">Déconnexion</button>
    </div>
    <div class="hl-admin-grid">
      <aside class="hl-admin-card"><button id="aNew" class="hl-btn secondary" style="width:100%;margin-bottom:12px">+ Nouvel épisode</button><div id="adminList" class="hl-list"></div></aside>
      <section class="hl-admin-card">
        <div class="hl-field"><label>Titre</label><input id="aTitle"></div>
        <div class="hl-field"><label>Slug</label><input id="aSlug"></div>
        <div class="hl-field"><label>Date</label><input id="aDate" type="date"></div>
        <div class="hl-field"><label>Catégorie</label><select id="aCat"><option>Économie</option><option>Société</option><option>Géopolitique</option><option>Technologie</option></select></div>
        <div class="hl-field"><label>Résumé</label><textarea id="aSummary"></textarea></div>
        <div class="hl-field"><label>URL YouTube</label><input id="aYoutube"></div>
        <div class="hl-field"><label>Miniature</label><input id="aThumbFile" type="file" accept="image/png,image/jpeg,image/webp"><img id="adminThumbPreview" class="hl-thumb-preview" style="display:none"><button id="aThumbRemove" type="button" class="hl-btn danger" style="margin-top:8px">Supprimer la miniature</button></div>
        <div class="hl-field"><label>Méthodologie</label><textarea id="aMethod"></textarea></div>
        <div class="hl-field"><label>GitHub URL</label><input id="aGithub"></div>
        <div class="hl-field"><label>Sources</label><div id="adminSources"></div><button id="aAddSource" class="hl-btn secondary" type="button">+ Ajouter une source</button></div>
        <div class="hl-field"><label>Fichiers</label><input id="aFiles" type="file" multiple><div id="aExistingFiles" style="margin-top:8px"></div></div>
        <div class="hl-field"><label>Statut</label><select id="aPublished"><option value="false">Brouillon</option><option value="true">Publié</option></select></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button id="aSave" class="hl-btn primary">Créer l’épisode</button><button id="aDelete" class="hl-btn danger" style="display:none">Supprimer</button></div>
        <div id="adminStatus" class="hl-status"></div>
      </section>
    </div>
  </div></section>`;

  document.getElementById('aLogout').onclick=async()=>{await db.auth.signOut();renderAdmin()};
  document.getElementById('aAddSource').onclick=()=>addAdminSource();
  document.getElementById('aNew').onclick=()=>resetAdminForm();
  document.getElementById('aTitle').oninput=()=>{if(!document.getElementById('aSlug').dataset.touched)document.getElementById('aSlug').value=slugify(document.getElementById('aTitle').value)};
  document.getElementById('aSlug').oninput=()=>document.getElementById('aSlug').dataset.touched='1';
  document.getElementById('aThumbFile').onchange=()=>{const f=document.getElementById('aThumbFile').files[0]; if(f)showThumbPreview(URL.createObjectURL(f))};
  document.getElementById('aThumbRemove').onclick=()=>{currentThumbnailUrl=null;removeCurrentThumbnail=true;document.getElementById('aThumbFile').value='';showThumbPreview(youtubeThumb(document.getElementById('aYoutube').value))};
  document.getElementById('aSave').onclick=saveAdminEpisode;
  document.getElementById('aDelete').onclick=deleteAdminEpisode;
  renderAdminList(); resetAdminForm();
}
function renderAdminList() {
  const box=document.getElementById('adminList');
  box.innerHTML=currentEpisodesAdmin.map(e=>`<button class="hl-list-item ${e.id===currentEpisodeId?'active':''}" data-id="${e.id}"><strong>${esc(e.title)}</strong><br><small>${esc(e.category||'')} · ${e.published?'Publié':'Brouillon'}</small></button>`).join('');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>editAdminEpisode(Number(b.dataset.id)));
}
function resetAdminForm() {
  currentEpisodeId=null;currentThumbnailUrl=null;removeCurrentThumbnail=false;existingFiles=[];
  ['aTitle','aSlug','aSummary','aYoutube','aMethod','aGithub'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('aDate').value=new Date().toISOString().slice(0,10);
  document.getElementById('aCat').value='Économie';document.getElementById('aPublished').value='false';
  document.getElementById('adminSources').innerHTML='';addAdminSource();
  document.getElementById('aExistingFiles').innerHTML='';showThumbPreview('');
  document.getElementById('aSave').textContent='Créer l’épisode';document.getElementById('aDelete').style.display='none';
  document.getElementById('aSlug').dataset.touched='';setAdminStatus('');renderAdminList();
}
async function editAdminEpisode(id) {
  const [er,sr,fr]=await Promise.all([
    db.from('episodes').select('*').eq('id',id).single(),
    db.from('sources').select('*').eq('episode_id',id).order('id'),
    db.from('files').select('*').eq('episode_id',id).order('id')
  ]);
  if(er.error){setAdminStatus(er.error.message,'err');return}
  const e=er.data;currentEpisodeId=e.id;existingFiles=fr.data||[];currentThumbnailUrl=e.thumbnail_url||null;removeCurrentThumbnail=false;
  document.getElementById('aTitle').value=e.title||'';document.getElementById('aSlug').value=e.slug||'';document.getElementById('aSlug').dataset.touched='1';
  document.getElementById('aDate').value=e.publication_date||'';document.getElementById('aCat').value=e.category||'Économie';document.getElementById('aSummary').value=e.summary||'';
  document.getElementById('aYoutube').value=e.youtube_url||'';document.getElementById('aMethod').value=e.methodology||'';document.getElementById('aGithub').value=e.github_url||'';
  document.getElementById('aPublished').value=String(!!e.published);showThumbPreview(currentThumbnailUrl||youtubeThumb(e.youtube_url||''));
  document.getElementById('adminSources').innerHTML='';(sr.data||[]).forEach(addAdminSource);if(!(sr.data||[]).length)addAdminSource();
  document.getElementById('aExistingFiles').innerHTML=existingFiles.map(f=>`<a class="hl-source" href="${esc(f.file_url)}" target="_blank">${esc(f.name)}</a>`).join('');
  document.getElementById('aSave').textContent='Enregistrer les modifications';document.getElementById('aDelete').style.display='inline-block';renderAdminList();
}
async function uploadAdminThumb(slug) {
  const f=document.getElementById('aThumbFile').files[0];if(!f)return null;
  const safe=f.name.replace(/[^a-zA-Z0-9._-]/g,'_');const path=`thumbnails/${slug}/${Date.now()}-${safe}`;
  const {error}=await db.storage.from('episode-files').upload(path,f);if(error)throw error;
  return db.storage.from('episode-files').getPublicUrl(path).data.publicUrl;
}
async function saveAdminEpisode() {
  try {
    setAdminStatus('Enregistrement...');
    const title=document.getElementById('aTitle').value.trim(),slug=document.getElementById('aSlug').value.trim(),date=document.getElementById('aDate').value;
    if(!title||!slug||!date)throw new Error('Titre, slug et date sont obligatoires.');
    let thumb=currentThumbnailUrl;
    if(document.getElementById('aThumbFile').files[0]) thumb=await uploadAdminThumb(slug);
    else if(removeCurrentThumbnail||!thumb) thumb=youtubeThumb(document.getElementById('aYoutube').value.trim())||null;
    const payload={title,slug,publication_date:date,category:document.getElementById('aCat').value,summary:document.getElementById('aSummary').value.trim()||null,
      youtube_url:document.getElementById('aYoutube').value.trim()||null,thumbnail_url:thumb,methodology:document.getElementById('aMethod').value.trim()||null,
      github_url:document.getElementById('aGithub').value.trim()||null,published:document.getElementById('aPublished').value==='true'};
    let id=currentEpisodeId;
    if(id){const {error}=await db.from('episodes').update(payload).eq('id',id);if(error)throw error}
    else{const {data,error}=await db.from('episodes').insert(payload).select().single();if(error)throw error;id=data.id;currentEpisodeId=id}
    await db.from('sources').delete().eq('episode_id',id);
    const srcs=[...document.querySelectorAll('.hl-source-row')].map(r=>({episode_id:id,organisation:r.querySelector('.a-org').value.trim()||null,title:r.querySelector('.a-title').value.trim(),url:r.querySelector('.a-url').value.trim()})).filter(s=>s.title&&s.url);
    if(srcs.length){const {error}=await db.from('sources').insert(srcs);if(error)throw error}
    const files=[...document.getElementById('aFiles').files];
    for(const f of files){
      const safe=f.name.replace(/[^a-zA-Z0-9._-]/g,'_'),path=`${slug}/${Date.now()}-${safe}`;
      const {error}=await db.storage.from('episode-files').upload(path,f);if(error)throw error;
      const url=db.storage.from('episode-files').getPublicUrl(path).data.publicUrl;
      const {error:e2}=await db.from('files').insert({episode_id:id,name:f.name,file_url:url,file_type:f.type||null});if(e2)throw e2;
    }
    const {data}=await db.from('episodes').select('*').order('publication_date',{ascending:false}).order('id',{ascending:false});
    currentEpisodesAdmin=data||[];allEpisodes=[];renderAdminList();await editAdminEpisode(id);setAdminStatus('Enregistré.','ok');
  } catch(e) {setAdminStatus(e.code==='23505'?'Un épisode avec ce slug existe déjà.':(e.message||String(e)),'err')}
}
async function deleteAdminEpisode() {
  if(!currentEpisodeId)return;if(!confirm('Supprimer définitivement cet épisode ?'))return;
  const {error}=await db.from('episodes').delete().eq('id',currentEpisodeId);if(error){setAdminStatus(error.message,'err');return}
  const {data}=await db.from('episodes').select('*').order('publication_date',{ascending:false});currentEpisodesAdmin=data||[];allEpisodes=[];resetAdminForm();setAdminStatus('Épisode supprimé.','ok');
}

async function route() {
  const hash=decodeURIComponent(location.hash||'#accueil');
  window.scrollTo(0,0);
  if(hash==='#accueil'||hash==='#') return renderHome();
  if(hash==='#bibliotheque') return renderLibrary();
  if(hash==='#contact') return renderContact();
  if(hash==='#admin') return renderAdmin();
  if(hash.startsWith('#episode/')) return renderEpisode(hash.slice('#episode/'.length));
  renderHome();
}
window.addEventListener('hashchange',route);
route();
