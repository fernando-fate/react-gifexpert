import { useState } from 'react'
// import AddCategory from './components/AddCategory'
// import GifGrid from './components/GifGrid'
import { GifGrid, AddCategory } from './components'

const GifExpertApp = () => {
  const [categories, setCategories] = useState([])

  const addCategory = (newCategory) => {
    // console.log(newCategory)
    // if (search.trim().length <= 1) return

    setCategories([...categories, newCategory])
    //setCategories(cat => [...cats, 'valorant'])
  }

  return (
    <>
      <h1>GifExpertApp</h1>

      <AddCategory
        //addCategory={addCategory}
        onNewCategory={(value) => addCategory(value)}
      />

      {
        <ol>
          {categories.map((category) => (
            <GifGrid key={category} category={category} />
          ))}
        </ol>
      }
    </>
  )
}

export default GifExpertApp
