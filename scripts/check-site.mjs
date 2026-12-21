import assert from 'node:assert/strict';
import { copyFileSync, lstatSync, mkdirSync, readFileSync } from 'node:fs';
import { posix as path } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script, createContext } from 'node:vm';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const files = new Set();
const read = name => readFileSync(name, 'utf8');

// Include only the registered pages, their assets and the two license notices.
function include(file) {
  if (files.has(file)) return;
  assert.match(file, /^(?:\.nojekyll|(?:assets\/katex\/)?LICENSE|[\w/-]+(?:\.[\w-]+)*\.(?:html|js|css|svg|woff2|webp|png|jpg))$/);
  assert(!path.isAbsolute(file) && lstatSync(file).isFile(), file);
  files.add(file);
  if (file.endsWith('.css')) {
    for (const [, url] of read(file).matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/g)) {
      include(path.join(path.dirname(file), url));
    }
  }
}

function loadPage(file, key) {
  include(file);
  const html = read(file);
  assert.equal(html.match(/data-course="([^"]+)"/)?.[1], key, file);
  const context = createContext({ document: { documentElement: { dataset: { course: key } } } });
  // Execute the data and rendering scripts in page order. Browser entry points
  // are syntax-checked only. Each course has its own global declarations.
  for (const [, src] of html.matchAll(/\b(?:src|href)="([^"#]+)"/g)) {
    if (file==='index.html' && /^https:\/\/github\.com\/DoveXY\/Y3S1-Review(?:\/releases\/download\/v[0-9.]+\/Y3S1-Review-(?:print|offline)\.zip)?$/.test(src)) continue;
    include(src);
    if (!src.endsWith('.js')) continue;
    const script = new Script(read(src), { filename: src });
    if (!['assets/app.js', 'assets/catalog.js', 'assets/practice.js'].includes(src)) script.runInContext(context);
  }
  return expr => new Script(expr).runInContext(context);
}

// Inline markup cannot span a math expression. Check what readers see, leaving
// literal code and the TeX source that KaTeX embeds for accessibility alone.
function checkRendered(html, route) {
  const visible = html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>|<annotation\b[^>]*>[\s\S]*?<\/annotation>|<[^>]+>/g, ' ');
  const leftover = visible.match(/.{0,24}(?:\*\*|\]\(#[\w/-]+\)|\$[^$\n]{1,180}\$).{0,24}/);
  assert(!leftover, `${route} shows unparsed markup: ${leftover?.[0]}`);
}

function checkCourse(key, page) {
  const run = loadPage(page, key);
  const { course, groups, lessons, examples, sheets, labs, inline, blocks } =
    run('({ course, groups, lessons, examples, sheets, labs, inline, blocks })');
  const articles = { l: lessons, exam: examples, ref: sheets };
  const ids = Array.from(lessons.filter(Boolean), l => l.id);
  assert(ids.length);
  assert.deepEqual(Array.from(groups).flatMap(g => [...g.ids]), ids, key);
  const refs = run('resources[courseKey]');
  assert(refs && ids.every(id => refs.notes[id]), key + ' missing school resource links');
  const metadata = run('materialMenu(0)');
  const urls = [...metadata.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1]);
  assert(urls.length>ids.length);
  for (const url of urls) {
    assert.match(url,/^https:\/\/core\.xjtlu\.edu\.cn\/(?:mod\/(?:resource|forum)|course)\/view\.php\?id=[0-9]+$/);
    resources.add(url);
  }
  for (const [type,list] of Object.entries({l:lessons,exam:examples,ref:sheets})) {
    if(type!=='l') assert.deepEqual(Array.from(list.filter(Boolean),x=>x.id),
      Array.from({length:list.length-1},(_,i)=>i+1),key+' '+type+' numbering');
    for(const item of list.filter(Boolean)) {
      assert(!item.body.includes('�'), key+' '+type+'/'+item.id+' contains a replacement character');
      assert(item.body.split('\n').every(line=>line.split('$').length%2===1),key+' '+type+'/'+item.id+' has unmatched math delimiters');
    }
  }
  assert.equal(new Set(examples.filter(Boolean).map(course.band)).size,course.questionBands.length,key+' unused exam group');
  assert.deepEqual(Array.from(course.papers.flat()).sort((a,b)=>a-b),Array.from(examples.filter(Boolean),item=>item.id),
    key+' every worked problem should occur once in the written sets');
  assert(course.papers.every(paper=>paper.length===course.papers[0].length && paper.length>=4),key+' incomplete written sets');
  for(const id of ids) {
    const lesson = lessons[id];
    assert(lesson.refs?.trim(),key+' lecture '+id+' missing source');
    const expected = bank[key].find(item => item.id===id);
    assert(expected, key+' missing question bank lecture '+id);
    assert.equal(lesson.name,expected.name);
    assert.equal(JSON.stringify(lesson.questions),JSON.stringify(expected.questions), 'Run node scripts/bank.mjs to refresh the offline practice bank');
    const qcodes=lesson.questions.map(q=>run('progressStore.code') (id,q[0]));
    assert.equal(new Set(qcodes).size,qcodes.length,key+' answer key collision in lesson '+id);
  }
  const used = new Set();
  for (const [kind, list] of Object.entries(articles)) {
    for (const item of list.filter(Boolean)) {
      const route = `${page}#${kind}/${item.id}`;
      assert(item.name && item.sections.length, route);
      if (kind === 'exam') {
        assert(course.questionBands[course.band(item)], `${route} has no topic filter`);
        for (const line of item.intro.filter(s => s.startsWith('~'))) {
          const lab = labs[line.slice(1)];
          assert(lab && !lab.controls.length, route+' has an interactive answer in its prompt');
        }
        for (const id of item.tags.split(',')) assert(lessons[id], `${route} → ${id}`);
      }
      for (const [, type, id, section] of item.body.matchAll(/\]\(#(\w+)\/([\w-]+)(?:\/s(\d+))?\)/g)) {
        const target = type === 'lab' ? labs[id]?.lesson : articles[type]?.[id];
        assert(target && (section === undefined || target.sections?.[section]), `${route} → ${type}/${id}`);
      }
      checkRendered(inline(item.lead), route);
      const embedded = new Set();
      for (const { title } of item.sections) assert(title?.trim(), `${route} has an empty section heading`);
      for (const lines of [item.intro, ...item.sections.map(s => s.lines)]) {
        // The renderer groups consecutive table rows under a single header.
        let columns;
        for (const [index, line] of lines.entries()) {
          // An annotation at the start of a sentence can be mistaken for the code marker.
          assert(!/^@[A-Za-z]\w*(?:\([^)]*\))?\s*\p{Script=Han}/u.test(line), `${route} prose in code: ${line}`);
          if (!line.startsWith('|')) {
            columns = undefined;
            continue;
          }
          const n = line.split('¦').length;
          if (columns === undefined) {
            assert(lines[index + 1]?.startsWith('|'), `${route} table has only a header: ${line}`);
            columns = n;
          }
          assert.equal(n, columns, `${route} inconsistent table row: ${line}`);
        }
        checkRendered(blocks(lines), route);
        for (const line of lines.filter(s => s.startsWith('~'))) {
          const id = line.slice(1);
          assert(labs[id], `${route} → ${id}`);
          assert(!embedded.has(id), `${route} embeds ${id} twice`);
          embedded.add(id);
          used.add(id);
        }
      }
      if (kind === 'l') assert(item.questions.length, `${route} has no self-test`);
      const prompts = new Set();
      for (const [index, [q, correct, ...choices]] of item.questions.entries()) {
        const label = `${route}/test question ${index + 1}`;
        const explanation = choices.pop();
        assert(!prompts.has(q.trim()), `${label} repeats a question`);
        prompts.add(q.trim());
        assert(choices.length >= 2 && new Set(choices.map(s => s.trim())).size === choices.length, label);
        assert(choices[correct] !== undefined && /^(0|[1-9]\d*)$/.test(correct), label);
        for (const value of [q, ...choices, explanation]) {
          assert(value?.trim(), `${label} has an empty field`);
          checkRendered(inline(value), label);
        }
      }
    }
  }
  for (const lab of Object.values(labs)) {
    const { id, lesson, controls, guide, draw } = lab;
    assert(used.has(id), `Unused figure: ${id}`);
    if (lesson) assert(lessons[lesson]?.sections.some(s => s.lines.includes('~' + id)), id);
    assert(lab.title.trim() && guide.trim(), `${id} requires a title and reading instructions`);
    checkRendered(inline(guide), id);
    // Check the initial narrow and wide layouts, then exercise the controls
    // at the same width as the index previews.
    const initial = controls.map(c => c.val);
    const states = [[315, initial], [810, initial]];
    let combinations = [initial];
    const alternate = controls[0]?.alternate;
    const comparison = controls[0]?.comparison;
    if (comparison) {
      assert.equal(controls.length, 1, id);
      assert.equal(comparison.length, controls[0].values.length, id);
      for (const [i, row] of comparison.entries()) {
        assert.equal(row.length, 3, id);
        assert([controls[0].values[i], ...row].every(v => v.trim()), `${id} has an incomplete comparison`);
        checkRendered(inline(row[2]), id);
      }
    }
    if (alternate) {
      assert(controls[0].values.length === 2 && alternate.guide.trim() && alternate.credit.trim(), id);
      assert.equal(new URL(alternate.href).protocol, 'https:', id);
      checkRendered(inline(alternate.guide), id);
      states.push([315, initial.with(0, 1)], [810, initial.with(0, 1)]);
    }
    for (const [i, control] of controls.entries()) {
      const { values, min, max, val } = control;
      assert(control.name.trim(), `${id} has an unlabeled control`);
      assert(values ? values[val] !== undefined : min <= val && val <= max, id);
      if (!values) {
        const steps = (val - min) / control.step;
        assert(Math.abs(Math.round(steps) - steps) < 1e-8, `${id} default ${val} not reachable`);
      }
      if (values) combinations = combinations.flatMap(args => values.map((_, v) => args.with(i, v)));
      for (const tick of control.ticks || []) {
        assert(tick >= min && tick <= max, `${id} tick ${tick} outside slider range`);
        const steps = (tick - min) / control.step;
        assert(Math.abs(Math.round(steps) - steps) < 1e-8, `${id} tick ${tick} not reachable`);
      }
    }
    // In each combination (e.g. fork + merge), vary one visible slider at a time.
    for (const args of combinations) {
      states.push([475, args]);
      for (const [i, { values, min, max, ticks, visible }] of controls.entries()) {
        if (values || (visible && !visible(args))) continue;
        for (const value of new Set([min, max, ...(ticks || [])])) {
          if (value !== args[i]) states.push([475, args.with(i, value)]);
        }
      }
    }
    for (const [width, args] of states) {
      const figure = draw(width, ...args);
      assert(figure && !/\b(?:NaN|undefined|Infinity)\b/.test(figure), `${id} at ${width}px with ${args}`);
      checkRendered(figure, id);
      if (!controls.length) {
        const plots = figure.match(/<svg\b[^>]*\bclass="plot"[^>]*>/g);
        assert(plots?.length, `${id} is missing its illustration`);
        for (const plot of plots) {
          assert.match(plot, /role="img"/, id);
          assert.match(plot, /aria-label="[^"]*[^"\s][^"]*"/, `${id} requires an image description`);
        }
      }
      for (const [, name, val] of figure.matchAll(/\s(width|height|r|rx|ry)="(-[\d.]+)"/g)) {
        assert(Number(val) >= 0, `${id}: ${name}=${val} at ${width}px with ${args}`);
      }
    }
  }
  const interactive = Object.values(labs).filter(lab => lab.lesson && lab.controls.length).length;
  const quizzes = lessons.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  console.log(`${key}: ${ids.length} lessons, ${used.size} figures (${interactive} interactive), ${quizzes} quizzes, ${examples.filter(Boolean).length} examples, ${sheets.filter(Boolean).length} reference sheets`);
}

const courses = loadPage('index.html', 'catalog')('courses');
const resources=new Set();
const practice=loadPage('practice.html','practice');
const bank=practice('questionBank');
assert.deepEqual(Object.keys(bank),Object.keys(courses),'practice subject order');
const selected = process.argv.slice(2).filter(k => !k.startsWith('-'));
assert(!selected.length || !process.argv.includes('--build'), 'Build the whole site together');
for (const k of selected) assert(Object.hasOwn(courses, k), `Unknown course: ${k}`);
for (const [key, course] of Object.entries(courses)) {
  if (!selected.length || selected.includes(key)) checkCourse(key, course.page);
}
for (const notice of ['.nojekyll', 'LICENSE', 'assets/katex/LICENSE']) include(notice);
console.log(`Checked ${files.size} site files and ${resources.size} distinct CORE links.`);

if (process.argv.includes('--build')) {
  const target='tmp/site-'+Date.now();
  mkdirSync(target,{recursive:true});
  for (const file of files) {
    const dest = path.join(target, file);
    mkdirSync(path.dirname(dest), { recursive: true });
    copyFileSync(file, dest);
  }
  console.log('Collected site in '+target);
}
