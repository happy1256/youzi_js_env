# Youzi Env Plus - JavaScript 补环境框架

## 项目简介

Youzi Env Plus 是一个用于 JavaScript 逆向工程的补环境框架，主要用于在 Node.js 环境中模拟浏览器环境，以便运行需要浏览器环境的 JavaScript 代码。该框架通过代理和原型链技术，完整地模拟了浏览器中的各种对象和方法。

## 功能特性

- **完整的浏览器环境模拟**：包括 window、document、navigator 等核心对象
- **DOM 元素支持**：支持常见的 HTML 元素创建和操作
- **事件系统模拟**：支持 addEventListener、dispatchEvent 等事件方法
- **存储模拟**：localStorage、sessionStorage 的完整实现
- **网络请求模拟**：XMLHttpRequest 和 WebSocket 的模拟
- **Canvas 支持**：CanvasRenderingContext2D 的模拟实现
- **jQuery 兼容**：内置简化的 jQuery 实现
- **日志监控**：详细的调用日志记录，便于调试分析
- **递归代理**：支持深度代理监控对象访问

## 目录结构

```
my_env_plus/
├── 1.main.py          # Python 主入口文件
├── 2.test.py          # 测试文件
├── 3.run.js           # JS 启动文件，提供 API 接口
├── 4.env.js           # 核心环境模拟代码
├── 5.setting.js       # 全局配置参数
├── 6.utlis.js         # 工具函数和基础环境
├── 7.static_data.js   # 静态数据定义
├── 8.load_static_data.js # 静态数据加载器
└── 9.codes.js         # 用户自定义代码存放位置
```

## 核心组件说明

### 4.env.js - 环境模拟核心
- 实现了浏览器中常用的 DOM 元素构造函数
- 模拟了 document 的各种方法（createElement、getElementById 等）
- 实现了 window 对象的属性和方法
- 包含 localStorage、navigator、XMLHttpRequest 等的模拟

### 6.utlis.js - 工具函数库
- 提供了 watch 代理函数，用于监控对象访问
- 实现了 createConstructor 函数，用于创建带原型链的构造函数
- 包含了大量的浏览器内置对象定义
- 提供了日志记录和调试功能

### 5.setting.js - 配置中心
- IS_LOG: 控制是否打印日志
- IS_PROXY: 是否开启代理监控
- IS_RECURSION_PROXY: 是否开启递归代理
- MAX_LOG_LEN: 日志最大打印长度
- LOG_FILTER: 日志过滤关键词

## 使用方法

### 基本使用

1. 在 `9.codes.js` 中编写需要运行的 JavaScript 代码
2. 运行 `node 3.run.js` 启动环境
3. 或通过 Python 调用：`python 1.main.py`

### API 服务模式

取消注释 `3.run.js` 中的 `export_api();` 行，启动 Express 服务：

```javascript
// export_api(); // 取消此行注释以启动 API 服务
```

服务将在 `http://127.0.0.1:3000` 上运行，提供以下接口：
- GET `/get_info` - 获取数据
- POST `/get_info` - 同步获取数据
- POST `/get_info_async` - 异步获取数据

### 配置调整

在 `5.setting.js` 中调整全局配置：

```javascript
IS_LOG = true              // 开启日志输出
IS_PROXY = true            // 开启代理监控
IS_RECURSION_PROXY = false // 关闭递归代理（性能考虑）
```

## 高级功能

### 递归代理监控

当需要深度监控对象访问时，可以开启递归代理：

```javascript
IS_RECURSION_PROXY = true
```

注意：递归代理会影响性能，建议在调试完成后关闭。

### 日志过滤

可以通过设置 `LOG_FILTER` 数组来过滤不需要的日志输出：

```javascript
LOG_FILTER = ['addEventListener', 'removeEventListener']
```

### 自定义 DOM 元素

在 `4.env.js` 中可以添加自定义的 DOM 元素行为：

```javascript
createConstructor('CustomElement', true, [], {
    customMethod: function() {
        logCall("customMethod");
        return "custom result";
    }
}, 'HTMLElement')
```

## 注意事项

1. 此框架主要用于学习和研究目的，请遵守相关法律法规
2. 某些复杂的浏览器特性可能无法完全模拟
3. 递归代理会显著降低执行速度，生产环境建议关闭
4. 根据目标网站的具体需求，可能需要调整环境模拟细节

## 依赖项

- Node.js
- Express (API 服务模式需要)
- crypto-js
- jsencrypt

安装依赖：
```bash
npm install express crypto-js jsencrypt
```

## 作者

整理 by youzi_spider

## 许可证

本项目仅供学习研究使用，请遵守相关法律法规。