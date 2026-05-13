/*
整理 by youzi_spider
这里会模拟浏览器八大对象中静态数据比较多的对象
不同于window等,原型方法不是很多
下面有navigator的方法原型链，这里模拟
*/

require('./6.utlis.js')
require('./7.static_data.js')
// ===== 模拟浏览器对象 =====
Navigator = function (){}
Location = function (){}
Screen = function (){}
History = function (){}
SessionStorage = function (){}

// ===== 浏览器对象方法定义 =====
// ===== navigator =====
function PermissionStatus() {this.state = "denied";this.then = function then() {};}
function Permissions() {}
Permissions.prototype.query = function query() {
    return Promise.resolve(new PermissionStatus())
};
Navigator.prototype.permissions = new Permissions();

// ===== location =====

// ===== screen =====

// ===== history =====

History.prototype.back = function back() {
};
History.prototype.forward = function forward() {
};
History.prototype.go = function go() {
};
History.prototype.pushState = function pushState() {
};
History.prototype.replaceState = function replaceState() {
};

// ===== sessionStorage =====


// ===== 检测并注入静态数据 =====
try {
    Navigator.prototype[Symbol.toStringTag] = "Navigator";
    injectProperties(Navigator.prototype, my_navigator, "Navigator");
    navigator = watch(new Navigator({}), "navigator")
    Navigator = watch(Navigator, 'Navigator')

    Location.prototype[Symbol.toStringTag] = "Location";
    injectProperties(Location.prototype, my_location, "Location");
    location = watch(new Location(), "location")
    Location = watch(Location, 'Location')

    Screen.prototype[Symbol.toStringTag] = "Screen";
    injectProperties(Screen.prototype, my_screen, "Screen");
    screen = watch(new Screen(), "screen")
    Screen = watch(Screen, 'Screen')

    History.prototype[Symbol.toStringTag] = "History";
    injectProperties(History.prototype, my_history, "History");
    history = watch(new History(), "history")
    History = watch(History, 'History')

    SessionStorage.prototype[Symbol.toStringTag] = "SessionStorage";
    injectProperties(SessionStorage.prototype, my_sessionStorage, "SessionStorage");
    sessionStorage = watch(new SessionStorage(), "sessionStorage")
    SessionStorage = watch(SessionStorage, 'SessionStorage')
} catch (e) {
    console.log(e)
    console.log("===<<清先去static_data.js 里面注入静态数据>>==")
    console.log("===<<清先去static_data.js 里面注入静态数据>>==")
    console.log("===<<清先去static_data.js 里面注入静态数据>>==")
}

// 测试
// console.log(navigator.hasOwnProperty('userAgent'));
// console.log(navigator.userAgent);
// console.log(navigator)