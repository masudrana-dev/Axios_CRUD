import img from '../assets/avengers.jpg'

const Card = ({ movieData }) => {
    const { Title, Year, Poster } = movieData
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={Poster}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{Title}</h2>
                <p>{Year}</p>
                <div className="card-actions">
                    <button className="btn btn-primary">Buy Ticket</button>
                </div>
            </div>
        </div>
    )
}

export default Card