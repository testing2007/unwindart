const id = new URLSearchParams(location.search).get('id');
const kit = kits.find(item=>item.id===id)||kits[0];
const descriptions={
  'Pottery & Clay':['Shape a small clay vessel by hand.','Air-dry clay, shaping tools, a brush and an illustrated guide.','Roll a ball, pinch the walls into shape and smooth the rim. Leave the finished piece to air dry.','Decorative use only. The prototype air-dry clay is not suitable for food or water.','A wipe-clean work surface, a small bowl of water and room for the piece to dry.'],
  'Candle & Aroma':['Pour a botanical-inspired candle in an amber glass vessel.','Wax, a wick, an amber vessel and a pouring guide.','Set the wick, melt the wax according to the guide and let the pour cool undisturbed.','Suitable for adult makers. Let the candle set fully before use.','A heat-safe surface and the equipment listed in the pouring guide.'],
  'Crochet Kits':['Build a soft, textured crochet coaster.','Yarn, crochet hook and a stitch guide.','Start with a foundation loop, work the pattern and weave in the ends.','A compact yarn project you can work on in short sessions.','A pair of scissors and a comfortable spot to work.'],
  'Botanical Crafts':['Arrange a frame of pressed wildflowers.','Pressed botanicals, a frame, backing paper and an arranging guide.','Lay out the stems, refine the composition and place the finished arrangement in the frame.','Dried botanical shapes and colors vary in this sample concept.','A clean, dry table and tweezers for small stems.']
};
const [project,included,instructions,details,prep]=descriptions[kit.craft];
const values={'crumb-product':kit.name,'craft-label':kit.craft,'product-name':kit.name,lead:project,skill:kit.level,time:kit.time,project,included,instructions,details,prep,'faq-time':`Set aside about ${kit.time} of active making time. Allow extra time for any drying or setting steps.`};
for(const [key,value] of Object.entries(values)) document.getElementById(key).textContent=value;
document.title=`${kit.name} — Unwindart`;
const gallery=[
  [kit.photo,`${kit.name} finished project`],
  [kit.alternate,`${kit.name} detail view`]
];
const mainPhoto=document.querySelector('#main-photo');
const thumbs=document.querySelector('#thumbs');
thumbs.innerHTML=gallery.map(([name,alt],index)=>`<button type="button" aria-label="${alt}" aria-pressed="${index===0}">${photo(name,'')}</button>`).join('');
const buttons=[...thumbs.querySelectorAll('button')];
function selectPhoto(index){
  const [name,alt]=gallery[index];
  mainPhoto.src=`assets/${name}.webp`;mainPhoto.alt=alt;
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}
buttons.forEach((button,index)=>button.addEventListener('click',()=>selectPhoto(index)));
selectPhoto(0);
const variant=document.querySelector('#variant');
function updatePrice(){document.querySelector('#price').textContent=money(kit.price+(variant.value==='gift'?8:0));}
variant.addEventListener('change',updatePrice);
updatePrice();
document.querySelector('#purchase-form').addEventListener('submit',event=>{
  event.preventDefault();
  addToBag(Number(document.querySelector('#quantity').value),`${kit.name} (${variant.selectedOptions[0].textContent})`);
});
const related=kits.filter(item=>item.id!==kit.id).sort((a,b)=>Number(b.craft===kit.craft)-Number(a.craft===kit.craft)).slice(0,3);
document.querySelector('#related').innerHTML=related.map(card).join('');
