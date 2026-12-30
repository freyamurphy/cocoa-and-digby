const today = new Date();

// 29 December -> '12-29', to match the keys in postsByDay
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const matches = postsByDay[`${month}-${day}`] ?? [];

const list = document.querySelector('.on-this-day-posts');

matches.forEach((post) => {
    const link = document.createElement('a');
    link.href = post.url;
    link.className = post.author;

    if (post.image) {
        const image = document.createElement('img');
        image.src = post.image;
        image.alt = '';
        link.append(image);
    }

    const year = document.createElement('strong');
    year.textContent = post.image ? post.year : `${post.year}(video)`;

    link.append(year);
    list.append(link);
});

if (matches.length === 0) {
    list.textContent = 'No posts on this day. Come back tomorrow!';
}