import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from '../Component/Card'

const Movies = () => {
    const [data, setData] = useState([])

    const API = 'https://www.omdbapi.com/?s=avengers&apikey=7cf56552'

    // const API = 'http://www.omdbapi.com/?i=tt3896198&apikey=7cf56552'

    const getFetchApi = async () => {
        try {
            const res = await axios.get(API);
            setData(res.data.Search || [])
            console.log(res.data.Search);
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getFetchApi()
    }, [])

    return (
        <div className='grid grid-cols-3'>
            {
                data.map((movie) => (
                    <Card key={movie.imdbID} movieData={movie} />
                ))

            }


        </div>
    )
}

export default Movies