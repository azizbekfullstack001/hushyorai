"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuth = exports.AuthProvider = void 0;
var react_1 = require("react");
var AuthContext = (0, react_1.createContext)(null);
var AuthProvider = function (_a) {
    var children = _a.children;
    // Brauzer xotirasidan tekshiramiz (sahifa yangilansa ham login o'chmasligi uchun)
    var _b = (0, react_1.useState)(function () {
        var savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    }), user = _b[0], setUser = _b[1];
    var login = function (userData) {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };
    var logout = function () {
        setUser(null);
        localStorage.removeItem('user');
    };
    return (<AuthContext.Provider value={{ user: user, login: login, logout: logout }}>
            {children}
        </AuthContext.Provider>);
};
exports.AuthProvider = AuthProvider;
var useAuth = function () { return (0, react_1.useContext)(AuthContext); };
exports.useAuth = useAuth;
