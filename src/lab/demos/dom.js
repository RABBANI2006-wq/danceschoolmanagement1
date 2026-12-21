const sections = [
  { title: 'Dynamic element creation', tag: 'createElement · append · textContent', description: 'Build nodes in code. Use textContent, not innerHTML, for user text.',
    fn: (box) => {
      const ul = document.createElement('ul');
      ['Bollywood', 'Hip Hop', 'Kathak'].forEach((name, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${name}`;
        li.dataset.id = name.toLowerCase();
        ul.append(li);
      });
      box.append(ul);
      return [['children created', ul.children.length]];
    } },
  { title: 'Event delegation', tag: 'one listener, many children', description: 'Click an item. A single listener on the list handles every child, even ones added later.',
    fn: (box) => {
      const ul = document.createElement('ul');
      ul.innerHTML = '<li data-id="a">Beginner</li><li data-id="b">Intermediate</li><li data-id="c">Advanced</li>';
      const out = document.createElement('p');
      out.textContent = 'Click a level…';
      ul.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li || !ul.contains(li)) return;
        ul.querySelectorAll('.on').forEach((n) => n.classList.remove('on'));
        li.classList.add('on');
        out.textContent = `Handled by the <ul>: ${li.textContent} (id ${li.dataset.id})`;
      });
      const add = document.createElement('button');
      add.textContent = 'Add item';
      add.onclick = () => { const li = document.createElement('li'); li.dataset.id = 'new'; li.textContent = `New level ${ul.children.length + 1}`; ul.append(li); };
      box.append(ul, add, out);
    } },
  { title: 'DOM traversal', tag: 'parent · children · siblings · closest', description: 'Walk the tree from any node.',
    fn: (box) => {
      box.innerHTML = '<section id="s"><ul><li>One</li><li id="mid">Two</li><li>Three</li></ul></section>';
      const mid = box.querySelector('#mid');
      return [['parentElement', mid.parentElement.tagName], ['previous / next sibling', `${mid.previousElementSibling.textContent} / ${mid.nextElementSibling.textContent}`],
        ['closest("section").id', mid.closest('section').id], ['siblings count', mid.parentElement.children.length]];
    } },
  { title: 'Form handling', tag: 'submit · preventDefault · FormData · validation', description: 'Try submitting empty, then with a name and a valid email.',
    fn: (box) => {
      box.innerHTML = '<form novalidate><input name="name" placeholder="Name" style="margin:4px"><input name="email" placeholder="Email" style="margin:4px"><button>Enroll</button><p id="msg"></p></form>';
      const form = box.querySelector('form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const errors = [];
        if (!data.name.trim()) errors.push('Name is required');
        if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.push('Email looks invalid');
        box.querySelector('#msg').textContent = errors.length ? errors.join(' · ') : `Welcome, ${data.name}!`;
      });
    } },
];
export default sections;
