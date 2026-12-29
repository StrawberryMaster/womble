// Separate from the tooltips, this is just the hover tooltips when
// checking the map. Taken from TTNW and rewritten for OBN Deluxe
class ChartEnhancer {
  static sheet = new CSSStyleSheet();
  static stylesInjected = false;

  constructor() {
    this.lastTarget = null;
    this.observer = null;
    this.observeRoot = null;
    this.initializeStyles();
    this.initializeReplacements();
    this.init();
  }

  initializeStyles() {
    if (ChartEnhancer.stylesInjected) return;

    ChartEnhancer.sheet.replaceSync(`
      .ce-tooltip-container {
        cursor: help;
        opacity: 1;
        border-bottom: 1px dotted darkblue;
      }

      .ce-tooltip {
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease, visibility 0s 0.3s;

        position: absolute;
		top: 6.4em; /* 50% */
		right: calc(20.5% + 12px); /* 100% */
        /*transform: translateY(-50%);
        margin-right: 10px;*/
        z-index: 10;

        background-color: #d3d3d3;
        color: #000000;
        font-family: Univers, Arial, sans-serif !important;
        font-style: normal !important;
        padding: 8px;
        border-radius: 6px;
        box-sizing: border-box;

        width: 200px;
        text-align: center;
        line-height: 1.2;

        box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
      }

      .ce-tooltip-container:hover .ce-tooltip {
        visibility: visible;
        opacity: 1;
        pointer-events: auto;
        transition-delay: 0s;
      }

      .ce-tooltip img {
        display: block;
        max-width: 50%;
        height: auto;
        margin: 0 auto 10px;
      }

      .ce-tooltip .ce-position {
        font-size: 13px;
        font-weight: bold;
        margin: 2px 0;
        text-align: center;
        color: #000000;
      }

      .ce-tooltip .ce-name {
        font-size: 15px;
        font-weight: bold;
        margin: 3px 0;
        text-align: center;
        color: #000000;
      }

      .ce-tooltip .ce-desc {
        font-size: 12px;
        font-weight: normal;
        margin: 2px 0;
        text-align: left;
        line-height: 1.25;
        color: #000000;
      }
    `);

    document.adoptedStyleSheets = [
      ...document.adoptedStyleSheets,
      ChartEnhancer.sheet
    ];

    ChartEnhancer.stylesInjected = true;
  }

  createTooltip(text, { img, title, name, desc }) {
    const imgHtml = img ? `<img data-src="${img}" alt="${title || text}" decoding="async">` : '';
    const positionHtml = name ? `<div class="ce-position">${name}</div>` : '';
    const nameHtml = title ? `<div class="ce-name">${title}</div>` : '';
    const descHtml = desc ? `<div class="ce-desc">${desc}</div>` : '';

    return `<span class="ce-tooltip-container">${text}<span class="ce-tooltip">` +
      `${imgHtml}${positionHtml}${nameHtml}${descHtml}` +
      `</span></span>`;
  }

  initializeReplacements() {
    this.replacements = new Map([
      ["Obama", this.createTooltip("Obama", {
        img: "https://www.readingthepictures.org/files/2011/05/Obama-Consequentialist-%C2%A9Martin-Schoeller1.jpg",
        title: "Barack Obama",
        name: "President",
        desc: "Despite everything, it's still you."
      })],
      ["Huntsman", this.createTooltip("Huntsman", {
        img: "https://file.garden/aNtAfG887DiA_7lO/Obamanation/58V9All.jpeg",
        title: "Jon Huntsman",
        name: "Governor",
        desc: "You're not gonna lose to him, will you?"
      })],
      ["Perry", this.createTooltip("Perry", {
        img: "https://m.wsj.net/video/20111110/111011hubamgopdebate/111011hubamgopdebate_640x360.jpg",
        title: "Rick Perry",
        name: "Governor",
        desc: "The, uhh... oops, um..."
      })],
      ["Romney", this.createTooltip("Romney", {
        img: "https://external-preview.redd.it/f_2HrcM9XDxNfHnCxK2HbMEmlHBGZFFHt8TsJ96s-60.jpg?auto=webp&s=e2fd2d990434b8aa726e045a0661cfea0ea3b3bb",
        title: "Mitt Romney",
        name: "Former Governor",
        desc: "Rmoney."
      })],
      ["Santorum", this.createTooltip("Santorum", {
        img: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Paper_bag_Rick_Santorum_caricature.jpg",
        title: "Rick Santorum",
        name: "Former Senator",
        desc: "Looking different, huh."
      })],
      ["Gingrich", this.createTooltip("Gingrich", {
        img: "https://media.vanityfair.com/photos/54ca9663a298661966ed5d52/master/w_1600%2Cc_limit/image.jpg",
        title: "Newt Gingrich",
        name: "Former Speaker",
        desc: "Beam me up, Newtie."
      })],
      ["Bachmann", this.createTooltip("Bachmann", {
        img: "https://i.guim.co.uk/img/static/sys-images/Guardian/About/General/2011/8/14/1313348375870/Michele-Bachmann-Tea-Part-007.jpg?width=465&dpr=1&s=none&crop=none",
        title: "Michele Bachmann",
        name: "Representative",
        desc: "<i>Deuteronomy 21:18-21</i>"
      })],
      ["Paul", this.createTooltip("Paul", {
        img: "https://static01.nyt.com/images/2012/01/07/us/SUB-CAMPAIGN/SUB-CAMPAIGN-articleLarge.jpg?quality=75&auto=webp&disable=upscale",
        title: "Ron Paul",
        name: "Representative",
        desc: "I don't even know anymore."
      })],
      ["Johnson", this.createTooltip("Johnson", {
        img: "https://preview.redd.it/favorite-3rd-party-candidates-v0-jp3ga95ws6hc1.jpeg?width=640&crop=smart&auto=webp&s=788dd2dffc2b49c81f4e2b4608e9406bed4bedb",
        title: "Gary Johnson",
        name: "Former Governor",
        desc: "Used to call you on your shellphone."
      })],
      ["Eastwood", this.createTooltip("Eastwood", {
        img: "https://s.wsj.net/public/resources/images/BN-MB166_mcgurn_M_20160111164344.jpg",
        title: "Clint Eastwood",
        name: "Actor",
        desc: "Touring with Flimsy Steve, so he couldn't make it."
      })],
      ["Goode", this.createTooltip("Goode", {
        img: "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/JMVAANAADUI6FO7Q4M5U5YXQ5A&w=1800&h=1800",
        title: "Virgil Goode",
        name: "Former Representative",
        desc: "Aiming for a comeback he just won't get."
      })],
      ["Voight", this.createTooltip("Voight", {
        img: "https://media.lasvegassun.com/media/img/photos/2009/06/14/CineVegas.Final.003_t1000.jpg?c76bf34eada957f64a0b14990027a576ff9bf379",
        title: "Jon Voight",
        name: "Actor",
        desc: "You're a better actor than him."
      })],
      ["Ventura", this.createTooltip("Ventura", {
        img: "https://m.media-amazon.com/images/M/MV5BNzVlZjBmMGItYWFjZi00MDMxLTg3ZmEtN2M1MTc3Y2JhN2JiXkEyXkFqcGc@._V1_.jpg",
        title: "Jesse Ventura",
        name: "Actor",
        desc: "The former governor?"
      })],
      ["Stein", this.createTooltip("Stein", {
        img: "https://external-preview.redd.it/I9NCG_OvRYbF4TtDSg2mbxGz8d3cd3EvKKAXnzHAQDw.png?width=320&crop=smart&auto=webp&s=dfb4479d5a840dc1ac376d02173fbec35d7a65d6",
        title: "Jill Stein",
        name: "Environmentalist",
        desc: "Will be back four years from now."
      })],
      ["Frye", this.createTooltip("Frye", {
        img: "https://imgc.artprintimages.com/img/print/punky-brewster_u-l-prrdva0.jpg?artHeight=550&artPerspective=n&artWidth=550&background=fbfbfb",
        title: "Soleil Moon Frye",
        name: "Actress",
        desc: "Punky?"
      })],
      ["Sarandon", this.createTooltip("Sarandon", {
        img: "https://i.guim.co.uk/img/media/7ec54861ca98ab5e86f309ef7c3dd288dd1e9dd3/65_0_7137_4281/master/7137.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=6b77f1727d425c659b929fdc0c970095",
        title: "Susan Sarandon",
        name: "Actress",
        desc: "You don't know what she's doing here."
      })],
      ["Barr", this.createTooltip("Barr", {
        img: "https://ichef.bbci.co.uk/news/480/cpsprodpb/54CE/production/_101801712_gettyimages-149830489.jpg.webp",
        title: "Roseanne Barr",
        name: "Actress",
        desc: "Dreams not yet shattered."
      })],
      ["Nixon", this.createTooltip("Nixon", {
        img: "https://harpersbazaar.com.au/wp-content/uploads/2023/07/miranda-hobbes.jpg",
        title: "Cynthia Nixon",
        name: "Actress",
        desc: "It's okay, she's on Valium."
      })]
    ]);

    // pre-parse tooltip HTML into reusable <template> fragments
    this.templates = new Map();
    for (const [key, html] of this.replacements) {
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      this.templates.set(key, tpl);
    }

    const escapedKeys = Array.from(this.replacements.keys())
      .sort((a, b) => b.length - a.length)
      .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    const pattern = `\\b(${escapedKeys.join('|')})\\b`;
    this.testRegex = new RegExp(pattern);
    this.matchRegex = new RegExp(pattern, 'g');
  }

  processChart(element) {
    // collect matching text nodes before mutating DOM
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent || parent.closest('.ce-tooltip-container, script, style')) {
          return NodeFilter.FILTER_REJECT;
        }
        return this.testRegex.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      }
    });

    const matches = [];
    let current;
    while ((current = walker.nextNode())) {
      matches.push(current);
    }
    if (matches.length === 0) return;

    this.observer?.disconnect();
    try {
      for (const textNode of matches) {
        const text = textNode.nodeValue;
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;

        this.matchRegex.lastIndex = 0;
        let match;
        while ((match = this.matchRegex.exec(text)) !== null) {
          if (match.index > lastIndex) {
            fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
          }
          fragment.appendChild(this.templates.get(match[1]).content.cloneNode(true));
          lastIndex = this.matchRegex.lastIndex;
        }

        if (lastIndex < text.length) {
          fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
        }

        textNode.replaceWith(fragment);
      }
    } finally {
      this.observe();
    }
  }

  observe() {
    if (this.observer && this.observeRoot) {
      this.observer.observe(this.observeRoot, { childList: true, subtree: true });
    }
  }

  init() {
    this.observeRoot = document.getElementById("game_window") || document.body;
	
	this.onPointerEnter = (e) => {
      const img = e.target.closest?.('.ce-tooltip-container')?.querySelector('img[data-src]');
      if (img) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
    };
    this.observeRoot.addEventListener('pointerenter', this.onPointerEnter, true);

    this.observer = new MutationObserver((mutations) => {
      const element = document.getElementById("overall_result");
      if (!element) {
        this.lastTarget = null;
        return;
      }

      // skip unrelated mutations when #overall_result is already present
      if (element === this.lastTarget) {
        const touched = mutations.some(m => m.addedNodes.length > 0 && element.contains(m.target));
        if (!touched) return;
      } else {
        this.lastTarget = element;
      }

      this.processChart(element);
    });

    // if #overall_result already exists
    const existing = document.getElementById("overall_result");
    if (existing) {
      this.lastTarget = existing;
      this.processChart(existing);
    }

    this.observe();
  }

  destroy() {
    this.observer?.disconnect();
    this.observer = null;
	
	if (this.observeRoot && this.onPointerEnter) {
      this.observeRoot.removeEventListener('pointerenter', this.onPointerEnter, true);
    }
  }
}

const chartEnhancer = new ChartEnhancer();