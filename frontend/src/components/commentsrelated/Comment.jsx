import axios from "axios";
import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CommentItem = ({ comment, refreshComments, setComments }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showReplyBox, setShowReplyBox] = useState(false);
    const replyRef = useRef(null);

    async function addReplyToBackend(e, parentId) {
        e.preventDefault();

        const token = localStorage.getItem("accessToken");
        const refreshToken = localStorage.getItem("refreshToken");

        if (!token && !refreshToken) return navigate("/login");

        const replyText = replyRef.current?.value;
        if (!replyText) return;

        const tempId = Date.now();
        const newReply = {
            id: tempId,
            content: replyText,
            likeCount: 0,
            parentId,
            questionId: id,
            createdAt: new Date().toISOString(),
            replies: [],
        };

        setComments((prev) =>
            prev.map((c) => (c.id === parentId ? { ...c, replies: [...c.replies, newReply] } : c))
        );
        replyRef.current.value = "";
        setShowReplyBox(false);

        async function postReply(currentToken) {
            return axios.post(
                "http://localhost:8080/api/addreplytodb",
                { content: replyText, parentId, questionId: id },
                { headers: { Authorization: `Bearer ${currentToken}` } }
            );
        }

        try {
            const res = await postReply(token);
            setComments((prev) =>
                prev.map((c) =>
                    c.id === parentId
                        ? {
                            ...c,
                            replies: c.replies.map((r) =>
                                r.id === tempId ? { ...r, id: res.data.reply.id } : r
                            ),
                        }
                        : c
                )
            );
        } catch (err) {
            if (err.response?.status === 403 && refreshToken) {
                try {
                    const refreshRes = await axios.post(
                        "http://localhost:8080/auth/refresh",
                        { refreshToken }
                    );
                    const newAccessToken = refreshRes.data.accessToken;
                    localStorage.setItem("accessToken", newAccessToken);

                    const retryRes = await postReply(newAccessToken);
                    setComments((prev) =>
                        prev.map((c) =>
                            c.id === parentId
                                ? {
                                    ...c,
                                    replies: c.replies.map((r) =>
                                        r.id === tempId ? { ...r, id: retryRes.data.reply.id } : r
                                    ),
                                }
                                : c
                        )
                    );
                    return;
                } catch (refreshErr) {
                    console.error("Refresh failed:", refreshErr);
                    navigate("/login");
                }
            } else {
                console.error("Failed to add reply:", err);
                refreshComments();
            }
        }
    }

    async function deleteComment(commentId) {
        setComments((prev) => prev.filter((c) => c.id !== commentId));
        try {
            const token = localStorage.getItem("accessToken");
            if (!token) return navigate("/login");

            await axios.delete(`http://localhost:8080/api/deletebyid/${commentId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
        } catch (err) {
            console.error("Failed to delete comment:", err);
            refreshComments();
        }
    }

    return (
        <div style={{ marginLeft: comment.parentId ? 20 : 0, marginTop: 10 }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{comment.content}</p>
            <p style={{ margin: 0, fontSize: 12, color: "#666" }}>
                Likes: {comment.likeCount} · {new Date(comment.createdAt).toLocaleString()}
            </p>

            <button onClick={() => setShowReplyBox((prev) => !prev)}>
                {showReplyBox ? "cancel" : "reply"}
            </button>
            <button
                onClick={() => deleteComment(comment.id)}
                style={{ marginLeft: 8, color: "red" }}
            >
                delete
            </button>

            {showReplyBox && (
                <form onSubmit={(e) => addReplyToBackend(e, comment.id)}>
                    <input ref={replyRef} placeholder="enter reply here" style={{ display: "block", marginTop: 4 }} />
                    <button type="submit">submit reply</button>
                </form>
            )}

            <div style={{ marginTop: 10 }}>
                {comment?.replies?.map((reply) => (
                    <CommentItem
                        key={reply.id}
                        comment={reply}
                        refreshComments={refreshComments}
                        setComments={setComments}
                    />
                ))}
            </div>
        </div>
    );
};

export default CommentItem;
