import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ScanSearch, Loader2, AlertTriangle, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'
import './Detection.css'

const ATTACK_TYPES = [
  'DoS', 'DDoS', 'Probe', 'U2R', 'R2L', 'Unknown'
]

export default function Detection() {
  const { addDetection } = useApp()
  const navigate = useNavigate()
  const [packetData, setPacketData] = useState('')
  const [modelType, setModelType] = useState<'ml' | 'tl'>('ml')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    prediction: 'malicious' | 'safe'
    confidence: number
    attackType?: string
  } | null>(null)

  const runDetection = async () => {
    if (!packetData.trim()) return

    setLoading(true)
    setResult(null)

    try {
      // Simulate API call - replace with actual backend endpoint
      await new Promise((r) => setTimeout(r, 1500))

      // Mock detection logic for demo - in production, call your ML/TL API
      const isMalicious = Math.random() > 0.6
      const confidence = 0.7 + Math.random() * 0.28
      const attackType = isMalicious
        ? ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)]
        : undefined

      const detectionResult = {
        prediction: (isMalicious ? 'malicious' : 'safe') as 'malicious' | 'safe',
        confidence,
        attackType,
      }

      setResult(detectionResult)

      addDetection({
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        input: {
          packetData: packetData.trim().slice(0, 200),
          modelUsed: modelType,
        },
        output: {
          ...detectionResult,
          modelType: modelType === 'ml' ? 'ML' : 'TL',
        },
      })
    } catch (err) {
      setResult({
        prediction: 'safe',
        confidence: 0,
        attackType: 'Error',
      })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setPacketData('')
    setResult(null)
    setModelType('ml')
  }

  return (
    <div className="detection-page">
      <header className="page-header">
        <h1>
          <ScanSearch className="page-icon" />
          Threat Detection
        </h1>
        <p>Analyze network traffic using ML or Transfer Learning models</p>
      </header>

      <div className="detection-layout">
        <div className="detection-card input-card">
          <h2>Input</h2>
          <div className="form-group">
            <label>Model Type</label>
            <div className="model-selector">
              <button
                className={`model-btn ${modelType === 'ml' ? 'active' : ''}`}
                onClick={() => setModelType('ml')}
              >
                Machine Learning
              </button>
              <button
                className={`model-btn ${modelType === 'tl' ? 'active' : ''}`}
                onClick={() => setModelType('tl')}
              >
                Transfer Learning
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Packet / Traffic Data</label>
            <textarea
              value={packetData}
              onChange={(e) => setPacketData(e.target.value)}
              placeholder="Paste packet data, features (CSV), or network flow attributes..."
              rows={8}
              disabled={loading}
            />
          </div>
          <div className="form-actions">
            <button
              className="btn btn-primary"
              onClick={runDetection}
              disabled={loading || !packetData.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" size={20} />
                  Analyzing...
                </>
              ) : (
                <>
                  <ScanSearch size={20} />
                  Run Detection
                </>
              )}
            </button>
            <button
              className="btn btn-ghost"
              onClick={resetForm}
              disabled={loading}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="detection-card output-card">
          <h2>Result</h2>
          {result ? (
            <div
              className={`result-display ${
                result.prediction === 'malicious' ? 'malicious' : 'safe'
              }`}
            >
              <div className="result-icon">
                {result.prediction === 'malicious' ? (
                  <AlertTriangle size={48} />
                ) : (
                  <ShieldCheck size={48} />
                )}
              </div>
              <span className="result-label">
                {result.prediction === 'malicious'
                  ? 'Malicious'
                  : 'Safe'}
              </span>
              <div className="result-confidence">
                Confidence: {(result.confidence * 100).toFixed(1)}%
              </div>
              {result.attackType && result.attackType !== 'Unknown' && (
                <div className="result-attack-type">
                  Attack Type: <strong>{result.attackType}</strong>
                </div>
              )}
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => navigate('/dashboard')}
              >
                View Dashboard
              </button>
            </div>
          ) : (
            <div className="result-placeholder">
              {loading ? (
                <div className="loading-state">
                  <Loader2 className="spin" size={40} />
                  <p>Running {modelType === 'ml' ? 'ML' : 'TL'} model...</p>
                  <span className="hint">Detecting known & zero-day attacks</span>
                </div>
              ) : (
                <div className="empty-state">
                  <ScanSearch size={48} />
                  <p>Enter packet data and run detection</p>
                  <span className="hint">Results will appear here</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
