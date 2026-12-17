// Запускаем эффект удара шаром, когда секция попадает в экран
const about = document.querySelector('.about');
const impactObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      about.classList.add('animate');
      impactObserver.disconnect();
    }
  });
}, {threshold: 0.25});
impactObserver.observe(about);

// Плавное появление карточек профилей
const cards = document.querySelectorAll('.social');
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('shown');
      cardObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.1});
cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity .6s ease, transform .6s ease';
  cardObserver.observe(card);
});
const style = document.createElement('style');
style.textContent = '.social.shown{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);

// Секретный квест: три загадки. Ответы не показываются на странице.
const riddles = [
  {q: 'ЗАГАДКА 01 / 03', answer: ['шар', 'мяч'], text: 'Я появляюсь первым, катюсь без ног и исчезаю, когда рождается имя. Кто я?'},
  {q: 'ЗАГАДКА 02 / 03', answer: ['кот', 'кошка'], text: 'Я прячусь в логотипе, смотрю светящимися глазами и люблю тайны. Кто я?'},
  {q: 'ЗАГАДКА 03 / 03', answer: ['ragekot', 'рэйджкот'], text: 'Собери имя сайта из букв главного логотипа. Как зовётся легенда?'}
];
let riddleIndex = 0;
const puzzleStep = document.getElementById('puzzleStep');
const puzzleAnswer = document.getElementById('puzzleAnswer');
const puzzleBtn = document.getElementById('puzzleBtn');
const puzzleStatus = document.getElementById('puzzleStatus');
const secretReward = document.getElementById('secretReward');
function checkPuzzle(){
  if(!puzzleAnswer || !puzzleStatus) return;
  const answer = puzzleAnswer.value.trim().toLowerCase();
  if(riddles[riddleIndex].answer.includes(answer)){
    riddleIndex++;
    if(riddleIndex >= riddles.length){
      puzzleStep.style.display = 'none';
      secretReward.classList.add('unlocked');
      return;
    }
    puzzleStep.querySelector('strong').textContent = riddles[riddleIndex].q;
    puzzleStep.querySelector('p').textContent = riddles[riddleIndex].text;
    puzzleAnswer.value = '';
    puzzleStatus.textContent = 'Верно! Следующая загадка открыта.';
  }else{
    puzzleStatus.textContent = 'Не подходит. Ищи подсказки и попробуй снова.';
    puzzleAnswer.classList.add('wrong');
    setTimeout(()=>puzzleAnswer.classList.remove('wrong'),450);
  }
}
puzzleBtn?.addEventListener('click',checkPuzzle);
puzzleAnswer?.addEventListener('keydown',e=>{if(e.key==='Enter')checkPuzzle();});

// Прототип чата: сообщения отображаются только в текущем браузере.
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
chatForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const text = chatInput.value.trim();
  if(!text) return;
  const bubble = document.createElement('div');
  bubble.className = 'message mine';
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
});
document.getElementById('photoInput')?.addEventListener('change',e=>{
  const file=e.target.files?.[0];
  const preview=document.getElementById('photoPreview');
  preview.innerHTML='';
  if(file && file.type.startsWith('image/')){
    const img=document.createElement('img');
    img.src=URL.createObjectURL(file);
    img.alt='Предпросмотр выбранного фото';
    preview.appendChild(img);
  }
});
document.getElementById('copyId')?.addEventListener('click',async()=>{
  const id=document.getElementById('userId').textContent;
  try{await navigator.clipboard.writeText(id);document.getElementById('copyId').textContent='СКОПИРОВАНО ✓';}
  catch{document.getElementById('copyId').textContent=id;}
});
