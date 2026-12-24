const attributes=['国家级纵向课题','省部级纵向课题','市级纵向课题','国防横向课题','企业横向课题','其他课题'];
const grants = [{
  title:'退化***研究', id:'CEPNT2023B06', attribute:'省部级纵向课题',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2025', period:'2025-02-01 至 2026-02-01',
  total:5, partner:'待补充', card:'76210-75000080'
},{
  title:'面向退化场景的多机器人协同SLAM算法研究', id:'2025A04J4332',
  source:'广州市科学技术局', category:'广州市科技计划项目', attribute:'市级纵向课题',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2025', period:'2025-01-01 至 2026-12-31',
  state:null, total:5, share:null, partner:'广州市科技局', card:'76210-42050005'
},{
  title:'典型***验证', id:null,
  category:'中央军委科学技术委员会项目', attribute:'国家级纵向课题',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2024', period:'2024-03-01 至 2025-11-30',
  state:null, total:88.8, share:null, partner:'中央军委科学技术委员会', card:'76210-41020042'
},{
  title:'航天***轨技术', id:null, noProjectId:true, category:'国家国防科技工业局项目', attribute:'国家级纵向课题',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2023', period:'2023-09-01 至 2026-08-01',
  total:60, partner:'待补充', card:'76210-41020047'
},{
  title:'基于无人机和机器视觉的塔式起重机智能检测技术研究', id:null, noProjectId:true,
  category:'技术咨询', attribute:'企业横向课题', type:'横向', role:'主持', lead:'戚煜华',
  year:'2023', period:'2022-12-05 至 2023-09-01', total:5,
  partner:'广东省建设工程质量安全检测总站有限公司', card:'76210-73000001'
},{
  title:'xx地面***验证', id:null, noProjectId:true,
  category:'横向合作项目', attribute:'国防横向课题',
  type:'横向', role:'主持', lead:'戚煜华', year:'2022', period:'2022-11-01 至 2023-12-31',
  state:null, total:10, share:null, partner:'待补充', card:'76210-75000051'
},{
  title:'基于深度强化学习的集群无人系统路径规划算法研究', id:'2021ZYA11010',
  category:'高校产学研创新基金', attribute:'省部级纵向课题',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2022', period:'2022-07-01 至 2023-12-31',
  state:null, total:10, share:null, source:'教育部高等学校科学研究发展中心', partner:'待补充', card:'76210-41050001'
},{
  title:'面向集群无人系统的感知数据集采集与实验平台开发', id:null, noProjectId:true,
  category:'技术开发', attribute:'企业横向课题',
  type:'横向', role:'主持', lead:'戚煜华', year:'2022', period:'2022-04-15 至 2024-04-15',
  state:null, total:150, share:null, partner:'成都铂贝科技有限公司', card:'76210-71010001'
},{
  title:'应用于空地集群无人系统的分布式同时定位与建图方法研究', id:'22qntd1601',
  source:'中山大学', category:'高校基本科研业务费青年教师培育项目', attribute:'其他课题', label:'校级纵向',
  type:'纵向', role:'主持', lead:'戚煜华', year:'2022', period:'2022-01-01 至 2022-12-31',
  total:4.75, partner:'待补充', card:'76210-31610004'
},{
  title:'空地无人***平台', id:null, noProjectId:true, category:'横向合作项目', attribute:'国防横向课题',
  type:'横向', role:'主持', lead:'戚煜华', year:'2021', period:'2021-02-26 至 2021-08-26',
  total:120, partner:'待补充', card:'76210-75000019'
}].map(p=>({...p,state:p.state==='结题'?'结题':'在研'}));
const amount=p=>p.total==null?'待补充':`${p.total} 万元`;
const filters={role:'角色',attribute:'项目属性',state:'状态'};
const options=key=>key==='attribute'?attributes:key==='role'?['主持','参与']:['在研','结题'];
const root=document.querySelector('#fundedProjects');
root.innerHTML=`
  <form>${Object.entries(filters).map(([key,label])=>`<select name="${key}" aria-label="${label}"><option value="">全部${label}</option>${options(key).map(x=>`<option>${x}</option>`).join('')}</select>`).join('')}<button type="reset">重置</button></form>
  <div class="overview"><span aria-live="polite"></span><button aria-expanded="false" aria-controls="budget">经费统计</button></div>
  <div id="budget" hidden></div><div id="entries"></div>`;
const form=root.querySelector('form'), budget=root.querySelector('#budget'), toggle=root.querySelector('.overview button');
toggle.onclick=()=>{budget.hidden=!budget.hidden;toggle.setAttribute('aria-expanded',String(!budget.hidden))};
function citation(p){
  return [p.type==='横向'?p.partner:p.source,p.category||p.attribute,p.id,p.title,p.period,p.total==null?null:amount(p),p.role,p.state].filter(v=>v&&v!=='待补充').join('，')+'。';
}
function render(){
  const selected=[...new FormData(form)];
  const rows=grants.filter(p=>selected.every(([k,v])=>!v||p[k]===v));
  const years=[...new Set(rows.map(p=>p.year))].sort().reverse();
  const count=v=>rows.filter(p=>p.role===v||p.state===v).length;
  const totals=rows.filter(p=>Number.isFinite(p.total));
  const known=rows.filter(p=>Number.isFinite(p.share));
  const sum=(key,value)=>known.reduce((s,p)=>s+(!key||p[key]===value?p.share:0),0);
  root.querySelector('.overview span').textContent=`已录入 ${rows.length} 项　主持 ${count('主持')} 项 · 参与 ${count('参与')} 项 · 在研 ${count('在研')} 项 · 结题 ${count('结题')} 项`;
  budget.innerHTML=totals.length?`已填报项目金额合计 ${totals.reduce((s,p)=>s+p.total,0)} 万元（${totals.length}/${rows.length} 项）` : '';
  if(known.length) budget.innerHTML+=`<div>已填报本人负责经费 ${sum()} 万元（${known.length}/${rows.length} 项）</div>主持 ${sum('role','主持')}　参与 ${sum('role','参与')}　｜　纵向 ${sum('type','纵向')}　横向 ${sum('type','横向')}
    <div>各立项年度新增经费</div>${years.filter(y=>known.some(p=>p.year===y)).map(y=>`<div class="bar">${y}<i style="width:${100*sum('year',y)/(sum()||1)}%"></i>${sum('year',y)}</div>`).join('')}`;
  if(!budget.innerHTML) budget.textContent='暂无可统计的经费数据。';
  root.querySelector('#entries').innerHTML=years.map(y=>`<h2>${y}</h2>${rows.filter(p=>p.year===y).map(p=>`<article>
    <h3>${p.title}</h3><div>${p.category?p.category+' · ':''}${p.label||p.attribute.slice(0,-2)} · <strong>${p.role}</strong>${p.state?' · '+p.state:''} · ${p.total==null?'金额待补充':amount(p)}</div>
    <button aria-expanded="false" aria-controls="grant-${grants.indexOf(p)}">Info</button><button class="copy">复制引用</button><span role="status"></span>
    <dl id="grant-${grants.indexOf(p)}" hidden>${Object.entries({'合作单位':p.partner,[p.type==='横向'?'立项编号':'计划编号']:p.noProjectId?'无':p.id||'待补充','立项年度':p.year,'项目周期':p.period,'项目金额':amount(p),'项目负责人':p.lead,'项目属性':p.attribute,'经费卡号':p.card,'引用预览':citation(p)}).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    </article>`).join('')}`).join('')||'<p>没有符合条件的项目，请调整筛选或点击重置。</p>';
  root.querySelectorAll('article').forEach(article=>{
    const panel=article.querySelector('dl'),info=article.querySelector('button');
    info.onclick=()=>{panel.hidden=!panel.hidden;info.setAttribute('aria-expanded',String(!panel.hidden))};
    article.querySelector('.copy').onclick=async()=>{
      const status=article.querySelector('[role=status]');
      try{await navigator.clipboard.writeText(panel.lastElementChild.textContent);status.textContent='已复制'}
      catch{if(panel.hidden)info.click();status.textContent='请手动复制下方引用'}
    };
  });
}
form.onchange=render;
form.onreset=()=>requestAnimationFrame(render);
render();
