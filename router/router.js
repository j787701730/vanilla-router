import { getHash, render } from "./utils.js";

class Router {
  router = new Map();
  constructor(routes) {
    const hash = getHash();
    routes.forEach((el) => {
      this.router.set(`${el.path}`, { ...el });
      (Array.isArray(el.children) ? el.children : []).forEach((ell, i) => {
        if (i == 0) {
          this.router.set(`${el.path}`, { ...el, ...ell });
        }
        this.router.set(`${el.path}${ell.path}`, { ...el, ...ell });
      });
    });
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
