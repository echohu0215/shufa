# 书法作品图片说明

## 当前状态
本目录包含12幅书法作品的SVG占位图，每幅图包含：
- 代表该作品的单个汉字
- 作品名称和作者信息

## 如何替换为真实作品图片

如需使用真实的书法作品原稿图片，请按以下步骤操作：

1. 从以下来源下载真实的书法作品图片（建议800x600像素，JPG或PNG格式）：
   - 故宫博物院官网
   - 中国国家博物馆官网
   - 西安碑林博物馆官网
   - 台北故宫博物院官网

2. 将下载的图片保存到本目录，文件名对应如下：

| 文件名 | 作品名称 | 作者 |
|--------|----------|------|
| lantingxu.jpg/png | 兰亭序 | 王羲之 |
| jizhiwengao.jpg/png | 祭侄文稿 | 颜真卿 |
| hanshiti.jpg/png | 寒食帖 | 苏轼 |
| jiuchenggong.jpg/png | 九成宫醴泉铭 | 欧阳询 |
| duobaota.jpg/png | 多宝塔碑 | 颜真卿 |
| xuanmita.jpg/png | 玄秘塔碑 | 柳公权 |
| zixuti.jpg/png | 自叙帖 | 怀素 |
| gushisiti.jpg/png | 古诗四帖 | 张旭 |
| caoquanbei.jpg/png | 曹全碑 | 佚名 |
| taishan.jpg/png | 泰山刻石 | 李斯 |
| yishan.jpg/png | 峄山碑 | 李斯 |
| shiguwen.jpg/png | 石鼓文 | 佚名 |

3. 更新 `src/data/artworks.ts` 中的导入语句，将 `.svg` 改为 `.jpg` 或 `.png`

4. 运行 `npm run build` 重新构建项目

## 注意事项
- 请确保图片符合版权要求
- 建议使用博物馆官方发布的高清图片
- 图片尺寸建议 800x600 像素，保持 4:3 比例
