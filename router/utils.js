/** 添加js脚本 */
export const addScript = (path) => {
  if (path && typeof path == "string") {
    const newScript = document.createElement("script");
    newScript.type = "module";
    newScript.src = path;
    document.body.appendChild(newScript);
  }
};

/** 获取hash */
export const getHash = () => {
  let { hash } = location;
  if (hash.startsWith("#")) {
    hash = hash.slice(1);
  }
  if (hash.includes("?")) {
    hash = hash.slice(0, hash.indexOf("?"));
  }
  if (hash.endsWith("/")) {
    hash = hash.slice(0, hash.length - 1);
  }
  return hash;
};

/** 获取查询参数 */
export const getURLSearchParams = () => {
  const { hash } = location;
  const params = hash.includes("?") ? hash.slice(hash.indexOf("?")) : "";
  return new URLSearchParams(params);
};

/** 请求文件 */
export const ajaxFile = async (url) => {
  // const path = `${url}`.startsWith(".") ? url : `.${url}`;

  return fetch(url).then((res) => {
    if (res.ok) {
      return res.text();
    }
    console.error(`${url} 文件获取失败`);
    return "";
  });
};

/** 设置innerHTML并执行JavaScript */
export const setInnerHTML = (dom, html) => {
  dom.innerHTML = html;
  Array.from(dom.querySelectorAll("script") || []).forEach((oldScriptEl) => {
    const newScriptEl = document.createElement("script");
    Array.from(oldScriptEl.attributes).forEach((attr) => {
      newScriptEl.setAttribute(attr.name, attr.value);
    });
    const scriptText = document.createTextNode(oldScriptEl.innerHTML);
    newScriptEl.appendChild(scriptText);
    oldScriptEl.parentNode.replaceChild(newScriptEl, oldScriptEl);
  });
};

export const routerFormat = (routes) => {
  const router = new Map();
  routes.forEach((el) => {
    router.set(`${el.path}`, { ...el });
    (Array.isArray(el.children) ? el.children : []).forEach((ell, i) => {
      if (i == 0) {
        router.set(`${el.path}`, { ...el, ...ell });
      }
      router.set(`${el.path}${ell.path}`, { ...el, ...ell });
    });
  });
  return router;
};

/** 路由渲染 */
export const render = (data) => {
  const arr = [];
  if (data?.layout) {
    arr.push(ajaxFile(data.layout));
  }
  if (data?.component) {
    arr.push(ajaxFile(data.component));
  }
  if (arr.length) {
    Promise.all(arr).then((res) => {
      const html = `${res[0]}`.replace("<Outlet />", res[1] || "");
      setInnerHTML(document.querySelector("#app"), html);
    });
  }
  document.title = data?.title || "";
};
