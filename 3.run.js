/*
整理 by youzi_spider
这是启动文件
*/
// 引入环境
require('./4.env.js')

// 引入代码
require('./9.codes.js')
const express = require("express");
// 恢复控制台打印，防止被劫持
console.log=my_origin_log
//============================测试==================================



function get_info(){

}





















//============================express接口==================================
function export_api() {
    const express = require('express');
    const app = express();
    const PORT = 3000;

    // 同步调用实例 : info = requests.post('http://127.0.0.1:3000/get_info', json={"page": i})
    app.post('/get_info', function (req, res) {
        let page = req.query['page'];
        res.json({
            status: 0,
            message: 'ok',
            data: get_info(page)
        });
    });

    // 异步调用实例
    app.post('/get_info_async', async function (req, res) {
        try {
            let page = req.query['page'];
            const data = await get_info(page);
            res.json({
                status: 0,
                message: 'ok',
                data: data
            });
        } catch (error) {
            res.status(500).json({
                status: 1,
                message: 'error',
                error: error.message
            });
        }
    });

    app.get('/get_info', function (req, res) {
        res.json({
            status: 0,
            message: '获取数据成功',
            data: get_info()
        })
    })

    app.get('/', (req, res) => {
        res.send('Hello from Express!');
    });

    app.listen(PORT, function () {
        console.log('express server running at http://127.0.0.1:' + PORT);
    });
}

// export_api();