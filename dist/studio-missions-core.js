// Built by scripts/build-classic.cjs from src/classic/studio/studio-missions-core.js. Do not edit.
var StudioMissionCore = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === 'object') || typeof from === 'function') {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: () => from[key],
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    return to;
  };
  var __toCommonJS = mod => __copyProps(__defProp({}, '__esModule', { value: true }), mod);

  // src/classic/studio/studio-missions-core.js
  var studio_missions_core_exports = {};
  __export(studio_missions_core_exports, {
    claims: () => claims,
    create: () => create,
    jobs: () => jobs,
    neighbors: () => neighbors,
    recipients: () => recipients,
    reduce: () => reduce,
    rooms: () => rooms,
    routes: () => routes,
    spaces: () => spaces,
    task: () => task
  });
  var jobs = [
    {
      tool: 'spoon',
      job: 'soup',
      prompt: 'Mix the soup. Which tool will help?',
      name: 'spoon',
      thing: 'bowl',
      did: 'The spoon mixed the soup.'
    },
    {
      tool: 'paintbrush',
      job: 'paint',
      prompt: 'Paint a picture. Which tool will help?',
      name: 'brush',
      thing: 'paper',
      did: 'The brush painted a flower.'
    },
    {
      tool: 'key',
      job: 'lock',
      prompt: 'Open the lock. Which tool will help?',
      name: 'key',
      thing: 'lock',
      did: 'The key opened the lock.'
    },
    {
      tool: 'watering-can',
      job: 'plant',
      prompt: 'Water the plant. Which tool will help?',
      name: 'watering can',
      thing: 'plant',
      did: 'The watering can watered the plant.'
    }
  ];
  var spaces = [
    { object: 'ball', place: 'in' },
    { object: 'block', place: 'on' },
    { object: 'ball', place: 'beside' },
    { object: 'block', place: 'in' }
  ];
  var routes = [
    [
      ['bag', 'cat'],
      ['cup', 'dog']
    ],
    [
      ['cup', 'pig'],
      ['bag', 'cat']
    ],
    [
      ['bag', 'dog'],
      ['cup', 'pig']
    ],
    [
      ['cup', 'cat'],
      ['bag', 'pig']
    ]
  ];
  var rooms = [
    { room: 'Kitchen', target: 'cup', items: ['cup', 'spoon'] },
    { room: 'Picnic shelter', target: 'cup', items: ['bottle', 'cup'] },
    { room: 'Bedroom', target: 'hat', items: ['hat', 'sock'] },
    { room: 'Hallway', target: 'hat', items: ['shoe', 'hat'] }
  ];
  var claims = [
    { tickets: ['red hat', 'tan bag'], items: ['red hat', 'tan hat', 'red bag', 'tan bag'] },
    { tickets: ['tan hat', 'red bag'], items: ['tan bag', 'red bag', 'tan hat', 'red hat'] },
    { tickets: ['red cap', 'tan mug'], items: ['red mug', 'tan cap', 'red cap', 'tan mug'] },
    { tickets: ['tan cap', 'red mug'], items: ['tan mug', 'red cap', 'red mug', 'tan cap'] }
  ];
  var neighbors = [[1], [0, 2, 3], [1], [1]];
  var recipients = ['depot', 'cat', 'dog', 'pig'];
  function create(mode, round = 0) {
    return {
      mode,
      round,
      selected: null,
      message: '',
      done: false,
      paused: false,
      loaded: [],
      delivered: [],
      position: 0,
      help: false,
      modelVisible: false,
      misses: 0,
      opened: [],
      returned: {},
      showNames: false
    };
  }
  function task(s) {
    return s.mode === 'tools'
      ? jobs[s.round]
      : s.mode === 'space'
        ? spaces[s.round]
        : s.mode === 'rooms'
          ? rooms[s.round]
          : s.mode === 'claims'
            ? claims[s.round]
            : routes[s.round];
  }
  function reduce(state, a) {
    const s = structuredClone(state);
    if (s.paused || s.done) return s;
    const fail = message => ({ ...s, message });
    if (a.type === 'hint') {
      s.message = String(a.value);
      return s;
    }
    if (a.type === 'select') {
      s.selected = a.value;
      if (s.mode === 'tools') {
        const tool = jobs.find(j => j.tool === a.value);
        s.message = tool ? 'Now touch the ' + task(s).thing + '.' : '';
      }
      return s;
    }
    if (a.type === 'demo') {
      s.help = true;
      s.demo = true;
      s.selected = null;
      s.message = 'Watch: the ' + task(s).name + ' goes to the ' + task(s).thing + '. Now you try.';
      return s;
    }
    if (a.type === 'model') {
      s.help = true;
      s.modelVisible = !s.modelVisible;
      return s;
    }
    if (a.type === 'names') {
      s.showNames = !s.showNames;
      s.help = true;
      return s;
    }
    if (s.mode === 'rooms') {
      if (a.type === 'door') {
        if (![0, 1].includes(a.value)) return s;
        s.opened = s.opened.includes(a.value) ? s.opened.filter(x => x !== a.value) : [...s.opened, a.value];
        if (!s.opened.includes(a.value) && task(s).items[a.value] === s.selected) s.selected = null;
        s.message = s.opened.includes(a.value)
          ? 'Opened! You can retrieve an object.'
          : 'The door is closed.';
      }
      if (a.type === 'retrieve') {
        const index = task(s).items.indexOf(a.value);
        if (index < 0 || !s.opened.includes(index))
          return fail('Open the compartment before taking its object.');
        if (a.value !== task(s).target)
          return fail(
            'That object stays in its compartment. Ask your grown-up to name the requested object again.'
          );
        s.done = true;
        s.message = 'Found it! The object is on your tray.';
      }
    }
    if (s.mode === 'claims' && a.type === 'return') {
      const t = task(s),
        ticket = t.tickets[Number(a.owner)];
      if (!ticket || !t.items.includes(a.value) || Object.values(s.returned).includes(a.value)) return s;
      if (a.value !== ticket)
        return fail(
          'Read both words together. Check the object and its colour; earlier returns stay in place.'
        );
      s.returned[a.owner] = a.value;
      s.selected = null;
      s.message = 'Returned! This locker keeps its object.';
      if (Object.keys(s.returned).length === 2) {
        s.done = true;
        s.message = 'Both lockers have their matching objects!';
      }
    }
    if (s.mode === 'tools' && a.type === 'use') {
      const tool = jobs.find(j => j.tool === a.value);
      if (a.value !== task(s).tool) {
        s.misses++;
        s.selected = null;
        return fail(
          'Not the ' +
            (tool ? tool.name : 'tool') +
            '. Try another one.' +
            (s.misses >= 2 ? ' Show me can help.' : '')
        );
      }
      s.done = true;
      s.message = 'Yes! ' + task(s).did;
    }
    if (s.mode === 'space' && a.type === 'place') {
      if (a.value !== task(s).place)
        return fail('Try the position with a real object first. Your object stays ready to move.');
      s.done = true;
      s.message = 'You made the position happen!';
    }
    if (s.mode === 'route') {
      const plan = task(s),
        next = plan[s.delivered.length];
      if (a.type === 'load') {
        if (s.position !== 0) return fail('Return to the depot to pick up a parcel.');
        if (
          !plan.some(([p]) => p === a.value) ||
          s.loaded.includes(a.value) ||
          s.delivered.some(x => x[0] === a.value)
        )
          return s;
        s.loaded.push(a.value);
        s.selected = null;
        s.message = 'Loaded! Drive along a connected road.';
      }
      if (a.type === 'drive') {
        const n = Number(a.value);
        if (!neighbors[s.position].includes(n))
          return fail('Use a road connected to the van’s current stop.');
        s.position = n;
        s.selected = null;
        s.message =
          n === 0
            ? 'Back at the depot. You can load another parcel.'
            : 'Parked! Choose a loaded parcel and give it to this stop.';
      }
      if (a.type === 'deliver') {
        if (s.position !== Number(a.stop)) return fail('Drive the van to that stop before unloading.');
        if (!s.loaded.includes(a.value)) return fail('Load this parcel into the van at the depot first.');
        if (a.value !== next[0] || recipients[s.position] !== next[1])
          return fail('Compare the next line of the delivery plan. Earlier deliveries stay in place.');
        s.loaded = s.loaded.filter(x => x !== a.value);
        s.delivered.push(next);
        s.selected = null;
        s.message = 'Delivered! Follow the next line of the plan.';
        if (s.delivered.length === plan.length) {
          s.done = true;
          s.message = 'Both parcels reached their homes!';
        }
      }
    }
    return s;
  }
  return __toCommonJS(studio_missions_core_exports);
})();
if (typeof module !== 'undefined') module.exports = StudioMissionCore;
