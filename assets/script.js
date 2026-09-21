/* EDIT LINKS HERE: leave unknown URLs blank. All content works without JavaScript. */
const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/nafisat-abdulsalam-72b530252/', // Example format: https://www.linkedin.com/in/your-username/
  scholar: '',  // Your Google Scholar profile URL
  github: 'https://github.com/nafisatabdulsalam'    // Example format: https://github.com/your-username
};
const publicationLinks = {
  'beyond-dice': { paper: '', code: '' },
  'mri-capacity': { paper: '', code: '' },
  'physician': { paper: '', code: '' }
};
// Connect configured social and publication links; never invent missing URLs.
document.querySelectorAll('[data-social], [data-publication]').forEach(link => {
 const url = link.dataset.social ? socialLinks[link.dataset.social] : publicationLinks[link.dataset.publication]?.[link.dataset.resource];
 if (url && /^https:\/\//.test(url)) { link.href=url; link.target='_blank'; link.rel='noopener noreferrer'; link.removeAttribute('aria-disabled'); link.title=link.getAttribute('aria-label') || link.textContent; }
 else { link.title='Link to be added'; }
});
// Highlight the section currently being read. Anchor links also work without JS.
const navLinks=[...document.querySelectorAll('nav a')];
if ('IntersectionObserver' in window) {
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-12% 0px -65% 0px'});
 navLinks.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section);});
}
