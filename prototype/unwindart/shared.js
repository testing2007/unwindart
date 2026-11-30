const kits = [
  {id:'clay',name:'Slow Clay Kit',craft:'Pottery & Clay',price:48,level:'Beginner',mood:'Unwind',photo:'clay',alternate:'tools',time:'60–90 min'},
  {id:'candle',name:'Botanical Candle Kit',craft:'Candle & Aroma',price:42,level:'Beginner',mood:'Explore',photo:'candle',alternate:'candle-detail',time:'45–60 min'},
  {id:'crochet',name:'Soft Loop Crochet Kit',craft:'Crochet Kits',price:36,level:'Beginner',mood:'Focus',photo:'crochet',alternate:'crochet-detail',time:'90–120 min'},
  {id:'flowers',name:'Pressed Garden Kit',craft:'Botanical Crafts',price:39,level:'Beginner',mood:'Explore',photo:'flowers',alternate:'flowers-detail',time:'45–60 min'},
  {id:'clay-pair',name:'Clay for Two',craft:'Pottery & Clay',price:72,level:'Beginner',mood:'Create Together',photo:'hero',alternate:'clay',time:'60–90 min'},
  {id:'crochet-set',name:'Weekend Crochet Set',craft:'Crochet Kits',price:58,level:'Intermediate',mood:'Focus',photo:'crochet-detail',alternate:'crochet',time:'2–3 hr'},
  {id:'candle-pair',name:'Candle Duo Kit',craft:'Candle & Aroma',price:65,level:'Intermediate',mood:'Explore',photo:'candle-detail',alternate:'candle',time:'60–90 min'},
  {id:'flower-pair',name:'Wildflower Framing Set',craft:'Botanical Crafts',price:56,level:'Intermediate',mood:'Focus',photo:'flowers-detail',alternate:'flowers',time:'60–90 min'}
];
const photo = (name, alt, extra='') => `<img src="assets/${name}.webp" alt="${alt}" ${extra}>`;
const money = amount => `$${amount.toFixed(2)}`;
const collection = (key,value) => `collection.html?${key}=${encodeURIComponent(value)}`;
const card = kit => `<a class="card" href="product.html?id=${kit.id}"><div class="card-media">${photo(kit.photo,kit.name)}${photo(kit.alternate,'','aria-hidden="true"')}</div><div class="card-body"><div class="card-top"><h3>${kit.name}</h3><span>${money(kit.price)}</span></div><span class="small muted">${kit.craft} · ${kit.level}</span></div></a>`;
const header = document.querySelector('header');
header.innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="announcement">Creative Wellness · Mindful Craft Kits</div><nav class="wrap nav" aria-label="Main navigation"><button class="plain menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button><div class="nav-links" id="main-nav"><a href="collection.html">Shop Kits</a><a href="index.html#crafts">Crafts</a><a href="index.html#journal">Journal</a></div><a class="wordmark" href="index.html" aria-label="Unwindart home">unwindart</a><div class="nav-tools"><a href="index.html#how">How it works</a><button class="plain" id="bag-button" type="button">Bag (<span id="bag-count">0</span>)</button></div></nav>`;
document.querySelector('footer').innerHTML = `<div class="wrap"><div class="footer-grid"><div><a class="wordmark" href="index.html">unwindart</a><p>Make Time to Unwind.</p></div><div><strong>Explore</strong><a href="collection.html">All kits</a><a href="index.html#moods">Shop by mood</a></div><div><strong>Learn</strong><a href="index.html#how">How it works</a><a href="index.html#journal">Journal</a></div></div><p class="footnote small">Unwindart · Prototype catalog and sample prices</p></div>`;
const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));links.classList.toggle('open',open);}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')==='false'));
header.addEventListener('keydown',event=>{if(event.key==='Escape'&&links.classList.contains('open')){setMenu(false);menu.focus();}});
links.addEventListener('click',()=>setMenu(false));
const dialog = document.createElement('dialog');
dialog.setAttribute('aria-labelledby','bag-title');
dialog.innerHTML = '<h2 id="bag-title">Your bag</h2><p id="bag-status"></p><form method="dialog"><button class="btn">Continue browsing</button></form>';
document.body.append(dialog);
let count = 0;
try { count = Number(sessionStorage.getItem('unwindart-bag')) || 0; } catch {}
function showBag(message){
  document.querySelector('#bag-status').textContent = message || (count ? `${count} sample item(s) in this preview bag.` : 'Your bag is empty.');
  dialog.showModal();
}
function addToBag(amount, label){
  count += amount;
  try { sessionStorage.setItem('unwindart-bag',String(count)); } catch {}
  document.querySelector('#bag-count').textContent=count;
  showBag(`Added ${amount} × ${label} to your preview bag.`);
}
document.querySelector('#bag-count').textContent=count;
document.querySelector('#bag-button').addEventListener('click',()=>showBag());
