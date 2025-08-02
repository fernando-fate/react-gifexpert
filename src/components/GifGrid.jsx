// import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

import GifItem from './GifItem'
import './gifGrid.css'
import useFetchGifs from '../hooks/useFetchGif'

//dry dont repeat yourself

const GifGrid = ({ category }) => {
  const { gifs, isLoading } = useFetchGifs({ category })

  return (
    <>
      <h3 style={{ textAlign: 'center' }}>{category}</h3>

      {isLoading && <p>Estamos trayendo tu informacion...</p>}

      <div className="card-grid">
        {gifs.map((image) => (
          <GifItem key={image.id} {...image} />
        ))}
      </div>
    </>
  )
}

GifGrid.prototype = {
  category: PropTypes.string,
}

export default GifGrid
