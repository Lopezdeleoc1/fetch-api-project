const postsContainer = document.getElementById('posts');
const form = document.getElementById('postForm');

async function getPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  const data = await response.json();
  displayPosts(data);
}

function displayPosts(posts) {
  postsContainer.innerHTML = '<h2>Posts:</h2>';
  posts.forEach(post => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <small><b>Post ID:</b> ${post.id}</small>
    `;
    postsContainer.appendChild(div);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const body = document.getElementById('body').value;

  const newPost = {
    title,
    body,
    userId: 1
  };

  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify(newPost)
  });

  const data = await response.json();
  alert('Post submitted successfully!');

  const newDiv = document.createElement('div');
  newDiv.className = 'post';
  newDiv.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.body}</p>
    <small><b>Post ID:</b> ${data.id}</small>
  `;
  postsContainer.insertBefore(newDiv, postsContainer.children[1]);

  form.reset();
});

getPosts();
