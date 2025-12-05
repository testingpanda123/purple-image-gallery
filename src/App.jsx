import { useMemo, useState } from 'react'
import './App.css'
import catalog from '../images/catalog.json'

function App() {
  const [colorFilter, setColorFilter] = useState('All')
  const [sizeFilter, setSizeFilter] = useState('All')
  const [searchText, setSearchText] = useState('')

  const colors = useMemo(() => {
    const values = Array.from(new Set(catalog.map((item) => item.color)))
    return ['All', ...values]
  }, [])

  const sizes = useMemo(() => {
    const values = Array.from(new Set(catalog.map((item) => item.size)))
    return ['All', ...values]
  }, [])

  const filteredImages = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase()

    return catalog.filter((item) => {
      const matchesColor = colorFilter === 'All' || item.color === colorFilter
      const matchesSize = sizeFilter === 'All' || item.size === sizeFilter
      const matchesSearch =
        !normalizedSearch || item.title.toLowerCase().includes(normalizedSearch)

      return matchesColor && matchesSize && matchesSearch
    })
  }, [colorFilter, sizeFilter, searchText])

  const getImageSrc = (title) => {
    return new URL(`../images/${title}`, import.meta.url).href
  }

  const getAltText = (item) => {
    return `${item.color} image (${item.size}) - ${item.title}`
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Image Library</h1>
        <p className="app-subtitle">Browse images by color tag and size.</p>
      </header>

      <section className="filters">
        <div className="filter-group">
          <label htmlFor="searchText">Search by filename</label>
          <input
            id="searchText"
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="e.g. bug, dog, wallet"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="colorFilter">Color tag</label>
          <select
            id="colorFilter"
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
          >
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sizeFilter">Size</label>
          <select
            id="sizeFilter"
            value={sizeFilter}
            onChange={(e) => setSizeFilter(e.target.value)}
          >
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid" aria-label="Image results">
        {filteredImages.map((item) => (
          <article key={item.title} className="card">
            <div className="image-wrapper">
              <img
                src={getImageSrc(item.title)}
                alt={getAltText(item)}
                loading="lazy"
              />
            </div>
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              <div className="card-tags">
                <span className="tag">Color: {item.color}</span>
                <span className="tag">Size: {item.size}</span>
              </div>
            </div>
          </article>
        ))}

        {filteredImages.length === 0 && (
          <p className="empty-state">No images match the selected filters.</p>
        )}
      </section>
    </div>
  )
}

export default App
