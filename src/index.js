const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>KWL Fleet | Shift Planner</title>
<style>
:root{color-scheme:dark;--navy:#071b36;--panel:#102b4b;--line:#294665;--muted:#9db0c5;--white:#f5f8fc;--blue:#2f80c9;--early:#d5a33b;--late:#458bd1;--days:#3a9c83;--desk:#8d78c9}
*{box-sizing:border-box}body{margin:0;background:linear-gradient(135deg,#06172d,#0c2948);color:var(--white);font:15px/1.45 Arial,sans-serif}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 26px;border-bottom:1px solid var(--line);background:#06172de8;position:sticky;top:0;z-index:2}
.brand{font-weight:800;letter-spacing:2px;font-size:22px}.brand small{display:block;color:#9db0c5;font-size:11px;letter-spacing:3px}
nav{display:flex;gap:8px}button,input,select{font:inherit;border-radius:7px;border:1px solid var(--line);padding:10px;background:#091f39;color:var(--white)}button{cursor:pointer;background:#174b79}button.secondary{background:#102b4b}button:disabled{opacity:.45}
main{max-width:1400px;margin:auto;padding:24px}.top{display:flex;justify-content:space-between;gap:18px;align-items:center;flex-wrap:wrap}.muted{color:var(--muted)}h1{margin:0 0 4px;font-size:28px}.tabs{display:flex;gap:8px;margin:22px 0}.tabs button.active{background:#2676b5;border-color:#5aa9e7}
.panel{background:#0d2541;border:1px solid var(--line);border-radius:12px;padding:18px;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
label{display:grid;gap:6px;color:#bdcadd;font-size:13px}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.team{border-left:4px solid var(--blue);padding:12px;background:#102b49;border-radius:8px}.team h3{margin:0 0 6px;font-size:15px}.team p{margin:3px 0;color:#dbe6f2}
.team.early{border-color:var(--early)}.team.late{border-color:var(--late)}.team.days{border-color:var(--days)}.team.front_desk{border-color:var(--desk)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:14px}
table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:11px;border-bottom:1px solid var(--line)}th{color:#a9bed4;font-size:12px;text-transform:uppercase}
.hidden{display:none!important}.notice{padding:12px;border-radius:8px;background:#132f4d;color:#c4d7e9}.danger{background:#6b2929}.pill{display:inline-block;padding:3px 8px;border-radius:20px;background:#183e61;font-size:12px}
footer{color:#829ab3;text-align:center;padding:24px;font-size:12px}
@media(max-width:650px){header{padding:14px;align-items:flex-start;flex-direction:column}main{padding:15px}.tabs{flex-wrap:wrap}}
</style></head>
<body>
<header><div class="brand">KWL <span style="color:#66aee7">FLEET</span><small>SHIFT PLANNER</small></div><nav><button class="secondary" id="managerBtn">Manager</button><button class="secondary" id="tvBtn">TV display</button></nav></header>
<main>
<section id="login" class="panel hidden"><h2>Manager sign in</h2><p class="muted">Enter the workshop rota password.</p><div class="row"><input id="password" type="password" placeholder="Manager password"><button id="loginBtn">Sign in</button></div><p id="loginError" class="muted"></p></section>
<section id="app">
<div class="top"><div><h1 id="heading">Workshop rota</h1><div class="muted" id="subheading">Live shift overview</div></div><div class="row"><button id="prevWeek" class="secondary">← Previous</button><strong id="weekLabel"></strong><button id="nextWeek" class="secondary">Next →</button></div></div>
<div class="tabs" id="tabs"><button class="active" data-tab="rota">Rota</button><button data-tab="staff">Staff</button><button data-tab="overrides">Overrides</button></div>
<div id="rotaTab"><div class="panel"><div class="top"><div><strong>Weekly allocation</strong><div class="muted" id="rotationLabel"></div></div><span class="pill">Updates live</span></div><div class="cards" id="teams"></div></div></div>
<div id="staffTab" class="hidden"><div class="panel"><h2>Team members</h2><form id="employeeForm" class="grid"><label>Employee name<input id="employeeName" required placeholder="Full name"></label><label>Team<select id="employeeTeam"><option value="early">Early team</option><option value="late">Late team</option><option value="days">Days</option><option value="front_desk">Front Desk</option><option value="early_supervisor">Early Supervisor</option><option value="late_supervisor">Late Supervisor</option></select></label><label>Working pattern<select id="workPattern"><option value="full">Full time · every day</option><option value="part">Part time · selected days</option></select></label><fieldset id="workDays" class="hidden" style="border:1px solid var(--line);border-radius:8px;grid-column:1/-1"><legend>Days worked</legend><div class="row"><label><input type="checkbox" name="workday" value="0" checked> Mon</label><label><input type="checkbox" name="workday" value="1" checked> Tue</label><label><input type="checkbox" name="workday" value="2" checked> Wed</label><label><input type="checkbox" name="workday" value="3" checked> Thu</label><label><input type="checkbox" name="workday" value="4" checked> Fri</label><label><input type="checkbox" name="workday" value="5"> Sat</label><label><input type="checkbox" name="workday" value="6"> Sun</label></div></fieldset><div style="align-self:end"><button>Add employee</button></div></form><div id="employees"></div></div></div>
<div id="overridesTab" class="hidden"><div class="panel"><h2>Temporary shift override</h2><p class="muted">Use for holiday cover, sickness or temporary moves. The repeating rotation remains unchanged.</p><form id="overrideForm" class="grid"><label>Employee<select id="overrideEmployee"></select></label><label>From<input id="overrideStart" type="date" required></label><label>To<input id="overrideEnd" type="date" required></label><label>Temporary shift<select id="overrideShift"><option value="early">Early</option><option value="late">Late</option><option value="days">Days</option><option value="front_desk">Front Desk</option><option value="early_supervisor">Early Supervisor</option><option value="late_supervisor">Late Supervisor</option><option value="off">Off</option></select></label><label>Reason<input id="overrideNote" placeholder="Optional note"></label><div style="align-self:end"><button>Save override</button></div></form><div id="overrides"></div></div></div>
</section>
<section id="tv" class="hidden"><div class="top"><div><h1>Workshop shift board</h1><div class="muted" id="tvDate"></div></div><span class="pill">LIVE WORKSHOP ROTA</span></div><div class="cards" id="tvTeams"></div></section>
</main><footer>KWL Fleet Workshops · Shift Planner</footer>
<script>
const $=id=>document.getElementById(id);let weekOffset=0,token=sessionStorage.getItem('kwl_manager_token')||'',mode='manager',employees=[],overrides=[];
const names={early:'Early Shift · 06:00–14:30',late:'Late Shift · 11:30–20:00',days:'Days · 09:00–17:00',front_desk:'Front Desk · 07:00–15:00',early_supervisor:'Early Supervisor',late_supervisor:'Late Supervisor',off:'Off'};
const teams=['early','late','days','front_desk','early_supervisor','late_supervisor'];
async function api(path,opts={}){const r=await fetch('/api'+path,{...opts,headers:{'content-type':'application/json','x-manager-token':token,...opts.headers}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||'Request failed');return d}
function monday(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function iso(d){return d.toISOString().slice(0,10)}
function displayDate(d){return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function shiftFor(emp,date,anchor){const days=Math.floor((monday(date)-monday(new Date(anchor+'T00:00:00')))/604800000);const parity=((days%2)+2)%2;let s=emp.team;if(s==='early')s=parity?'late':'early';if(s==='late')s=parity?'early':'late';if(s==='early_supervisor')s=Math.floor(days/2)%2===0?'early_supervisor':'late_supervisor';if(s==='late_supervisor')s=Math.floor(days/2)%2===0?'late_supervisor':'early_supervisor';return s}
function currentShift(emp,date,anchor){const ov=overrides.find(o=>o.employee_id===emp.id&&o.start_date<=iso(date)&&o.end_date>=iso(date));if(ov)return ov.shift;const workDays=Array.isArray(emp.work_days)?emp.work_days:JSON.parse(emp.work_days||'[0,1,2,3,4,5,6]');if(!workDays.includes((date.getDay()+6)%7))return null;return shiftFor(emp,date,anchor)}
async function refresh(){try{const data=await api('/rota?week='+iso(addDays(monday(new Date()),weekOffset*7)));employees=data.employees;overrides=data.overrides;render(data.anchor)}catch(e){$('teams').innerHTML='<div class="notice">'+e.message+'</div>'}}
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function render(anchor){const start=addDays(monday(new Date()),weekOffset*7),end=addDays(start,6);$('weekLabel').textContent=displayDate(start)+' – '+displayDate(end);$('rotationLabel').textContent='Weekly team rotation · Anchor Monday '+displayDate(new Date(anchor+'T00:00:00'));const date=new Date(start);const buckets={};teams.forEach(t=>buckets[t]=[]);employees.filter(e=>e.active).forEach(e=>{const workDays=Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]');if(!workDays.length)return;const s=currentShift(e,date,anchor)||shiftFor(e,date,anchor);const dayLabel=workDays.length===7?'':' · '+workDays.map(d=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]).join(', ');(buckets[s]||buckets[e.team]||[]).push(e.name+dayLabel)});$('teams').innerHTML=teams.map(t=>'<div class="team '+t+'"><h3>'+names[t]+'</h3>'+(buckets[t].length?buckets[t].map(n=>'<p>'+esc(n)+'</p>').join(''):'<p class="muted">No team members added</p>')+'</div>').join('');$('tvTeams').innerHTML=$('teams').innerHTML;$('tvDate').textContent=displayDate(start)+' – '+displayDate(end)+' · refreshed '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});renderEmployees()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderEmployees(){$('employees').innerHTML='<table><thead><tr><th>Name</th><th>Base team</th><th>Working days</th><th></th></tr></thead><tbody>'+employees.map(e=>'<tr><td>'+esc(e.name)+'</td><td><select data-team="'+e.id+'">'+teams.map(t=>'<option value="'+t+'" '+(e.team===t?'selected':'')+'>'+names[t]+'</option>').join('')+'</select></td><td>'+((Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]')).length===7?'Full time':(Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]')).map(d=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]).join(', '))+'</td><td><button class="secondary" data-delete="'+e.id+'">Remove</button></td></tr>').join('')+'</tbody></table>';$('overrideEmployee').innerHTML=employees.map(e=>'<option value="'+e.id+'">'+esc(e.name)+'</option>').join('');$('overrides').innerHTML=overrides.map(o=>'<p>'+esc(employees.find(e=>e.id===o.employee_id)?.name||'Staff member')+' · '+o.start_date+' to '+o.end_date+' · '+names[o.shift]+' <button class="secondary" data-override-delete="'+o.id+'">Delete</button></p>').join('')||'<p class="muted">No temporary overrides.</p>'}
$('managerBtn').onclick=()=>{mode='manager';$('tv').classList.add('hidden');$('app').classList.remove('hidden');$('login').classList.toggle('hidden',!!token);$('tabs').classList.remove('hidden')};
$('tvBtn').onclick=()=>{mode='tv';$('login').classList.add('hidden');$('app').classList.add('hidden');$('tv').classList.remove('hidden');refresh()};
$('loginBtn').onclick=async()=>{try{const d=await api('/login',{method:'POST',body:JSON.stringify({password:$('password').value})});token=d.token;sessionStorage.setItem('kwl_manager_token',token);$('login').classList.add('hidden');refresh()}catch(e){$('loginError').textContent='Sign in failed. Check the password.'}};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));['rota','staff','overrides'].forEach(t=>$(t+'Tab').classList.toggle('hidden',t!==b.dataset.tab))});
$('prevWeek').onclick=()=>{weekOffset--;refresh()};$('nextWeek').onclick=()=>{weekOffset++;refresh()};
$('workPattern').onchange=()=> $('workDays').classList.toggle('hidden',$('workPattern').value!=='part');$('employeeForm').onsubmit=async e=>{e.preventDefault();try{const work_days=$('workPattern').value==='part'?Array.from(document.querySelectorAll('input[name=workday]:checked')).map(x=>Number(x.value)):[0,1,2,3,4,5,6];if(!work_days.length){alert('Select at least one working day.');return}await api('/employees',{method:'POST',body:JSON.stringify({name:$('employeeName').value,team:$('employeeTeam').value,work_days})});$('employeeName').value='';$('workPattern').value='full';$('workDays').classList.add('hidden');refresh()}catch(e){alert(e.message)}};
$('employees').onclick=async e=>{if(e.target.dataset.delete){if(confirm('Remove this employee?'))await api('/employees/'+e.target.dataset.delete,{method:'DELETE'});refresh()}};
$('employees').onchange=async e=>{if(e.target.dataset.team){const emp=employees.find(x=>x.id===e.target.dataset.team);await api('/employees/'+emp.id,{method:'PATCH',body:JSON.stringify({team:e.target.value})});refresh()}};
$('overrideForm').onsubmit=async e=>{e.preventDefault();try{await api('/overrides',{method:'POST',body:JSON.stringify({employee_id:$('overrideEmployee').value,start_date:$('overrideStart').value,end_date:$('overrideEnd').value,shift:$('overrideShift').value,note:$('overrideNote').value})});refresh()}catch(e){alert(e.message)}};
$('overrides').onclick=async e=>{if(e.target.dataset.overrideDelete){await api('/overrides/'+e.target.dataset.overrideDelete,{method:'DELETE'});refresh()}};
if(token){$('login').classList.add('hidden')}else{$('login').classList.remove('hidden')}
refresh();setInterval(()=>{if(mode==='tv'||token)refresh()},30000);
</script></body></html>`;

const json = (data, status=200) => new Response(JSON.stringify(data), {status,headers:{'content-type':'application/json','cache-control':'no-store'}});
const cors = {'content-type':'application/json','cache-control':'no-store'};
function id(){return crypto.randomUUID()}
function authorized(request,env){const token=request.headers.get('x-manager-token');return !!env.ADMIN_PASSWORD && token===env.ADMIN_PASSWORD}
async function requireAuth(request,env){if(!authorized(request,env))throw new Error('Manager sign-in required')}
export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname,method=request.method;
  if(path==='/')return new Response(PAGE,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store'}});
  if(!path.startsWith('/api/'))return new Response('Not found',{status:404});
  try{
   if(path==='/api/login'&&method==='POST'){const body=await request.json();if(!env.ADMIN_PASSWORD||body.password!==env.ADMIN_PASSWORD)return json({error:'Invalid password'},401);return json({token:env.ADMIN_PASSWORD})}
   if(path==='/api/rota'&&method==='GET'){
    const [staff,ovs,setting]=await Promise.all([env.DB.prepare('SELECT * FROM employees WHERE active=1 ORDER BY team,name').all(),env.DB.prepare('SELECT * FROM overrides ORDER BY start_date').all(),env.DB.prepare("SELECT value FROM settings WHERE key='rotation_anchor_monday'").first()]);
    return json({employees:staff.results||[],overrides:ovs.results||[],anchor:setting?.value||'2027-01-04'});
   }
   await requireAuth(request,env);
   if(path==='/api/employees'&&method==='POST'){const b=await request.json();if(!b.name?.trim()||!['early','late','days','front_desk','early_supervisor','late_supervisor'].includes(b.team))return json({error:'Name and valid team required'},400);const eid=id();await env.DB.prepare('INSERT INTO employees(id,name,team,work_days) VALUES(?,?,?,?)').bind(eid,b.name.trim(),b.team,JSON.stringify(Array.isArray(b.work_days)&&b.work_days.length?b.work_days:[0,1,2,3,4,5,6])).run();return json({id:eid},201)}
   if(path.startsWith('/api/employees/')&&method==='PATCH'){const eid=path.split('/').pop(),b=await request.json();if(!['early','late','days','front_desk','early_supervisor','late_supervisor'].includes(b.team))return json({error:'Invalid team'},400);await env.DB.prepare('UPDATE employees SET team=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(b.team,eid).run();return json({ok:true})}
   if(path.startsWith('/api/employees/')&&method==='DELETE'){await env.DB.prepare('DELETE FROM employees WHERE id=?').bind(path.split('/').pop()).run();return json({ok:true})}
   if(path==='/api/overrides'&&method==='POST'){const b=await request.json();if(!b.employee_id||!b.start_date||!b.end_date||b.end_date<b.start_date||!['early','late','days','front_desk','early_supervisor','late_supervisor','off'].includes(b.shift))return json({error:'Complete valid override details required'},400);const oid=id();await env.DB.prepare('INSERT INTO overrides(id,employee_id,start_date,end_date,shift,note) VALUES(?,?,?,?,?,?)').bind(oid,b.employee_id,b.start_date,b.end_date,b.shift,b.note||'').run();return json({id:oid},201)}
   if(path.startsWith('/api/overrides/')&&method==='DELETE'){await env.DB.prepare('DELETE FROM overrides WHERE id=?').bind(path.split('/').pop()).run();return json({ok:true})}
   return json({error:'Not found'},404);
  }catch(e){return json({error:e.message||'Server error'},e.message==='Manager sign-in required'?401:500)}
 }
};
