/*
整理 by youzi_spider
这里是配置八大对象中的静态数据
可以通过下面的吐环境脚本在目标网页一键拉取
 */
// 吐环境脚本,直接放在目标控制台运行
/*
copy((function () {
  function dumpObject(name, obj, keys) {
    let res = `${name} = {\n`;
    keys.forEach((key, idx) => {
        try {
        let val = obj[key];

        // 统一处理 String 类型
        if (typeof val === "string") {
          val = `"${val}"`;
        }
        // 统一处理 Function 类型
        else if (typeof val === "function") {
          // ⚠️ 注意: 补环境时通常需要 mock 这些方法，而不是直接获取它们的字符串
          // 这里为了获取函数名，保持了原逻辑
          val = `"function ${val.name || "anonymous"}()"`;
        }
        // 统一处理 undefined
        else if (val === undefined) {
          val = `"undefined"`;
        }
        // 统一处理 null (typeof null === 'object') 和其他对象
        else if (typeof val === "object" && val !== null) {
          try {
            // 尝试 JSON 序列化，失败则标记为 "object"
            val = JSON.stringify(val);
          } catch {
            val = `"object"`;
          }
        } else if (val === null) {
             val = "null"; // 明确处理 null
        }

        // 拼接结果
        res += `  ${key}: ${val}`;

        // 添加逗号 (除非是最后一个)
        if (idx < keys.length - 1) res += ",";
        res += "\n";
      } catch (e) {
        // 捕获访问属性时的错误 (如权限拒绝)
        res += `  ${key}: "error",\n`;
      }
    });
    res += "}\n\n";
    return res;
  }

  let out = "";

  // ==================== 新增: localStorage/sessionStorage ====================
  // sessionStorage
  out += dumpObject("my_sessionStorage", sessionStorage, [
    "length"
  ]);

  // localStorage
  out += dumpObject("my_localStorage", sessionStorage, [
    "length"
  ]);

  // history
  out += dumpObject("my_history", history, [
    "length", "scrollRestoration", "state"
  ]);

  // location
  out += dumpObject("my_location", location, [
    "href", "protocol", "host", "hostname", "port",
    "pathname", "search", "hash", "origin"
  ]);

  // navigator
  out += dumpObject("my_navigator", navigator, [
    "userAgent", "appCodeName", "appName", "appVersion",
    "platform", "product", "vendor", "vendorSub",
    "language", "languages", "cookieEnabled", "onLine",
    "hardwareConcurrency", "maxTouchPoints", "webdriver",
    "deviceMemory", "plugins" , "userAgentData"
  ]);

  // document
  out += dumpObject("my_document", document, [
    "title", "URL", "referrer", "characterSet",
    "contentType", "visibilityState", "compatMode", "dir", "head","documentElement","cookie"
  ]);

  console.log(out);
  console.log("✅ 已经自动复制到剪贴板, 注意改了name");
  return out;
})());
*/

// =========================补全动态参数=============================

// 在控制台运行上面的脚本后,copy 到这里

//=========================配置固定数据=============================

my_screen = {
    width: 1536,         // 逻辑宽度
    height: 864,         // 逻辑高度
    availWidth: 1536,    // 可用宽度（通常等于 width）
    availHeight: 824,    // 可用高度（height - 底部任务栏约40px）
    colorDepth: 24,      // 标准色深
    pixelDepth: 24,      // 标准色深
    orientation: {       // 屏幕方向对象
        type: "landscape-primary",
        angle: 0
    },
    availLeft: 0,
    availTop: 0
};

my_window = {
    // innerWidth 通常等于 screen.width (如果是全屏网页且无垂直滚动条)
    // 如果有垂直滚动条，通常是 1536 - 17 = 1519
    innerWidth: 1536,
    // innerHeight 要减去浏览器顶部的地址栏、标签页、书签栏
    // 864(屏幕) - 40(任务栏) - ~100(浏览器UI) ≈ 724
    innerHeight: 724,
    // outerWidth 通常等于 screen.availWidth (浏览器最大化时)
    outerWidth: 1536,
    // outerHeight 通常等于 screen.availHeight (浏览器最大化时)
    outerHeight: 824,
    devicePixelRatio: 1.25, // 核心缩放比例
    screenX: 0,
    screenY: 0,
    scrollX: 0,
    scrollY: 0,
    pageXOffset: 0,
    pageYOffset: 0
};



