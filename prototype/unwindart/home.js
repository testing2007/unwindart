document.querySelector('#craft-grid').innerHTML=kits.slice(0,4).map(kit=>`<a href="${collection('craft',kit.craft)}"><div class="photo">${photo(kit.photo,kit.craft,'loading="lazy"')}</div><div class="card-body"><h3>${kit.craft} ↗</h3></div></a>`).join('');
document.querySelector('#featured').innerHTML=kits.slice(0,3).map(card).join('');
document.querySelector('#mood-grid').innerHTML=['Unwind','Focus','Create Together','Explore'].map(mood=>`<a class="mood" href="${collection('mood',mood)}"><h3>${mood}</h3><span class="small">Explore kits ↗</span></a>`).join('');
document.querySelector('#creations').innerHTML=['clay-made','crochet-made','flowers-made'].map((name,i)=>`<figure><div class="photo">${photo(name,['Pinch pots','Crocheted coaster','Pressed flowers'][i],'loading="lazy"')}</div><figcaption class="small card-body">${['Hand-shaped pinch pots','A soft crochet coaster','Framed wildflowers'][i]}</figcaption></figure>`).join('');
const articles=[
 ['tools','Set up a small making space','Clear a tray, gather your tools, and protect your table before opening the clay.'],
 ['candle','Make an evening of it','Set aside an unhurried hour and prepare a heat-safe surface before beginning your candle.'],
 ['flowers','Keep a little of the season','Arrange dry stems loosely before deciding what to frame. A little space makes individual shapes easier to see.']
];
document.querySelector('#journal-grid').innerHTML=articles.map(([name,title,copy])=>`<article><div class="photo">${photo(name,'','loading="lazy"')}</div><details><summary>${title}</summary><p>${copy}</p></details></article>`).join('');
document.querySelector('#newsletter').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#signup-status').textContent='Thanks for trying the sign-up. This preview does not submit your address.';event.currentTarget.reset();});
