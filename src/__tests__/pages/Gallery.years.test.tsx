import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Gallery from '../../pages/Gallery';
import { galleryContent } from '../../content/gallery';
import { yearGalleries } from '../../content/yearGalleries';

function renderGallery() {
  return render(
    <MemoryRouter>
      <Gallery />
    </MemoryRouter>
  );
}

const year = yearGalleries[1]; // 2024
const photos = year.photos;

function openYear() {
  renderGallery();
  fireEvent.click(screen.getByRole('tab', { name: String(year.year) }));
}

describe('Gallery year tabs', () => {
  it('shows Highlights plus a tab per year, with Highlights selected by default', () => {
    renderGallery();
    const tabs = screen.getAllByRole('tab').map((t) => t.textContent);
    expect(tabs).toEqual(['Highlights', ...yearGalleries.map((g) => String(g.year))]);
    expect(screen.getByRole('tab', { name: 'Highlights' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(galleryContent.categories[0].heading)).toBeInTheDocument();
  });

  it('selecting a year shows its thumbnails and hides the Highlights sections', () => {
    openYear();
    expect(screen.getByRole('tab', { name: String(year.year) })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryByText(galleryContent.categories[0].heading)).not.toBeInTheDocument();
    expect(screen.getByAltText(`${year.year} event photo 1`)).toHaveAttribute(
      'src',
      `/images/${year.year}/thumb/${photos[0]}`
    );
    expect(screen.getAllByRole('button', { name: /^Open \d{4} photo/ })).toHaveLength(photos.length);
  });

  it('year photos have no titles or captions', () => {
    openYear();
    expect(screen.queryByText(galleryContent.categories[0].photos[0].title)).not.toBeInTheDocument();
  });

  it('switching back to Highlights restores the original content', () => {
    openYear();
    fireEvent.click(screen.getByRole('tab', { name: 'Highlights' }));
    expect(screen.getByText(galleryContent.categories[0].heading)).toBeInTheDocument();
  });

  it('clicking a photo opens the carousel on the full-size image', () => {
    openYear();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 3` }));
    expect(screen.getByTestId('carousel-image')).toHaveAttribute('src', `/images/${year.year}/${photos[2]}`);
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`3 / ${photos.length}`);
  });

  it('next / previous buttons move through photos and wrap around', () => {
    openYear();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 1` }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }));
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`${photos.length} / ${photos.length}`);
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`1 / ${photos.length}`);
  });

  it('arrow keys navigate and Escape closes', () => {
    openYear();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 1` }));
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`2 / ${photos.length}`);
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`1 / ${photos.length}`);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByTestId('carousel-overlay')).not.toBeInTheDocument();
  });

  it('swiping left goes to the next photo', () => {
    openYear();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 1` }));
    const img = screen.getByTestId('carousel-image');
    fireEvent.touchStart(img, { touches: [{ clientX: 300 }] });
    fireEvent.touchEnd(img, { changedTouches: [{ clientX: 100 }] });
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent(`2 / ${photos.length}`);
  });

  it('close button and overlay click close the carousel', () => {
    openYear();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 1` }));
    fireEvent.click(screen.getByRole('button', { name: 'Close carousel' }));
    expect(screen.queryByTestId('carousel-overlay')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: `Open ${year.year} photo 1` }));
    fireEvent.click(screen.getByTestId('carousel-overlay'));
    expect(screen.queryByTestId('carousel-overlay')).not.toBeInTheDocument();
    expect(within(document.body).queryByRole('dialog')).not.toBeInTheDocument();
  });
});
