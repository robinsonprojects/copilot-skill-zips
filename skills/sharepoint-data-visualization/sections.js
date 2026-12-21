// No automatic rotation. DOM and reading order stay aligned.
const branches=[];
function resetBranches(){
 for(const branch of branches){
  branch.button.setAttribute('aria-expanded','true');
  branch.button.textContent='Hide team';
  for(const node of branch.nodes)node.hidden=false;
 }
}
function revealBranch(box){
 if(box.closest('.tree'))resetBranches();
}
for(const chapter of sections){
 const list=chapter.querySelector('ul');
 if(chapter.classList.contains('rail')){
  const controls=make('div','','rail-controls tools');
  const slide=direction=>list.scrollBy({left:direction*(list.firstElementChild.offsetWidth+parseFloat(getComputedStyle(list).gap||0)),behavior:'instant'});
  controls.append(button('← Previous',()=>slide(-1)),button('Next →',()=>slide(1)));
  chapter.querySelector('.headnote').append(controls);
 }
 if(chapter.classList.contains('tree')){
  const children=Array.from(list.children);
  children.forEach((tile,i)=>{
   const nodes=[];
   for(const next of children.slice(i+1)){
    if(Number(next.dataset.depth)<=Number(tile.dataset.depth))break;
    nodes.push(next);
   }
   if(!nodes.length)return;
   const btn=button('Hide team',()=>{
    const closed=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',String(!closed));
    btn.textContent=closed?'Show team':'Hide team';
    for(const n of nodes){
     n.hidden=closed;
     const nested=n.querySelector('.branch-toggle');
     if(nested){nested.setAttribute('aria-expanded','true');nested.textContent='Hide team'}
    }
   });
   btn.classList.add('branch-toggle');
   btn.setAttribute('aria-controls',nodes.map(x=>x.id).join(' '));
   btn.setAttribute('aria-expanded','true');
   tile.append(btn);branches.push({button:btn,nodes});
  });
 }
}
