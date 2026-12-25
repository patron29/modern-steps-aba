import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from '../ErrorBoundary';
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site.js';

function Broken() {
  throw new Error('internal detail');
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('stays out of the way when nothing fails', () => {
    render(<ErrorBoundary><p>Welcome</p></ErrorBoundary>);
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.queryByText('Something went wrong')).toBeNull();
  });

  it('replaces a crashed page with an apology and a phone number', () => {
    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Something went wrong');
    expect(screen.getByRole('link', { name: `Call us: ${PHONE_DISPLAY}` })).toHaveAttribute(
      'href',
      PHONE_HREF
    );
  });

  it('logs the error but does not show it to the visitor', () => {
    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    expect(document.body).not.toHaveTextContent('internal detail');
    const logged = console.error.mock.calls.flat();
    expect(logged.some((item) => item instanceof Error && item.message === 'internal detail')).toBe(true);
    expect(logged.some((item) => item?.componentStack?.includes('Broken'))).toBe(true);
  });

  it('reloads the page from its button', async () => {
    const reload = vi.fn();
    render(<ErrorBoundary><Broken /></ErrorBoundary>);
    vi.stubGlobal('location', { reload });
    await userEvent.setup().click(screen.getByRole('button', { name: 'Reload page' }));
    expect(reload).toHaveBeenCalledOnce();
  });
});
