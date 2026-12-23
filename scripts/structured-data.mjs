// Per-route structured data (JSON-LD) for the prerendered pages.
//
// Everything here is derived from facts the site already states: the route
// list and the titles in the prerender `head` map. Nothing new is claimed.
//
// - Every page gets a WebSite node (helps Google show the site name).
// - The MedicalBusiness node lists each Virginia city that has its own page
//   in `areaServed`, so the service area matches the city pages.
// - Every page except the homepage gets a BreadcrumbList.
// - Service pages get a Service node; Virginia city and regional pages get a
//   Service node scoped to that place. The Maryland pre-launch page gets no
//   Service node, because services are not offered there yet.

const BRAND_SUFFIX = ' | Modern Steps ABA';
const CITY_ROUTE = /^\/aba-therapy-(.+)-va$/;

export function pageName(title) {
  return title.endsWith(BRAND_SUFFIX)
    ? title.slice(0, -BRAND_SUFFIX.length)
    : title;
}

export function pageUrl(siteUrl, route) {
  return route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
}

// "ABA Therapy in Dale City, VA" -> "Dale City"
export function cityName(title) {
  const match = pageName(title).match(/ in (.+), VA$/);
  return match ? match[1] : null;
}

export function cityRoutes(head) {
  return Object.keys(head).filter((route) => CITY_ROUTE.test(route));
}

function virginia() {
  return { '@type': 'State', name: 'Virginia' };
}

function cityPlace(name) {
  return { '@type': 'City', name, containedInPlace: virginia() };
}

export function areaServed(head) {
  const cities = cityRoutes(head)
    .map((route) => cityName(head[route].title))
    .filter(Boolean);
  return [virginia(), ...cities.map(cityPlace)];
}

function breadcrumb(siteUrl, route, head) {
  const items = [{ name: 'Home', url: pageUrl(siteUrl, '/') }];
  if (route.startsWith('/resources/') && head['/resources']) {
    items.push({
      name: pageName(head['/resources'].title),
      url: pageUrl(siteUrl, '/resources'),
    });
  }
  items.push({
    name: pageName(head[route].title),
    url: pageUrl(siteUrl, route),
  });
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl(siteUrl, route)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function service(siteUrl, route, head, area) {
  const { title, description } = head[route];
  return {
    '@type': 'Service',
    '@id': `${pageUrl(siteUrl, route)}#service`,
    name: pageName(title),
    serviceType: 'Applied Behavior Analysis (ABA) therapy',
    description,
    url: pageUrl(siteUrl, route),
    provider: { '@id': `${siteUrl}/#business` },
    areaServed: area,
  };
}

// Returns the extra graph nodes for one route.
export function routeNodes(siteUrl, route, head) {
  const nodes = [];
  if (route !== '/') nodes.push(breadcrumb(siteUrl, route, head));

  if (route.startsWith('/services/')) {
    nodes.push(service(siteUrl, route, head, virginia()));
  } else if (route === '/aba-therapy-northern-virginia') {
    nodes.push(
      service(siteUrl, route, head, {
        '@type': 'AdministrativeArea',
        name: 'Northern Virginia',
        containedInPlace: virginia(),
      })
    );
  } else if (CITY_ROUTE.test(route)) {
    const name = cityName(head[route].title);
    if (name) nodes.push(service(siteUrl, route, head, cityPlace(name)));
  }
  return nodes;
}

export function websiteNode(siteUrl) {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: 'Modern Steps ABA',
    publisher: { '@id': `${siteUrl}/#business` },
  };
}

// Adds the site-wide and per-route nodes to a parsed JSON-LD document.
export function enrichGraph(data, siteUrl, route, head) {
  const business = data['@graph'].find(
    (node) => node['@id'] === `${siteUrl}/#business`
  );
  if (!business) {
    throw new Error(`MedicalBusiness node missing for ${route}`);
  }
  business.areaServed = areaServed(head);
  data['@graph'].push(websiteNode(siteUrl), ...routeNodes(siteUrl, route, head));
  return data;
}
