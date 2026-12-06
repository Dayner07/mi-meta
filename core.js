(function(root){
const sum=a=>a.reduce((x,y)=>x+y,0);
function valid(s,max){return s.credits>0&&Number.isFinite(s.credits)&&s.cuts.length>0&&Math.abs(sum(s.cuts.map(c=>c.weight))-100)<1e-7&&s.cuts.every(c=>c.weight>=0&&c.weight<=100&&(c.mode==='direct'?(c.grade===null||Number.isFinite(c.grade)&&c.grade>=0&&c.grade<=max):c.items.length>0&&Math.abs(sum(c.items.map(i=>i.weight))-100)<1e-7&&c.items.every(i=>i.weight>=0&&i.weight<=100&&(i.grade===null||Number.isFinite(i.grade)&&i.grade>=0&&i.grade<=max))));}
function tally(s){let earned=0,done=0;for(const c of s.cuts){const items=c.mode==='direct'?[{grade:c.grade,weight:100}]:c.items;for(const i of items){const w=c.weight*i.weight/10000;if(i.grade!==null){earned+=i.grade*w;done+=w;}}}return {earned,done,left:Math.max(0,1-done)};}
function plan(subjects,target,max){const credits=sum(subjects.map(s=>s.credits));if(!credits)return null;const records=subjects.map(s=>({...tally(s),credits:s.credits}));const earned=sum(records.map(r=>r.earned*r.credits))/credits,done=sum(records.map(r=>r.done*r.credits))/credits,left=Math.max(0,1-done);return {credits,earned,done,left,current:done?earned/done:null,possible:earned+left*max,need:left>1e-9?Math.max(0,(target-earned)/left):null,met:earned>=target-1e-9};}
function required(earned,left,target){return left>1e-9?Math.max(0,(target-earned)/left):null;}
function individualPlan(s,target,max){
 if(!valid(s,max)||!Number.isFinite(target)||target<0||target>max)return {status:'invalid',cuts:[]};
 const t=tally(s),need=required(t.earned,t.left,target),possible=t.earned+t.left*max;
 const status=possible<target-1e-9?'impossible':t.left<1e-9?'complete':need<=0?'secured':'pending';
 const rounded=need===null?0:Math.max(0,Math.min(max,Math.ceil((need-1e-10)*100)/100));
 const cuts=s.cuts.map((c,index)=>{
  const items=c.mode==='direct'?[{name:'Nota del corte',grade:c.grade,weight:100}]:c.items;
  const earned=sum(items.filter(i=>i.grade!==null).map(i=>i.grade*i.weight/100));
  const remaining=sum(items.filter(i=>i.grade===null).map(i=>i.weight/100));
  return {index,weight:c.weight,earned,remaining,complete:remaining<1e-9,
   final:remaining<1e-9?earned:c.weight===0||status==='impossible'?null:earned+remaining*rounded,
   needed:remaining>1e-9&&c.weight>0&&status!=='impossible'?rounded:null,
   evaluations:items.filter(i=>i.grade===null&&i.weight>0).map(i=>({name:i.name,weight:i.weight}))};
 });
 return {status,need,possible,earned:t.earned,projected:status==='impossible'?null:t.earned+t.left*rounded,cuts};
}
const api={valid,tally,plan,required,individualPlan};if(typeof module!=='undefined')module.exports=api;else root.Grades=api;
})(typeof window!=='undefined'?window:globalThis);
