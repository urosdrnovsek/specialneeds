import find from './find.js';
import sort from './sort.js';
import sequence from './sequence.js';
import build from './build.js';
import place from './place.js';
import spy from './spy.js';
import ask from './ask.js';
import calm from './calm.js';
import count from './count.js';
import pairs from './pairs.js';
import pattern from './pattern.js';
import feel from './feel.js';
import catchGame from './catch.js';
import hunt from './hunt.js';
import follow from './follow.js';
import track from './track.js';
import sounds from './sounds.js';
import pack from './pack.js';
import social from './social.js';
import move from './move.js';
import help from './help.js';
import story from './story.js';
import model from './model.js';
import tenframe from './tenframe.js';
import retell from './retell.js';
import soundbox from './soundbox.js';
import thermo from './thermo.js';
import turns from './turns.js';
import spot from './spotdiff.js';
import grid from './memgrid.js';

// Games with their own look for older children: Explorer (5–8) and Mission lab (8–12).
import scout from './explorer/scout.js';
import raft from './explorer/raft.js';
import worries from './explorer/worries.js';
import comic from './explorer/comic.js';
import stall from './explorer/stall.js';
import coins from './explorer/coins.js';
import map from './explorer/map.js';
import bridge from './explorer/bridge.js';
import scanner from './lab/scanner.js';
import planner from './lab/planner.js';
import detective from './lab/detective.js';
import chat from './lab/chat.js';
import lostdesk from './lab/lostdesk.js';
import budget from './lab/budget.js';
import wordcase from './lab/wordcase.js';
import wordlab from './lab/wordlab.js';

// Round 15: one more game for every area, for every age group.
import kindcafe from './fun/kindcafe.js';
import robochef from './fun/robochef.js';
import bodyclues from './fun/bodyclues.js';
import fairshare from './fun/fairshare.js';
import monster from './fun/monster.js';
import frogs from './fun/frogs.js';
import robot from './fun/robot.js';
import mosaic from './fun/mosaic.js';

// Round 16: eight more games, each built on a well-studied teaching method.
import snail from './more/snail.js';
import wordchain from './more/wordchain.js';
import puppets from './more/puppets.js';
import teddylook from './more/teddylook.js';
import brave from './more/brave.js';
import sorter from './more/sorter.js';
import wordweb from './more/wordweb.js';
import lights from './more/lights.js';

// Games for two people and real things: one phone and a handful of blocks.
import barrier from './barrier.js';
import missing from './missing.js';
import enough from './fun/enough.js';
import myday from './myday.js';
import changeplan from './changeplan.js';
import worddetective from './worddetective.js';
import breakcard from './breakcard.js';
import clarify from './clarify.js';

export const TEMPLATES = {
  find,
  sort,
  sequence,
  build,
  place,
  spy,
  ask,
  calm,
  count,
  pairs,
  pattern,
  feel,
  catch: catchGame,
  hunt,
  follow,
  track,
  sounds,
  pack,
  social,
  move,
  spot,
  grid,
  help,
  story,
  model,
  tenframe,
  retell,
  soundbox,
  thermo,
  turns,
  scout,
  raft,
  worries,
  comic,
  stall,
  coins,
  map,
  bridge,
  scanner,
  planner,
  detective,
  chat,
  lostdesk,
  budget,
  wordcase,
  wordlab,
  kindcafe,
  robochef,
  bodyclues,
  fairshare,
  monster,
  frogs,
  robot,
  mosaic,
  snail,
  wordchain,
  puppets,
  teddylook,
  brave,
  sorter,
  wordweb,
  lights,
  barrier,
  missing,
  enough,
  myday,
  changeplan,
  worddetective,
  breakcard,
  clarify
};
