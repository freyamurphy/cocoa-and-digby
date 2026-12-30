// Combine every day's posts into one list
const allPosts = Object.values(postsByDay).flat();

document.querySelector('.random').addEventListener('click', () => {
    const index = Math.floor(Math.random() * allPosts.length);
    location.href = allPosts[index].url;
});