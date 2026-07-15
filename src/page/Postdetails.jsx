import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Postdetails() {
    const { id } = useParams();
    const [post, setPost] = useState([0]);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((response) => response.json())
            .then((json) => setPost(json));
    }, [id]);

    if (!post) {
        return (
            <div style={{ padding: "20px" }}>
                <h3>Loading Post Details...</h3>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Post Details</h2>
            <table border={2} width={"50%"}>
                <tbody>
                    <tr>
                        <td><strong>User ID</strong></td>
                        <td>{post.userId}</td>
                    </tr>
                    <tr>
                        <td><strong>Post ID</strong></td>
                        <td>{post.id}</td>
                    </tr>
                    <tr>
                        <td><strong>Title</strong></td>
                        <td>{post.title}</td>
                    </tr>
                    <tr>
                        <td><strong>Body</strong></td>
                        <td>{post.body}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Postdetails;
