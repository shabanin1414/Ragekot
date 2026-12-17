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
// Секретная мини-комната. Код можно поменять здесь.
const unlockBtn = document.getElementById('unlockBtn');
const secretCode = document.getElementById('secretCode');
const secretStatus = document.getElementById('secretStatus');
const secretReward = document.getElementById('secretReward');
function unlockSecret(){
  if(!secretCode || !secretStatus || !secretReward) return;
  if(secretCode.value.trim().toLowerCase() === 'ragekot'){
    secretStatus.textContent = 'СЕКРЕТ РАЗБЛОКИРОВАН!';
    secretStatus.classList.add('success');
    secretReward.classList.add('unlocked');
    secretCode.classList.add('correct');
  }else{
    secretStatus.textContent = 'НЕВЕРНЫЙ КОД. ПОПРОБУЙ ЕЩЁ 🤫';
    secretStatus.classList.remove('success');
    secretCode.classList.add('wrong');
    setTimeout(()=>secretCode.classList.remove('wrong'),500);
  }
}
unlockBtn?.addEventListener('click',unlockSecret);
secretCode?.addEventListener('keydown',e=>{if(e.key==='Enter')unlockSecret();});
