import assert from 'node:assert/strict';
import { test } from 'node:test';
import { savedPosts } from './savedPosts.ts';

test('saved posts are limited to the visible collection', () => {
  const visible = [{ id: 'kept' }, { id: 'unsaved' }, { id: 'done' }, { id: 'unknown' }];
  const flags = {
    kept: { saved: true },
    unsaved: { saved: false },
    done: { saved: true, done: true },
    dismissed: { saved: true, dismissed: true },
    blocked: { saved: true },
    disabledSource: { saved: true },
  };
  assert.deepEqual(savedPosts(visible, flags), [{ id: 'kept' }, { id: 'done' }]);
});

test('saved flags alone do not create visible posts', () => {
  assert.deepEqual(savedPosts([], { old: { saved: true } }), []);
});
