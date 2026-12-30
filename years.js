const yearLinks = document.querySelectorAll('.years a');

const setCurrentYear = (year) => {
    yearLinks.forEach((link) => {
        if (link.textContent === year) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    });
};

// '2020-11-04T01:05' -> '2020'
const yearOf = (article) =>
    article.querySelector('time').dateTime.slice(0, 4);

const articles = document.querySelectorAll('article');

// Start with the first post on the page
setCurrentYear(yearOf(articles[0]));

// Update when a post crosses the middle of the screen
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrentYear(yearOf(entry.target));
        });
    },
    { rootMargin: '-50% 0px -50% 0px' }
);

articles.forEach((article) => observer.observe(article));