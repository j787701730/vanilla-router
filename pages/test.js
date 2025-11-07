import { ajaxFile, setInnerHTML } from "../router/utils.js";
import { log } from "./test_mode.js";

$(".btn").on("click", () => {
  log("text");
});

ajaxFile("../pages/components/form.html").then((res) => {
  setInnerHTML($(".form-box")[0], res);
});
