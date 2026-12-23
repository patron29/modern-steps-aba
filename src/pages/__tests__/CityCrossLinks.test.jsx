import { describe, it, expect } from 'vitest';
import { renderWithRouter } from '../../test/helpers';
import Alexandria from '../cities/Alexandria';
import Arlington from '../cities/Arlington';
import Chesterfield from '../cities/Chesterfield';
import DaleCity from '../cities/DaleCity';
import Fairfax from '../cities/Fairfax';
import Fredericksburg from '../cities/Fredericksburg';
import Henrico from '../cities/Henrico';
import Manassas from '../cities/Manassas';
import Midlothian from '../cities/Midlothian';
import NorthernVirginia from '../cities/NorthernVirginia';
import Richmond from '../cities/Richmond';
import Springfield from '../cities/Springfield';
import Stafford from '../cities/Stafford';
import Woodbridge from '../cities/Woodbridge';

const pages = {
  Alexandria,
  Arlington,
  Chesterfield,
  DaleCity,
  Fairfax,
  Fredericksburg,
  Henrico,
  Manassas,
  Midlothian,
  NorthernVirginia,
  Richmond,
  Springfield,
  Stafford,
  Woodbridge,
};

describe('city page cross-links', () => {
  it.each(Object.keys(pages))('%s links to the Dumfries and Garrisonville pages', (name) => {
    const Page = pages[name];
    renderWithRouter(<Page />);
    expect(document.querySelector('a[href="/aba-therapy-dumfries-va"]')).not.toBeNull();
    expect(document.querySelector('a[href="/aba-therapy-garrisonville-va"]')).not.toBeNull();
  });
});
