# 旅游规划助手 - Travel H5

一个基于 **Vue 3 + Node.js + Express + LangChain**  的AI 助手移动端应用，用于智能旅游规划咨询。利用大语言模型能力提供智能旅游推荐和实时流式对话服务。


## ✨ 功能特性

- 🎯 **AI 驱动的智能推荐** - 基于 LangChain 调用大语言模型，根据城市、预算、天数生成个性化行程规划
- 💬 **流式对话体验** - 实时接收 AI 助手的逐字回复，提供流畅的聊天打字机效果
- 🔗 **多模型支持** - 通过 LangChain 灵活对接多种大模型服务商（SiliconFlow、DeepSeek等）
- 📱 **响应式设计** - 专为移动端优化，支持多种屏幕尺寸
- 🎨 **现代化 UI** - 基于 Vant UI 组件库，界面简洁美观

## 🛠️ 技术栈

### 前端
- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite 8.x
- **UI 组件库**: Vant 4.x
- **路由管理**: Vue Router 4.x
- **HTTP 客户端**: Axios

### 后端
- **Node.js 框架**: Express 4.19.x
- **AI 框架**: LangChain (@langchain/core 1.1.x, @langchain/openai 1.4.x)
- **跨域支持**: CORS
- **环境配置**: dotenv
- **开发工具**: nodemon
- **语言**: JavaScript (ES6+, ES Modules)

### AI 能力
- **大模型对接**: 支持 SiliconFlow、DeepSeek 等多种模型服务
- **流式输出**: Server-Sent Events (SSE) 实时响应
- **结构化输出**: 通过提示词工程引导 LLM 返回规范 JSON 格式

## 📁 项目结构

```
├── travel-h5/           # 前端项目
│   ├── src/
│   │   ├── components/ # 公共组件
│   │   │   ├── BudgetTable.vue   # 预算表格组件
│   │   │   ├── ChatBubble.vue    # 聊天气泡组件
│   │   │   └── SpotItem.vue      # 景点列表项组件
│   │   ├── views/      # 页面视图
│   │   │   ├── Home.vue     # 首页 - 城市选择与推荐入口
│   │   │   ├── Chat.vue     # 聊天页 - AI 对话（流式响应）
│   │   │   ├── Detail.vue   # 详情页 - 行程规划展示
│   │   │   └── Profile.vue  # 个人中心页
│   │   ├── utils/      # 工具函数
│   │   │   └── request.js   # HTTP 请求封装（含流式请求）
│   │   └── router/     # 路由配置
│   └── ...
│
└── travel-server/      # 后端项目
    └── src/
        ├── routes/     # 路由定义
        │   └── travel.js    # 旅游相关接口
        ├── services/   # 业务逻辑
        │   └── travelService.js  # LangChain 服务封装
        ├── utils/      # 工具函数
        │   └── streamUtils.js    # SSE 流式工具
        └── index.js    # 服务入口
```

## 🚀 快速开始

### 环境准备

确保已安装 Node.js  "^20.19.0 || >=22.12.0" 和 npm >= 9.0.0
推荐使用 Node.js 24.12.0 ，和 npm 11.16.2

### 1. 启动后端服务

```bash
cd travel-server
npm install
npm run dev
```

后端服务将运行在 `http://localhost:3300`

### 2. 启动前端服务

```bash
cd travel-h5
npm install
npm run dev
```

前端服务将运行在 `http://localhost:5173`

### 3. 访问应用

打开浏览器访问 `http://localhost:5173`

---

## 🔌 API 接口

### 后端服务接口

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/heartbeat` | GET | 服务心跳检测 |
| `/api/travel/recommend` | POST | 获取 AI 生成的旅游推荐规划 |
| `/api/travel/chat` | POST | AI 对话（流式 SSE 响应） |

### 接口详情

#### 1. 心跳检测
```
GET /api/heartbeat

响应:
{
  "message": "服务正常运行",
  "timestamp": "2026-05-10T00:00:00.000Z"
}
```

#### 2. 旅游推荐（AI 生成）
```
POST /api/travel/recommend
Content-Type: application/json

请求参数:
{
  "city": "北京",      // 必填，城市名称
  "budget": 3000,      // 必填，预算金额（>=100）
  "days": 3            // 必填，天数（1-30）
}

响应（LangChain 生成的结构化 JSON）:
{
  "success": true,
  "city": "北京",
  "days": 3,
  "totalBudget": 3000,
  "dailyItinerary": [
    {
      "day": 1,
      "date": "第1天",
      "morning": {
        "spot": "景点名称",
        "duration": "游览时长",
        "ticket": "门票价格",
        "transportation": "交通方式",
        "description": "景点介绍"
      },
      "afternoon": { ... },
      "evening": { ... }
    }
  ],
  "budgetBreakdown": {
    "accommodation": 1200,
    "food": 600,
    "transportation": 500,
    "tickets": 400,
    "other": 300
  },
  "tips": ["提示1", "提示2", "提示3"],
  "warnings": ["注意事项1", "注意事项2"]
}
```

#### 3. AI 对话（流式响应）
```
POST /api/travel/chat
Content-Type: application/json

请求参数:
{
  "message": "北京有哪些必去景点？"
}

SSE 响应格式:
data: {"type":"chunk","content":"你"}
data: {"type":"chunk","content":"好"}
...
data: {"type":"complete","data":{}}
event: end
data: {"done": true}
```

---

## 🎯 页面功能

### 首页 (Home)
- 热门城市展示
- 快速入口导航
- 旅游推荐表单

### 聊天页 (Chat)
- 实时流式消息展示
- 常见问题快捷入口
- 消息气泡渲染

### 详情页 (Detail)
- 行程规划展示
- 预算明细表格
- 出行小贴士

### 个人中心 (Profile)
- 用户信息展示
- 历史记录
- 设置入口

---

## 🧠 LangChain 集成说明

### 核心能力

项目通过 LangChain 实现以下 AI 能力：

1. **大模型抽象** - 通过 `ChatOpenAI` 统一对接不同模型服务商
2. **提示词工程** - 精心设计的系统提示词引导 LLM 输出结构化 JSON
3. **流式处理** - 通过 `stream()` 方法实现实时响应
4. **错误处理** - 完善的 JSON 解析和异常捕获机制

### 关键代码示例

```javascript
// travel-h5/src/utils/request.js
export async function fetchStream(url, data, onChunk, onComplete, onError) {
  // 创建流式请求，实时接收数据块
}
```

### Vant 组件全局注册

在 `travel-h5/src/main.js` 中全局注册 Vant 组件：

```javascript
import Vant from 'vant'
import 'vant/lib/index.css'

const app = createApp(App)
app.use(Vant)
```

---

## ⚠️ 注意事项

- 前端开发时需确保后端服务已启动
- 后端默认端口为 `3300`，前端请求地址为 `http://127.0.0.1:3300`
- AI 对话功能依赖流式响应，需后端支持 SSE

---

## 📄 许可证

MIT License
