import React from 'react'
import { useMovieGenreListQuery, usePopularMoviesQuery } from '../../../../hooks/usePopularMovies'
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import "./Banner.style.css"

const Banner = () => {
  const {data, isLoading, isError} = usePopularMoviesQuery()
  const {data: genres} = useMovieGenreListQuery()

  console.log("data", data)
  if(isLoading){
    return(
      <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
    )    
  }
  if(isError){
    return(
      <Alert variant='danger'>{error.message}</Alert>
    )
  }

  const movie = data?.results?.[0];
  if (!movie) return null;

  const getGenreNames = (ids) =>
    ids.map(id => genres?.find(g => g.id === id)?.name)
       .filter(Boolean)
       .join(" | ");

  return (
    <div style={{
      backgroundImage:"url("+`https://media.themoviedb.org/t/p/w533_and_h300_bestv2${movie.backdrop_path}`+")",

    }} className='banner'>
        <div className='text-white banner-text-area'>
          <h1>{movie.title}</h1>
          <p>{getGenreNames(movie.genre_ids)}</p>
          <p>{movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}</p>
          <p>{movie.overview}</p>
        </div>
      </div>
  )
}

export default Banner