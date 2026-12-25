// Mermaid 初始化（mkdocs-material）
// material + pymdownx.superfences 会输出 <pre class="mermaid"><code>...</code></pre>
// mermaid.js 默认只渲染 <div class="mermaid"> 或纯文本 <pre>，
// 所以这里先把它转成 <div class="mermaid"> 再渲染。
(function () {
  function prepareMermaidBlocks() {
    document.querySelectorAll("pre.mermaid, div.mermaid").forEach(function (el) {
      // 取出内部纯文本（含 <code> 包裹时也能拿到原文）
      var text = el.textContent;
      var div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = text;
      el.replaceWith(div);
    });
  }

  function currentScheme() {
    var node = document.querySelector("[data-md-color-scheme]");
    if (node) {
      var s = node.getAttribute("data-md-color-scheme");
      return s === "slate" ? "dark" : "default";
    }
    return "default";
  }

  function render() {
    if (typeof mermaid === "undefined") return;
    prepareMermaidBlocks();
    mermaid.initialize({
      startOnLoad: false,
      theme: currentScheme(),
      flowchart: { useMaxWidth: true }
    });
    mermaid.run({ querySelector: ".mermaid" });
  }

  var doc$ = window.document$; // mkdocs-material 暴露的 RxJS Subject
  if (doc$) {
    doc$.subscribe(render);
  } else {
    document.addEventListener("DOMContentLoaded", render);
  }
})();
