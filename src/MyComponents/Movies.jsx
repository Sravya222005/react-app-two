
import React, { Component } from 'react'
import './movies.css'
function Movies(movie) {

    return (
      <div>
        <div className='card'>
          <h1 className="number">{movie.number}</h1>
          <img src={movie.url}alt="Bahubali"/>
          <h2>Movie:{movie.name}</h2>
          <h4>Rating:{movie.rating}⭐</h4>
        </div>
      </div>
    )
  }
export {Movies};