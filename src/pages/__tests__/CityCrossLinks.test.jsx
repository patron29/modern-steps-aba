import { describe, it, expect } from 'vitest';
import { renderWithRouter } from '../../test/helpers';
import Alexandria from '../cities/Alexandria';
import Arlington from '../cities/Arlington';
import Chesterfield from '../cities/Chesterfield';
import DaleCity from '../cities/DaleCity';
import Dumfries from '../cities/Dumfries';
import Fairfax from '../cities/Fairfax';
import Fredericksburg from '../cities/Fredericksburg';
import Garrisonville from '../cities/Garrisonville';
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
  Dumfries,
  Fairfax,
  Fredericksburg,
  Garrisonville,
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
  it.each(Object.keys(pages))('%s links to the Dumfries, Garrisonville and Montclair pages', (name) => {
    const Page = pages[name];
    renderWithRouter(<Page />);
    const links = ['dumfries', 'garrisonville', 'montclair']
      .filter((city) => name.toLowerCase() !== city)
      .map((city) => `/aba-therapy-${city}-va`);
    links.forEach((href) => {
      expect(document.querySelector(`a[href="${href}"]`)).not.toBeNull();
    });
  });
});
