import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Read = () => {
    const [Data, setData] = useState()
    const { id } = useParams()
    useEffect(() => {
        axios.get('http://localhost:3030/users/' + id)
            .then(res => setData(res.data))
            .catch(err => console.log(err)
            )
    }, [])
    return (
        <div>
            {
                Data.map(d => (
                    <div>
                        <p>d.id</p>
                        <p>d.name</p>
                        <p>d.email</p>
                    </div>
                ))
            }
            <Link to=' /'><button>Back</button></Link>
        </div>
    )
}

export default Read