# 原生 js 实现 hash 路由

## 创建路由数据

```
import Router from "./router/router.js";

const routes = [
  {
    path: "/index",
    layout: "./pages/layout.html",
    title: "",
    children: [
      {
        title: "首页Index",
        path: "/index",
        component: "./pages/test.html",
      },
      {
        title: "首页Home",
        path: "/home",
        component: "./pages/home.html",
      },
    ],
  },
  {
    path: "*",
    title: "错误页面",
    layout: "./pages/error.html",
    // ! 可以不写 children 这层
    children: [
      {
        title: "错误",
        path: "",
        component: "",
      },
    ],
  },
];

new Router(routes);

```
