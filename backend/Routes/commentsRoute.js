const express = require("express");

const commentsRouter = express.Router();

const db = require("../models/index")


// [
//     {
//         "id": 1,
//         "content": "This is the first comment",
//         "votes": 5,
//         "timestamp": "2024-06-16T10:00:00Z",
//         "replies": [
//             {
//                 "id": 2,
//                 "content": "This is a reply to the first comment",
//                 "votes": 3,
//                 "timestamp": "2024-06-16T11:00:00Z",
//                 "replies": []
//             },
//             {
//                 "id": 3,
//                 "content": "This is another reply to the first comment",
//                 "votes": 8,
//                 "timestamp": "2024-06-16T12:00:00Z",
//                 "replies": []
//             }
//         ]
//     },
//     {
//         "id": 4,
//         "content": "This is the second comment",
//         "votes": 10,
//         "timestamp": "2024-06-16T09:00:00Z",
//         "replies": [
//             {
//                 "id": 5,
//                 "content": "This is a reply to the second comment",
//                 "votes": 4,
//                 "timestamp": "2024-06-16T09:30:00Z",
//                 "replies": [
//                     {
//                         "id": 6,
//                         "content": "This is a nested reply to the reply",
//                         "votes": 2,
//                         "timestamp": "2024-06-16T09:45:00Z",
//                         "replies": []
//                     }
//                 ]
//             }
//         ]
//     }]

//get all comments by comment id and rebuild comments in tree

function buildCommentTree(comments) {
    const lookup = {};
    const tree = [];

    comments.forEach(comment => {
        comment.replies = [];
        lookup[comment.id] = comment;
    });

    comments.forEach(comment => {
        if (comment.parentId) {
            const parent = lookup[comment.parentId];
            if (parent) {
                parent.replies.push(comment);
            } else {

                tree.push(comment);
            }
        } else {
            tree.push(comment);
        }
    });

    return tree;
}

commentsRouter.get("/getcommentsbyid/:questionid", async (req, res) => {
    const questionId = parseInt(req.params.questionid); // ✅ This line must exist before using `questionId`

    try {
        const result = await db.sequelize.query(
            `
      SELECT 
        c.id,
        c.content,
        c.likeCount,
        c.parentId,
        c.createdAt,
        c.updatedAt,
        c.questionId,
        q.id AS questionId,
        q.text AS questionText
      FROM Comments AS c
      INNER JOIN Questions AS q ON c.questionId = q.id
      WHERE c.questionId = :questionId
      `,
            {
                replacements: { questionId },
                type: db.Sequelize.QueryTypes.SELECT
            }
        );

        const commenttree = buildCommentTree(result);
        res.json({ commenttree });
    } catch (err) {
        console.error("Error fetching comments:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});



//when click reply in frontend
commentsRouter.post("/addreplytodb", async (req, res) => {

    const { content, parentId, questionId, userId } = req.body;

    if (!content || !questionId || !userId) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const newReply = await db.Comment.create({
            content,
            likeCount: 0,
            parentId,
            questionId,
            userId
        });

        res.status(201).json({ message: "Reply added", reply: newReply });
    } catch (err) {
        console.error("Error adding reply:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});


commentsRouter.put("/addparentcomment", async (req, res) => {
    const { content, questionId, userId } = req.body;

    if (!content || !questionId || !userId) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const newReply = await db.Comment.create({
            content,
            likeCount: 0,
            parentId: null,
            questionId,
            userId
        });

        res.status(201).json({ message: "Reply added", reply: newReply });
    } catch (err) {
        console.error("Error adding reply:", err);
        res.status(500).json({ error: "Internal server error" });
    }
})



//delete comment from db
commentsRouter.delete("/deletebyid/:id", async (req, res) => {
    const deleteid = req.params.id;

    const comment = await db.Comment.findOne({ where: { id: deleteid } });
    if (comment) {
        await comment.destroy();
        res.status(201).json({ message: "delete comment sucessful" })
    }

})


module.exports = commentsRouter