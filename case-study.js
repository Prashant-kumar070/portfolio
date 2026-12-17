const order = Object.keys(projects);
const requested = new URLSearchParams(location.search).get('project');
const index = Math.max(0, order.indexOf(requested));
const project = projects[order[index]];
const number = n => String(n).padStart(2, '0');
const byId = id => document.getElementById(id);

function append(parent, tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}

document.title = project.name + ' — Prashant Kumar';
document.querySelector('meta[name="description"]').content = project.intro;
byId('number').textContent = number(index + 1) + ' / ' + number(order.length);
for (const key of ['name', 'kind', 'intro']) byId(key).textContent = project[key];

if (project.url) {
  const link = append(byId('actions'), 'a', project.urlLabel + ' ↗', 'external');
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

const preview = document.querySelector('.preview');
const dialog = document.querySelector('dialog');
const screenImage = byId('screen');
screenImage.src = 'public/images/' + project.image;
screenImage.alt = project.alt;
preview.onclick = () => {
  const fullImage = dialog.querySelector('img');
  fullImage.src = screenImage.src;
  fullImage.alt = project.alt;
  dialog.showModal();
};
dialog.onclick = event => {
  if (event.target !== dialog.querySelector('img')) dialog.close();
};

function renderWorkflow(section, title, stepsData) {
  const figure = append(section, 'figure', '', 'workflow');
  append(figure, 'figcaption', title);
  const steps = append(figure, 'ol', '');
  for (const [name, description] of stepsData) {
    const step = append(steps, 'li', '');
    append(step, 'h3', name);
    append(step, 'p', description);
  }
}

const chapters = [
  ['overview', 'Overview'],
  ['need', 'The need'],
  ['problem', 'The problem'],
  ['solution', 'The solution'],
  ['role', 'My role'],
  ['built', 'What I built'],
  ['technical', 'Technical details'],
  ['outcome', 'Outcome']
];

const sections = [];
const links = [];
for (const [key, title] of chapters) {
  const paragraphs = [project[key]].flat().filter(Boolean);
  const tags = key === 'technical' && project.tags?.length;
  if (!paragraphs.length && !tags) continue;

  const num = number(sections.length + 1);
  const section = append(byId('story'), 'section', '');
  section.id = key;
  const heading = append(section, 'h2', '');
  append(heading, 'span', '/' + num);
  heading.append(title);
  const link = append(byId('links'), 'a', title);
  link.href = '#' + key;
  links.push(link);
  sections.push(section);

  if (key === 'built') {
    const list = append(section, 'ul', '', 'features');
    for (const item of paragraphs) append(list, 'li', item);
  } else {
    for (const paragraph of paragraphs) append(section, 'p', paragraph);
  }
  if (key === 'overview') {
    const facts = append(section, 'dl', '');
    for (const [field, label] of [['domain','Domain'], ['status','Status']]) {
      if (!project[field]) continue;
      const fact = append(facts, 'div', '');
      append(fact, 'dt', label);
      append(fact, 'dd', project[field]);
    }
  }
  if (key === 'solution' && project.flow?.length) {
    renderWorkflow(section, project.flowTitle, project.flow);
  }
  if (key === 'technical' && project.engineering?.length) {
    for (const [name, description] of project.engineering) {
      append(section, 'h3', name);
      append(section, 'p', description);
    }
  }
  if (key === 'technical' && project.accounting?.length) {
    renderWorkflow(section, 'Invoice synchronisation and reconciliation', project.accounting);
  }
  if (tags) {
    const list = append(section, 'ul', '', 'tags');
    for (const tag of project.tags) append(list, 'li', tag);
  }
}

// Account for short final chapters that cannot reach the top of the viewport.
let active = -1;
function updateContents() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const target = sections.findIndex(section => '#' + section.id === location.hash);
  const endIndex = target >= 0 && sections[target].getBoundingClientRect().top >= 35
    ? target : sections.length - 1;
  const current = atEnd ? endIndex : Math.max(0, sections.findLastIndex(
    section => section.getBoundingClientRect().top <= 110
  ));
  if (current === active) return;
  links[active]?.removeAttribute('aria-current');
  links[current].setAttribute('aria-current', 'location');
  active = current;
}
window.addEventListener('scroll', updateContents, { passive: true });
window.addEventListener('resize', updateContents);
window.addEventListener('hashchange', updateContents);
updateContents();

for (const [id, offset] of [['previous', -1], ['next', 1]]) {
  const slug = order[(index + offset + order.length) % order.length];
  const link = byId(id);
  link.href = 'project.html?project=' + slug;
  link.querySelector('strong').textContent = projects[slug].name;
}

if (project.references?.length) {
  const sources = append(byId('story'), 'nav', '', 'sources');
  sources.setAttribute('aria-label', 'Project references');
  append(sources, 'div', 'Further reading', 'label');
  for (const [label, url] of project.references) {
    const link = append(sources, 'a', label + ' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}
