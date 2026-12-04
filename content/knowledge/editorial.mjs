const leadUrl = '/guides/mini-nuclear-is-a-promise/';

export const leadStory = `<section class="front-lead" aria-labelledby="lead-title">
  <div class="lead-copy">
    <p class="desk-label">The energy desk</p>
    <h1 id="lead-title"><a href="${leadUrl}">Your roof is a <em>power plant.</em></a></h1>
    <p class="lead-deck">New reactors are years in the making. Craig Stratton looks at what a solar roof can do for a family today.</p>
    <div class="lead-signoff"><span>Craig Stratton</span><span>Founder’s research brief</span></div>
    <a class="journal-link" href="${leadUrl}">Read the story <span aria-hidden="true">→</span></a>
  </div>
  <figure class="lead-image"><a href="${leadUrl}" aria-label="Read Craig Stratton’s research brief">
    <img class="hero-day" src="/assets/prosper-home-day-20261013.webp" width="1536" height="1024" alt="Solar panels on the roof of a home in the evening sun" fetchpriority="high">
    <img class="hero-night" src="/assets/prosper-home-night-20261013.webp" width="1536" height="1024" alt="The same solar home lit from within after nightfall">
  </a><figcaption>Residential solar <span>Illustration</span></figcaption></figure>
</section>`;

const pictures = {
  'the-man-behind-the-prosper-method': {
    image: '/assets/craig-portrait-editorial.webp',
    alt: 'Craig Stratton, founder and CEO of Prosper. AI-assisted portrait.',
    className: 'portrait',
  },
  'battery-backup': {
    image: '/assets/f8fd7fec2dfd98f2.webp',
    alt: 'A pair of residential backup batteries beside a solar home, illustrated.',
    className: 'storage',
  },
  'solar-performance': {
    image: '/assets/a7f739063b2cca71.webp',
    alt: 'A rooftop solar array on a residential home, illustrated.',
    className: 'solar',
  },
};

export function deskStory(article, escape) {
  const photo = pictures[article.slug];
  const url = '/guides/' + article.slug + '/';
  return `<article class="desk-story">
    <div class="desk-photo ${photo.className}"><img src="${photo.image}" alt="${escape(photo.alt)}" loading="lazy" decoding="async" width="640" height="410"></div>
    <p class="desk-type">${escape(article.kind)}<span>${article.minutes} min read</span></p>
    <h3${article.founderProfile ? ' id="founder-profile-title"' : ''}><a href="${url}">${escape(article.title)}</a></h3>
  </article>`;
}

export const profileImage = `<figure class="profile-picture"><img src="/assets/craig-portrait-editorial.webp" alt="Craig Stratton, founder and CEO of Prosper" width="640" height="800"><figcaption>Craig Stratton <span>AI-assisted portrait</span></figcaption></figure>`;
