const firstGames = [
  ['Snake','Arcade'],['Tic-Tac-Toe','Strategy'],['2048','Puzzle'],['Memory Match','Memory'],['Breakout','Arcade'],['Pong','Arcade'],['Minesweeper','Puzzle'],['Trivia','Quiz'],['Reaction Test','Reflex'],['Dice Duel','Tabletop']
];

const categories=['Arcade','Puzzle','Strategy','Memory','Quiz','Tabletop','Reflex','Card','Word','Logic'];
const names=['Neon Snake','Nova Puzzle','Star Strategy','Crystal Match','Meteor Breakout','Orbit Pong','Mine Field','Galaxy Quiz','Quick Reflex','Dice Royale','Pixel Quest','Prism Grid','Lunar Lines','Echo Memory','Cosmic Cards','Rocket Runner','Shadow Logic','Word Wave','Bubble Burst','Speed Grid'];
const games=[];
for(let i=0;i<100;i++){
  const [base]=i<10?firstGames[i]:[names[i%names.length]+` ${Math.floor(i/names.length)+1}`];
  games.push({name:i<10?base:names[i%names.length]+` ${Math.floor(i/names.length)+1}`,category:i<10?firstGames[i][1]:categories[i%categories.length]});
}

const grid=document.querySelector('#gameGrid');
document.querySelector('#gameCount').textContent=`${games.length} games`;
grid.innerHTML=games.map((game,i)=>`<button class="game-card rainbow" data-index="${i}"><strong>${game.name}</strong><span>${game.category}</span></button>`).join('');

const modal=document.querySelector('#gameModal');
const stage=document.querySelector('#gameStage');
function openGame(game,index){
  document.querySelector('#gameTitle').textContent=game.name;
  if(index===0){
    let snake=[0,1,2];let direction=1;
    stage.innerHTML=`<div class="snake-board">${Array.from({length:100},()=>'<i></i>').join('')}</div>`;
    const cells=stage.querySelectorAll('i');
    const draw=()=>cells.forEach((c,i)=>c.classList.toggle('on',snake.includes(i)));
    draw();
    stage.dataset.timer=setInterval(()=>{snake=snake.map(v=>v+direction);if(snake.at(-1)>99||snake.at(-1)<0)snake=[0,1,2];draw()},500);
  } else if(index===1){
    stage.innerHTML='<div><h3>Choose X or O</h3><button class="game-card" onclick="this.textContent=\'X\'">Empty</button></div>'; 
  } else {
    stage.innerHTML=`<div style="text-align:center"><div class="bounce"></div><h3>${game.category} game</h3><p>This game slot is ready for its next level.</p></div>`;
  }
  modal.showModal();
}
grid.addEventListener('click',e=>{const card=e.target.closest('.game-card');if(card)openGame(games[card.dataset.index],Number(card.dataset.index))});
document.querySelector('#closeModal').addEventListener('click',()=>{clearInterval(Number(stage.dataset.timer));modal.close()});
