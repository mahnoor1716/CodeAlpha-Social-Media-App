document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const newsFeed = document.getElementById('news-feed');
    const followBtn = document.getElementById('follow-btn');
    const followersText = document.getElementById('followers-text');

    // 1. Backend se data (posts + followers) load karna
    async function loadData() {
        const response = await fetch('/api/data');
        const data = await response.json();
        
        followersText.innerText = `Followers: ${data.followers}`;
        newsFeed.innerHTML = ''; 

        data.posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            
            // Comments ki HTML list taiyar karna
            let commentsHtml = '';
            post.comments.forEach(comment => {
                commentsHtml += `<div class="single-comment">${comment}</div>`;
            });

            postCard.innerHTML = `
                <span class="username">@${post.username}</span>
                <p class="post-content">${post.content}</p>
                <button class="like-btn" onclick="likePost(${post.id})">Like (${post.likes})</button>
                
                <hr class="divider">
                
                <div class="comment-section">
                    <div class="comments-list">${commentsHtml}</div>
                    <div class="comment-form">
                        <input type="text" id="comment-input-${post.id}" placeholder="Write a comment..." class="comment-field">
                        <button class="btn-comment" onclick="addComment(${post.id})">Comment</button>
                    </div>
                </div>
            `;
            newsFeed.appendChild(postCard);
        });
    }

    // 2. Naya post submit karna
    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username-input').value;
        const content = document.getElementById('content-input').value;

        await fetch('/api/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, content })
        });

        document.getElementById('content-input').value = '';
        loadData();
    });

    // 3. Post ko Like karna
    window.likePost = async (id) => {
        await fetch(`/api/posts/${id}/like`, { method: 'POST' });
        loadData();
    };

    // 4. Comment submit karna
    window.addComment = async (id) => {
        const commentField = document.getElementById(`comment-input-${id}`);
        const commentText = commentField.value;

        if (!commentText) return;

        await fetch(`/api/posts/${id}/comment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ commentText })
        });

        commentField.value = '';
        loadData();
    };

    // 5. Follow button handle karna
    followBtn.addEventListener('click', async () => {
        await fetch('/api/follow', { method: 'POST' });
        loadData();
    });

    loadData();
});