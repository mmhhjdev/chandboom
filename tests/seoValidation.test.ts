import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const articles = JSON.parse(fs.readFileSync(path.join(root, 'src/data/articles.json'), 'utf8'));
const solutions = JSON.parse(fs.readFileSync(path.join(root, 'src/data/solutionPages.json'), 'utf8'));

test('SEO metadata uniqueness across published articles and commercial solution hubs', () => {
  const publishedArticles = articles.filter((a: any) => a.status === 'published' && a.isIndexable);
  assert.ok(publishedArticles.length >= 20, 'Expected at least 20 indexable articles');
  assert.equal(solutions.length, 6, 'Expected 6 commercial solution landing pages');

  const slugs = new Set<string>();
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const a of publishedArticles) {
    assert.ok(!slugs.has(a.slug), `Duplicate article slug: ${a.slug}`);
    assert.ok(!titles.has(a.seoTitle), `Duplicate seoTitle: ${a.seoTitle}`);
    assert.ok(!descriptions.has(a.description), `Duplicate description: ${a.description}`);
    slugs.add(a.slug);
    titles.add(a.seoTitle);
    descriptions.add(a.description);
    assert.ok(a.seoTitle.length <= 65, `seoTitle too long for ${a.slug}: ${a.seoTitle.length}`);
    assert.ok(a.coverAlt.length <= 125, `coverAlt too long for ${a.slug}: ${a.coverAlt.length}`);
  }

  for (const s of solutions) {
    assert.ok(!slugs.has(s.slug), `Slug collision with solution: ${s.slug}`);
    assert.ok(!titles.has(s.seoTitle), `Duplicate seoTitle with solution: ${s.seoTitle}`);
    assert.ok(!descriptions.has(s.description), `Duplicate description with solution: ${s.description}`);
    slugs.add(s.slug);
    titles.add(s.seoTitle);
    descriptions.add(s.description);
    assert.ok(s.seoTitle.length <= 65, `Solution seoTitle too long for ${s.slug}`);
  }
});

test('All cover and inline image assets exist in public/', () => {
  for (const a of articles) {
    for (const file of [a.coverImage, a.coverWebp, a.coverWebp800]) {
      assert.ok(fs.existsSync(path.join(publicDir, file)), `Missing cover image: public${file}`);
    }
    const inlineImages = a.sections.flatMap((sec: any) => sec.blocks).filter((b: any) => b.type === 'image');
    assert.ok(inlineImages.length >= 1, `Article ${a.slug} should include at least 1 inline visual`);
    for (const img of inlineImages) {
      for (const file of [img.src, img.webp, img.webp800]) {
        assert.ok(fs.existsSync(path.join(publicDir, file)), `Missing inline image: public${file}`);
      }
    }
  }

  for (const s of solutions) {
    for (const file of [s.image, s.webp, s.webp800]) {
      assert.ok(fs.existsSync(path.join(publicDir, file)), `Missing solution image: public${file}`);
    }
  }
});
