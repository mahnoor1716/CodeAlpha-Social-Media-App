const express = require('express');
const path = require('path');
const app = express();

app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'public')));

let followersCount = 0;
let postsList = []; 

// 1. GET Route: Saare posts aur followers count frontend ko bhejne ke liye
app.get('/api/data', (req, res) => {
    res.json({ posts: postsList, followers: followersCount });
});

// 2. POST Route: Naya post create karne ke liye
app.post('/api/posts', (req, res) => {
    const { username, content } = req.body;
    const newPost = {
        id: postsList.length + 1,
        username: username || 'Anonymous',
        content: content,
        likes: 0,
        comments: [] 
    };
    postsList.unshift(newPost); 
    res.json(newPost);
});

// 3. LIKE Route: Kisi post ke likes +1 karne ke liye
app.post('/api/posts/:id/like', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = postsList.find(p => p.id === postId);
    if (post) {
        post.likes = post.likes + 1;
        res.json(post);
    }
});

// 4. COMMENT Route: Kisi post par comment add karne ke liye
app.post('/api/posts/:id/comment', (req, res) => {
    const postId = parseInt(req.params.id);
    const { commentText } = req.body;
    const post = postsList.find(p => p.id === postId);
    if (post && commentText) {
        post.comments.push(commentText); 
        res.json(post);
    }
});

// 5. FOLLOW Route: Followers ka count +1 karne ke liye
app.post('/api/follow', (req, res) => {
    followersCount = followersCount + 1;
    res.json({ followers: followersCount });
});

app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});