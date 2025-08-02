import { useState, useEffect } from 'react'
import { getGifs } from '../helpers/getGif'

export default function useFetchGifs({ category }) {
  //realizar la peticion http
  const [gifs, setGifs] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getGifs({ category }).then((gifs) => {
      setGifs(gifs)
      setIsLoading(false)
    })
  }, [])

  return {
    gifs,
    isLoading,
  }
}
