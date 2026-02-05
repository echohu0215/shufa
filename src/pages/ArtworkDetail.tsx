import { useParams, Link } from 'react-router-dom'
import { artworks } from '../data/artworks'
import './ArtworkDetail.css'

export default function ArtworkDetail() {
  const { id } = useParams<{ id: string }>()
  const work = artworks.find(w => w.id === Number(id))

  if (!work) {
    return (
      <div className="artwork-detail not-found">
        <h1>未找到作品</h1>
        <Link to="/gallery" className="back-link">返回作品欣赏</Link>
      </div>
    )
  }

  return (
    <div className="artwork-detail">
      <Link to="/gallery" className="back-link">← 返回作品欣赏</Link>

      <div className="detail-container">
        <div className="detail-left">
          <div className="detail-preview">
            <span className="detail-char">{work.char}</span>
          </div>
          <div className="detail-image">
            <img src={work.image} alt={work.title} />
            {/* {work.image ? (<img src={work.image} alt={work.title} />) : (
              <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#faf8f5"/>
                <text font-family="'STKaiti', 'KaiTi', serif" font-size="24" fill="#1a1a1a">{work.fullText}</text>
                <text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#666">峄山碑 - 李斯</text>
              </svg>
            )} */}
          </div>
        </div>

        <div className="detail-info">
          <div className="detail-header">
            <h1>{work.title}</h1>
            <span className="detail-style">{work.style}</span>
          </div>

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">作者</span>
              <span className="meta-value">{work.author}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">朝代</span>
              <span className="meta-value">{work.dynasty}</span>
            </div>
          </div>

          <div className="detail-section">
            <h2>简介</h2>
            <p className="detail-description">{work.description}</p>
          </div>

          <div className="detail-section">
            <h2>详细描述</h2>
            <p className="detail-full-description">{work.fullDescription}</p>
          </div>

          <div className="detail-section">
            <h2>艺术特色</h2>
            <ul className="detail-features">
              {work.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          {work.fullText && (
            <div className="detail-section">
              <h2>全文</h2>
              <div className="detail-fulltext">{work.fullText}</div>
            </div>
          )}

          {work.translation && (
            <div className="detail-section">
              <h2>译文</h2>
              <div className="detail-translation">{work.translation}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
