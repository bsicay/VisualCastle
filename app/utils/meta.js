import { site } from '~/config';

const ogImage = `${site.url}/social-image.png`;

export function baseMeta({ title, description = site.description, path = '/' }) {
  const titleText = title ? `${title} · ${site.name}` : site.name;
  const url = `${site.url}${path}`;

  return [
    { title: titleText },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:title', content: titleText },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:site_name', content: site.name },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'es_GT' },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1600' },
    { property: 'og:image:height', content: '900' },
    { property: 'og:image:alt', content: 'Visual Castle' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: titleText },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
  ];
}
