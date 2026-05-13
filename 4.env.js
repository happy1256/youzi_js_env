/*
整理 by youzi_spider
原型补环境核心代码
 */
// 导入其他对象
require("./8.load_static_data")
// 导入window
window = require('./6.utlis.js').window;
// globalThis = watch(globalThis, 'globalThis')  // 有些环境,像瑞数需要开启
// ===== 递归代理监听目标 =====
// 递归代理列表
proxy_array = [
    'window',
    'document',
    'location',
    'navigator',
    'history',
    'screen',
    'XMLHttpRequest',
    'globalThis',
    'Window',
]

// ===== 原型绑定 =====
createConstructor('EventTarget', true, [], {
    addEventListener(type, callback) {
        logCall("addEventListener");
        // logCall("addEventListener", type, callback);
    },
    dispatchEvent(event) {
        logCall("dispatchEvent");
        // logCall("dispatchEvent", event);
    },
    removeEventListener: function (arg) {
        logCall("removeEventListener");
        // logCall("removeEventListener", arg);
    }
}, {})
createConstructor('Node', true, [], {
    appendChild: function (arg) {
        logCall("appendChild", arg);
        return watch(new Node({
            name: "Node"
        }, null, CONSTRUCTOR_TOKEN), 'Node');
    },
    // removeChild: function (arg) {}
}, 'EventTarget')
createConstructor('Element', true, [], {}, 'Node')
createConstructor('HTMLElement', true, [], {
    setAttribute: function (arg) {
        logCall("setAttribute", arg);
    },
    getAttribute: function (arg) {
        logCall("HTMLElement.getAttribute", arg);
        if (arg === 'r') {
            return 'm'
        }
        return null;
    }
}, 'Element')
createConstructor('Storage', true, [], {}, {})
createConstructor('NetworkInformation', true, [], {}, 'EventTarget')

// ===== 标签 =====
createConstructor('HTMLDivElement', true, [], {
    'getElementsByTagName': function (arg) {
        logCall("div.getElementsByTagName", arg);
        if (arg === 'i') {
            return watch({
                0: '',
                length: 0
            }, 'div.getElementsByTagName.i')
        }
        return '';
    }
}, 'HTMLElement')
createConstructor('HTMLScriptElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLHeadElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLCanvasElement', true, [], {
    getContext: function (arg) {
        logCall("getContext", arg);
        return {};
    }
}, 'HTMLElement')
createConstructor('HTMLBodyElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLHtmlElement', true, [], {}, 'HTMLElement')
createConstructor('HTMLAllCollection', true, [
    name = "HTMLAllCollection",
    length = 0,
], {}, {})
createConstructor('HTMLCollection', true, [], {}, {})
createConstructor('CSSStyleDeclaration', true, [], {}, {})
createConstructor('NodeList', true, [], {}, {})
createConstructor('DocumentFragment', true, [], {}, 'Node')
createConstructor('HTMLInputElement', true, [], {}, 'HTMLElement')
createConstructor('meta', true, [], {}, {})
createConstructor('HTMLAnchorElement', true, [], {}, 'HTMLElement')

// ===== document原型绑定 =====
createConstructor('Document', true, [], {
    createElement: function (arg) {
        logCall("Document.createElement", arg)
        if (arg === "div") {
            return watch(new HTMLDivElement({
                name: "div"
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.div');
        }
        if (arg === "span") {
            return watch(new HTMLDivElement({
                name: "Span",
                classList: []
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.span');
        }
        if (arg === "script") {
            return watch(new HTMLScriptElement({
                name: "Script",
                readyState: undefined,
                parentNode: watch(new HTMLHeadElement({
                    removeChild: function (arg) {
                        logCall("Document.parentNode.removeChild", arg);
                    },
                }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.Script.parentNode'),
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.script');
        }
        if (arg === "head") {
            return watch(new HTMLHeadElement({
                name: "Head"
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.head');
        }
        if (arg === "canvas") {
            return watch(new HTMLCanvasElement({
                name: "Canvas",
                getContext: function (arg) {
                    if (arg === "2d") {
                        return CanvasRenderingContext2D
                    }
                },
                toDataURL: function () {
                    return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACWCAYAAABkW7XSAAAAAXNSR0IArs4c6QAABGJJREFUeF7t1AEJAAAMAsHZv/RyPNwSyDncOQIECEQEFskpJgECBM5geQICBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAgQdWMQCX4yW9owAAAABJRU5ErkJggg=='
                },
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.canvas');
        }
        if (arg === "a") {
            return watch(new HTMLAnchorElement({
                name: "a",
                  protocol: "https:",
                  host: "match.yuanrenxue.cn",
                  hostname: "match.yuanrenxue.cn",
                  port: "",
                  pathname: "/match/10",
                  search: "",
                  hash: "",
                  origin: "https://match.yuanrenxue.cn"
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.a');
        }
        if (arg === "input") {
            return watch(new HTMLInputElement({
                name: "input",
            }, null, CONSTRUCTOR_TOKEN), 'Document.createElement.input');
        }
    },
    getElementById: function (arg) {
        logCall("Document.getElementById", arg);
        if (arg === "a") {
            return watch(new {
                name: "a",
            }, 'Document.getElementById.a');
        }
        return {};
    },
    querySelector: function (arg) {
        logCall("Document.querySelector", arg);
    },
    getElementsByTagName: function (arg) {
        logCall("document.getElementsByTagName", arg);
        if (arg === "head") {
            return watch(new HTMLCollection({
                0: watch(new HTMLHeadElement({
                    name: "Head",
                    appendChild: function (arg) {
                        logCall("document.getElementsByTagName.head.appendChild", arg);
                    }
                }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.head'),
            }, null, CONSTRUCTOR_TOKEN), "document.getElementsByTagName.head")
        }
        if (arg === "*") {
            return [
                {"tagName": "html"},
                {"tagName": "head"},
                {"tagName": "script"},
                {"tagName": "meta"},
                {"tagName": "link"},
                {"tagName": "style"},
                {"tagName": "title"},
                {"tagName": "body"},
                {"tagName": "div"},
                {"tagName": "svg"},
                {"tagName": "defs"},
                {"tagName": "clippath"},
                {"tagName": "rect"},
                {"tagName": "path"},
                {"tagName": "symbol"},
                {"tagName": "circle"},
                {"tagName": "g"},
                {"tagName": "header"},
                {"tagName": "a"},
                {"tagName": "img"},
                {"tagName": "input"},
                {"tagName": "use"},
                {"tagName": "button"},
                {"tagName": "span"},
                {"tagName": "ul"},
                {"tagName": "li"},
                {"tagName": "picture"},
                {"tagName": "i"},
                {"tagName": "p"},
                {"tagName": "section"},
                {"tagName": "iframe"}
            ]
        }
        if (arg === "base") {
            return watch(new HTMLCollection({length: 0}, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.base')
        }
        if (arg === "script") {
            // 创建一个包含11个空对象的类数组对象
            const result = {};
            for (let i = 0; i < 11; i++) {
                result[i] = {
                    getAttribute: function (arg) {
                        logCall("document.getElementsByTagName.script.getAttribute", arg);
                        if (arg === "r") {
                            return "m"
                        }
                    },
                    parentElement : watch(new HTMLScriptElement({
                        name: "script",
                        removeChild : function (arg) {
                            logCall("document.getElementsByTagName.script.parentElement.removeChild", arg);
                        }
                    }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.script.parentElement')
                };
            }
            result.length = 11;
            return watch(new HTMLCollection(result, null, CONSTRUCTOR_TOKEN), 'Document.getElementsByTagName.script')
        }
        if (arg === "meta") {
            return watch(new meta({
                name: "meta",
                content: "{qqqhDDexFaTvMa0kihgqql4096qqqt1075314760lABpzq!x7z,aac,amr,asm,avi,bak,bat,bmp,bin,c,cab,css,csv,com,cpp,dat,dll,doc,dot,docx,exe,eot,fla,flc,fon,fot,font,gdb,gif,gz,gho,hlp,hpp,htc,ico,ini,inf,ins,iso,js,jar,jpg,jpeg,json,java,lib,log,mid,mp4,mpa,m4a,mp3,mpg,mkv,mod,mov,mim,mpp,msi,mpeg,obj,ocx,ogg,olb,ole,otf,py,pyc,pas,pgm,ppm,pps,ppt,pdf,pptx,png,pic,pli,psd,qif,qtx,ra,rm,ram,rmvb,reg,res,rtf,rar,so,sbl,sfx,swa,swf,svg,sys,tar,taz,tif,tiff,torrent,txt,ttf,vsd,vss,vsw,vxd,woff,woff2,wmv,wma,wav,wps,xbm,xpm,xls,xlsx,xsl,xml,z,zip,apk,plist,ipak162H8Wxte9vasdRWdl9qqJ1600407196152lEgWWqqh5XmfHRYf62oKx69ItuerNQRyYMyKX4NamAqqYJYrJJu8N5ghrCsU314Hhjqqqqqqqqqqqq~FD6ABkKTm3axUocqfMumPJmEYE0w.JCZStu2gZnkxQXpp5UsvE.ya4loEwBajBnkmAQ3B_TMoA.YYyC_NFFE7e1kAE5ShZo4b8FSwdbuZVBTxZPk6sIrZN9HAsx7B_mkmKNl7S1kUVBmXgYsv1za.vY6MQeeK2vOHsx2Cd2DmwJSenbdyMwAGd2FkQ5TR41B8UdpTf6u_VENSdKPcKMxf.ccqYFSkZmvus.eu.CdnwyyUOvbDIyaLzc55JMpezc.9hi3TBbOX8iY_NbOfIhxBBDvBJMfeXc.LhiLTPbOFYtyJNmcHUewB9oFaEE0X0oP2hLJtvmnTheYEPntcYFxVflX3QRWGqqVpKy0KoYIQVrnA6Rlw9NZXAOo30eljTuAgmeehhIUrtA;4kUyzUi8kgD7ll6J2MqFBA;qqr1MlK02KnfRx2GPpcmDEllbAcmmtVlqql3650Ddfe167qqr0k443qqr0k117qqq{Ul8GO0PUAtyf0bb1m3gGdOUcW8RYSanBDtW2O9Kcq8Ep0CUtRQNm0bPkrEZ0.96cE8xfuwoTuHDJPQ0pf3oR4FUa",
                parentNode: watch(new HTMLHeadElement({
                    name: "Head",
                    appendChild: function (arg) {
                        logCall("document.getElementsByTagName.meta.appendChild", arg);
                    },
                    removeChild: function (arg) {
                        logCall("document.getElementsByTagName.meta.removeChild", arg);
                    }
                }, null, CONSTRUCTOR_TOKEN), 'document.getElementsByTagName.meta'),
            }, null, CONSTRUCTOR_TOKEN), 'Document.getElementsByTagName.meta')
        }
    },
    createEvent: function (arg) {
        logCall("Document.createEvent", arg);
        return {};
    },
    removeChild: function (arg) {
        logCall("Document.removeChild", arg);
    },
    createDocumentFragment: function (arg) {
        logCall("Document.createDocumentFragment", arg)
        return watch(new DocumentFragment({
            appendChild: function (arg) {
                logCall("Document.createDocumentFragment.appendChild", arg);
            },
            setAttribute: function (arg, arg2) {
                logCall("Document.createDocumentFragment.setAttribute", arg, arg2);
            },
        }, null, CONSTRUCTOR_TOKEN), 'Document.createDocumentFragment')
    },
    cloneNode: function (arg) {
        logCall("Document.cloneNode", arg);
        return {};
    },
    characterSet: 'UTF-8',
    charset: 'UTF-8'
}, 'Node')
createConstructor('HTMLDocument', true, [], {}, 'Document')
document = watch(new HTMLDocument({
    ...my_document, ...{
        childNodes: watch(new NodeList({
            length: 2,
            0: watch(new HTMLHtmlElement({
                name: "html",
            }, null, CONSTRUCTOR_TOKEN), 'document.childNodes.0'),
            1: watch(new HTMLHeadElement({}, null, CONSTRUCTOR_TOKEN), 'document.childNodes.1')
        }, null, CONSTRUCTOR_TOKEN), 'document.childNodes'),
        all: watch(new HTMLAllCollection({
            length: 971,
        }, null, CONSTRUCTOR_TOKEN), 'document.all'),
        head: watch(new HTMLHeadElement({}, null, CONSTRUCTOR_TOKEN), 'document.head'),
        body: watch(new HTMLBodyElement({
            removeChild: function (arg) {
                logCall("document.body.removeChild", arg);
            },
        }, null, CONSTRUCTOR_TOKEN), 'document.body'),
        documentElement: watch(new HTMLHtmlElement({
            style: watch(new CSSStyleDeclaration({
                backgroundColor: "rgb(255, 255, 255)",
                color: "rgb(0, 0, 0)",
                fontFamily: "Arial, Helvetica, sans-serif",
                fontSize: "16px",
                margin: "0px",
                padding: "0px",
                textAlign: "left",
            }, null, CONSTRUCTOR_TOKEN), 'document.documentElement.style'),
        }, null, CONSTRUCTOR_TOKEN), 'document.documentElement'),
        exitFullscreen: watch(function () {})
        // cookie: 'abRequestId=c42566e8-8bc8-58ea-9484-695c890b8466; a1=19b2777ebdbayllgwbezpl6sxw4h3kyxy8axq02e850000227828; webId=ecaf1b30da1f1afb95201e96d185daef; gid=yjDJWWWiSKvdyjDJWWWdDY8JfD0v11kEDduU0dY1KMCE4C28xqTvCA888JJWYJY8KSqJf8Jq; webBuild=5.0.7; websectiga=9730ffafd96f2d09dc024760e253af6ab1feb0002827740b95a255ddf6847fc8; sec_poison_id=dd1bdcfa-0179-40ac-afaf-824065c6e0e3; xsecappid=xhs-pc-web; loadts=1765959106317; unread={%22ub%22:%22691fd8bc000000001e0137c7%22%2C%22ue%22:%2269291173000000001f00734a%22%2C%22uc%22:29}'
    }
}, null, CONSTRUCTOR_TOKEN), 'document')

// ===== window原型绑定 =====
createConstructor('WindowProperties', true, [], {}, 'EventTarget')
createConstructor('Window', true, null, [], 'WindowProperties')
Object.setPrototypeOf(window, Window.prototype)
Object.assign(window, my_window)
window = watch(window, 'window')
window.document = document;
window.ActiveXObject = undefined
window.$_38aee177 = undefined
window.attachEvent = undefined
document.documentMode = undefined
// 创建 scripts 集合，包含11个带有 src 属性的 script 元素
const scriptsObj = {length: 11};
for (let i = 0; i < 11; i++) {
    scriptsObj[i] = {
        src: '',
        getAttribute: function (arg) {
            logCall("script.getAttribute", arg);
            if (arg === "r") {
                return "m"
            }
        },
    };
}
document.scripts = watch(new HTMLCollection(scriptsObj, null, CONSTRUCTOR_TOKEN), 'document.scripts')
window.shenjian = undefined
window.DOMParser = function () {
    console.log("--DOMParser--", ...arguments)
}
window.open = function () {
    console.log("--window.open--", ...arguments)
}
window.chrome = {
    "app": {
        "isInstalled": false,
        "InstallState": {
            "DISABLED": "disabled",
            "INSTALLED": "installed",
            "NOT_INSTALLED": "not_installed"
        },
        "RunningState": {
            "CANNOT_RUN": "cannot_run",
            "READY_TO_RUN": "ready_to_run",
            "RUNNING": "running"
        }
    }
};
window.loadts = new Date().getTime();
window.MouseEvent = function MouseEvent() {
};
window.xsecappid = 'xhs-pc-web'
window.addRequestInterceptor = function () {
    console.warn("addRequestInterceptor called but ignored");
};
window.DeviceMotionEvent = function DeviceMotionEvent() {
};
window.DeviceOrientationEvent = function DeviceOrientationEvent() {
}
window.requestAnimationFrame = function requestAnimationFrame() {
};
window.requestIdleCallback = function requestIdleCallback() {
};
window.HTMLFormElement = function () {
    this.init();
    return this.json;
}
window.indexedDB = watch({
    open: function () {
        // console.log("--indexedDB.open--", ...arguments)
    }
}, 'indexedDB')
window.Request = watch({}, 'Request')
window.monitor = watch({}, 'monitor')
window.unmonitor = watch({}, 'unmonitor')
window.RTCPeerConnection = function RTCPeerConnection() {};
window.webkitRTCPeerConnection = function webkitRTCPeerConnection() {};
window.MediaStreamTrack = function MediaStreamTrack() {};
window.webkitRequestFileSystem = function webkitRequestFileSystem() {};
window.crypto = {
    getRandomValues: function(typedArray) {
        for (let i = 0; i < typedArray.length; i++) {
            typedArray[i] = Math.floor(Math.random() * 256);
        }
        return typedArray;
    }
};
window.name = "";
document.location = location
Location = location

// ===== jQuery =====
!(function (win) {

    function JQ(selector) {
        const obj = {
            selector: selector,
            length: 0,

            on(type, cb) {
                // 不做真实事件绑定
                return obj;
            },

            val(v) {
                return v === undefined ? "" : obj;
            },

            text(v) {
                return v === undefined ? "" : obj;
            },

            css() {
                return obj;
            },

            append() {
                return obj;
            },

            attr() {
                return obj;
            }
        };

        return obj;
    }

    // jQuery 主函数
    function $(selector) {
        return JQ(selector);
    }

    // extend 扩展
    $.extend = function (target, source) {
        for (let k in source) target[k] = source[k];
        return target;
    };

    // ajaxSettings 作为对象
    $.ajaxSettings = {
        beforeSend: function (xhr) {
            xhr.setRequestHeader('x-xhs-appid', 'xhs-pc-web');
        }
    };

    // get / post 兼容
    $.get = $.post = function (url, data, cb) {
        // 假装异步但不执行
        cb && cb({});
    };

    $.ajax = function (opt) {
        // 假装异步
        opt && opt.success && opt.success({});
    };

    win.jQuery = win.$ = $;

})(window);

// ===== localStorage =====
localStorage = watch(new Storage({
    ...my_localStorage, ...{
        setItem: function (arg, value) {
            logCall("localStorage.setItem", arg, value);
            this[arg] = value;
        },
        getItem: function (arg) {
            logCall("localStorage.getItem", arg);
            return this[arg]
        },
        removeItem: function (arg) {
            logCall("localStorage.removeItem", arg);
        },
        clear: function () {
            logCall("localStorage.clear");
        }
    }
}, null, CONSTRUCTOR_TOKEN), 'localStorage')
window.localStorage = localStorage;

// ===== navigator =====
Navigator.prototype.connection = watch(new NetworkInformation(null, null, CONSTRUCTOR_TOKEN), 'navigator.connection')

// ===== XMLHttpRequest =====
XMLHttpRequest = function () {
    logCall("--XMLHttpRequest--", ...arguments)
}
XMLHttpRequest.prototype.open = function (f1) {
    logCall("open", ...arguments);
};
XMLHttpRequest.prototype.send = function (f1) {
    logCall("send", ...arguments);
};
XMLHttpRequest.prototype.setRequestHeader = function (f1) {
    logCall("setRequestHeader", ...arguments);
};
XMLHttpRequest.prototype.addEventListener = function (f1) {
    logCall("addEventListener", ...arguments);
};
XMLHttpRequest = watch(XMLHttpRequest, 'XMLHttpRequest')

// ===== websock =====
WebSocket = function () {
}
WebSocket = watch(WebSocket, 'WebSocket')
window.WebSocket = WebSocket

// ===== Interval =====
!(function () {
    setInterval_ = setInterval;
    // logToConsole("原函数已被重命名为setInterval_")
    setInterval = function (v1, v2) {
        logToConsole("--setInterval--", ...arguments)
        v1()
    }
    setInterval.toString = function () {
        logToConsole("有函数正在检测setInterval是否被hook");
        return "function setInterval() { [native code] }"
    };
})();
// ===== Timeout =====
!(function () {
    setTimeout_ = setTimeout;
    // logToConsole("原函数已被重命名为setTimeout_")
    setTimeout = function (v1, v2) {
        logToConsole("--setTimeout--", ...arguments)
        v1()
    }
    setTimeout.toString = function () {
        logToConsole("有函数正在检测setTimeout是否被hook");
        return "function setTimeout() { [native code] }";
    };
})();

// ===== Canvas =====
CanvasRenderingContext2D = {
    canvas: {},
    direction: "ltr",
    fillStyle: "#000000",
    filter: "none",
    font: "10px sans-serif",
    fontKerning: "auto",
    fontStretch: "normal",
    fontVariantCaps: "normal",
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    imageSmoothingEnabled: true,
    imageSmoothingQuality: "low",
    letterSpacing: "0px",
    lineCap: "butt",
    lineDashOffset: 0,
    lineJoin: "miter",
    lineWidth: 1,
    miterLimit: 10,
    shadowBlur: 0,
    shadowColor: "rgba(0, 0, 0, 0)",
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    strokeStyle: "#000000",
    textAlign: "start",
    textBaseline: "alphabetic",
    textRendering: "auto",
    wordSpacing: "0px",
    getImageDate: function () {
        return 'function getImageData() { [native code] }'
    }
};
my_canvas = {
    getContext: function (arg) {
        if (arg === "2d") {
            return CanvasRenderingContext2D
        }
    },
    toDataURL: function () {
        return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACWCAYAAABkW7XSAAAAAXNSR0IArs4c6QAABGJJREFUeF7t1AEJAAAMAsHZv/RyPNwSyDncOQIECEQEFskpJgECBM5geQICBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAAYPlBwgQyAgYrExVghIgYLD8AAECGQGDlalKUAIEDJYfIEAgI2CwMlUJSoCAwfIDBAhkBAxWpipBCRAwWH6AAIGMgMHKVCUoAQIGyw8QIJARMFiZqgQlQMBg+QECBDICBitTlaAECBgsP0CAQEbAYGWqEpQAgQdWMQCX4yW9owAAAABJRU5ErkJggg=='
    },
}
window.canvas = watch(my_canvas, 'canvas')
window.HTMLCanvasElement.prototype.getContext = function () {
    return {
        fillRect: () => {
        },
        clearRect: () => {
        },
        getImageData: () => ({data: new Array(40000).fill(0)}),
        putImageData: () => {
        },
        createImageData: () => [],
        setTransform: () => {
        },
        drawImage: () => {
        },
        save: () => {
        },
        fillText: () => {
        },
        restore: () => {
        },
        beginPath: () => {
        },
        moveTo: () => {
        },
        lineTo: () => {
        },
        closePath: () => {
        },
        stroke: () => {
        },
        translate: () => {
        },
        scale: () => {
        },
        rotate: () => {
        },
        arc: () => {
        },
        fill: () => {
        },
        measureText: () => ({width: 42}),
        transform: () => {
        },
        drawFocusIfNeeded: () => {
        },
        strokeRect: () => {
        },
        createLinearGradient: () => ({
            addColorStop: () => {
            },
        }),
        font: "",
        fillStyle: "",
        strokeStyle: "",
        lineWidth: 1
    };
};

// 递归代理
if (IS_RECURSION_PROXY) {
    IS_LOG = false;
    deep_watch(proxy_array)
}
