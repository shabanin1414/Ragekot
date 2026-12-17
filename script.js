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
  chatMessages.appendChild(bubble);\n  const ca=document.getElementById('chatAch');if(ca)ca.textContent='Получено ✓';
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

// Локальная демо-регистрация/вход. Не использовать как production auth.
let accountMode = 'login';
const accountForm = document.getElementById('accountForm');
const accountName = document.getElementById('accountName');
const accountPass = document.getElementById('accountPass');
const accountStatus = document.getElementById('accountStatus');
const accountProfile = document.getElementById('accountProfile');
const accountSubmit = document.getElementById('accountSubmit');
function setAccountMode(mode){
  accountMode=mode;
  document.getElementById('showLogin')?.classList.toggle('active',mode==='login');
  document.getElementById('showRegister')?.classList.toggle('active',mode==='register');
  if(accountSubmit) accountSubmit.textContent=mode==='login'?'ВОЙТИ ↗':'СОЗДАТЬ АККАУНТ ↗';
}
document.getElementById('showLogin')?.addEventListener('click',()=>setAccountMode('login'));
document.getElementById('showRegister')?.addEventListener('click',()=>setAccountMode('register'));
function showAccount(name){
  accountProfile.classList.add('visible');
  accountForm.style.display='none';
  document.getElementById('loggedName').textContent=name;
  document.getElementById('accountAch').textContent='Получено ✓';
}
accountForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const name=accountName.value.trim();
  const pass=accountPass.value;
  if(!name||!pass)return;
  const key='ragekot_demo_'+name.toLowerCase();
  if(accountMode==='register'){
    if(localStorage.getItem(key)){accountStatus.textContent='Такой ник уже зарегистрирован в этом браузере.';return;}
    localStorage.setItem(key,JSON.stringify({name,password:pass}));
    accountStatus.textContent='Аккаунт создан! Ты вошёл.';
    showAccount(name);
  }else{
    const saved=localStorage.getItem(key);
    if(!saved){accountStatus.textContent='Аккаунт не найден. Попробуй создать его.';return;}
    try{const data=JSON.parse(saved);if(data.password!==pass){accountStatus.textContent='Неверный пароль.';return;}showAccount(data.name);}
    catch{accountStatus.textContent='Ошибка данных аккаунта.';}
  }
});
document.getElementById('logoutBtn')?.addEventListener('click',()=>{
  accountProfile.classList.remove('visible');accountForm.style.display='flex';accountPass.value='';accountStatus.textContent='Ты вышел из аккаунта.';
});

// Local account prototype: accounts are kept in this browser only.
// For real multi-user accounts on Railway, connect a backend/database.
const accountForms = document.getElementById('accountForms');
const accountDashboard = document.getElementById('accountDashboard');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const accountStatus = document.getElementById('accountStatus');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');
function getAccounts(){ try{return JSON.parse(localStorage.getItem('ragekot_accounts')||'{}')}catch{return {}} }
function setAccounts(data){localStorage.setItem('ragekot_accounts',JSON.stringify(data))}
function switchAccountTab(tab){
  const reg=tab==='register';
  registerForm.hidden=!reg;loginForm.hidden=reg;
  showRegister.classList.toggle('active',reg);showLogin.classList.toggle('active',!reg);
  accountStatus.textContent='';
}
showRegister?.addEventListener('click',()=>switchAccountTab('register'));
showLogin?.addEventListener('click',()=>switchAccountTab('login'));
function displayAccount(nick,id){
  accountForms.hidden=true;accountDashboard.hidden=false;
  document.getElementById('accountNickname').textContent=nick;
  document.getElementById('accountId').textContent='ID: '+id;
}
registerForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const nick=document.getElementById('registerName').value.trim();
  const pass=document.getElementById('registerPassword').value;
  const accounts=getAccounts(), key=nick.toLowerCase();
  if(accounts[key]){accountStatus.textContent='Такой ник уже зарегистрирован в этом браузере.';return}
  const id='RK-'+Math.random().toString(36).slice(2,8).toUpperCase();
  // Demo only; real auth must hash passwords server-side.
  accounts[key]={nick,id,password:pass,achievements:['visit','account']};
  setAccounts(accounts);localStorage.setItem('ragekot_current',key);
  displayAccount(nick,id);
});
loginForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const nick=document.getElementById('loginName').value.trim(), pass=document.getElementById('loginPassword').value;
  const key=nick.toLowerCase(), user=getAccounts()[key];
  if(!user||user.password!==pass){accountStatus.textContent='Неверный ник или пароль.';return}
  localStorage.setItem('ragekot_current',key);displayAccount(user.nick,user.id);
});
document.getElementById('logoutBtn')?.addEventListener('click',()=>{
  localStorage.removeItem('ragekot_current');accountDashboard.hidden=true;accountForms.hidden=false;switchAccountTab('login');
});
const savedUser=localStorage.getItem('ragekot_current');
if(savedUser){const u=getAccounts()[savedUser];if(u)displayAccount(u.nick,u.id)}
// Achievement toggles are visual prototype flags, saved per account/browser.
function markAchievement(code){
  const current=localStorage.getItem('ragekot_current');if(!current)return;
  const accounts=getAccounts(),u=accounts[current];if(!u)return;
  if(!u.achievements.includes(code)){u.achievements.push(code);accounts[current]=u;setAccounts(accounts)}
  const map={secret:'Искатель секретов',message:'Первое сообщение'};
  if(map[code])document.querySelectorAll('.achievement').forEach(el=>{
    if(el.textContent.includes(map[code]))el.classList.add('unlocked');
  });
}
