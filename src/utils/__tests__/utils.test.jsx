import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, renderHook } from '@testing-library/react';
import { scrollToSection } from '../scrollToSection.js';
import { usePageHead } from '../usePageHead.js';
import { PAGE_HEAD } from '../../data/pageHead.js';

describe('scrollToSection', () => {
  beforeEach(() => Element.prototype.scrollIntoView.mockClear());

  it('scrolls smoothly to the section with that id', () => {
    render(<><div id="one" /><div id="two" /></>);
    scrollToSection('two');
    expect(Element.prototype.scrollIntoView.mock.contexts).toEqual([document.getElementById('two')]);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  });

  it('does nothing when the section is not on the page', () => {
    expect(() => scrollToSection('missing')).not.toThrow();
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });
});

describe('usePageHead', () => {
  let meta;
  beforeEach(() => {
    document.title = 'Before';
    meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'Before';
    document.head.append(meta);
  });
  afterEach(() => meta.remove());

  it('sets the title and description, and follows the path', () => {
    const { rerender } = renderHook(({ path }) => usePageHead(path), {
      initialProps: { path: '/resources' },
    });
    expect(document.title).toBe(PAGE_HEAD['/resources'].title);
    expect(meta.content).toBe(PAGE_HEAD['/resources'].description);
    rerender({ path: '/privacy-policy' });
    expect(document.title).toBe(PAGE_HEAD['/privacy-policy'].title);
    expect(meta.content).toBe(PAGE_HEAD['/privacy-policy'].description);
  });

  it('leaves both alone for a path it does not know', () => {
    renderHook(() => usePageHead('/no-such-page'));
    expect(document.title).toBe('Before');
    expect(meta.content).toBe('Before');
  });

  it('still sets the title when the description tag is missing', () => {
    meta.remove();
    renderHook(() => usePageHead('/resources'));
    expect(document.title).toBe(PAGE_HEAD['/resources'].title);
  });
});
