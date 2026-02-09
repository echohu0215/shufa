import { useRef, useState, useEffect, useCallback } from 'react'
import './Practice.css'

interface PracticeRecord {
  id: string
  character: string
  timestamp: number
  dataUrl: string
}

const sampleCharacters = [
  '永', '和', '书', '法', '道', '德', '仁', '义', '礼', '智',
  '春', '夏', '秋', '冬', '梅', '兰', '竹', '菊', '风', '雅',
  '福', '禄', '寿', '喜', '康', '宁', '安', '泰', '顺', '益'
]

export default function Practice() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [brushSize, setBrushSize] = useState(8)
  const [brushColor, setBrushColor] = useState('#1a1a2e')
  const [guideChar, setGuideChar] = useState('永')
  const [showGuide, setShowGuide] = useState(true)
  const [history, setHistory] = useState<ImageData[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [records, setRecords] = useState<PracticeRecord[]>([])

  const drawGuideLines = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = '#d4af37'
    ctx.lineWidth = 1
    ctx.setLineDash([5, 5])

    // Vertical center line
    ctx.beginPath()
    ctx.moveTo(width / 2, 0)
    ctx.lineTo(width / 2, height)
    ctx.stroke()

    // Horizontal center line
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()

    // Diagonal lines
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(width, height)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(width, 0)
    ctx.lineTo(0, height)
    ctx.stroke()

    // Border
    ctx.setLineDash([])
    ctx.strokeStyle = '#b8860b'
    ctx.lineWidth = 3
    ctx.strokeRect(0, 0, width, height)
  }, [])

  const drawGuideChar = useCallback((ctx: CanvasRenderingContext2D, char: string, width: number, height: number) => {
    ctx.font = '280px STKaiti, KaiTi, serif'
    ctx.fillStyle = 'rgba(212, 175, 55, 0.15)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(char, width / 2, height / 2 + 10)
  }, [])

  const saveToHistory = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(imageData)
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }, [history, historyIndex])

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const newHistoryIndex = historyIndex - 1
      ctx.putImageData(history[newHistoryIndex], 0, 0)
      setHistoryIndex(newHistoryIndex)
    }
  }, [history, historyIndex])

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const newHistoryIndex = historyIndex + 1
      ctx.putImageData(history[newHistoryIndex], 0, 0)
      setHistoryIndex(newHistoryIndex)
    }
  }, [history, historyIndex])

  const savePractice = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const record: PracticeRecord = {
      id: Date.now().toString(),
      character: guideChar,
      timestamp: Date.now(),
      dataUrl: canvas.toDataURL()
    }

    const newRecords = [record, ...records]
    setRecords(newRecords)
    localStorage.setItem('practiceRecords', JSON.stringify(newRecords))
  }, [guideChar, records])

  const deleteRecord = useCallback((id: string) => {
    const newRecords = records.filter(record => record.id !== id)
    setRecords(newRecords)
    localStorage.setItem('practiceRecords', JSON.stringify(newRecords))
  }, [records])

  const loadRecord = useCallback((record: PracticeRecord) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, 0, 0)
      saveToHistory()
    }
    img.src = record.dataUrl
  }, [saveToHistory])

  const applyBrushSettings = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.lineWidth = brushSize
    ctx.strokeStyle = brushColor
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.setLineDash([])
  }, [brushSize, brushColor])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 400
    canvas.height = 400

    ctx.fillStyle = '#f5f0e6'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    drawGuideLines(ctx, canvas.width, canvas.height)

    if (showGuide) {
      drawGuideChar(ctx, guideChar, canvas.width, canvas.height)
    }

    const initialImageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    setHistory([initialImageData])
    setHistoryIndex(0)
  }, [guideChar, showGuide, drawGuideLines, drawGuideChar])

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()
    let x, y

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left
      y = e.touches[0].clientY - rect.top
    } else {
      x = e.clientX - rect.left
      y = e.clientY - rect.top
    }

    return {
      x: x * (canvas.width / rect.width),
      y: y * (canvas.height / rect.height)
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCoords(e)

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.beginPath()
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCoords(e)

    applyBrushSettings(ctx)

    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x, y)

    if (Math.random() < 0.05) {
      saveToHistory()
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#f5f0e6'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    drawGuideLines(ctx, canvas.width, canvas.height)

    if (showGuide) {
      drawGuideChar(ctx, guideChar, canvas.width, canvas.height)
    }

    saveToHistory()
  }

  const downloadCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `书法练习_${guideChar}_${new Date().toLocaleDateString()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="practice">
      <div className="practice-header">
        <h1>书法练习</h1>
        <p>提笔挥毫，感受书法之韵</p>
      </div>

      <div className="practice-content">
        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseMove={draw}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
          />
        </div>

        <div className="controls">
          <div className="control-section">
            <h3>选择字帖</h3>
            <div className="char-grid">
              {sampleCharacters.map(char => (
                <button
                  key={char}
                  className={`char-btn ${guideChar === char ? 'active' : ''}`}
                  onClick={() => setGuideChar(char)}
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h3>笔刷设置</h3>
            <div className="brush-controls">
              <label>
                笔触大小: {brushSize}px
                <input
                  type="range"
                  min="2"
                  max="20"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                />
              </label>
              <label>
                墨色
                <div className="color-options">
                  <button
                    className={`color-btn ${brushColor === '#1a1a2e' ? 'active' : ''}`}
                    style={{ background: '#1a1a2e' }}
                    onClick={() => setBrushColor('#1a1a2e')}
                  />
                  <button
                    className={`color-btn ${brushColor === '#8b0000' ? 'active' : ''}`}
                    style={{ background: '#8b0000' }}
                    onClick={() => setBrushColor('#8b0000')}
                  />
                  <button
                    className={`color-btn ${brushColor === '#006400' ? 'active' : ''}`}
                    style={{ background: '#006400' }}
                    onClick={() => setBrushColor('#006400')}
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="control-section">
            <h3>显示选项</h3>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(e) => setShowGuide(e.target.checked)}
              />
              显示字帖参考
            </label>
          </div>

          <div className="control-section">
            <h3>操作</h3>
            <div className="action-buttons">
              <button 
                className={`btn ${historyIndex <= 0 ? 'btn-disabled' : ''}`} 
                onClick={undo}
                disabled={historyIndex <= 0}
              >
                撤销
              </button>
              <button 
                className={`btn ${historyIndex >= history.length - 1 ? 'btn-disabled' : ''}`} 
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
              >
                重做
              </button>
              <button className="btn-clear" onClick={clearCanvas}>清空画布</button>
              <button className="btn-save" onClick={savePractice}>保存练习</button>
              <button className="btn-download" onClick={downloadCanvas}>下载作品</button>
            </div>
          </div>

          <div className="control-section">
            <h3>练习记录</h3>
            {records.length === 0 ? (
              <p className="no-records">暂无练习记录</p>
            ) : (
              <div className="records-list">
                {records.map(record => (
                  <div key={record.id} className="record-item">
                    <div className="record-preview">
                      <img 
                        src={record.dataUrl} 
                        alt={`练习: ${record.character}`}
                        className="record-thumbnail"
                      />
                    </div>
                    <div className="record-right">
                      <div className="record-info">
                        <div className="record-character">{record.character}</div>
                        <div className="record-date">{formatDate(record.timestamp)}</div>
                      </div>
                      <div className="record-actions">
                        <button 
                          className="btn-load" 
                          onClick={() => loadRecord(record)}
                        >
                          加载
                        </button>
                        <button 
                          className="btn-delete" 
                          onClick={() => deleteRecord(record.id)}
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="tips-section">
        <h3>书法小贴士</h3>
        <ul>
          <li><strong>永字八法</strong>：学习楷书，从"永"字开始，包含侧、勒、弩、趯、策、掠、啄、磔八种基本笔画。</li>
          <li><strong>执笔方法</strong>：指实掌虚，笔正心正，腕平肘悬。</li>
          <li><strong>运笔要诀</strong>：起笔藏锋，行笔中锋，收笔回锋。</li>
          <li><strong>使用撤销/重做</strong>：可以撤销错误笔画，恢复到之前的状态。</li>
          <li><strong>保存练习</strong>：将练习作品保存到本地，可以随时查看和继续练习。</li>
        </ul>
      </div>
    </div>
  )
}