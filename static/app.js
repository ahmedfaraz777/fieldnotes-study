import { decks } from './decks.js';

const view = document.querySelector('#view');
const storageKey = 'fieldnotes.study.v1';
let storageProblem = false;
let scores = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) scores = saved;
} catch { storageProblem = true; }

function countLearned(deck) {
  return deck.cards.filter((_, i) => scores[deck.id + ':' + i] === 'known').length;
}

function showProgress(deck) {
  const known = countLearned(deck);
  return `<div class="meter"><span style="width:${100 * known / deck.cards.length}%"></span></div>
    <small>${known} of ${deck.cards.length} learned</small>`;
}

function artwork(deck) {
  return `<div aria-hidden="true" class="cover ${deck.art}"><b>${deck.code}</b>
    <div class="diagram"><i></i><i></i><i></i><i></i></div></div>`;
}

function library() {
  return `<div class="intro"><div><p class="eyebrow">Web deployment</p><h1>Your study library</h1>
    <p class="lead">Pick a deck and test what you remember.</p></div>
    <div class="total"><strong>${decks.length}</strong> decks <span>/</span> <strong>${decks.reduce((n,d)=>n+d.cards.length,0)}</strong> cards</div></div>
    <div class="grid">${decks.map(deck => `<a class="deck" href="#study/${deck.id}">
      ${artwork(deck)}<div class="details"><p class="eyebrow">${deck.topic}</p><h2>${deck.title}</h2>
      <p>${deck.desc}</p><div class="deckfoot"><span>${deck.cards.length} cards</span><span>Study deck</span></div></div></a>`).join('')}</div>`;
}

let activeDeck = '';
let index = 0;
let revealed = false;
let sessionKnown = 0;
function study(deck) {
  if (activeDeck !== deck.id) {
    activeDeck = deck.id;
    index = 0;
    revealed = false;
    sessionKnown = 0;
  }
  if (index === deck.cards.length) {
    return `<p class="eyebrow">${deck.title}</p><h1>Session complete</h1>
      <p class="lead">You marked ${sessionKnown} of ${deck.cards.length} cards as learned this round.</p>
      <div class="actions"><a class="btn" href="#progress">View progress</a><button id="restart" class="secondary">Study again</button></div>`;
  }
  const [question, answer] = deck.cards[index];
  return `<div class="intro"><div><p class="eyebrow">Study session</p><h1>${deck.title}</h1></div>
    <label>Study deck <select id="choose">${decks.map(d=>`<option value="${d.id}" ${d===deck?'selected':''}>${d.title}</option>`).join('')}</select></label></div>
    <article class="flash"><p class="eyebrow">Card ${index+1} / ${deck.cards.length}</p><h2>${question}</h2>
    ${revealed ? `<p class="answer">${answer}</p><div class="actions"><button data-score="review" class="secondary">Still learning</button><button data-score="known">Got it</button></div>` :
    '<button id="reveal">Reveal answer</button>'}</article>`;
}

function progress() {
  const total = decks.reduce((n,d)=>n+d.cards.length,0);
  const learned = decks.reduce((n,d)=>n+countLearned(d),0);
  return `<p class="eyebrow">Study record</p><h1>Your progress</h1><p class="lead">Your latest rating for each card is saved in this browser.</p>
    <section class="summary"><div><strong>${learned}</strong> / ${total} learned</div>
    <div class="meter"><span style="width:${100*learned/total}%"></span></div></section>
    <div class="rows">${decks.map(d=>`<div class="row"><div><p class="eyebrow">${d.topic}</p><h2>${d.title}</h2></div><div>${showProgress(d)}</div><a href="#study/${d.id}">Study deck</a></div>`).join('')}</div>`;
}

function render() {
  const [, page, id] = location.hash.match(/^#(library|study|progress)(?:\/(\w+))?$/) || ['', 'library'];
  const deck = decks.find(d=>d.id === id) || decks[0];
  if (page !== 'study') activeDeck = '';
  const content = page === 'library' ? library() : page === 'progress' ? progress() : study(deck);
  view.innerHTML = content + (storageProblem ? '<p role="status">Browser storage is unavailable. Progress is kept for this visit.</p>' : '');
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = 'Fieldnotes | ' + (page === 'study' ? deck.title : page === 'progress' ? 'Your progress' : 'Study library');
}

view.addEventListener('change', e => {
  if (e.target.id === 'choose') location.hash = 'study/' + e.target.value;
});
view.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.id === 'restart') activeDeck = '';
  else if (button.id === 'reveal') revealed = true;
  else if (button.dataset.score && revealed) {
    scores[activeDeck + ':' + index] = button.dataset.score;
    if (button.dataset.score === 'known') sessionKnown++;
    try { localStorage.setItem(storageKey, JSON.stringify(scores)); }
    catch { storageProblem = true; }
    index++;
    revealed = false;
  } else return;
  render();
  const focusTarget = view.querySelector('.answer, .flash h2, h1');
  if (focusTarget) {
    const next = view.querySelector('.answer') || view.querySelector('.flash h2') || focusTarget;
    next.tabIndex = -1;
    next.focus();
  }
});
window.addEventListener('hashchange', () => { render(); view.focus(); });
render();
