const art = document.querySelector('.art');
const routes = art.querySelector('#routes');
const mark = art.querySelector('#tech-mark');
const codeMark = art.querySelector('#code-mark');
const techName = art.querySelector('.tech-name');
const nodes = [
  ['ai', 'AI', 300, 43, 'V198'],
  ['php', 'PHP', 108, 114, 'L178 153 Q188 159 198 153 L278 108 Q300 96 300 121 V198'],
  ['laravel', 'Laravel', 492, 114, 'L422 153 Q412 159 402 153 L322 108 Q300 96 300 121 V198'],
  ['python', 'Python', 56, 300, 'H117 Q129 300 141 293 L235 241'],
  ['fastapi', 'FastAPI', 544, 300, 'H483 Q471 300 459 293 L365 241'],
  ['mysql', 'MySQL', 108, 486, 'L174 448 Q186 441 198 448 L218 459 Q227 464 237 458 L300 421'],
  ['postgresql', 'PostgreSQL', 492, 486, 'L426 448 Q414 441 402 448 L382 459 Q373 464 363 458 L300 421']
];

let selected = null;
function highlight(index) {
  const tech = nodes[index];
  techName.textContent = tech ? tech[1] : '';
  codeMark.style.display = tech ? 'none' : '';
  if (tech) mark.setAttribute('href', '#ic-' + tech[0]);
  else mark.removeAttribute('href');
  [...routes.children].forEach((route, i) => route.classList.toggle('lit', i === index));
}

nodes.forEach(([id, label, x, y, path], i) => {
  const route = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  route.style.animationDelay = (-i * .69) + 's';
  route.innerHTML = `<path d="M${x} ${y} ${path}" pathLength="100"/>
    <path class="packet" d="M${x} ${y} ${path}" pathLength="100"/>`;
  routes.append(route);

  const button = document.createElement('button');
  button.className = 'tech-node';
  button.style.left = x / 6 + '%';
  button.style.top = y / 6 + '%';
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-pressed', 'false');
  button.innerHTML = `<svg aria-hidden="true"><use href="#ic-${id}"/></svg>`;
  button.onpointerenter = e => { if (e.pointerType === 'mouse') highlight(i); };
  button.onpointerleave = () => highlight(selected);
  button.onfocus = () => highlight(i);
  button.onblur = () => highlight(selected);
  button.onclick = () => {
    selected = selected === i ? null : i;
    art.querySelectorAll('button').forEach((item, j) => item.setAttribute('aria-pressed', selected === j));
    highlight(selected);
  };
  art.append(button);
});
