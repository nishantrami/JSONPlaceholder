import { useEffect, useState } from "react"

function Album() {
    let [data, setData] = useState([0]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/albums')
            .then(response => response.json())
            .then(json => setData(json))
    }, [])
    return (
        <>

            <table border={2} width={"100%"}>
                <tr>
                    <td>UserID</td>
                    <td>ID</td>
                    <td>Titel</td>
                </tr>

                {
                    data.map((item, key) => {
                        return (
                            <tr>
                                <td>{item.userId}</td>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                            </tr>
                        )
                    })
                }
            </table>
        </>
    )
}

export default Album