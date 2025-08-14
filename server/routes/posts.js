const express =require('express');
const router = express.Router()
const {Posts} = require('../models');

router.get('/', async (req, res) => {
    const listOfPosts = await Posts.findAll();
    res.json(listOfPosts);

    // const posts = await Posts.findAll();
    // res.json(posts);
});

router.get("/byId/:id", async (req,res) => {
    const id = req.params.id;
    const post = await Posts.findByPk(id);
    res.json(post);
});

router.post("/", async (req,res) => {
    try {
        const post = req.body;
        const newPost = await Posts.create(post); 
        res.status(201).json(newPost);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

 

module.exports = router;



// Git is a very popular version control system. You’ll become very familiar with this piece of software throughout TOP, so don’t worry too much about understanding it at this point. There are many lessons focused on Git later in the curriculum.

// GitHub is a service that allows you to upload, host, and manage your code using Git with a nice web interface.