import test from 'node:test';
import assert from 'node:assert/strict';
import { GENRES } from '../data/genres';
import {
  findGenreById,
  findGenreByName,
  formatOldSystemValue,
  getPriorityBarPercent,
  getSliderPercent,
  splitSettingPoles,
} from './genreHelpers';

test('dataset contains all 16 genres with exact starter flags', () => {
  assert.equal(GENRES.length, 16);
  const starters = GENRES.filter((g) => g.starter).map((g) => g.name);
  assert.deepEqual(starters, ['Arcade', 'Puzzle', 'Skill']);
});

test('every genre has valid settings (0-10), matching old marking values, and priorities summing to 100%', () => {
  for (const genre of GENRES) {
    assert.equal(genre.perfectSettings.length, 5, `${genre.name} should have 5 sliders`);
    for (const setting of genre.perfectSettings) {
      assert.ok(setting.value >= 0 && setting.value <= 10, `${genre.name} ${setting.name} out of 0-10 range`);
      assert.equal(
        setting.old,
        formatOldSystemValue(setting.value),
        `${genre.name} ${setting.name} old marking mismatch`
      );
    }

    assert.equal(genre.priorities.length, 4, `${genre.name} should have 4 priorities`);
    const totalPriority = genre.priorities.reduce((sum, p) => sum + p.value, 0);
    assert.equal(totalPriority, 100, `${genre.name} priorities should sum to 100%`);
    for (const priority of genre.priorities) {
      assert.ok(priority.value >= 0 && priority.value <= 50, `${genre.name} ${priority.name} exceeds 50%`);
    }

    for (const support of genre.supportingGenres) {
      const target = findGenreByName(GENRES, support.genre);
      assert.ok(target, `${genre.name} supporting genre ${support.genre} should resolve to a known genre`);
    }
  }
});

test('adventure has 59 perfect topics matching prompt reference', () => {
  const adventure = findGenreById(GENRES, 'adventure');
  assert.equal(adventure.name, 'Adventure');
  assert.equal(adventure.perfectTopics.length, 59);
});

test('slider and priority scale helpers calculate clamped percentages', () => {
  assert.equal(getSliderPercent(0), 0);
  assert.equal(getSliderPercent(5), 50);
  assert.equal(getSliderPercent(10), 100);
  assert.equal(getSliderPercent(12), 100);
  assert.equal(getSliderPercent(-2), 0);

  assert.equal(getPriorityBarPercent(0), 0);
  assert.equal(getPriorityBarPercent(25), 50);
  assert.equal(getPriorityBarPercent(50), 100);
  assert.equal(getPriorityBarPercent(60), 100);
});

test('splitSettingPoles extracts left and right slider axis labels', () => {
  assert.deepEqual(splitSettingPoles('Gameplay & Graphics'), ['Gameplay', 'Graphics']);
  assert.deepEqual(splitSettingPoles('Core-gamer & Casual-gamer'), ['Core-gamer', 'Casual-gamer']);
  assert.deepEqual(splitSettingPoles('Single Axis'), ['Single Axis', '']);
});
