import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from '../../pages/About';

function renderAbout() {
  return render(
    <MemoryRouter>
      <About />
    </MemoryRouter>
  );
}

describe('About page', () => {
  it('shows the Matthew 10:42 verse reflection', () => {
    renderAbout();
    expect(screen.getByText('Matthew 10:42')).toBeInTheDocument();
    expect(screen.getByText(/giving a cup of cold water to one of His followers/)).toBeInTheDocument();
  });

  it('no longer shows the Aesop quote', () => {
    renderAbout();
    expect(screen.queryByText(/No act of kindness/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Aesop/)).not.toBeInTheDocument();
  });
});
