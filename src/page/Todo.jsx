import { useEffect, useState } from "react";

function About() {
    let [data, setData] = useState([0]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then((response) => response.json())
            .then((json) => setData(json))
    }, [])
    return (
        <>
            <table border={2} width={"100%"}>
                <tr>
                    <td>userId</td>
                    <td>id</td>
                    <td>title</td>
                    <td>completed</td>
                </tr>
                {
                    data.map((item, key) => {
                        return (
                            <tr key={key}>
                                <td>{item.userId}</td>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                                <td>{item.completed ? "Yes" : "No"}</td>
                            </tr>
                        )
                    })
                }
            </table>

        </>
    )
}

export default About