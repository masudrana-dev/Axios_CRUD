import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Create = () => {
    const [inputData, setInputData] = useState({
        name: " ",
        email: ' '
    })
    const navigate = useNavigate()
    const api = 'http://localhost:3030/users'
    const handleSubmit = (event) => {
        event.preventDefault()
        try {
            const res = axios.post(api, inputData)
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
                <div className='flex justify-center items-center gap-5'>
                    <label className=" inline-block text-gray-600 mb01" htmlFor="name">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Your Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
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

export default Create