import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Update = () => {
    const [inputData, setInputData] = useState({
        // ID: " ",
        name: " ",
        email: ' '
    })
    const { id } = useParams()
    const navigate = useNavigate()

    // const api = 'http://localhost:3030/users/'

    useEffect(() => {
        axios.get('http://localhost:3030/users/' + id)
            .then(res => setInputData(res.data))
            .catch(err => console.log(err))
    }, [])

    // useEffect(() => {
    //     try {
    //         const res = axios.get('http://localhost:3030/users/' + id)
    //         setInputData(res.data)
    //         console.log(res);

    //     } catch (err) {
    //         console.log(err);

    //     }
    // }, [])
    const handleSubmit = (event) => {
        event.preventDefault()
        try {
            const res = axios.put('http://localhost:3030/users/' + id, inputData)
            console.log(res);
            alert("data posted succesfully")
            navigate('/')
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-6 text-gray-700"> Form</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
                {/* <div className='flex justify-center items-center gap-5'>
                    <label className=" inline-block text-gray-600 mb01" htmlFor="name">
                        ID
                    </label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Your Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={inputData.ID}
                    />
                </div> */}
                <div className='flex justify-center items-center gap-5'>
                    <label className=" inline-block text-gray-600 mb01" htmlFor="name">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Your Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={inputData.name}
                        onChange={e => setInputData({ ...inputData, name: e.target.value })}
                    />
                </div>

                <div className='flex justify-center items-center gap-5'>
                    <label className="block text-gray-600 mb-1" htmlFor="email">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={e => setInputData({ ...inputData, email: e.target.value })}
                        value={inputData.email}
                    />

                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
                >
                    Submit
                </button>
            </form>
        </div>
    )
}

export default Update



// import axios from 'axios'
// import { useEffect, useState } from 'react'
// import { Link, useNavigate, useParams } from 'react-router-dom'

// const Update = () => {

//     const [values, setValues] = useState({
//         name: " ",
//         email: " ",
//         phone: " "
//     })
//     const navigate = useNavigate()
//     const { id } = useParams()

//     useEffect(() => {
//         axios.get('http://localhost:3030/users/' + id)
//             .then(res => setValues(res.data))
//             .catch(err => console.log(err)
//             )
//     }, [])

//     // this is for update function
//     const handleUpdate = (event) => {
//         event.preventDefault()
//         axios.put('http://localhost:3030/users/' + id, values)
//             .then(res => {
//                 console.log(res.data);
//                 setValues(res.data)
//                 navigate('/')

//             }).catch(err => console.log(err))
//     }
//     return (
//         <div>
//             <div className='w-[500px] h-[400px] m-auto bg-cyan-600 p-5 mt-20'>
//                 <h1 className="text-white font-bold text-center text-[25px]">Update User</h1>
//                 <form action="" onSubmit={handleUpdate} >
//                     <p className="py-2">Name</p>
//                     <input type="text" placeholder='enter your name' className="w-full p-2"
//                         value={values.name}
//                         onChange={e => setValues({ ...values, name: e.target.value })}
//                     />
//                     <p className="py-2">Email</p>
//                     <input type="email" placeholder='enter your email' className="w-full p-2"
//                         value={values.email}
//                         onChange={e => setValues({ ...values, email: e.target.value })}
//                     />
//                     <p className="py-2">Phone</p>
//                     <input type="text" placeholder='enter your phone' className="w-full p-2"
//                         value={values.phone}
//                         onChange={e => setValues({ ...values, phone: e.target.value })}
//                     />
//                     <button type="submit " className="btn btn-success mt-5 mr-2 text-white"> Update</button>
//                     <Link to='/' className='btn btn-neutral'>Back</Link>
//                 </form>

//             </div>
//         </div>
//     )
// }

// export default Update
