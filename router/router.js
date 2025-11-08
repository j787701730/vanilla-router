import { getHash, render, routerFormat } from "./utils.js";

class Router {
  router = new Map();
  constructor(routes) {
    const hash = getHash();
    this.router = routerFormat(routes);
    console.log(this.router);
    // console.log(getURLSearchParams().get('a'));

    if (this.router.has(hash)) {
      const item = this.router.get(hash);
      render(item);
    } else if (hash) {
      if (this.router.has("*")) {
        const item = this.router.get("*");
        render(item);
      }
    } else {
      const item = this.router.get(this.router.keys().next().value);
      render(item);
    }

    window.addEventListener("hashchange", () => location.reload());
  }
}

export default Router;
