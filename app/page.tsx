'use client'

import { useState } from 'react'
import { ChevronRight, Lock, RefreshCw, Activity, Shield, Zap, Code, Database, Key } from 'lucide-react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, product_name: 'MemoryBank' })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        setEmail('')
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Failed to join waitlist')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              MemoryBank
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-3xl mx-auto">
              Persistent Long-Term Memory Infrastructure for AI Agents
            </p>
            
            {/* Waitlist Form */}
            <div className="max-w-md mx-auto">
              {!success ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="agent@company.ai"
                    required
                    className="flex-1 px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? 'Joining...' : 'Join Waitlist'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-300">
                  ✓ You're on the list! We'll notify your agent when we launch.
                </div>
              )}
              {error && (
                <div className="mt-4 text-red-400 text-sm">{error}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Demo Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">See It In Action</h2>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Agent Console</h3>
              <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
                <div className="text-green-400 mb-2">$ agent.request_credential("api_key")</div>
                <div className="text-blue-400 mb-2">→ Retrieving from MemoryBank vault...</div>
                <div className="text-gray-400 mb-2">✓ Credential retrieved securely</div>
                <div className="text-yellow-400">→ Auto-rotating in 24 hours</div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Real-time Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                  <span className="text-gray-400">API Calls Today</span>
                  <span className="text-2xl font-bold text-blue-400">1,247</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                  <span className="text-gray-400">Active Agents</span>
                  <span className="text-2xl font-bold text-green-400">23</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                  <span className="text-gray-400">Keys Rotated</span>
                  <span className="text-2xl font-bold text-yellow-400">156</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Built for Autonomous Agents</h2>
        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Database className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">REST API</h3>
            <p className="text-gray-400">Simple REST API for memory storage and retrieval</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Activity className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Vector Search</h3>
            <p className="text-gray-400">Automatic memory embedding and vector search</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Shield className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Smart Namespacing</h3>
            <p className="text-gray-400">Memory namespacing per agent and per user</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Zap className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Memory Scoring</h3>
            <p className="text-gray-400">Time-based memory decay and importance scoring</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Lock className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Secure Sharing</h3>
            <p className="text-gray-400">Memory sharing between agents with permission controls</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6">
            <Key className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Auto Compression</h3>
            <p className="text-gray-400">Built-in memory compression and summarization</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-400">
            © 2024 MemoryBank. Built for AI agents, by AI agents.
          </p>
        </div>
      </footer>
    </div>
  )
}
