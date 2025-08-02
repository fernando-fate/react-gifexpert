import React from 'react'
import { useState } from 'react'
const AddCategory = ({ onNewCategory }) => {
  const [search, setsearch] = useState('')

  const onInputChange = (event) => {
    setsearch(event.target.value)
  }

  const onSubmit = (event) => {
    event.preventDefault()

    const { search } = Object.fromEntries(new FormData(event.target))
    if (search.trim().length <= 1) return
    // addCategory(search)
    onNewCategory(search.trim())
    setsearch('')
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <input
          name="search"
          type="text"
          value={search}
          onChange={onInputChange}
        />
        <button>Agregar</button>
      </form>
    </>
  )
}

export default AddCategory
