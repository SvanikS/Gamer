const games=[
  {title:'Nebula Rift',genre:'Sci-fi Adventure',rating:'94',accent:'#c966ff'},
  {title:'Cyber Drift',genre:'Racing',rating:'91',accent:'#54deed'},
  {title:'Shadow Vale',genre:'Action RPG',rating:'89',accent:'#ff736d'},
  {title:'Wild Horizon',genre:'Open World',rating:'96',accent:'#67d58d'}
];
const players=[
  {rank:'01',name:'NovaKiller',points:'98,420',c1:'#ff8bcb',c2:'#7758dd'},
  {rank:'02',name:'GhostPixel',points:'94,180',c1:'#59c8ff',c2:'#5260c8'},
  {rank:'03',name:'Astra',points:'91,730',c1:'#ffc66d',c2:'#f26d77'},
  {rank:'04',name:'ZeroCool',points:'88,960',c1:'#72e3a6',c2:'#4c6db7'},
  {rank:'05',name:'Luna.exe',points:'85,240',c1:'#ba8cff',c2:'#ea67b5'}
];

const gameGrid=document.querySelector('#gameGrid');
function renderGames(items){
  gameGrid.innerHTML=items.map(game=>`
    <article class="game-card" data-title="${game.title}" tabindex="0">
      <div class="game-cover"></div>
      <div class="game-info">
        <div><h3>${game.title}</h3><p>${game.genre}</p></div>
        <div class="rating">${game.rating}</div>
      </div>
    </article>`).join('');
}
renderGames(games);

const playersEl=document.querySelector('#players');
playersEl.innerHTML=players.map(p=>`
  <div class="player">
    <span class="rank">${p.rank}</span>
    <div class="player-avatar" style="--pc1:${p.c1};--pc2:${p.c2}">${p.name.slice(0,2).toUpperCase()}</div>
    <strong>${p.name}</strong>
    <span class="points">${p.points} XP</span>
  </div>`).join('');

const toast=document.querySelector('#toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}

document.querySelector('#exploreButton').addEventListener('click',()=>document.querySelector('#library').scrollIntoView({behavior:'smooth'}));
document.querySelector('#trailerButton').addEventListener('click',()=>showToast('Trailer preview coming soon'));
document.querySelector('.text-button').addEventListener('click',()=>showToast('Full game library coming soon'));

document.querySelectorAll('.game-card').forEach(card=>{
  card.addEventListener('click',()=>showToast(`${card.dataset.title} selected`));
  card.addEventListener('keydown',e=>{if(e.key==='Enter')showToast(`${card.dataset.title} selected`) });
});

const searchPanel=document.querySelector('#searchPanel');
document.querySelector('#searchToggle').addEventListener('click',()=>{searchPanel.classList.toggle('open');if(searchPanel.classList.contains('open'))document.querySelector('#searchInput').focus()});
document.querySelector('#searchInput').addEventListener('input',e=>{const term=e.target.value.toLowerCase();renderGames(games.filter(g=>g.title.toLowerCase().includes(term)||g.genre.toLowerCase().includes(term)));});
