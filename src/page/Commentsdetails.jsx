import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Commentsdetails.css";

function Commentsdetails() {
    const { id } = useParams();
    const [comment, setComment] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/comments/${id}`)
            .then((response) => response.json())
            .then((json) => setComment(json));
    }, [id]);

    if (!comment) {
        return (
            <div style={{ padding: "20px" }}>
                <h3>Loading Comment Details...</h3>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Comment Details</h2>
            <table border={2} width={"50%"}>
                <tbody>
                    <tr>
                        <td><strong>Post ID</strong></td>
                        <td>{comment.postId}</td>
                    </tr>
                    <tr>
                        <td><strong>Comment ID</strong></td>
                        <td>{comment.id}</td>
                    </tr>
                    <tr>
                        <td><strong>Name</strong></td>
                        <td>{comment.name}</td>
                    </tr>
                    <tr>
                        <td><strong>Email</strong></td>
                        <td>{comment.email}</td>
                    </tr>
                    <tr>
                        <td><strong>Body</strong></td>
                        <td>{comment.body}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Commentsdetails;
