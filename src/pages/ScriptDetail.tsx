import { useParams, Link } from 'react-router-dom'
import './ScriptDetail.css'

interface ScriptInfo {
  id: string
  name: string
  char: string
  shortDesc: string
  fullDesc: string
  history: string[]
  features: string[]
  representativeWorks: { title: string; author: string; dynasty: string }[]
  development: string
}

const scripts: Record<string, ScriptInfo> = {
  'zhuan': {
    id: 'zhuan',
    name: '篆书',
    char: '篆',
    shortDesc: '古朴典雅，源远流长',
    fullDesc: '篆书是汉字最古老的书体之一，包括大篆和小篆。篆书笔画圆润流畅，结构严谨对称，体现了古人对天地秩序的理解。篆书分为大篆（先秦时期的金文、石鼓文等）和小篆（秦统一后规范的字体）。篆书的特点是笔画粗细均匀，转折处呈圆弧形，结构左右对称，讲究平衡之美。学习篆书不仅是学习一种书体，更是追溯中华文明源头的重要途径。',
    history: [
      '商周时期：甲骨文和金文是篆书的雏形，刻在龟甲和青铜器上',
      '春秋战国：各国文字各异，形成"言语异声、文字异形"的局面',
      '秦朝：秦始皇统一六国，李斯创制小篆，成为全国统一的标准字体',
      '汉代：小篆逐渐被隶书取代，但仍在碑刻、印章中使用',
      '唐宋：篆书主要用于碑额、印章和铭文，实用性减弱',
      '清代：篆书复兴，出现邓石如、吴让之、赵之谦等篆书大家',
      '现代：篆书成为书法艺术的重要门类，也是篆刻艺术的基础'
    ],
    features: [
      '笔画：粗细均匀，转折圆润，无明显粗细变化',
      '结构：左右对称，讲究平衡，端正稳重',
      '章法：行列整齐，疏密均匀，有规律性',
      '审美：古朴庄重，体现"藏头护尾"的中庸之道',
      '工具：多用长锋羊笔，讲究"中锋用笔"',
      '墨色：要求乌黑光亮，不宜过于枯淡'
    ],
    representativeWorks: [
      { title: '泰山刻石', author: '李斯', dynasty: '秦代' },
      { title: '峄山碑', author: '李斯', dynasty: '秦代' },
      { title: '石鼓文', author: '佚名', dynasty: '战国' },
      { title: '毛公鼎', author: '佚名', dynasty: '西周' }
    ],
    development: '篆书的演变贯穿中华文明数千年，从甲骨文到金文，从大篆到小篆，每一次演变都承载着历史的印记。篆书不仅是文字，更是一种文化符号，承载着中华民族对秩序、和谐与美的追求。'
  },
  'li': {
    id: 'li',
    name: '隶书',
    char: '隶',
    shortDesc: '蚕头燕尾，波磔分明',
    fullDesc: '隶书是由篆书演变而来的书体，始于秦代，盛行于汉代。隶书打破了篆书的圆转线条，形成了方折的笔画，字形由纵长变为横扁，呈现出"蚕头燕尾"的独特风格。隶书是汉字发展史上的重要转折点，承上启下，连接篆书与楷书。隶书的审美特点是雄浑大气、质朴厚重，体现了汉代强盛国势下的审美追求。',
    history: [
      '秦代：隶书由程邈在狱中改革篆书而成，用于公文书写',
      '西汉：隶书逐渐成熟，碑刻增多，风格多样',
      '东汉：隶书达到鼎盛，碑刻林立，精品辈出',
      '魏晋：楷书兴起，隶书逐渐退出日常书写',
      '唐宋：隶书主要用于碑刻，风格趋于规范化',
      '清代：隶书复兴，出现郑板桥、金农等隶书大家',
      '现代：隶书仍是书法学习的重要书体，影响广泛'
    ],
    features: [
      '笔画：横画两端呈"蚕头燕尾"状，波磔分明',
      '结构：字形横扁，左右舒展，重心平稳',
      '章法：行列整齐，疏密有致，气势磅礴',
      '审美：雄浑大气，质朴厚重，质而不野',
      '用笔：中锋为主，方圆兼备，提按分明',
      '风格：有"八分"之说，讲究左右开张'
    ],
    representativeWorks: [
      { title: '曹全碑', author: '佚名', dynasty: '东汉' },
      { title: '张迁碑', author: '佚名', dynasty: '东汉' },
      { title: '乙瑛碑', author: '佚名', dynasty: '东汉' },
      { title: '礼器碑', author: '佚名', dynasty: '东汉' }
    ],
    development: '隶书的演变体现了汉字由繁到简的发展规律。从篆书的圆转到隶书的方折，从纵长到横扁，隶书完成了汉字形态的重大转变。这一转变不仅提高了书写效率，也开创了汉字书法艺术的新境界。'
  },
  'kai': {
    id: 'kai',
    name: '楷书',
    char: '楷',
    shortDesc: '端庄规范，法度严谨',
    fullDesc: '楷书，又称"正书"或"真书"，是汉字书体中最为规范工整的一种。楷书始于汉末，盛行于魏晋南北朝，至唐代达到顶峰。楷书笔画规整，结构严谨，章法分明，是学习书法的基础，也是印刷体的源头。楷书讲究"永字八法"，每一个笔画都有严格的规范，体现了中华文化中对规范与秩序的追求。',
    history: [
      '东汉末年：楷书萌芽，由隶书演变而来',
      '三国两晋：楷书逐渐成熟，出现钟繇、王羲之等楷书大家',
      '南北朝：楷书碑刻众多，风格多样',
      '唐代：楷书达到巅峰，欧、颜、柳、赵四大家并称',
      '宋代：楷书式微，行书兴起',
      '元代：赵孟頫复古，楷书复兴',
      '明清：楷书流派众多，成为科举考试的标准字体',
      '现代：楷书仍是书法基础，也是汉字印刷的标准'
    ],
    features: [
      '笔画：横平竖直，棱角分明，讲究"永字八法"',
      '结构：端正稳重，比例匀称，重心平稳',
      '章法：行列整齐，疏密均匀，法度森严',
      '审美：端庄秀丽，规范严谨，气质典雅',
      '用笔：中锋为主，提按分明，起收有度',
      '风格：四大家各有特色——欧险、颜肥、柳瘦、赵秀'
    ],
    representativeWorks: [
      { title: '九成宫醴泉铭', author: '欧阳询', dynasty: '唐代' },
      { title: '颜勤礼碑', author: '颜真卿', dynasty: '唐代' },
      { title: '玄秘塔碑', author: '柳公权', dynasty: '唐代' },
      { title: '胆巴碑', author: '赵孟頫', dynasty: '元代' }
    ],
    development: '楷书是汉字发展的成熟形态，它将篆书的圆转变为方折，将隶书的波磔收敛为规整，形成了高度规范化的汉字形态。楷书的出现使汉字的书写变得更加便捷，同时也为印刷术的发展奠定了基础。'
  },
  'xing': {
    id: 'xing',
    name: '行书',
    char: '行',
    shortDesc: '流畅自然，潇洒飘逸',
    fullDesc: '行书是介于楷书和草书之间的书体，兼具楷书的规范和草书的流畅。行书书写便捷又不失可读性，是日常书写和书法创作中最常用的书体。行书分为"行楷"（近楷）和"行草"（近草）两种。行书的审美特点是流畅自然、挥洒自如，体现了书法家的个性与情感。王羲之的《兰亭序》被誉为"天下第一行书"，代表了行书的最高境界。',
    history: [
      '东汉末年：行书萌芽，与楷书同步发展',
      '魏晋：行书成熟，王羲之、王献之父子达到顶峰',
      '唐代：行书繁荣，颜真卿、苏轼等大家辈出',
      '宋代：行书达到新高峰，"宋四家"各具特色',
      '元代：赵孟頫倡导复古，行书延续',
      '明代：文徵明、董其昌等行书大家',
      '清代：碑学兴起，行书仍有发展',
      '现代：行书是最受欢迎的书法书体之一'
    ],
    features: [
      '笔画：流畅连贯，点画呼应，气韵贯通',
      '结构：变化丰富，疏密有致，生动活泼',
      '章法：跌宕起伏，错落有致，浑然天成',
      '审美：流畅自然，潇洒飘逸，韵味悠长',
      '用笔：中锋侧锋并用，提按顿挫分明',
      '风格：有行楷、行草之分，各有韵味'
    ],
    representativeWorks: [
      { title: '兰亭序', author: '王羲之', dynasty: '东晋' },
      { title: '祭侄文稿', author: '颜真卿', dynasty: '唐代' },
      { title: '寒食帖', author: '苏轼', dynasty: '北宋' },
      { title: '蜀素帖', author: '米芾', dynasty: '北宋' }
    ],
    development: '行书是汉字书法中最具实用性和艺术性的书体。它既保持了汉字的可读性，又充分展现了书法家的个性与情感。行书的"行"有行走之意，象征着书法艺术的生生不息。'
  },
  'cao': {
    id: 'cao',
    name: '草书',
    char: '草',
    shortDesc: '龙飞凤舞，意境深远',
    fullDesc: '草书是汉字书法中最具艺术性和表现力的书体。草书分为章草、今草和狂草三种。草书打破了汉字的常规结构，笔画连绵起伏，形式自由奔放，是书法家表达情感、展现个性的最佳方式。草书的审美特点是"神采为上，形质次之"，追求的是意境与气韵的表达。怀素、张旭的狂草被誉为"天下第一草书"，代表了草书的最高境界。',
    history: [
      '汉代：草书萌芽，出现"章草"',
      '魏晋：今草成熟，张芝被誉为"草圣"',
      '唐代：狂草兴起，怀素、张旭并称"颠张醉素"',
      '宋代：草书式微，黄庭坚等有发展',
      '元代：草书延续，祝允明等有创新',
      '明代：草书复兴，徐渭、傅山等大家',
      '清代：碑学兴起，草书仍有发展',
      '现代：草书成为书法艺术的重要门类'
    ],
    features: [
      '笔画：连绵起伏，奔放流畅，一气呵成',
      '结构：打破常规，简约凝练，意到笔随',
      '章法：跌宕起伏，疏密对比强烈',
      '审美：神采为上，追求"写意"境界',
      '用笔：中锋为主，圆转连绵，节奏分明',
      '风格：章草古朴、今草流畅、狂草奔放'
    ],
    representativeWorks: [
      { title: '自叙帖', author: '怀素', dynasty: '唐代' },
      { title: '古诗四帖', author: '张旭', dynasty: '唐代' },
      { title: '诸上座帖', author: '黄庭坚', dynasty: '北宋' },
      { title: '书谱', author: '孙过庭', dynasty: '唐代' }
    ],
    development: '草书是汉字书法中最具表现力的艺术形式。它打破了汉字的实用功能束缚，将书法升华为纯粹的艺术表达。草书的"草"有草率之意，但不是潦草，而是经过高度提炼的简洁与概括。草书追求的是"得意忘形"的境界。'
  }
}

export default function ScriptDetail() {
  const { id } = useParams<{ id: string }>()
  const script = id ? scripts[id] : null

  if (!script) {
    return (
      <div className="script-detail not-found">
        <h1>未找到书体</h1>
        <Link to="/" className="back-link">返回首页</Link>
      </div>
    )
  }

  return (
    <div className="script-detail">
      <Link to="/" className="back-link">← 返回首页</Link>

      <div className="script-detail-container">
        <div className="script-header">
          <div className="script-char-display">{script.char}</div>
          <div className="script-title-group">
            <h1>{script.name}</h1>
            <p className="script-short-desc">{script.shortDesc}</p>
          </div>
        </div>

        <div className="script-full-desc">
          <p>{script.fullDesc}</p>
        </div>

        <div className="script-sections">
          <section className="script-section">
            <h2>历史演变</h2>
            <div className="timeline">
              {script.history.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">{item}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="script-section">
            <h2>艺术特点</h2>
            <div className="features-grid">
              {script.features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <span className="feature-icon">◆</span>
                  <p>{feature}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="script-section">
            <h2>代表作品</h2>
            <div className="works-list">
              {script.representativeWorks.map((work, index) => (
                <div key={index} className="work-item">
                  <span className="work-title">{work.title}</span>
                  <span className="work-author">—— {work.author} · {work.dynasty}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="script-section">
            <h2>发展脉络</h2>
            <div className="development-content">
              <p>{script.development}</p>
            </div>
          </section>
        </div>

        <div className="script-navigation">
          <h3>探索其他书体</h3>
          <div className="script-nav-links">
            {Object.values(scripts).filter(s => s.id !== id).map(s => (
              <Link key={s.id} to={`/script/${s.id}`} className="script-nav-link">
                <span className="nav-char">{s.char}</span>
                <span className="nav-name">{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
