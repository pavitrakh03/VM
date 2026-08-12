/* ===========================================================
   THE THEATRE OF RETAIL
   A Chronological Study of Visual Merchandising Practices
   Slide data + render engine
   =========================================================== */

const IMG = (name) => `assets/img/${name}`;

/* ---------- SLIDE DATA ---------------------------------------------- */
/* act: groups slides for the marquee-bulb rail + colour theme
   layout: which template renders it                                    */

const SLIDES = [

// 0 ------------------------------------------------ TITLE
{
  act:'prologue', layout:'curtain-title',
  eyebrow:'A Lecture in Retail History',
  title:'The Theatre of Retail',
  sub:'A Chronological Study of Visual Merchandising Practices',
  meta:'From the barter economy of pre-17th-century India to the sensor-lit windows of the 21st century — how retailers learned to turn a store into a stage.',
  credit:'Based on the research of Dr. Aditya Upadhyay, Mansarovar Global University, Bhopal · IJNRD, Vol. 8, Issue 6, 2023'
},

// 1 ------------------------------------------------ PROLOGUE QUOTE
{
  act:'prologue', layout:'statement',
  eyebrow:'Prologue',
  quote:'“For a Visual Merchandiser, a store is like a theatre. The walls and floor are the stage. Lighting, fixtures and visual communication build the set — and the merchandise plays the characters in the show.”',
  cite:'Upadhyay et al., 2017'
},

// 2 ------------------------------------------------ RETAILING DEFINED
{
  act:'prologue', layout:'content',
  eyebrow:'Setting the Scene · 01',
  title:'What is Retailing?',
  lede:'Selling small quantities to many, rather than large quantities to few.',
  body:[
    'Retailing is the process of selling consumer goods or services to the end user — even when the person buying isn\'t always the one who ultimately consumes the product.',
    'It differs from wholesaling: wholesale moves large volumes to a handful of buyers, while retail moves small quantities to a very large number of customers, through many different channels of distribution.'
  ]
},

// 3 ------------------------------------------------ MARKETING'S DILEMMA
{
  act:'prologue', layout:'content',
  eyebrow:'Setting the Scene · 02',
  title:'The Retailer\'s Dilemma',
  lede:'Why the 4 Ps aren\'t enough once you own a store.',
  body:['A retailer often cannot change the <strong class="hl">product</strong>, rarely controls <strong class="hl">price</strong>, cannot easily relocate <strong class="hl">place</strong>, and can\'t run <strong class="hl">promotion</strong> on everything, all the time.'],
  list:[
    'Product — usually fixed by the manufacturer',
    'Price — often market-linked, beyond the retailer\'s control',
    'Place — moving location isn\'t a realistic lever',
    'Promotion — can\'t discount every item, every day'
  ],
  tail:'What\'s left is the store itself — the ground on which the retailer plays the one trick still in their hands: <strong class="hl">Visual Merchandising</strong>.'
},

// 4 ------------------------------------------------ VM DEFINED
{
  act:'prologue', layout:'statement',
  eyebrow:'Setting the Scene · 03',
  quote:'“Visual Merchandising is the art of presentation — it puts the merchandise in focus, educates the customer, creates desire, and finally augments the selling process.”',
  cite:'Mohan & Ojha, 2014'
},

// 5 ------------------------------------------------ RESEARCH SNAPSHOT
{
  act:'prologue', layout:'cardgrid',
  eyebrow:'About This Study',
  title:'How the Research Was Built',
  cards:[
    {n:'Objective', h:'Trace the evolution', p:'Understand how VM evolved and assess the work done on it so far, studying the different methods retailers have used to showcase products.'},
    {n:'Gap', h:'No connected timeline', p:'Prior literature covered isolated eras or techniques — nobody had linked barter-era trade to today\'s digital storefront in one continuous story.'},
    {n:'Method', h:'Integrative + observational', p:'A descriptive, integrative review of secondary sources (papers, books, articles) combined with first-hand observation of prominent stores, especially in India.'},
    {n:'Scope', h:'17th century → today', p:'The journey of VM from an intuitive 17th-century art into a data-driven 21st-century retail science.'}
  ]
},

// 6 ------------------------------------------------ ACT I DIVIDER
{
  act:'act1', layout:'divider',
  actLabel:'Act I', actYears:'Pre-17th Century',
  title:'The Barter Stage',
  desc:'Before currency, before shopfronts — the earliest instinct to display goods attractively.'
},

// 7 ------------------------------------------------ PRE-17TH FEATURE
{
  act:'act1', layout:'feature',
  eyebrow:'Pre-17th Century',
  title:'Open Markets & the Barter Economy',
  body:[
    'Indian retailing of lifestyle goods stretches back to prehistory — excavations at Mohenjo-Daro and Harappa reveal ornaments, apparel, footwear, handicrafts and sculpture (Nehru, 1950).',
    'With no currency in use, traders bartered directly: a farmer\'s wheat for cloth, a potter\'s pots for vegetables. Both sides simply had to agree the goods were of equal worth.',
    'These were temporary, open-air gatherings — today\'s <strong class="hl">haat bazaars</strong>, village melas and weekly mandis still look much like their ancestors.'
  ],
  img:IMG('fig01_haat_bazaar_orissa.jpg'),
  cap:'A local <b>haat bazaar</b> in Orissa, where tribal communities still trade by barter today. <i>Source: Author</i>'
},

// 8 ------------------------------------------------ PRE-17TH CHARACTERISTICS
{
  act:'act1', layout:'cardgrid',
  eyebrow:'Pre-17th Century · Reading the Stage',
  title:'What Passed for Visual Merchandising',
  intro:'No shelves, no shopfronts, no price tags — yet traders already understood one enduring principle: goods that look better sell first.',
  cards:[
    {n:'01', h:'Neat arrangement', p:'Products were laid out carefully rather than dumped, because neatness visibly drew interest.'},
    {n:'02', h:'Best goods up front', p:'Fresh produce, bright fabric and polished ware were placed exactly where the eye would land first.'},
    {n:'03', h:'Colour attraction', p:'Bright textiles, ornaments and flowers pulled attention long before anyone had a word for "colour psychology."'},
    {n:'04', h:'Product accessibility', p:'Customers could inspect goods before exchanging them — an early foundation of shopper trust.'}
  ]
},

// 9 ------------------------------------------------ ACT II DIVIDER
{
  act:'act2', layout:'divider',
  actLabel:'Act II', actYears:'1600 – 1699',
  title:'A Roof Over the Trade',
  desc:'Temporary stalls give way to the first permanent shopfronts.'
},

// 10 ----------------------------------------------- 17TH CENTURY FEATURE
{
  act:'act2', layout:'feature',
  eyebrow:'17th Century',
  title:'Permanent Shops Arrive',
  body:[
    'Traders began converting the ground floors of their own homes into shops — no longer waiting for the next weekly market to sell.',
    '<strong class="hl">Banaras</strong>, said to be India\'s oldest living city, is the paper\'s standout example: continuous pilgrim traffic turned house-fronts into food stalls and tea shops that, in many cases, are still trading generations later.',
    'Displays stayed practical rather than decorative — but for the first time, products sat near the entrance so passers-by could see them, and similar goods began to be grouped together.'
  ],
  img:IMG('fig02_chai_shop_banaras.jpg'),
  cap:'A local <b>chai (tea) shop</b> on the streets of Banaras, India — a living descendant of the 17th-century roadside stall.'
},

// 11 ----------------------------------------------- ACT III DIVIDER
{
  act:'act3', layout:'divider',
  actLabel:'Act III', actYears:'1700 – 1799',
  title:'The Window Learns to Speak',
  desc:'Plate glass arrives — and retail begins its long shift from talking to showing.'
},

// 12 ----------------------------------------------- 18TH CENTURY GLASS
{
  act:'act3', layout:'content',
  eyebrow:'18th Century',
  title:'Glass Windows Change Everything',
  lede:'For the first time, people on the street could see inside a shop without opening the door.',
  body:[
    'As plate glass became more available, retailers installed larger front windows. Before this, small openings and solid doors kept the interior hidden entirely.',
    'The window itself became a silent advertisement — natural daylight flooded in, shops looked larger and more welcoming, and curiosity did the rest.'
  ],
  list:[
    'Increased visibility of products from the street',
    'More natural daylight inside the store',
    'Shops appeared larger, brighter, more inviting',
    'Free publicity — passers-by browsed without entering'
  ]
},

// 13 ----------------------------------------------- 18TH CENTURY SHIFT
{
  act:'act3', layout:'split-list',
  eyebrow:'18th Century · The Turn',
  title:'From Verbal to Visual',
  leftHead:'Still true, mostly',
  leftList:[
    'Merchandise stayed in the back room',
    'A customer named what they wanted; the shopkeeper fetched it',
    'Comparison shopping and browsing were essentially impossible',
    'Sales depended on the retailer\'s persuasive skill'
  ],
  rightHead:'What was new',
  rightList:[
    'Selected items began appearing near the shopfront',
    'Customers formed judgments before ever speaking to staff',
    'The idea of a "sensory experience" was born',
    'The store itself became a form of communication'
  ],
  tail:'It was still a simple, functional stage — but the eighteenth century had planted the seed every later window display would grow from.'
},

// 14 ----------------------------------------------- ACT IV DIVIDER
{
  act:'act4', layout:'divider',
  actLabel:'Act IV', actYears:'1800 – 1899',
  title:'The Golden Age',
  desc:'Arcades, expositions, department stores and the birth of the professional window-dresser — retail becomes spectacle.'
},

// 15 ----------------------------------------------- ARCADES GALLERY
{
  act:'act4', layout:'gallery',
  eyebrow:'19th Century · Architecture',
  title:'Arcades — Shopping Under Glass',
  body:'Covered iron-and-glass passages lined with shops on both sides let customers browse in comfort, whatever the weather — a new architecture built purely to extend the time people spent shopping. Expensive to build and maintain, arcades eventually gave way to department stores and, later, malls.',
  images:[
    {src:IMG('fig03_arcade_brussels.jpg'), cap:'Galeries Royales Saint-Hubert, Brussels — c. 1890'},
    {src:IMG('fig04_arcade_birmingham.jpg'), cap:'A shopping arcade in Birmingham — c. 1900'}
  ]
},

// 16 ----------------------------------------------- GRAND EXPOSITIONS
{
  act:'act4', layout:'feature',
  eyebrow:'19th Century · Spectacle',
  title:'Grand Expositions',
  body:[
    'Theme-based fairs on a colossal scale, staged only in a handful of great cities — merchandise displayed openly under motifs borrowed from Hindu temples, pagodas, and Chinese, Japanese and Sudanese architecture.',
    'The most famous of them all: <strong class="hl">The Great Exhibition at Crystal Palace, London, 1851</strong> — proof that architecture, design and product presentation could be fused to hold an audience of thousands.'
  ],
  img:IMG('fig05_crystal_palace_1851.jpg'),
  cap:'The Great Exhibition at Crystal Palace, 1851 — commerce staged as spectacle.'
},

// 17 ----------------------------------------------- BON MARCHE
{
  act:'act4', layout:'feature', reverse:true,
  eyebrow:'19th Century · A First',
  title:'Au Bon Marché — the World\'s First Department Store',
  body:[
    'Opened in 1852 by Aristide Boucicaut, "Le Bon Marché" — "the good deal" — sold every kind of merchandise under one roof, and, crucially, invited customers to <strong class="hl">wander freely</strong> rather than wait to be served.',
    'For the first time, women could complete an entire household shop in one visit. Prices were marked clearly, goods displayed attractively — and the store became a talking point across France, then the world (Sabes, 2017).',
    'It remains open today, now part of the LVMH luxury group.'
  ],
  img:IMG('fig06_bon_marche_paris.jpg'),
  cap:'Au Bon Marché, Paris — the department store that rewrote the rules of retail.'
},

// 18 ----------------------------------------------- MARSHALL FIELD'S
{
  act:'act4', layout:'feature',
  eyebrow:'19th Century · A Format Matures',
  title:'Marshall Field\'s and the Window Display',
  body:[
    'Chicago\'s Marshall Field\'s, founded in 1852, was the first store credited with introducing a dedicated <strong class="hl">window display</strong> — soon expanded to twin windows flanking the entrance.',
    'Before this era, merchandise was simply folded and stacked on tables or shelves, requiring a salesperson to access anything — an arrangement that did almost nothing for impulse buying.'
  ],
  img:IMG('fig11_marshall_field_chicago.jpg'),
  cap:'Inside Marshall Field & Company, Chicago, Illinois.'
},

// 19 ----------------------------------------------- SELFRIDGE
{
  act:'act4', layout:'feature', reverse:true,
  eyebrow:'19th–20th Century · A New Habit',
  title:'Selfridge Invents Window Shopping',
  body:[
    'Harry Gordon Selfridge left his display lights burning after closing time — so theatre-goers walking home in the evening could still enjoy the windows.',
    'People began stopping simply to look, with no intention of buying anything at all. The habit needed a name, and it got one: <strong class="hl">Window Shopping</strong>.',
    'Emma Mason (BBC History Magazine, 2015) notes this was a deliberate break from shopkeepers hovering in doorways to lure customers — a habit that had earned retailers a reputation for "greed, pettiness and narrow-mindedness."'
  ],
  img:IMG('fig07_selfridges_1934.jpg'),
  cap:'Selfridges flagship store, Oxford Street, London — 1934.'
},

// 20 ----------------------------------------------- GLOBAL STORES GALLERY
{
  act:'act4', layout:'gallery',
  eyebrow:'19th–20th Century · Around the World',
  title:'The Department Store Goes Global',
  body:'From Amsterdam to New York, the same formula travelled fast: generous glazing, mixed departments, and merchandise arranged for the eye rather than hidden behind a counter.',
  images:[
    {src:IMG('fig10_french_bazaar_amsterdam_1913.jpg'), cap:'The French Bazaar, Amsterdam — 1913'},
    {src:IMG('fig09_altman_department_store_1906.jpg'), cap:'Altman Department Store, New York City — 1906'}
  ]
},

// 21 ----------------------------------------------- ARTHUR FRASER
{
  act:'act4', layout:'feature',
  eyebrow:'19th–20th Century · The First Auteur',
  title:'Arthur Fraser: the Window as Stage',
  body:[
    'Hired by Marshall Field\'s at 26 in 1916, Fraser worked there for 49 years and is widely regarded as the finest "display-man" of his era.',
    'His philosophy: <strong class="hl">"less is more."</strong> He reduced clutter, championed the colour red to direct the eye, built elaborate realistic backgrounds, and put mannequins to work telling a story rather than simply wearing clothes.',
    'By retirement, his team numbered fifty carpenters and craftspeople, with a display budget of $175,000 a year.'
  ],
  img:IMG('fig12_fraser_window_display_1910.jpg'),
  cap:'One of Arthur Fraser\'s theatrical window displays, 1910.'
},

// 22 ----------------------------------------------- FRANK BAUM
{
  act:'act4', layout:'gallery',
  eyebrow:'19th–20th Century · A Profession is Born',
  title:'Frank Baum Writes the Rulebook',
  body:'In 1895 Baum founded the trade\'s first magazine, <em>The Show Window</em>, and in 1900 the National Association of Window Trimmers — urging retailers toward colour, light and deeper windows. His book, <em>The Art of Decorating Dry Goods Windows and Interiors</em>, became one of the earliest textbooks of the craft.',
  images:[
    {src:IMG('fig13_show_window_magazine_1898.jpg'), cap:'"The Show Window" — January 1898 edition'},
    {src:IMG('fig14_baum_book_cover.jpg'), cap:'Baum\'s "The Art of Decorating Dry Goods Windows and Interiors"'}
  ]
},

// 23 ----------------------------------------------- ACT V DIVIDER
{
  act:'act5', layout:'divider',
  actLabel:'Act V', actYears:'1900 – 1999',
  title:'From the Window to the Whole Room',
  desc:'Visual Merchandising becomes a job title — and attention moves from the storefront to the entire shop floor.'
},

// 24 ----------------------------------------------- MANNEQUINS EVOLVE
{
  act:'act5', layout:'feature', reverse:true,
  eyebrow:'20th Century · Materials',
  title:'The Mannequin Problem',
  body:[
    'Headless dressmaker dummies dominated until 1912 — useful, but unable to accessorise since they had neither arms nor feet.',
    'Realistic <strong class="hl">wax mannequins</strong> followed, complete with real hair and eyelashes — until sunlight through those new glass windows literally melted them.',
    'Fraser\'s solution: mannequins made of <strong class="hl">papier-mâché</strong>, sturdier and safe near the light that had made window displays possible in the first place. By 1920, mannequins moved inside the store itself, replacing dressmaker forms entirely.'
  ],
  img:IMG('fig19_shop_mannequins_1920.jpg'),
  cap:'Shop mannequins of 1920 — the dawn of the realistic in-store figure.'
},

// 25 ----------------------------------------------- INDIA 20TH CENTURY
{
  act:'act5', layout:'gallery',
  eyebrow:'20th Century · India',
  title:'India\'s Own 20th Century',
  body:'While Western flagship stores experimented with mannequins and lighting, most of India was still served by the British-era rationing system (from 1939) and small family-run general stores — like D. C. Khanna & Sons, trading in Dalhousie, Himachal Pradesh since 1905.',
  images:[
    {src:IMG('fig15_khanna_sons_dalhousie.jpg'), cap:'D. C. Khanna & Sons — established 1905, Dalhousie'},
    {src:IMG('fig17_khanna_sons_fmcg.jpg'), cap:'FMCG merchandise presentation inside the store'}
  ]
},

// 26 ----------------------------------------------- REALISTIC/FANTASY WINDOWS
{
  act:'act5', layout:'feature',
  eyebrow:'20th Century · Storytelling Escalates',
  title:'Realism, Fantasy — and Constant Change',
  body:[
    'Fraser staged his windows as scenes from a play, drawing on Art Nouveau, Art Deco, Egyptian and Classical references. Windows changed roughly <strong class="hl">every week</strong> — longer only at Christmas — because novelty, not repetition, is what stops a passer-by.',
    'After Fraser, Surrealist artists (Dalí, Man Ray, Duchamp, 1936–1949) staged mannequins inside dreamlike, sometimes nightmarish sets, followed by a turn toward Modern Art\'s clean geometric abstraction.'
  ],
  img:IMG('fig18_schrerier_son_window_1915.jpg'),
  cap:'Schrerier & Son, Virginia — a 1915 window of dress and corset fashions.'
},

// 27 ----------------------------------------------- STORE EXPERIENCE EXPANDS
{
  act:'act5', layout:'gallery',
  eyebrow:'20th Century · Beyond the Window',
  title:'The Interior Catches Up',
  body:'Elevated platforms and glass counters (1950s–60s) let retailers create focal points and protect small valuables in full view. Meanwhile, everyday Indian retail — Kolkata\'s New Market, Banaras\'s bazaars, Delhi\'s Chandni Chowk — kept its own talk-driven, back-room-fetch rhythm well into the century.',
  images:[
    {src:IMG('fig20_new_market_kolkata_1945.jpg'), cap:'New Market, Kolkata — 1945, once ~2,000 stalls strong'},
    {src:IMG('fig22_chandni_chowk_delhi.jpg'), cap:'Chandni Chowk, Delhi — built in the 17th century, still trading'}
  ]
},

// 28 ----------------------------------------------- ACT VI DIVIDER
{
  act:'act21', layout:'divider', teal:true,
  actLabel:'Act VI', actYears:'2000 – Today',
  title:'The Store Wakes Up',
  desc:'Sensors, screens and software turn the stage digital — and Visual Merchandising crosses over into e-commerce.'
},

// 29 ----------------------------------------------- EXPERIENTIAL RETAILING
{
  act:'act21', layout:'statement', teal:true,
  eyebrow:'21st Century',
  quote:'Up to 60–70% of purchases today are impulse decisions — which is precisely the terrain Visual Merchandising was built to win.',
  cite:'Cited in Upadhyay, 2023'
},

// 30 ----------------------------------------------- TECH-DRIVEN VM
{
  act:'act21', layout:'feature', teal:true,
  eyebrow:'21st Century · On the Shop Floor',
  title:'Technology-Driven Merchandising',
  body:[
    'Software now designs an entire store before a single fixture is built. Motorised mannequins move; sensors and cameras track eye movement and reaction.',
    'Retailers are also personalising the mannequin itself — Lifestyle stores in India introduced <strong class="hl">selfie mannequins</strong> modelled on local target customers, alongside yoga- and athlete-pose mannequins built for activity-specific merchandise.',
    'One Bangalore storefront even let passers-by "like" a window display by placing a hand on a sensor — the count shown live on an in-window screen.'
  ],
  img:IMG('fig23_lifestyle_store_bangalore.jpg'),
  cap:'A sensor-driven "Like" counter on a Lifestyle store window, Bangalore. <i>Picture by Author, 2018</i>'
},

// 31 ----------------------------------------------- ONLINE VM
{
  act:'act21', layout:'feature', teal:true, reverse:true,
  eyebrow:'21st Century · The New Storefront',
  title:'Online Visual Merchandising',
  body:[
    'VM has crossed over into e-commerce entirely. "Online VM" — product photography, homepage banners, category navigation, colour presentation — is still an open field where academics and practitioners are working out how it maps onto its offline ancestor.',
    'Digital screens are quietly replacing static posters and full window builds: one screen, many messages, changed in minutes rather than days — saving the labour, time and cost that a physical reset once demanded.'
  ],
  img:IMG('fig24_aldo_store_mumbai.jpg'),
  cap:'Digital screens at the ALDO store, Mumbai — the window as a live feed.'
},

// 32 ----------------------------------------------- TIMELINE TABLE
{
  act:'act21', layout:'table',
  eyebrow:'The Full Arc',
  title:'Evolution of VM Techniques, at a Glance',
  rows:[
    ['Pre-17th c.', 'Open-air markets, haat bazaars, melas', 'Lay down & pile', 'No display knowledge; barter economy'],
    ['1600–1699', 'Roadside stalls become permanent shops', 'Lay down & pile continues', 'Shops gain a fixed structure; customers form habits'],
    ['1700–1799', 'Store-room shops; back-room fetching', 'Glass panes, mostly verbal selling', 'Small shops, low competition — availability was enough'],
    ['1800–1899', 'Arcades, expositions, first dept. stores', 'Window displays; fixed prices; open display', 'Retailers compete for attention for the first time'],
    ['1900–1999', 'Department stores mature', 'Pro window-dressers; mannequins; glass counters; platforms', 'Weekly changing windows to hold curiosity'],
    ['2000–Today', 'Malls, MBOs, SBOs, e-commerce', 'Tech-driven VM; software; Online VM; digital screens', 'Higher competition demands constant reinvention']
  ]
},

// 33 ----------------------------------------------- EPILOGUE
{
  act:'end', layout:'statement',
  eyebrow:'Epilogue',
  quote:'Visual Merchandising began as a retailer\'s simple need to invite customers inside. It grew into a discipline that educates, builds brand value, and shapes the entire shopping experience — and there is still, as the paper puts it, "an open ocean for researchers to dive in."',
  cite:'Upadhyay, 2023'
},

// 34 ----------------------------------------------- DISCUSSION
{
  act:'end', layout:'content',
  eyebrow:'For the Studio',
  title:'Discussion, for Next Class',
  list:[
    'Pick one Indian retail format from this deck (haat bazaar, kirana store, mall). What would Arthur Fraser change about it — and what would he keep?',
    'India adopted arcades, expositions and department-store formats decades after the West. Is that gap closing, staying flat, or reversing in fashion retail today?',
    '"Online VM" is described as still unmapped territory. Design one online VM element with a direct offline-era ancestor from this timeline.',
    'If 60–70% of purchases are impulse, choose one physical VM technique from any century and redesign it for a phone screen.'
  ]
},

// 35 ----------------------------------------------- REFERENCES
{
  act:'end', layout:'content',
  eyebrow:'Sources',
  title:'Primary Reference',
  body:[
    'Upadhyay, A. (2023). <em>A Chronological Study of History of Visual Merchandising Practices.</em> International Journal of Novel Research and Development, 8(6), d531–d550. ISSN: 2456-4184. <a href="https://www.ijnrd.org" target="_blank" rel="noopener">ijnrd.org</a>',
  ],
  tail:'Additional citations used throughout this deck — Nehru (1950); Parker (2003); Strege (1999); Marie (2008); Bubonia (2013); Morgan (2011); Sabes (2017); Mason (2015); Noelle (2016) — are credited in full in the original paper\'s reference list.'
},

// 36 ----------------------------------------------- END
{
  act:'end', layout:'end',
  title:'Curtain Call',
  sub:'The story of Visual Merchandising is still being written — in every shop window you pass, and every screen you scroll.'
}

];

/* ---------- RENDER ENGINE -------------------------------------------- */

const stage = document.getElementById('stage');
const marqueeRail = document.getElementById('marqueeRail');
const progressFill = document.getElementById('progressFill');
const slideNowEl = document.getElementById('slideNow');
const slideTotalEl = document.getElementById('slideTotal');
const overview = document.getElementById('overview');
const overviewGrid = document.getElementById('overviewGrid');

let current = 0;

function figureBlock(src, cap, extraClass=''){
  return `<div class="figure frame ${extraClass}"><img src="${src}" loading="lazy" alt=""></div>${cap ? `<div class="cap">${cap}</div>` : ''}`;
}

function renderSlide(s, idx){
  const wrap = document.createElement('section');
  wrap.className = 'slide';
  wrap.dataset.index = idx;
  wrap.dataset.act = s.act;

  let html = '<div class="slide-inner">';

  switch(s.layout){

    case 'curtain-title':
      html += `
        <div class="statement">
          <p class="eyebrow" style="justify-content:center">${s.eyebrow}</p>
          <h1 class="title">${s.title}</h1>
          <p class="lede" style="margin:0 auto 22px">${s.sub}</p>
          <p class="body-text" style="margin:0 auto 26px">${s.meta}</p>
          <p class="cap" style="text-align:center">${s.credit}</p>
        </div>`;
      break;

    case 'statement':
      html += `
        <div class="statement">
          <p class="eyebrow ${s.teal?'teal':''}" style="justify-content:center">${s.eyebrow}</p>
          <blockquote>${s.quote}</blockquote>
          <cite>${s.cite}</cite>
        </div>`;
      break;

    case 'content': {
      let body = '';
      if(s.body) body = s.body.map(p=>`<p class="body-text">${p}</p>`).join('');
      let list = '';
      if(s.list) list = `<ul class="list">${s.list.map(li=>`<li>${li}</li>`).join('')}</ul>`;
      html += `
        <div>
          <p class="eyebrow">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          ${s.lede?`<p class="lede" style="margin-bottom:20px">${s.lede}</p>`:''}
          ${body}
          ${list}
          ${s.tail?`<p class="body-text" style="margin-top:16px">${s.tail}</p>`:''}
        </div>`;
      break;
    }

    case 'split-list':
      html += `
        <div>
          <p class="eyebrow">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          <div class="split" style="margin-top:26px">
            <div>
              <p class="cap" style="text-transform:uppercase;letter-spacing:.14em;margin-bottom:10px">${s.leftHead}</p>
              <ul class="list dense">${s.leftList.map(li=>`<li>${li}</li>`).join('')}</ul>
            </div>
            <div>
              <p class="cap" style="text-transform:uppercase;letter-spacing:.14em;margin-bottom:10px;color:var(--brass)">${s.rightHead}</p>
              <ul class="list dense">${s.rightList.map(li=>`<li>${li}</li>`).join('')}</ul>
            </div>
          </div>
          ${s.tail?`<p class="body-text" style="margin-top:22px">${s.tail}</p>`:''}
        </div>`;
      break;

    case 'divider':
      html += `
        <div class="statement" style="max-width:760px">
          <span class="act-num ${s.teal?'teal':''}">${s.actLabel.split(' ')[1]}</span>
          <p class="eyebrow ${s.teal?'teal':''}" style="justify-content:center;margin-top:6px">${s.actLabel} · ${s.actYears}</p>
          <h1 class="title">${s.title}</h1>
          <p class="lede" style="margin:0 auto">${s.desc}</p>
        </div>`;
      break;

    case 'feature': {
      const textCol = `
        <div>
          <p class="eyebrow ${s.teal?'teal':''}">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          ${s.body.map(p=>`<p class="body-text">${p}</p>`).join('')}
        </div>`;
      const imgCol = `<div>${figureBlock(s.img, s.cap)}</div>`;
      html += `<div class="feature">${ s.reverse ? imgCol+textCol : textCol+imgCol }</div>`;
      break;
    }

    case 'gallery':
      html += `
        <div>
          <p class="eyebrow ${s.teal?'teal':''}">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          <p class="body-text" style="margin-bottom:24px">${s.body}</p>
          <div class="gallery-two">
            ${s.images.map(im=>`<div>${figureBlock(im.src, im.cap)}</div>`).join('')}
          </div>
        </div>`;
      break;

    case 'cardgrid':
      html += `
        <div>
          <p class="eyebrow">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          ${s.intro?`<p class="lede" style="margin-bottom:24px">${s.intro}</p>`:'<div style="margin-bottom:10px"></div>'}
          <div class="card-grid">
            ${s.cards.map(c=>`<div class="card"><div class="num">${c.n}</div><h4>${c.h}</h4><p>${c.p}</p></div>`).join('')}
          </div>
        </div>`;
      break;

    case 'table':
      html += `
        <div>
          <p class="eyebrow">${s.eyebrow}</p>
          <h2 class="title">${s.title}</h2>
          <div class="table-wrap">
            <table class="evo">
              <thead><tr><th>Era</th><th>Retail format</th><th>VM technique</th><th>Driving reason</th></tr></thead>
              <tbody>
                ${s.rows.map(r=>`<tr><td class="era">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`;
      break;

    case 'end':
      html += `
        <div class="end-wrap">
          <span class="brand-mark">VM</span>
          <h1 class="title" style="margin-top:22px">${s.title}</h1>
          <p class="lede" style="margin:0 auto">${s.sub}</p>
        </div>`;
      break;
  }

  html += '</div>';
  wrap.innerHTML = html;
  return wrap;
}

function buildStage(){
  SLIDES.forEach((s,i)=>{
    stage.appendChild(renderSlide(s,i));
  });
  slideTotalEl.textContent = String(SLIDES.length).padStart(2,'0');
}

function buildMarquee(){
  // one bulb per slide; slightly larger + labeled at each act-start (divider slides)
  SLIDES.forEach((s,i)=>{
    const b = document.createElement('button');
    b.className = 'bulb';
    if(s.layout === 'divider' || i===0) b.classList.add('act-start');
    if(s.act === 'act21') b.classList.add('act21');
    b.title = s.title || s.eyebrow || `Slide ${i+1}`;
    b.addEventListener('click', ()=>goTo(i));
    marqueeRail.appendChild(b);
  });
}

function buildOverview(){
  SLIDES.forEach((s,i)=>{
    const c = document.createElement('div');
    c.className = 'ov-card';
    c.innerHTML = `<div class="ov-num">${String(i+1).padStart(2,'0')}</div><div class="ov-title">${s.title || s.eyebrow || s.quote?.slice(0,40) || 'Slide'}</div>`;
    c.addEventListener('click', ()=>{ goTo(i); closeOverview(); });
    overviewGrid.appendChild(c);
  });
}

function update(){
  const slides = stage.querySelectorAll('.slide');
  slides.forEach((el,i)=>{
    el.classList.toggle('active', i===current);
    el.classList.toggle('prev', i<current);
  });
  const bulbs = marqueeRail.querySelectorAll('.bulb');
  bulbs.forEach((b,i)=> b.classList.toggle('active', i===current));
  progressFill.style.width = `${(current/(SLIDES.length-1))*100}%`;
  slideNowEl.textContent = String(current+1).padStart(2,'0');
  // scroll active bulb into view on small rails
  const activeBulb = bulbs[current];
  if(activeBulb) activeBulb.scrollIntoView({behavior:'smooth', inline:'center', block:'nearest'});
}

function goTo(i){
  current = Math.max(0, Math.min(SLIDES.length-1, i));
  update();
}
function next(){ goTo(current+1); }
function prev(){ goTo(current-1); }

/* ---------- OVERVIEW MODE --------------------------------------------*/
function openOverview(){ overview.classList.add('open'); overview.setAttribute('aria-hidden','false'); }
function closeOverview(){ overview.classList.remove('open'); overview.setAttribute('aria-hidden','true'); }
function toggleOverview(){ overview.classList.contains('open') ? closeOverview() : openOverview(); }

/* ---------- INTERACTIONS ----------------------------------------------*/
document.getElementById('nextBtn').addEventListener('click', next);
document.getElementById('prevBtn').addEventListener('click', prev);

window.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown'){ e.preventDefault(); overview.classList.contains('open') ? null : next(); }
  else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); overview.classList.contains('open') ? null : prev(); }
  else if(e.key === 'Escape'){ toggleOverview(); }
  else if(e.key === 'Home'){ goTo(0); }
  else if(e.key === 'End'){ goTo(SLIDES.length-1); }
});

// swipe support
let touchX = null;
stage.addEventListener('touchstart', (e)=>{ touchX = e.changedTouches[0].clientX; }, {passive:true});
stage.addEventListener('touchend', (e)=>{
  if(touchX===null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 50){ dx < 0 ? next() : prev(); }
  touchX = null;
}, {passive:true});

// click zones on stage edges to navigate (avoid interfering with links)
stage.addEventListener('click', (e)=>{
  if(e.target.closest('a')) return;
  const rect = stage.getBoundingClientRect();
  const x = e.clientX - rect.left;
  if(x < rect.width * 0.12) prev();
  else if(x > rect.width * 0.88) next();
});

/* ---------- CURTAIN INTRO ---------------------------------------------*/
const curtainOverlay = document.getElementById('curtainOverlay');
const houseLights = document.getElementById('houseLights');

function raiseCurtain(){
  curtainOverlay.classList.add('open');
  houseLights.classList.add('lit');
  setTimeout(()=> curtainOverlay.classList.add('hidden'), 1200);
}
curtainOverlay.addEventListener('click', raiseCurtain);
window.addEventListener('keydown', function once(e){
  if(e.key === ' ' || e.key === 'Enter'){ raiseCurtain(); window.removeEventListener('keydown', once); }
});

/* ---------- INIT -------------------------------------------------------*/
buildStage();
buildMarquee();
buildOverview();
update();
