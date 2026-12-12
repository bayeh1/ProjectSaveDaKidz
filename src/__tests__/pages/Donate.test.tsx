import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Donate from '../../pages/Donate';
import { donateContent } from '../../content/donate';
import { config } from '../../config';

function renderDonate() {
  return render(
    <MemoryRouter>
      <Donate />
    </MemoryRouter>
  );
}

describe('Donate page', () => {
  it('renders the page heading and subheading', () => {
    renderDonate();
    expect(screen.getByRole('heading', { level: 1, name: donateContent.header.heading })).toBeInTheDocument();
    expect(screen.getByText(donateContent.header.subheading)).toBeInTheDocument();
  });

  it('renders the card heading and note', () => {
    renderDonate();
    expect(screen.getByText(donateContent.card.heading)).toBeInTheDocument();
    expect(screen.getByText(donateContent.card.secureNote)).toBeInTheDocument();
  });

  it('has no amount buttons, amount input, or donate button', () => {
    renderDonate();
    const main = within(screen.getByRole('main'));
    expect(main.queryByRole('spinbutton')).not.toBeInTheDocument();
    expect(main.queryByRole('textbox')).not.toBeInTheDocument();
    expect(main.queryByRole('button')).not.toBeInTheDocument();
    expect(main.queryByText(/Donate Now/i)).not.toBeInTheDocument();
  });

  it('does not mention Stripe anywhere on the page', () => {
    const { container } = renderDonate();
    expect(container.textContent).not.toMatch(/stripe/i);
  });

  it('links to CashApp in a new tab', () => {
    renderDonate();
    const link = screen.getByRole('link', { name: /CashApp/ });
    expect(link).toHaveAttribute('href', config.alternativePayments.cashApp.link);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(link).toHaveTextContent(config.alternativePayments.cashApp.cashtag!);
  });

  it('links to Venmo in a new tab', () => {
    renderDonate();
    const link = screen.getByRole('link', { name: /Venmo/ });
    expect(link).toHaveAttribute(
      'href',
      'https://venmo.com/code?user_id=1337771364974592113&created=1796875265'
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('links to MoMo in a new tab', () => {
    renderDonate();
    const link = screen.getByRole('link', { name: /MoMo/ });
    expect(link).toHaveAttribute('href', 'https://appbiz.momo.africa/momo/request-momo/233240090976');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('renders the disclaimer, stat badges and about section', () => {
    renderDonate();
    expect(screen.getByText(donateContent.disclaimer)).toBeInTheDocument();
    donateContent.statBadges.forEach((s) => expect(screen.getByText(s.label)).toBeInTheDocument());
    expect(screen.getByText(donateContent.about.heading)).toBeInTheDocument();
  });
});
