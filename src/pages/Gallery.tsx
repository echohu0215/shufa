import { Link } from 'react-router-dom'
import { artworks, styles } from '../data/artworks'
import { useState } from 'react'
import './Gallery.css'

export default function Gallery() {
  const [selectedStyle, setSelectedStyle] = useState('全部')

  const filteredArtworks = selectedStyle === '全部' 
    ? artworks 
    : artworks.filter(work => work.style === selectedStyle)

  return (
    <div className="gallery">
      <div className="gallery-header">
        <h1>作品欣赏</h1>
        <p>览尽千年翰墨，品味书法之美</p>
      </div>

      <div className="style-filter">
        {styles.map(style => (
          <button
            key={style}
            className={`filter-btn ${selectedStyle === style ? 'active' : ''}`}
            onClick={() => setSelectedStyle(style)}
          >
            {style}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredArtworks.map(work => (
          <Link key={work.id} to={`/gallery/${work.id}`} className="gallery-card">
            <div className="card-preview">
              <span className="card-char">{work.char}</span>
            </div>
            <div className="card-content">
              <h3>{work.title}</h3>
              <p className="card-author">{work.author} · {work.dynasty}</p>
              <span className="card-style">{work.style}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
