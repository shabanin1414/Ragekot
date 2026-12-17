// Scroll animations
const about = document.querySelector('.about');
if (about && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    if(entries.some(e=>e.isIntersecting)){about.classList.add('animate');io.disconnect();}
  }, {threshold:.2});
  io.observe(about);
} else if(about) about.classList.add('animate');

const cards=document.querySelectorAll('.social');
if('IntersectionObserver' in window){
  const co=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('shown');co.unobserve(e.target);}
  }),{threshold:.1});
  cards.forEach(c=>{c.style.opacity='0';c.style.transform='translateY(20px)';c.style.transition='opacity .6s,transform .6s';co.observe(c);});
}else cards.forEach(c=>c.classList.add('shown'));

// Secret three-riddle mini quest
const riddles=[
 {answers:['шар','мяч'],text:'Я появляюсь первым, катюсь без ног и исчезаю, когда рождается имя. Кто я?'},
 {answers:['кот','кошка'],text:'Я прячусь в логотипе, смотрю светящимися глазами и люблю тайны. Кто я?'},
 {answers:['ragekot','рэйджкот'],text:'Собери имя сайта из букв главного логотипа. Как зовётся легенда?'}
];
let riddleIndex=0;
const puzzleStep=document.getElementById('puzzleStep'), puzzleAnswer=document.getElementById('puzzleAnswer');
const puzzleBtn=document.getElementById('puzzleBtn'), puzzleStatus=document.getElementById('puzzleStatus');
const secretReward=document.getElementById('secretReward');
function checkPuzzle(){
 if(!puzzleAnswer||!puzzleStatus||!puzzleStep||!secretReward)return;
 if(riddles[riddleIndex].answers.includes(puzzleAnswer.value.trim().toLowerCase())){
   riddleIndex++;
   if(riddleIndex===riddles.length){puzzleStep.style.display='none';secretReward.classList.add('unlocked');markAchievement('secret');return;}
   puzzleStep.querySelector('strong').textContent=`ЗАГАДКА 0${riddleIndex+1} / 03`;
   puzzleStep.querySelector('p').textContent=riddles[riddleIndex].text;
   puzzleAnswer.value='';puzzleStatus.textContent='Верно! Следующая загадка открыта.';
 }else{puzzleStatus.textContent='Не подходит. Ищи подсказки и попробуй снова.';puzzleAnswer.classList.add('wrong');setTimeout(()=>puzzleAnswer.classList.remove('wrong'),450);}
}
puzzleBtn?.addEventListener('click',checkPuzzle);
puzzleAnswer?.addEventListener('keydown',e=>{if(e.key==='Enter')checkPuzzle();});

// Copy profile ID
document.getElementById('copyId')?.addEventListener('click',async()=>{
 const b=document.getElementById('copyId'),id=document.getElementById('userId')?.textContent||'';
 try{await navigator.clipboard.writeText(id);b.textContent='СКОПИРОВАНО ✓';}catch{b.textContent=id;}
});

// Local demo chat and image preview
const chatForm=document.getElementById('chatForm'),chatInput=document.getElementById('chatInput'),chatMessages=document.getElementById('chatMessages');
chatForm?.addEventListener('submit',e=>{
 e.preventDefault();const text=chatInput?.value.trim();if(!text||!chatMessages)return;
 const bubble=document.createElement('div');bubble.className='message mine';bubble.textContent=text;chatMessages.appendChild(bubble);
 markAchievement('message');chatInput.value='';chatMessages.scrollTop=chatMessages.scrollHeight;
});
document.getElementById('photoInput')?.addEventListener('change',e=>{
 const file=e.target.files?.[0],preview=document.getElementById('photoPreview');if(!preview)return;preview.innerHTML='';
 if(file&&file.type.startsWith('image/')){const img=document.createElement('img');img.src=URL.createObjectURL(file);img.alt='Предпросмотр фото';preview.appendChild(img);}
});

// Browser-only demo accounts (not secure production authentication)
let accountMode='login';
const accountForm=document.getElementById('accountForm'),accountName=document.getElementById('accountName'),accountPass=document.getElementById('accountPass');
const accountStatus=document.getElementById('accountStatus'),accountProfile=document.getElementById('accountProfile');
const accountSubmit=document.getElementById('accountSubmit');
function setAccountMode(mode){
 accountMode=mode;document.getElementById('showLogin')?.classList.toggle('active',mode==='login');
 document.getElementById('showRegister')?.classList.toggle('active',mode==='register');
 if(accountSubmit)accountSubmit.textContent=mode==='login'?'ВОЙТИ ↗':'СОЗДАТЬ АККАУНТ ↗';
}
document.getElementById('showLogin')?.addEventListener('click',()=>setAccountMode('login'));
document.getElementById('showRegister')?.addEventListener('click',()=>setAccountMode('register'));
function showAccount(name){
 if(accountProfile)accountProfile.classList.add('visible');
 if(accountForm)accountForm.style.display='none';
 const logged=document.getElementById('loggedName');if(logged)logged.textContent=name;
 const accountAch=document.getElementById('accountAch');if(accountAch)accountAch.textContent='Получено ✓';
}
accountForm?.addEventListener('submit',e=>{
 e.preventDefault();const name=accountName?.value.trim(),pass=accountPass?.value;if(!name||!pass)return;
 const key='ragekot_demo_'+name.toLowerCase();
 if(accountMode==='register'){
  if(localStorage.getItem(key)){if(accountStatus)accountStatus.textContent='Такой ник уже зарегистрирован в этом браузере.';return;}
  localStorage.setItem(key,JSON.stringify({name,password:pass}));
  if(accountStatus)accountStatus.textContent='Аккаунт создан! Ты вошёл.';showAccount(name);
 }else{
  const saved=localStorage.getItem(key);if(!saved){if(accountStatus)accountStatus.textContent='Аккаунт не найден. Попробуй создать его.';return;}
  try{const data=JSON.parse(saved);if(data.password!==pass){if(accountStatus)accountStatus.textContent='Неверный пароль.';return;}showAccount(data.name);}
  catch{if(accountStatus)accountStatus.textContent='Ошибка данных аккаунта.';}
 }
});
document.getElementById('logoutBtn')?.addEventListener('click',()=>{
 accountProfile?.classList.remove('visible');if(accountForm)accountForm.style.display='flex';if(accountPass)accountPass.value='';
 if(accountStatus)accountStatus.textContent='Ты вышел из аккаунта.';
});
function markAchievement(code){
 const map={secret:'secretAch',message:'chatAch'};
 const el=document.getElementById(map[code]);if(el)el.textContent='Получено ✓';
}
