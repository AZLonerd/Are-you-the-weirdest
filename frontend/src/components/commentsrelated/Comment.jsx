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
                { content: replyText, parentId, questionId: id, userId: localStorage.getItem("userId") },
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
                    const refreshRes = await axios.post("http://localhost:8080/auth/refresh", { refreshToken });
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

    return (
        <div className={`ml-${comment.parentId ? "5" : "0"} mt-4`}>
            <div className="p-4 bg-white shadow rounded-lg border border-gray-200">
                <p className="text-gray-800 font-semibold">{comment.content}</p>
                <p className="text-gray-500 text-sm mt-1">
                    Likes: {comment.likeCount} · {new Date(comment.createdAt).toLocaleString()}
                </p>

                <div className="mt-2 flex space-x-2">
                    <button
                        onClick={() => setShowReplyBox((prev) => !prev)}
                        className="text-blue-500 hover:underline text-sm"
                    >
                        {showReplyBox ? "Cancel" : "Reply"}
                    </button>
                </div>

                {showReplyBox && (
                    <form onSubmit={(e) => addReplyToBackend(e, comment.id)} className="mt-2 flex flex-col space-y-2">
                        <input
                            ref={replyRef}
                            placeholder="Enter reply here"
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
                        >
                            Submit Reply
                        </button>
                    </form>
                )}
            </div>

            {comment?.replies?.length > 0 && (
                <div className="mt-2 ml-5 border-l border-gray-300 pl-4">
                    {comment.replies.map((reply) => (
                        <CommentItem
                            key={reply.id}
                            comment={reply}
                            refreshComments={refreshComments}
                            setComments={setComments}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CommentItem;


