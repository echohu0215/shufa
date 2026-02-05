import { useState } from 'react'
import './Basics.css'

interface Tool {
  id: number
  name: string
  description: string
  details: string[]
}

interface Technique {
  id: number
  name: string
  description: string
  examples: string[]
}

interface Knowledge {
  id: number
  title: string
  content: string
}

const tools: Tool[] = [
  {
    id: 1,
    name: '文房四宝',
    description: '中国书法的传统工具材料',
    details: [
      '笔：毛笔，主要用羊毫、狼毫、兼毫等材料制作',
      '墨：墨块或墨汁，要求墨色纯正、光泽持久',
      '纸：宣纸，具有吸水性强、渗透性好的特点',
      '砚：砚台，用于研墨，以端砚、歙砚最为著名'
    ]
  },
  {
    id: 2,
    name: '毛笔分类',
    description: '按材料和用途分类',
    details: [
      '按材料：羊毫（软）、狼毫（硬）、兼毫（中硬）',
      '按大小：大楷、中楷、小楷',
      '按用途：写意笔、工笔笔、篆书笔等'
    ]
  },
  {
    id: 3,
    name: '宣纸种类',
    description: '根据吸水性和纹理分类',
    details: [
      '生宣：吸水性强，适合写意、行草',
      '熟宣：经过胶矾处理，不吸水，适合楷书、工笔',
      '半生熟：介于两者之间，适用范围较广'
    ]
  },
  {
    id: 4,
    name: '辅助工具',
    description: '其他必备书法用具',
    details: [
      '笔洗：用于洗笔，保持毛笔清洁',
      '笔架：放置毛笔，防止笔头变形',
      '镇纸：压平纸张，防止书写时纸张移动',
      '印章：用于作品落款和钤印'
    ]
  }
]

const techniques: Technique[] = [
  {
    id: 1,
    name: '执笔法',
    description: '握笔的基本方法',
    examples: [
      '五指执笔法：拇指、食指、中指夹笔，无名指、小指辅助',
      '指实掌虚：手指紧握笔杆，掌心空虚，便于运笔',
      '悬肘悬腕：书写大字时，肘和手腕要悬空'
    ]
  },
  {
    id: 2,
    name: '运笔法',
    description: '运笔的基本技巧',
    examples: [
      '中锋运笔：笔锋在笔画中间行进，线条饱满有力',
      '侧锋运笔：笔锋偏侧，线条富有变化',
      '回锋收笔：笔画末端回锋，使收笔饱满圆润'
    ]
  },
  {
    id: 3,
    name: '基本笔画',
    description: '汉字的构成要素',
    examples: [
      '点：起笔轻，收笔重，形如水滴',
      '横：起笔方，行笔快，收笔回锋',
      '竖：起笔重，行笔直，收笔垂露或悬针',
      '撇：起笔重，收笔尖，形似鸟翅',
      '捺：起笔轻，行笔重，收笔顿挫'
    ]
  },
  {
    id: 4,
    name: '结构原则',
    description: '汉字结构的安排法则',
    examples: [
      '重心平稳：保持字的整体平衡感',
      '疏密得当：笔画间的距离要协调',
      '主次分明：突出主笔，辅助笔画要配合',
      '呼应连贯：笔画之间要有内在联系'
    ]
  }
]

const knowledge: Knowledge[] = [
  {
    id: 1,
    title: '书法历史',
    content: '中国书法有着三千多年的历史，从甲骨文、金文到篆、隶、楷、行、草五体的演变，形成了独特的艺术体系。各朝代都涌现出大量杰出的书法家和经典作品。'
  },
  {
    id: 2,
    title: '书法五体',
    content: '篆书：分为大篆和小篆，笔画圆转；隶书：蚕头燕尾，笔画方正；楷书：端庄工整，笔画规整；行书：流动自然，介于楷草之间；草书：笔势连贯，书写快捷。'
  },
  {
    id: 3,
    title: '临摹方法',
    content: '读帖：仔细观察范字的结构和笔法；对临：对着范字临写；背临：离开范字，凭记忆书写；意临：理解范字的精神，写出自己的风格。'
  },
  {
    id: 4,
    title: '书法鉴赏',
    content: '鉴赏书法要从笔法、结构、章法、墨法四个方面入手。笔法看运笔技巧，结构看字形安排，章法看整体布局，墨法看墨色变化。好的书法作品应达到形神兼备、气韵生动的境界。'
  },
  {
    id: 5,
    title: '书法与修养',
    content: '书法不仅是技艺的学习，更是心性的修养。通过书法练习可以培养耐心、专注力和审美能力，达到修身养性的目的。古人云："字如其人"，书法能反映一个人的品格和气质。'
  }
]

export default function Basics() {
  const [activeTab, setActiveTab] = useState<'tools' | 'techniques' | 'knowledge'>('tools')

  return (
    <div className="basics">
      <section className="basics-hero">
        <h1>基础常识</h1>
        <p>了解书法的基本工具、笔法技巧和相关知识</p>
      </section>

      <section className="basics-content">
        <div className="basics-tabs">
          <button
            className={`basics-tab ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            工具
          </button>
          <button
            className={`basics-tab ${activeTab === 'techniques' ? 'active' : ''}`}
            onClick={() => setActiveTab('techniques')}
          >
            笔法
          </button>
          <button
            className={`basics-tab ${activeTab === 'knowledge' ? 'active' : ''}`}
            onClick={() => setActiveTab('knowledge')}
          >
            常识
          </button>
        </div>

        <div className="basics-panel">
          {activeTab === 'tools' && (
            <div className="basics-grid">
              {tools.map((tool) => (
                <div key={tool.id} className="basics-card">
                  <h3 className="basics-card-title">{tool.name}</h3>
                  <p className="basics-card-desc">{tool.description}</p>
                  <ul className="basics-card-list">
                    {tool.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'techniques' && (
            <div className="basics-grid">
              {techniques.map((technique) => (
                <div key={technique.id} className="basics-card">
                  <h3 className="basics-card-title">{technique.name}</h3>
                  <p className="basics-card-desc">{technique.description}</p>
                  <ul className="basics-card-list">
                    {technique.examples.map((example, index) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="basics-list">
              {knowledge.map((item) => (
                <div key={item.id} className="basics-item">
                  <h3 className="basics-item-title">{item.title}</h3>
                  <p className="basics-item-content">{item.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
