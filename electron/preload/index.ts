import { contextBridge, ipcRenderer } from 'electron'

export interface LlmTestConnectionResult {
  ok: boolean
  latencyMs?: number
  availableModels?: string[]
  error?: string
}

export interface LlmChatResult {
  ok: boolean
  content?: string
  error?: string
}

// 安全地暴露有限的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  llmTestConnection: (payload: {
    baseUrl: string
    apiKey?: string
    model?: string
  }): Promise<LlmTestConnectionResult> =>
    ipcRenderer.invoke('llm:test-connection', payload),
  llmChat: (payload: {
    baseUrl: string
    apiKey?: string
    model: string
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
    temperature?: number
  }): Promise<LlmChatResult> => ipcRenderer.invoke('llm:chat', payload),
})
