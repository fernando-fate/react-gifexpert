const GifItem = ({ id, title, url }) => {
  return (
    <>
      <div
        className="card"
        key={id}
        style={{ listStyle: 'none', textAlign: 'center' }}
      >
        <p>{title}</p>
        <img src={url} alt={title} />
      </div>
    </>
  )
}

export default GifItem
