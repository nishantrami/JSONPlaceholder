import { useEffect, useState } from "react"

function Photo() {
    let [data, setData] = useState([0]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/photos')
            .then((response) => response.json())
            .then((json) => setData(json))
    }, [])
    return (
        <>
            <table border={2} width={"100%"}>
                <tr>
                    <td>AlbumId</td>
                    <td>Id</td>
                    <td>Title</td>
                    <td>Url</td>
                    <td>ThumbnailUrl</td>
                </tr>
                {
                    data.map((item, key) => {
                        return (
                            <tr key={key}>
                                <td>{item.albumId}</td>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                                <td>{item.url}</td>
                                <td>{item.thumbnailUrl}</td>
                            </tr>
                        )
                    })
                }
            </table>
        </>
    )
}

export default Photo