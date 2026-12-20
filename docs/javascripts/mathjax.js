window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"], ["$", "$"]],
    displayMath: [["\\[", "\\]"], ["$$", "$$"]],
    processEscapes: true,
    processEnvironments: true,
    packages: { "[+]": ["mhchem", "color"] }
  },
  options: {
    ignoreHtmlClass: "tex2jax_ignore|mathjax_ignore",
    processHtmlClass: "arithmatex|arithmatex-box"
  },
  chtml: {
    scale: 1.08,
    matchFontHeight: false
  },
  svg: {
    scale: 1.08,
    matchFontHeight: false
  },
  loader: {
    load: ["[tex]/mhchem", "[tex]/color"]
  },
  startup: {
    pageReady: () => {
      return MathJax.startup.defaultPageReady().then(() => {
        document.body.setAttribute("data-mathjax-ready", "true");
      });
    }
  }
};
