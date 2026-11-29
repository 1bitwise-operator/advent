/* Start, Titelbildschirm, Menü */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  function hideTitle() { $('title').classList.add('hidden'); }

  async function newGame() {
    G.abort(); // ein evtl. noch laufendes Intro oder Gespräch beenden
    G.clearSave();
    hideTitle();
    $('ending').classList.add('hidden');
    $('menu').classList.add('hidden');
    G.start(G.newState());
    // erst der Begrüßungs-Hinweis (zwei Seiten), nach „Los geht’s!“ das Intro
    showWelcomePage(1);
    $('welcome').classList.remove('hidden');
  }

  function showWelcomePage(n) {
    $('welcome-1').classList.toggle('hidden', n !== 1);
    $('welcome-2').classList.toggle('hidden', n !== 2);
    $('btn-welcome-next').classList.toggle('hidden', n !== 1);
    $('btn-welcome').classList.toggle('hidden', n !== 2);
  }

  function startIntro() {
    $('welcome').classList.add('hidden');
    G.run(G.intro);
  }

  function continueGame() {
    const s = G.load();
    if (!s) { newGame(); return; }
    G.abort();
    hideTitle();
    G.start(s);
  }

  window.addEventListener('DOMContentLoaded', () => {
    G.init();
    const saved = G.load();
    // Hintergrund hinter dem Titel
    const bg = G.newState();
    G.start(bg);
    if (saved && saved.flags && saved.flags.intro_done) $('btn-continue').classList.remove('hidden');

    $('btn-new').addEventListener('click', newGame);
    $('btn-continue').addEventListener('click', continueGame);
    $('btn-help2').addEventListener('click', () => $('help').classList.remove('hidden'));
    $('btn-again').addEventListener('click', newGame);
    $('btn-welcome').addEventListener('click', startIntro);
    $('btn-welcome-next').addEventListener('click', () => showWelcomePage(2));
    // Rückfrage im Spiel selbst (confirm() wird in manchen Browsern unterdrückt)
    const showConfirm = (on) => { $('menu-main').classList.toggle('hidden', on); $('menu-confirm').classList.toggle('hidden', !on); };
    $('menu-restart').addEventListener('click', () => showConfirm(true));
    $('menu-restart-no').addEventListener('click', () => showConfirm(false));
    $('menu-restart-yes').addEventListener('click', () => { showConfirm(false); newGame(); });
    $('btn-menu').addEventListener('click', () => showConfirm(false));

    // Debug-Hilfen: #debug in der URL
    if (G.debug) {
      window.dbg = {
        go: (s) => G.goto(s),
        give: (...ids) => ids.forEach((i) => G.give(i, true)),
        flag: (...fs) => fs.forEach((x) => G.flag(x)),
      };
    }
  });
})();
