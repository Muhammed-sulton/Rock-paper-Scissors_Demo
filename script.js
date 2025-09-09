const scoreEl = document.getElementById('score');
const choices = document.getElementById('choices');
const userPickEl = document.getElementById('userPick');
const housePickEl = document.getElementById('housePick');
const outcomeText = document.getElementById('outcomeText');
const playAgainBtn = document.getElementById('playAgain');

let score = 0;
const options = ['rock','paper','scissors'];
const emoji = { rock:'✊', paper:'✋', scissors:'✌️' };

function decideWinner(user, house){
  if(user===house) return 'draw';
  if(user==='rock' && house==='scissors') return 'win';
  if(user==='paper' && house==='rock') return 'win';
  if(user==='scissors' && house==='paper') return 'win';
  return 'lose';
}

function animateChoice(el){
  el.animate([{ transform:'translateY(-6px) scale(1.02)' },{ transform:'translateY(0) scale(1)' }],{ duration:260, easing:'ease-out' });
}

choices.addEventListener('click', e=>{
  const pick = e.target.closest('.pick');
  if(!pick) return;
  const userChoice = pick.dataset.pick;
  if(!userChoice) return;

  userPickEl.textContent = emoji[userChoice];
  userPickEl.className = 'big blue fade-in';
  animateChoice(pick);

  outcomeText.textContent = 'The house is picking...';
  playAgainBtn.style.display = 'none';
  housePickEl.textContent = '…';
  housePickEl.className = 'big red';

  setTimeout(()=>{
    const houseChoice = options[Math.floor(Math.random()*options.length)];
    housePickEl.textContent = emoji[houseChoice];
    housePickEl.className = 'big red fade-in';

    const result = decideWinner(userChoice, houseChoice);
    if(result === 'win'){
      outcomeText.textContent = 'YOU WIN';
      score += 1;
    } else if(result === 'lose'){
      outcomeText.textContent = 'YOU LOSE';
      score = Math.max(0, score - 1);
    } else {
      outcomeText.textContent = "DRAW";
    }

    scoreEl.textContent = score;
    playAgainBtn.style.display = 'inline-block';
  }, 650);
});

playAgainBtn.addEventListener('click', ()=>{
  userPickEl.textContent = '—';
  housePickEl.textContent = '—';
  outcomeText.textContent = 'Make your pick';
  playAgainBtn.style.display = 'none';
  userPickEl.className = 'big blue';
  housePickEl.className = 'big red';
});

document.getElementById('rulesBtn').addEventListener('click', ()=>{
  alert("Rules:\n\nRock beats Scissors\nScissors beats Paper\nPaper beats Rock");
});

scoreEl.textContent = score;
