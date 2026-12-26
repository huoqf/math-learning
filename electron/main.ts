import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'

interface LlmConnectionPayload {
  baseUrl: string
  apiKey?: string
  model?: string
}

interface LlmChatPayload {
  baseUrl: string
  apiKey?: string
  model: string
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
  temperature?: number
}

interface ModelsResponse {
  data?: Array<{ id?: string }>
}

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>
}

function buildHeaders(apiKey?: string): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  const trimmed = apiKey?.trim()
  if (trimmed) {
    headers.Authorization = `Bearer ${trimmed}`
  }
  return headers
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

ipcMain.handle('llm:test-connection', async (_event, payload: LlmConnectionPayload) => {
  const baseUrl = payload.baseUrl?.trim().replace(/\/+$/, '')
  if (!baseUrl) {
    return { ok: false, error: '请先填写 API Base URL' }
  }
  const headers = buildHeaders(payload.apiKey)
  const startedAt = Date.now()

  try {
    // 1. 优先探测 GET /models（Ollama / LM Studio / 大部分云端均支持）
    const modelsRes = await fetchWithTimeout(
      `${baseUrl}/models`,
      { method: 'GET', headers },
      12000,
    )
    if (modelsRes.ok) {
      let availableModels: string[] = []
      try {
        const json = (await modelsRes.json()) as ModelsResponse
        availableModels = (json.data ?? [])
          .map((item) => item.id?.trim())
          .filter((id): id is string => Boolean(id))
      } catch {
        // 某些兼容服务可能返回非标准列表体，只要 2xx 即视为连通
      }
      return {
        ok: true,
        latencyMs: Date.now() - startedAt,
        availableModels,
      }
    }

    // 2. /models 非 2xx 时，若填写了 model 则尝试极简 chat 探活
    const model = payload.model?.trim()
    if (!model) {
      return {
        ok: false,
        error: `GET /models 返回 HTTP ${modelsRes.status}，请填写模型名后重试`,
      }
    }

    const pingRes = await fetchWithTimeout(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 1,
        }),
      },
      12000,
    )
    if (!pingRes.ok) {
      return {
        ok: false,
        error: `接口返回 HTTP ${pingRes.status}，请检查地址、模型名或 API Key`,
      }
    }
    return {
      ok: true,
      latencyMs: Date.now() - startedAt,
      availableModels: [model],
    }
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === 'AbortError'
          ? '连接超时（12s），请检查服务是否已启动'
          : err.message
        : '未知网络错误'
    return { ok: false, error: message }
  }
})

ipcMain.handle('llm:chat', async (_event, payload: LlmChatPayload) => {
  const baseUrl = payload.baseUrl?.trim().replace(/\/+$/, '')
  const model = payload.model?.trim()
  if (!baseUrl || !model) {
    return { ok: false, error: '请先配置完整的 API Base URL 与模型名' }
  }

  try {
    const res = await fetchWithTimeout(
      `${baseUrl}/chat/completions`,
      {
        method: 'POST',
        headers: buildHeaders(payload.apiKey),
        body: JSON.stringify({
          model,
          messages: payload.messages,
          temperature: payload.temperature ?? 0.35,
        }),
      },
      120000,
    )
    if (!res.ok) {
      return { ok: false, error: `接口返回 HTTP ${res.status}` }
    }
    const data = (await res.json()) as ChatCompletionResponse
    const content = data.choices?.[0]?.message?.content?.trim()
    if (!content) {
      return { ok: false, error: '大模型返回内容为空' }
    }
    return { ok: true, content }
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === 'AbortError'
          ? '请求超时（120s），本地量化/SSD 推理较慢可稍后重试'
          : err.message
        : '未知网络错误'
    return { ok: false, error: message }
  }
})

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    title: 'MathVision',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // 开发环境加载 Vite 开发服务器，生产环境加载打包文件
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
