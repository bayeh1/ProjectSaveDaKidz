import { describe, it, expect } from 'vitest';
import { yearGalleries } from '../../content/yearGalleries';

describe('yearGalleries', () => {
  it('has the expected years, newest first', () => {
    expect(yearGalleries.map((g) => g.year)).toEqual([2025, 2024, 2023, 2019]);
  });

  it('every year has at least one photo', () => {
    yearGalleries.forEach((g) => expect(g.photos.length).toBeGreaterThan(0));
  });

  it('has no duplicate filenames within a year', () => {
    yearGalleries.forEach((g) => expect(new Set(g.photos).size).toBe(g.photos.length));
  });

  it('only lists image files', () => {
    yearGalleries.forEach((g) =>
      g.photos.forEach((f) => expect(f).toMatch(/\.(jpg|jpeg|png)$/i))
    );
  });
});
