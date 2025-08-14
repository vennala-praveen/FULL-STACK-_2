const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

const db = require('./models')


// Routers
const postRouter = require('./routes/posts');
app.use("/posts", postRouter);
const commentsRouter = require('./routes/comments');
app.use("/comments", commentsRouter);
const usersRouter = require('./routes/users');
app.use("/auth", usersRouter);

db.sequelize.sync().then(() => {
    app.listen(5002, () => {
    console.log("server started at port no 5002");
    });
});
