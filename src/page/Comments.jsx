import { useEffect, useState } from "react"

function Contact() {
    let [data, setData] = useState([0]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/comments')
            .then(response => response.json())
            .then(json => setData(json))
    }, [])
    return (
        <>
            <table border={2} width={"100%"}>
                <tr>
                    <td>PostID</td>
                    <td>ID</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>Body</td>
                </tr>
                {
                    data.map((item, key) => {
                        return (
                            <tr key={key}>
                                <td>{item.postId}</td>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.body}</td>
                            </tr>
                        )
                    })
                }

            </table>
        </>
    )
}
export default Contact