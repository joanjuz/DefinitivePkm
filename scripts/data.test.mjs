import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { games, defaultGame, combatLabel } from '../src/data/games.ts';
import { randomizerFeatures, trackerFeatures } from '../src/data/features.ts';
import { profiles } from '../src/data/profiles.ts';
import { changelog, upcoming } from '../src/data/changelog.ts';
import { randomizerTutorial, trackerTutorial } from '../src/data/tutorials.ts';
import { multiplier, typeNames } from '../src/data/type-chart.ts';
import { channelLabel, evidenceLabel } from '../src/data/types.ts';

const ids = new Set(games.map(game => game.id));

test('cada juego explica su compatibilidad con las dos herramientas', () => {
  assert.equal(ids.size, games.length);
  assert.ok(ids.has(defaultGame));
  for (const game of games) {
    assert.ok(game.randomizer?.played || game.randomizerNote, `${game.id}: Randomizer`);
    assert.ok(game.tracker?.note || game.trackerNote, `${game.id}: Tracker`);
    if (game.tracker) assert.ok(combatLabel[game.tracker.combat], `${game.id}: Combate`);
    if (game.tracker?.combat === 'probada') assert.ok(game.tracker.tested, `${game.id}: combate probado sin abrir el juego`);
  }
});

test('cada función tiene canal, evidencia, fuente y juegos admitidos', () => {
  for (const feature of randomizerFeatures) {
    assert.ok(channelLabel[feature.channel] && evidenceLabel[feature.evidence] && feature.proof, feature.id);
    assert.match(feature.doc, /^https:\/\/github\.com\/joanjuz\/Definitive-Randomizer\//);
    for (const id of [...feature.games, ...Object.keys(feature.channelByGame ?? {})]) {
      assert.ok(feature.games.includes(id), `${feature.id}: ${id}`);
      assert.ok(games.find(game => game.id === id)?.randomizer, `${feature.id}: ${id} no admite el Randomizer`);
    }
  }
  for (const feature of trackerFeatures) assert.match(feature.doc, /^https:\/\/github\.com\/joanjuz\/NuzlockeTracker\//);
});

test('el catálogo tiene diez perfiles y los inversos no incluyen Espada ni Escudo', () => {
  assert.equal(profiles.length, 10);
  for (const profile of profiles) assert.equal(Boolean(profile.families.SWSH), !['OF-09', 'OF-10'].includes(profile.key), profile.key);
});

test('las versiones enlazan a su fuente y lo que está en desarrollo no tiene descarga', () => {
  for (const entry of changelog) {
    assert.match(entry.url, /^https:\/\/github\.com\/joanjuz\//);
    assert.equal(Boolean(entry.date), entry.channel === 'estable', entry.version);
  }
  for (const item of upcoming) assert.ok(!('url' in item) && !('date' in item));
});

test('cada capítulo de los tutoriales tiene pasos, fuente y dirección propia', () => {
  for (const groups of [randomizerTutorial, trackerTutorial]) {
    const chapters = groups.flatMap(group => group.chapters);
    assert.equal(new Set(chapters.map(chapter => chapter.id)).size, chapters.length);
    for (const chapter of chapters) {
      assert.ok(chapter.intro && chapter.parts.length, chapter.id);
      for (const part of chapter.parts) assert.ok(part.steps?.length || part.points?.length, chapter.id);
      assert.match(chapter.doc, /^https:\/\/github\.com\/joanjuz\/(Definitive-Randomizer|NuzlockeTracker)\/blob\//);
    }
    for (const platform of ['3ds', 'ds', 'switch']) assert.ok(chapters.some(chapter => !chapter.platforms || chapter.platforms.includes(platform)));
  }
});

test('la tabla inversa intercambia debilidades y resistencias', () => {
  assert.equal(multiplier('Normal', 'Fantasma'), 0);
  assert.equal(multiplier('Normal', 'Fantasma', true), 2);
  assert.equal(multiplier('Fuego', 'Planta', true), 0.5);
  const count = value => typeNames.flatMap(a => typeNames.map(b => multiplier(a, b))).filter(item => item === value).length;
  assert.deepEqual([count(2), count(0.5), count(0)], [51, 61, 8]);
});

test('las anclas publicadas antes del rediseño siguen existiendo', { skip: !existsSync('dist/index.html') && 'requiere npm run build' }, () => {
  const expected = {
    'index.html': ['herramientas', 'minijuegos', 'descargas', 'apoyar', 'definitive-randomizer', 'pokemon-tracker-progressive'],
    'definitive-randomizer/index.html': ['versiones', 'mapas-eventos', 'progressive-bst', 'habilidades-especiales', 'caramelos-raros', 'plantillas-historial', 'mega-ability-sync', 'novedades-preview', 'compatibilidad', 'requirements-title', 'start-title'],
    'pokemon-tracker-progressive/index.html': ['equipo-cajas', 'soul-link', 'analisis-equipos', 'obs', 'nuzlocke-progreso', 'requirements-title', 'start-title'],
  };
  for (const [file, anchors] of Object.entries(expected)) {
    const html = readFileSync(`dist/${file}`, 'utf8');
    const found = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(found).size, found.length, `${file}: ID repetidos`);
    for (const id of anchors) assert.ok(found.includes(id), `${file}#${id}`);
  }
});
