import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Home = () => {
    const [data, setData] = useState([])
    const navigate = useNavigate()

    const api = 'http://localhost:3030/users'

    const getApi = async () => {
        try {
            const res = await axios.get(api)
            setData(res.data || [])
            console.log(res.data);
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        getApi()
    }, [])

    return (
        <div className="overflow-x-auto w-[100%] m-auto px-16">
            <div>
                <u>
                    <h1 className="font-semibold text-5xl">React CRUD Operation</h1>
                </u>
                <Link to='/create' > <button className="btn btn-success mt-5">Create +</button></Link>
            </div>
            <table className="table table-zebra w-4xl m-auto">
                <thead>
                    <tr>
                        <th>id</th>
                        <th>Name</th>
                        <th>Gmail</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((d, i) => (
                            <tr key={i}>
                                <td>{d.id}</td>
                                <td>{d.name}</td>
                                <td>{d.gmail}</td>
                                <td>
                                    <Link to={`/update/${d.id}`}>
                                        <button className="btn btn-warning">Update</button>
                                    </Link>
                                    <button className="btn btn-error ml-5"
                                        onClick={e => handleDelete(d.id)}>Delete</button>
                                    <Link to={`/read/${d.id}`}><button className="btn btn-info">Info</button></Link>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
    function handleDelete(id) {
        const confirmDelete = window.confirm('Are you sure you want to delete this record?')
        if (confirmDelete) {
            axios.delete(`http://localhost:3030/users/${id}`)
                .then(() => {
                    alert('Record deleted successfully ✅')
                    // remove deleted record from state (no reload needed)
                    setData(prevData => prevData.filter(user => user.id !== id))
                })
                .catch(err => {
                    console.error('Error deleting record:', err)
                    alert('Failed to delete record ❌')
                })
        }
    }

    // function handleDelete(id) {
    //     window.confirm('do you like to delete?')
    //     if (confirm) {
    //         axios.delete('http://localhost:3030/users/' + id)
    //             .then(res => {
    //                 alert('record delete');
    //                 navigate('/')
    //             })
    //     }
    // }
}

export default Home