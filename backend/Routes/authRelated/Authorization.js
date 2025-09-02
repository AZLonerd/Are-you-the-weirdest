const express = require("express");
const protectedroute = express.Router();
const verifyToken = require("../../utils/Verifytoken");
const db = require("../../models");


protectedroute.put("/addparentcomment", verifyToken, async (req, res) => {
    const { content, questionId } = req.body;
    const userId = req.user.id;

    const newComment = await db.Comment.create({ content, questionId, parentId: null, userId });
    res.json({ reply: newComment });
});


protectedroute.post("/addreplytodb", verifyToken, async (req, res) => {
    const { content, parentId, questionId } = req.body;
    const userId = req.user.id;
    const newReply = await db.Comment.create({ content, parentId, questionId, userId });
    res.json({ reply: newReply });
});


protectedroute.delete("/deletebyid/:id", verifyToken, async (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    const comment = await db.Comment.findByPk(id);

    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (comment.userId !== userId) return res.status(403).json({ message: "Forbidden" });

    await comment.destroy();
    res.json({ message: "Comment deleted" });
});

module.exports = protectedroute
