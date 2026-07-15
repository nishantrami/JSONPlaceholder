import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
    let [data, setdata] = useState([0]);


    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/')
            .then((response) => response.json())
            .then((json) => setdata(json))
    }, [])

    return (
        <div>

            <table border={4} width={"100%"}>
                <tr>
                    <td>userId</td>
                    <td>ID</td>
                    <td>Title</td>
                    <td>Body</td>
                    <td>Post Details</td>
                    <td>Commenys Details</td>
                </tr>

                {
                    data.map((e) => {
                        return (
                            <tr key={e.id} >
                                <td>{e.userId}</td>
                                <td>{e.id}</td>
                                <td>{e.title}</td>
                                <td>{e.body}</td>
                                <td><Link to={`/posts/${e.id}`}>Posts Details</Link></td>
                                <td><Link to={`/comments/${e.id}`}>Comments Details</Link></td>
                            </tr>
                        )
                    })
                }
            </table>
        </div>
    );
}

export default Home