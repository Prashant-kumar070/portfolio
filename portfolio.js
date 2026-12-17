const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const status = document.getElementById('contactStatus');
  const submit = document.getElementById('contactSubmit');
  const label = submit.querySelector('span');
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!contactForm.reportValidity() || submit.disabled) return;
    submit.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = '';
    status.className = 'form-status';
    try {
      const local = ['localhost', '127.0.0.1'].includes(location.hostname);
      const endpoint = local ? 'contact.php' : contactForm.action;
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new URLSearchParams(new FormData(contactForm)),
        headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data) throw new Error(data?.message || 'Message service is unavailable. Please email me directly.');
      status.textContent = data.message;
      status.className = 'form-status success';
      contactForm.reset();
    } catch (error) {
      status.textContent = error.message || 'Could not send your message. Please email me directly.';
      status.className = 'form-status error';
    } finally {
      submit.disabled = false;
      label.textContent = 'Send message';
    }
  });
}

const theme = document.querySelector('#theme');
function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}
setTheme(document.documentElement.classList.contains('light'));
theme.onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('theme',light ? 'light' : 'dark'); } catch {}
};

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function toggleMenu(open) {
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
document.addEventListener('click',event => toggleMenu(menu.contains(event.target) && !links.classList.contains('open')));
document.addEventListener('keydown',event => {
  if(event.key === 'Escape') toggleMenu(false);
});

const sections = [...document.querySelectorAll('section[id]')];
function highlightSection(){
  const current = sections.filter(section => section.getBoundingClientRect().top < innerHeight*.35).pop();
  for(const link of links.children) link.classList.toggle('active',link.hash === '#' + (current?.id || 'home'));
}
window.addEventListener('scroll',highlightSection,{passive:true});
highlightSection();

const gallery = document.querySelector('.projects');
const more = document.querySelector('#more');
gallery.classList.add('collapsed');
more.onclick = () => {
  const closed = gallery.classList.toggle('collapsed');
  more.firstChild.textContent = closed ? `Show all ${gallery.childElementCount} projects ` : 'Show fewer projects ';
  more.setAttribute('aria-expanded', !closed);
  if(closed) more.scrollIntoView({block:'center'});
};
