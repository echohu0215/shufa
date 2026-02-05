import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  const featuredWorks = [
    { id: 1, title: '兰亭序', author: '王羲之', style: '行书' },
    { id: 2, title: '祭侄文稿', author: '颜真卿', style: '行书' },
    { id: 3, title: '寒食帖', author: '苏轼', style: '行书' },
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>墨韵书法</h1>
          <p className="hero-subtitle">传承千年文化，品味翰墨之美</p>
          <p className="hero-description">
            书法是中华民族独特的艺术瑰宝，承载着深厚的文化底蕴。
            在这里，您可以欣赏历代名家的传世之作，了解书法的博大精深。
          </p>
          <div className="hero-buttons">
            <Link to="/gallery" className="btn btn-primary">欣赏作品</Link>
            <Link to="/practice" className="btn btn-secondary">开始练习</Link>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="brush-stroke">書</div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <h2>书法五体</h2>
        <div className="script-types">
          <Link to="/script/zhuan" className="script-card">
            <div className="script-char">篆</div>
            <h3>篆书</h3>
            <p>古朴典雅，源远流长</p>
          </Link>
          <Link to="/script/li" className="script-card">
            <div className="script-char">隶</div>
            <h3>隶书</h3>
            <p>蚕头燕尾，波磔分明</p>
          </Link>
          <Link to="/script/kai" className="script-card">
            <div className="script-char">楷</div>
            <h3>楷书</h3>
            <p>端庄规范，法度严谨</p>
          </Link>
          <Link to="/script/xing" className="script-card">
            <div className="script-char">行</div>
            <h3>行书</h3>
            <p>流畅自然，潇洒飘逸</p>
          </Link>
          <Link to="/script/cao" className="script-card">
            <div className="script-char">草</div>
            <h3>草书</h3>
            <p>龙飞凤舞，意境深远</p>
          </Link>
        </div>
      </section>

      {/* Featured Works */}
      <section className="featured-section">
        <h2>传世名作</h2>
        <div className="featured-works">
          {featuredWorks.map((work) => (
            <Link key={work.id} className="work-card" to={`/gallery/${work.id}`}>
              <div className="work-preview">
                <span className="work-char">{work.title[0]}</span>
              </div>
              <div className="work-info">
                <h3>{work.title}</h3>
                <p className="work-author">{work.author}</p>
                <span className="work-style">{work.style}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link to="/gallery" className="view-more">查看更多作品 →</Link>
      </section>

      {/* Quote Section */}
      <section className="quote-section">
        <blockquote>
          <p>"书者，如也。如其学，如其才，如其志，总之曰如其人而已。"</p>
          <footer>— 刘熙载《艺概》</footer>
        </blockquote>
      </section>
    </div>
  )
}
