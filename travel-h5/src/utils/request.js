import axios from 'axios'

//创建axios实例 
const request = axios.create({
  //公共请求前缀，一般设置为后端地址
  baseURL: 'http://127.0.0.1:3300/api/travel',
  timeout: 60000,
  //请求头
  headers: {
    'Content-Type': 'application/json'
  }
})

//请求拦截器
request.interceptors.request.use(
  config => {
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

//响应拦截器
request.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    return Promise.reject(error)
  }
)

export function post(url, data) {
  return request.post(url, data)
}

export function get(url, params) {
  return request.get(url, { params })
}

//处理流式接口
export async function fetchStream(url, data, onChunk, onComplete, onError) {
  //创建一个请求控制器
  const controller = new AbortController()

  try {
    //发送请求，调用后端流式接口
    const response = await fetch(`http://127.0.0.1:3300/api/travel/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data),
      signal: controller.signal
    })
    //获取响应体可读流的读取器
    const reader = response.body.getReader()
    //将二进制数据解码为字符串
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      //如果读取完毕
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      const lines = chunk.split('\n').filter(line => line.trim())
      for (const line of lines) {
        console.log(line)
        //data: {"type":"chunk","content":"你好"}
        try {
          if (line.startsWith('data: ')) {
            const jsonStr = line.substring(6)
            const jsonData = JSON.parse(jsonStr)
            if (jsonData.type === 'chunk') {
              onChunk(jsonData.content)
            } else if (jsonData.done) {
              onComplete(jsonData.data)
            } else if (jsonData.error) {
              onError(jsonData.error)
            }
          }
        } catch (error) {
          onError('流式数据解析异常，请检查后端返回格式是否正确')
        }
        

      }
    }
    return controller.abort()
  } catch (error) {
    onError(error.message)
  }

}
