// Put a parent-approved project address here, e.g. 'hello@yourdomain.be'
const EMAIL = 'support.lumera.pro@gmail.com';
const $ = s => document.querySelector(s);
document.documentElement.classList.add('js');
const menu = $('.menu'), nav = $('#nav'), top_ = $('.top');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
addEventListener('scroll', () => top_.hidden = scrollY < 600, { passive: true });
top_.onclick = () => scrollTo({ top: 0 });
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')));
document.querySelectorAll('section > h2').forEach(h => io.observe(h));
const form = $('#contact');
if (form) {
  const type = new URLSearchParams(location.search).get('type');
  if (type) form.elements.type.value = type;
  if (EMAIL) $('#mail').textContent = EMAIL;
  const say = t => $('#status').textContent = t;
  const message = () => {
    if (!form.reportValidity()) return null;
    const d = new FormData(form);
    return `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nType: ${d.get('type')}\nBudget: ${d.get('budget')}\n\n${d.get('text')}`;
  };
  form.onsubmit = e => {
    e.preventDefault();
    const m = message(); if (!m) return;
    if (!EMAIL) return say('No contact address is set up yet, so nothing was sent. You can copy your message instead.');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('LUMERA enquiry')}&body=${encodeURIComponent(m)}`;
    say('Nothing is sent yet: check the draft in your email app and press Send. If no app opened, use Copy message.');
  };
  $('#copy').onclick = async () => {
    const m = message(); if (!m) return;
    try { await navigator.clipboard.writeText(m); say('Message copied. It has not been sent.'); }
    catch { say('Copying was blocked. Select your text and copy it manually.'); }
  };
}