import express from 'express';
//创建一个路由
const router = express.Router();
import travelService from '../services/travelService.js';
import { createStreamResponse } from '../utils/streamUtils.js';

router.post('/recommend', async (req, res) => {
    const { city, budget, days } = req.body;
    if (!city || !budget || !days) {
        return res.status(400).json({ 
            success: false,
            error: '缺少必要参数:city, budget, days' 
        });
    }
    const result = await travelService.recommend(city, budget, days);
    return res.json(result);
});

router.post('/chat', async (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ 
            success: false,
            error: '缺少必要参数:message' 
        });
    }
    //对SSE流式接口返回进行处理
    const stream = createStreamResponse(res);
    //调用大模型,获取流式输出
    const result = await travelService.chat(message, (chunk)=>{
        stream.send({type:'chunk', content:chunk});
    });
    //发送完成通知
    stream.send({type:'complete', data:result});
    stream.end();

    
});

export default router;