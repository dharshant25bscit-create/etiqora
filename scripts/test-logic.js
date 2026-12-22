'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const els = new Map();
function makeEl(id) {
  return {
    id,
    textContent: '',
    innerHTML: '',
    value: '',
    style: {},
    dataset: {},
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); },
      remove(c) { this._s.delete(c); },
      toggle(c, f) {
        if (f === undefined) {
          this._s.has(c) ? this._s.delete(c) : this._s.add(c);
        } else {
          f ? this._s.add(c) : this._s.delete(c);
        }
      },
      contains(c) { return this._s.has(c); }
    },
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    addEventListener(ev, fn) { this['_on_' + ev] = fn; },
    reset() {
      this.elements = {
        title: { value: '' },
        region: { value: '' },
        category: { value: 'Greetings' },
        label: { value: '' },
        description: { value: '' },
        context: { value: '' },
        tip: { value: '' },
        id: { value: '' }
      };
    },
    focus() {},
    click() {},
    remove() {},
    elements: {
      title: { value: '' },
      region: { value: '' },
      category: { value: 'Greetings' },
      label: { value: '' },
      description: { value: '' },
      context: { value: '' },
      tip: { value: '' },
      id: { value: '' }
    }
  };
}

const store = new Map();
const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  URL: { createObjectURL: () => 'blob:1', revokeObjectURL: () => {} },
  Blob: class {},
  structuredClone: global.structuredClone,
  confirm: () => true,
  FormData: class {
    constructor() {
      this._d = {
        title: 'Tea ceremony',
        region: 'Japan',
        category: 'Traditions',
        label: 'Chado',
        description: 'Mindful preparation of matcha.',
        context: 'Emphasizes harmony, respect, purity, and tranquility.',
        tip: 'Turn the bowl slightly before drinking.'
      };
    }
    entries() { return Object.entries(this._d); }
  },
  location: { hash: '', protocol: 'file:', hostname: '' },
  history: { replaceState() {} },
  navigator: {},
  window: { addEventListener() {}, scrollTo() {}, Capacitor: null },
  localStorage: {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v))
  },
  document: {
    getElementById(id) {
      if (!els.has(id)) els.set(id, makeEl(id));
      return els.get(id);
    },
    querySelectorAll() { return []; },
    addEventListener() {},
    createElement() { return makeEl('tmp'); },
    body: { appendChild() {} }
  }
};

function assertEq(actual, expected, label) {
  if (String(actual) !== String(expected)) {
    throw new Error(`${label}: expected "${expected}", got "${actual}"`);
  }
  console.log(`PASS: ${label} (${actual})`);
}

const code = fs.readFileSync(path.resolve(__dirname, '..', 'www', 'app.js'), 'utf8');
vm.runInNewContext(code, sandbox);

// 1. Initial state
assertEq(sandbox.document.getElementById('statGuides').textContent, '10', 'initial guide count');
assertEq(sandbox.document.getElementById('statDone').textContent, '0', 'initial checklist done');
assertEq(sandbox.document.getElementById('statFav').textContent, '0', 'initial favorites count');

// 2. Favorite toggle
vm.runInNewContext("toggleFavorite('jp-bow');", sandbox);
assertEq(sandbox.document.getElementById('statFav').textContent, '1', 'favorite added');
vm.runInNewContext("toggleFavorite('jp-bow');", sandbox);
assertEq(sandbox.document.getElementById('statFav').textContent, '0', 'favorite removed');
vm.runInNewContext("toggleFavorite('jp-bow');", sandbox);

// 3. Checklist check + progress + reset
vm.runInNewContext('setCheck(0, true); setCheck(2, true);', sandbox);
assertEq(sandbox.document.getElementById('statDone').textContent, '2', 'checklist count after 2 checks');
assertEq(sandbox.document.getElementById('progressLabel').textContent, '2 of 8 completed', 'progress label');
assertEq(sandbox.document.getElementById('progressBar').style.width, '25%', 'progress bar width');

// 4. Detail modal renders Māori properly
vm.runInNewContext("showDetail('maori-greeting');", sandbox);
if (!sandbox.document.getElementById('detailContent').innerHTML.includes('Māori')) {
  throw new Error('Expected Māori macron in detail modal');
}
console.log('PASS: detail modal renders Māori properly');

// 5. Search and filter
vm.runInNewContext("navigate('explore'); document.getElementById('searchInput').value = 'bow'; renderGuides();", sandbox);
if (!sandbox.document.getElementById('guideGrid').innerHTML.includes('Japan')) {
  throw new Error('Expected Japan bow guide in search results');
}
console.log('PASS: keyword search filters guides');

vm.runInNewContext("document.getElementById('searchInput').value = 'zzzz-no-match'; renderGuides();", sandbox);
if (!sandbox.document.getElementById('guideGrid').innerHTML.includes('No guides match')) {
  throw new Error('Expected empty state for non-matching search');
}
console.log('PASS: empty search state renders');

vm.runInNewContext('clearFilters(); renderGuides();', sandbox);
assertEq(sandbox.document.getElementById('searchInput').value, '', 'clear filters resets search');

// 6. Add, edit, delete custom guide
vm.runInNewContext("openEditor(); document.getElementById('guideForm')._on_submit({ preventDefault(){}, target: document.getElementById('guideForm') });", sandbox);
assertEq(sandbox.document.getElementById('statGuides').textContent, '11', 'custom guide added');

const addedId = vm.runInNewContext('guides[0].id', sandbox);
vm.runInNewContext(`openEditor(${JSON.stringify(addedId)}); document.getElementById('guideForm')._on_submit({ preventDefault(){}, target: document.getElementById('guideForm') });`, sandbox);
assertEq(sandbox.document.getElementById('statGuides').textContent, '11', 'custom guide edited in place');

vm.runInNewContext(`deleteGuide(${JSON.stringify(addedId)});`, sandbox);
assertEq(sandbox.document.getElementById('statGuides').textContent, '10', 'custom guide deleted');

// 7. Daily activity cycle + reveal
const firstPrompt = sandbox.document.getElementById('activityPrompt').textContent;
vm.runInNewContext('newActivity(); revealAnswer();', sandbox);
const secondPrompt = sandbox.document.getElementById('activityPrompt').textContent;
if (firstPrompt === secondPrompt) throw new Error('Expected activity prompt to advance');
if (!sandbox.document.getElementById('activityAnswer').classList.contains('show')) {
  throw new Error('Expected activity answer to be revealed');
}
console.log('PASS: daily activity cycles and reveals answer');

// 8. Export & reset
vm.runInNewContext('exportBackup(); resetChecklist();', sandbox);
assertEq(sandbox.document.getElementById('statDone').textContent, '0', 'checklist reset');

vm.runInNewContext('resetAllData();', sandbox);
assertEq(sandbox.document.getElementById('statGuides').textContent, '10', 'reset restores 10 guides');
assertEq(sandbox.document.getElementById('statFav').textContent, '0', 'reset clears favorites');

console.log('\nAll 12 functional runtime tests passed!');
