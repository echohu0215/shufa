# 书法作品图片指南

## 当前状态
目前项目使用的是SVG占位符图片，每个作品都有对应的占位图位于 `src/assets/artworks/` 目录下。

## 替换为真实图片的方法

### 方法一：手动下载并替换（推荐）

1. **搜索真实图片**
   - 在浏览器搜索：`[作品名] 图片` 或 `[作品名] 高清图`
   - 推荐来源：
     - 维基百科（搜索词条后有高清图片）
     - 百度百科（搜索词条后有图片）
     - 故宫博物院官网
     - 台北故宫博物院官网
     - 各大博物馆官网

2. **下载图片**
   - 下载高清图片（建议至少 800x600 像素）
   - 保存为 `.jpg` 或 `.png` 格式

3. **替换文件**
   - 将下载的图片重命名为对应的SVG文件名（保持扩展名不变或改用.jpg/.png）
   - 示例：将下载的《兰亭序》图片保存为 `lantingxu.jpg`（替换或删除 `lantingxu.svg`）

4. **更新代码**（如果扩展名改变）
   - 打开 `src/data/artworks.ts`
   - 更新对应的导入语句：
   ```typescript
   import lantingxuImg from '../assets/artworks/lantingxu.jpg'
   ```

### 方法二：使用在线图片链接（临时方案）

如果不想下载图片，可以直接使用在线图片链接：

1. 找到图片的在线URL（如维基百科、博物馆官网）
2. 在 `src/data/artworks.ts` 中直接使用URL：
```typescript
{
  id: 1,
  title: '兰亭序',
  // ...
  image: 'https://upload.wikimedia.org/wikipedia/commons/...'  // 替换为实际URL
}
```

注意：此方案依赖外部网站，可能不稳定。

### 作品图片清单

| 文件名 | 作品名 | 作者 | 风格 |
|--------|--------|------|------|
| lantingxu.svg | 兰亭序 | 王羲之 | 行书 |
| jizhiwengao.svg | 祭侄文稿 | 颜真卿 | 行书 |
| hanshiti.svg | 寒食帖 | 苏轼 | 行书 |
| boyuantie.svg | 伯远帖 | 王珣 | 行书 |
| shusutie.svg | 蜀素帖 | 米芾 | 行书 |
| jihuangjidaowen.svg | 祭黄几道文 | 黄庭坚 | 行书 |
| jiuchenggong.svg | 九成宫醴泉铭 | 欧阳询 | 楷书 |
| duobaota.svg | 多宝塔碑 | 颜真卿 | 楷书 |
| xuanmita.svg | 玄秘塔碑 | 柳公权 | 楷书 |
| yanqinlibei.svg | 颜勤礼碑 | 颜真卿 | 楷书 |
| kongzimiaotangbei.svg | 孔子庙堂碑 | 虞世南 | 楷书 |
| danbabei.svg | 胆巴碑 | 赵孟頫 | 楷书 |
| zixuti.svg | 自叙帖 | 怀素 | 草书 |
| gushisiti.svg | 古诗四帖 | 张旭 | 草书 |
| shupu.svg | 书谱 | 孙过庭 | 草书 |
| kusuntie.svg | 苦笋帖 | 怀素 | 草书 |
| zhushangzuotie.svg | 诸上座帖 | 黄庭坚 | 草书 |
| caoquanbei.svg | 曹全碑 | 佚名 | 隶书 |
| zhangqianbei.svg | 张迁碑 | 佚名 | 隶书 |
| yingbei.svg | 乙瑛碑 | 佚名 | 隶书 |
| ligi.svg | 礼器碑 | 佚名 | 隶书 |
| shichenbei.svg | 史晨碑 | 佚名 | 隶书 |
| xianyuhuangbei.svg | 鲜于璜碑 | 佚名 | 隶书 |
| taishan.svg | 泰山刻石 | 李斯 | 篆书 |
| yishan.svg | 峄山碑 | 李斯 | 篆书 |
| shiguwen.svg | 石鼓文 | 佚名 | 篆书 |
| maogongding.svg | 毛公鼎 | 佚名 | 篆书 |
| sanshipan.svg | 散氏盘 | 佚名 | 篆书 |
| dayuding.svg | 大盂鼎 | 佚名 | 篆书 |
| guojizibaipan.svg | 虢季子白盘 | 佚名 | 篆书 |
| langyetaikesi.svg | 琅琊台刻石 | 李斯 | 篆书 |
| qinzaoban.svg | 秦诏版 | 佚名 | 篆书 |

## 图片推荐尺寸

- **缩略图**（作品列表）：至少 280x200px
- **详情页**：至少 800x600px 或更高
- **格式**：JPG（照片类）、PNG（透明背景）、SVG（矢量图）

## 注意事项

1. **版权问题**：使用图片时请注意版权，优先使用公共领域的图片（如维基百科、政府机构发布的图片）
2. **图片质量**：选择清晰度高的图片，避免模糊或压缩严重的图片
3. **文件大小**：适当压缩图片以优化加载速度，建议单张图片不超过 500KB
4. **命名规范**：保持文件名与代码中的导入名称一致
