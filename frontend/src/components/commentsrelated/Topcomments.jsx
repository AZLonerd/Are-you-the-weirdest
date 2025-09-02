import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CommentItem from "./Comment";

import { getValidAccessToken } from "../../utils/tokenUtils";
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
                { content, questionId: id, userId: localStorage.getItem("userId") },
                { headers: { Authorization: `Bearer ${currentToken}` } }
            );
        }

        try {
            const res = await postComment(token);
            setComments((prev) =>
                prev.map((c) => (c.id === tempId ? { ...c, id: res.data.reply.id } : c))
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

    if (loading)
        return <div className="text-center text-gray-500 py-4">Loading comments…</div>;
    if (error)
        return (
            <div className="text-center text-red-500 py-4 font-medium">
                Error: {error}
            </div>
        );

    return (
        <div className="max-w-2xl mx-auto mt-6 p-4 bg-white rounded-xl shadow-md border border-gray-200">
            {getValidAccessToken() ?
                <form onSubmit={addTopComment} className="flex gap-2 mb-6">
                    <input
                        ref={inputRef}
                        placeholder="Add a new comment..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Submit
                    </button>
                </form>
                : <div className="mb-6 text-center text-gray-500">
                    <button
                        onClick={() => navigate("/login")}
                        className="text-blue-500 hover:underline"
                    >
                        Login to add a comment
                    </button>
                </div>
            }

            <div className="space-y-4">
                {comments.map((comment) => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        refreshComments={fetchComments}
                        setComments={setComments}
                    />
                ))}
            </div>
        </div>
    );
};

export default Topcomments;
