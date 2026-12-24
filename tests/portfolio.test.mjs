import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  projects, projectView, projectEnquiry, enquiryText, studio, imageUrl, imageWidths, thumbnailWidth,
} from '../src/data/studio.js';

test('each portfolio selection resolves to a unique project and room', () => {
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map(item => item.id)).size, projects.length);
  for (const project of projects) {
    assert.ok(project.name && project.type && project.views.length);
    assert.equal(new Set(project.views.map(view => view.room)).size, project.views.length,
      project.name + ' needs a distinct label for each thumbnail');
    for (const view of project.views) {
      assert.ok(view.id && view.room && view.alt && view.detail);
      const selection = projectView(view.id);
      assert.equal(selection.project, project);
      assert.equal(selection.view, view);
    }
  }
});

test('each image in the gallery has a distinct full-size file', () => {
  const seen = new Map();
  for (const { views } of projects) {
    for (const { id } of views) {
      const path = imageUrl(id, Math.max(...imageWidths));
      const data = readFileSync(new URL('../public' + path, import.meta.url));
      const digest = createHash('sha256').update(data).digest('hex');
      assert.ok(!seen.has(digest), id + ' duplicates ' + seen.get(digest));
      seen.set(digest, id);
    }
  }
});

test('all thumbnails and responsive variants exist as WebP images', () => {
  for (const { views } of projects) {
    for (const view of views) {
      for (const width of [thumbnailWidth, ...imageWidths]) {
        const path = imageUrl(view.id, width);
        const image = readFileSync(new URL('../public' + path, import.meta.url));
        assert.equal(image.toString('ascii', 0, 4), 'RIFF', path);
        assert.equal(image.toString('ascii', 8, 12), 'WEBP', path);
      }
    }
  }
});

test('enquiries address the studio and identify the selected room and project', () => {
  for (const project of projects) {
    for (const view of project.views) {
      const url = new URL(projectEnquiry(project, view));
      assert.equal(url.origin + url.pathname, studio.whatsapp);
      const text = url.searchParams.get('text');
      assert.ok(text.includes(project.name));
      assert.ok(text.includes(view.room.toLowerCase()));
    }
  }
});

test('an empty enquiry stays useful without property or budget details', () => {
  const text = enquiryText({ property: '', area: '  ', work: '', budget: '' });
  assert.equal(text, enquiryText());
  assert.match(text, /Dream Space Interiors/);
  assert.doesNotMatch(text, /Property|Location|Budget|Work needed|undefined/);
  assert.equal(new URL(projectEnquiry()).searchParams.get('text'), text);
});

test('the draft preserves special characters and the currently selected room', () => {
  const { project, view } = projectView('arch-dining');
  const details = { property: '4+ BHK apartment', area: '  హైదరాబాద్  ', budget: '₹8–12 lakh', work: 'Kitchen & dining #1' };
  const text = enquiryText({ project, view, ...details });
  assert.ok(text.includes('dining room in The Arched House'));
  assert.ok(text.includes('Property: 4+ BHK apartment\nLocation: హైదరాబాద్\nBudget: ₹8–12 lakh\nWork needed: Kitchen & dining #1'));
  const url = new URL(projectEnquiry(project, view, details));
  assert.deepEqual([...url.searchParams], [['text', text]]);
  assert.equal(url.hash, '');
});

test('the branded cover is a small JPEG outside the normal image gallery', () => {
  const cover = readFileSync(new URL('../public/dream-space-interiors.jpg', import.meta.url));
  assert.equal(cover.readUInt16BE(0), 0xffd8);
  assert.ok(cover.length < 200_000);
});
