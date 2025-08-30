import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CommentItem from "./Comment";

const Topcomments = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const inputRef = useRef(null);

    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function fetchComments() {
        try {
            setLoading(true);
            const result = await axios.get(
                `http://localhost:8080/api/getcommentsbyid/${id}`
            );
            setComments(
                Array.isArray(result.data?.commenttree) ? result.data.commenttree : []
            );
        } catch (err) {
            setError(err?.message || "Failed to load comments");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchComments();
    }, [id]);

    async function addTopComment(e) {
        e.preventDefault();

        const token = localStorage.getItem("accessToken");
        const refreshToken = localStorage.getItem("refreshToken");

        if (!token && !refreshToken) {
            return navigate("/login"); // not logged in
        }

        const content = inputRef.current?.value;
        if (!content) return;

        const tempId = Date.now();
        const newComment = {
            id: tempId,
            content,
            likeCount: 0,
            parentId: null,
            questionId: id,
            createdAt: new Date().toISOString(),
            replies: [],
        };

        setComments((prev) => [newComment, ...prev]);
        inputRef.current.value = "";

        async function postComment(currentToken) {
            return axios.put(
                "http://localhost:8080/api/addparentcomment",
                { content, questionId: id },
                { headers: { Authorization: `Bearer ${currentToken}` } }
            );
        }

        try {
            const res = await postComment(token);

            setComments((prev) =>
                prev.map((c) => (c.id === tempId ? { ...c, id: res.data.reply.id } : c))
            );
        } catch (err) {
            // If token expired → refresh
            if (err.response?.status === 403 && refreshToken) {
                try {
                    const refreshRes = await axios.post(
                        "http://localhost:8080/auth/refresh",
                        { refreshToken }
                    );
                    const newAccessToken = refreshRes.data.accessToken;
                    localStorage.setItem("accessToken", newAccessToken);

                    // retry with new token
                    const retryRes = await postComment(newAccessToken);
                    setComments((prev) =>
                        prev.map((c) =>
                            c.id === tempId ? { ...c, id: retryRes.data.reply.id } : c
                        )
                    );
                    return;
                } catch (refreshErr) {
                    console.error("Refresh failed:", refreshErr);
                    navigate("/login");
                }
            }

            fetchComments(); // rollback
        }
    }

    if (loading) return <div>Loading comments…</div>;
    if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

    return (
        <div>
            <form onSubmit={addTopComment} style={{ marginBottom: 16 }}>
                <input ref={inputRef} placeholder="Add a new comment..." />
                <button type="submit">Submit</button>
            </form>

            {comments.map((comment) => (
                <CommentItem
                    key={comment.id}
                    comment={comment}
                    refreshComments={fetchComments}
                    setComments={setComments}
                />
            ))}
        </div>
    );
};

export default Topcomments;
