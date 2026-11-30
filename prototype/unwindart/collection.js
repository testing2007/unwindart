const params = new URLSearchParams(location.search);
const craft = document.querySelector('#craft');
const mood = document.querySelector('#mood');
const level = document.querySelector('#level');
const sort = document.querySelector('#sort');
const heading = document.querySelector('.intro h1');
const intro = document.querySelector('.intro p');
const categoryCopy = {
  'Pottery & Clay':'Shape and finish a small decorative piece with air-dry clay. Compare individual projects and kits to make together.',
  'Candle & Aroma':'Explore amber-glass candle projects for a quiet evening at home. Compare the materials, skill levels and time needed.',
  'Crochet Kits':'Make something soft with yarn and a hook. Choose a first project or a longer weekend kit.',
  'Botanical Crafts':'Arrange pressed flowers in a simple frame and bring a little of the season indoors.'
};
const budget = document.querySelector('#budget');
const controls = [craft,mood,level,budget,sort];
for (const control of [craft,mood]) {
  for (const value of new Set(kits.map(kit=>kit[control.id]))) control.add(new Option(value,value));
  const initial = params.get(control.id);
  if ([...control.options].some(option=>option.value===initial)) control.value=initial;
}
let page=1;
const perPage=6;
const prev=document.querySelector('#prev');
const next=document.querySelector('#next');
function render(){
  heading.textContent=craft.value||'Find your craft.';
  intro.textContent=categoryCopy[craft.value]||'From shaping clay to pressing flowers, choose a small project that feels right for the time you have.';
  const matches=kits.filter(kit=>(!craft.value||kit.craft===craft.value)&&(!mood.value||kit.mood===mood.value)&&(!level.value||kit.level===level.value)&&(!budget.value||(budget.value==='under'?kit.price<50:kit.price>=50)));
  if(sort.value!=='featured') matches.sort((a,b)=>sort.value==='asc'?a.price-b.price:b.price-a.price);
  const pages=Math.max(1,Math.ceil(matches.length/perPage));
  document.querySelector('#count').textContent=`${matches.length} ${matches.length===1?'kit':'kits'}`;
  document.querySelector('#results').innerHTML=matches.slice((page-1)*perPage,page*perPage).map(card).join('');
  document.querySelector('#empty').hidden=matches.length>0;
  document.querySelector('#pagination').hidden=pages===1;
  document.querySelector('#page-number').textContent=`${page} / ${pages}`;
  prev.disabled=page===1;next.disabled=page===pages;
}
controls.forEach(control=>control.addEventListener('change',()=>{page=1;render();}));
document.querySelector('#reset').addEventListener('click',()=>{controls.forEach(control=>control.selectedIndex=0);page=1;render();});
prev.addEventListener('click',()=>{page--;render();});
next.addEventListener('click',()=>{page++;render();});
render();
