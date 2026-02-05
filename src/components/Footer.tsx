import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>墨韵书法</h3>
          <p>传承千年文化，品味翰墨之美</p>
        </div>
        <div className="footer-section">
          <h4>快速链接</h4>
          <ul className="footer-links">
            <li><a href="/">首页</a></li>
            <li><a href="/gallery">作品欣赏</a></li>
            <li><a href="/masters">书法名家</a></li>
            <li><a href="/practice">书法练习</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>关于</h4>
          <p>本项目致力于传承和弘扬中国书法文化，让更多人了解和欣赏这门古老的艺术。</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 墨韵书法. 保留所有权利.</p>
      </div>
    </footer>
  )
}
