import { useEffect, useState } from "react";
import SubChild from "./SubChild";
import axios from 'axios';

function Home(props) {
    let [data, setdata] = useState([]);
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/todos')
            .then(function (response) {
                setdata(response.data)
            })
            .catch(function (error) {
                console.log(error);
            })
            .finally(function () {
                console.log("Final calling")
            });
    }, [])
    return (
        <div>
            <SubChild fruits={props.data} />
            <table border="2" width={"100%"}>
                <tr>
                    <td>ID</td>
                    <td>Title</td>
                    <td>userId</td>
                </tr>

                {
                    data.map((item, key) => {
                        return (
                            <tr key={key}>
                                <td>{item.id}</td>
                                <td>{item.title}</td>
                                <td>{item.userId}</td>
                            </tr>
                        )
                    })
                }
            </table>
        </div>
    );
}
export default Home;