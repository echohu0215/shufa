import './Masters.css'

interface Master {
  id: number
  name: string
  dynasty: string
  title: string
  description: string
  works: string[]
  char: string
}

const masters: Master[] = [
  {
    id: 1,
    name: '王羲之',
    dynasty: '东晋',
    title: '书圣',
    description: '王羲之的书法兼善隶、草、楷、行各体，精研体势，心摹手追，广采众长，备精诸体，冶于一炉，摆脱了汉魏笔风，自成一家，影响深远。其代表作《兰亭序》被誉为"天下第一行书"。',
    works: ['兰亭序', '快雪时晴帖', '丧乱帖'],
    char: '王'
  },
  {
    id: 2,
    name: '颜真卿',
    dynasty: '唐代',
    title: '颜体创始人',
    description: '颜真卿创立了"颜体"楷书，与柳公权并称"颜柳"，有"颜筋柳骨"之誉。其书法端庄雄伟，气势恢宏，具有盛唐气象。《祭侄文稿》被誉为"天下第二行书"。',
    works: ['祭侄文稿', '多宝塔碑', '颜勤礼碑'],
    char: '颜'
  },
  {
    id: 3,
    name: '柳公权',
    dynasty: '唐代',
    title: '柳体创始人',
    description: '柳公权的书法以楷书著称，与颜真卿齐名，后世有"颜筋柳骨"的美誉。其字骨力劲健，结构紧凑，而且整体章法严谨，是历代学书者必学的范本。',
    works: ['玄秘塔碑', '神策军碑', '金刚经'],
    char: '柳'
  },
  {
    id: 4,
    name: '欧阳询',
    dynasty: '唐代',
    title: '楷书四大家之首',
    description: '欧阳询楷书法度之严谨，笔力之险峻，世无所匹，被称之为唐人楷书第一。其代表作《九成宫醴泉铭》被后世书家奉为"楷书之极则"。',
    works: ['九成宫醴泉铭', '化度寺碑', '皇甫诞碑'],
    char: '欧'
  },
  {
    id: 5,
    name: '苏轼',
    dynasty: '北宋',
    title: '宋四家之首',
    description: '苏轼的书法虽然在技法上并不追求精到，但却有一种天真烂漫的趣味。他的《寒食帖》被誉为"天下第三行书"，是中国书法史上的杰作。',
    works: ['寒食帖', '赤壁赋', '洞庭春色赋'],
    char: '苏'
  },
  {
    id: 6,
    name: '张旭',
    dynasty: '唐代',
    title: '草圣',
    description: '张旭的草书纵逸豪放，连绵回绕，变化无穷，被后人尊为"草圣"。相传他常在大醉后挥毫，故又有"张颠"之称。',
    works: ['古诗四帖', '肚痛帖', '千字文'],
    char: '张'
  },
  {
    id: 7,
    name: '怀素',
    dynasty: '唐代',
    title: '狂草大师',
    description: '怀素与张旭齐名，合称"颠张狂素"。其草书笔走龙蛇，如骤雨旋风，随手万变而法度具备。《自叙帖》是其代表作。',
    works: ['自叙帖', '苦笋帖', '食鱼帖'],
    char: '怀'
  },
  {
    id: 8,
    name: '赵孟頫',
    dynasty: '元代',
    title: '楷书四大家之一',
    description: '赵孟頫博学多才，能诗善文，工书法，精绘艺，通律吕，解鉴赏。其书法遒媚、秀逸，结体严整、笔法圆熟，创"赵体"书。',
    works: ['洛神赋', '前后赤壁赋', '道德经'],
    char: '赵'
  }
]

export default function Masters() {
  return (
    <div className="masters">
      <div className="masters-header">
        <h1>书法名家</h1>
        <p>穿越千年，领略大师风采</p>
      </div>

      <div className="masters-grid">
        {masters.map(master => (
          <div key={master.id} className="master-card">
            <div className="master-avatar">
              <span className="master-char">{master.char}</span>
            </div>
            <div className="master-content">
              <div className="master-header-info">
                <h2>{master.name}</h2>
                <div className="master-tags">
                  <span className="tag dynasty">{master.dynasty}</span>
                  <span className="tag title">{master.title}</span>
                </div>
              </div>
              <p className="master-description">{master.description}</p>
              <div className="master-works">
                <h4>代表作品</h4>
                <div className="works-list">
                  {master.works.map((work, index) => (
                    <span key={index} className="work-tag">{work}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
