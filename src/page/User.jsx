import { useEffect, useState } from "react"

function User() {
    let [data, setData] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(json => setData(json))
    }, [])
    return (
        <>
            <table border={2} width={"100%"}>
                <tr>
                    <td>ID</td>
                    <td>NAME</td>
                    <td>USERNAME</td>
                    <td>EMAIL</td>
                    <td>Address</td>
                    <td>PHONE</td>
                    <td>WEBSITE</td>
                </tr>
                {
                    data.map((item, key) => {
                        return (
                            <tr key={key}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.username}</td>
                                <td>{item.email}</td>
                                <td>{item.address.street},
                                    {item.address.suite},
                                    {item.address.city},
                                    {item.address.zipcode},
                                    {item.address.geo.lat},
                                    {item.address.geo.lng}</td>
                                <td>{item.phone}</td>
                                <td>{item.website}</td>
                            </tr>
                        )
                    })
                }
            </table>
        </>
    )
}

export default User