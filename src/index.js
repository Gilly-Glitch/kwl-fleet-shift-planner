const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>KWL Fleet | Shift Planner</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
<style>
:root{color-scheme:dark;--navy:#071b36;--panel:#102b4b;--line:#294665;--muted:#9db0c5;--white:#f5f8fc;--blue:#2f80c9;--early:#d5a33b;--late:#458bd1;--days:#3a9c83;--desk:#8d78c9;--testers:#b66bd1;--mot:#c47b45}
*{box-sizing:border-box}body{margin:0;background:linear-gradient(135deg,#06172d,#0c2948);color:var(--white);font:15px/1.45 Arial,sans-serif}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 26px;border-bottom:1px solid var(--line);background:#06172de8;position:sticky;top:0;z-index:2}
.brand{font-weight:800;letter-spacing:2px;font-size:22px}.brand small{display:block;color:#9db0c5;font-size:11px;letter-spacing:3px}
nav{display:flex;gap:8px}.week-picker{display:flex;align-items:center;gap:6px;font-size:12px;color:#bdcadd}.week-picker input{padding:8px;min-width:145px}button,input,select{font:inherit;border-radius:7px;border:1px solid var(--line);padding:10px;background:#091f39;color:var(--white)}button{cursor:pointer;background:#174b79}button.secondary{background:#102b4b}button:disabled{opacity:.45}
main{max-width:1400px;margin:auto;padding:24px}.top{display:flex;justify-content:space-between;gap:18px;align-items:center;flex-wrap:wrap}.muted{color:var(--muted)}h1{margin:0 0 4px;font-size:28px}.tabs{display:flex;gap:8px;margin:22px 0}.tabs button.active{background:#2676b5;border-color:#5aa9e7}
.panel{background:#0d2541;border:1px solid var(--line);border-radius:12px;padding:18px;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
label{display:grid;gap:6px;color:#bdcadd;font-size:13px}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.team{border-left:4px solid var(--blue);padding:12px;background:#102b49;border-radius:8px}.team h3{margin:0 0 6px;font-size:15px}.team p{margin:3px 0;color:#dbe6f2}.tv-person{display:block;width:100%;text-align:left;cursor:pointer;border-radius:5px;padding:7px 8px;margin:2px 0!important;background:transparent;border:1px solid transparent;color:#dbe6f2}.tv-person:hover,.tv-person:focus{background:#1b456b;border-color:#5485ad;outline:2px solid #8fc7f3}.tv-person:after{content:'  + Add absence';color:#8fc7f3;font-weight:bold;font-size:11px}
.team.early{border-color:var(--early)}.team.late{border-color:var(--late)}.team.days{border-color:var(--days)}.team.front_desk{border-color:var(--desk)}.team.testers{border-color:var(--testers)}.team.mot_reception{border-color:var(--mot)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:14px}
.hierarchy{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:14px}
.hierarchy-manager{width:min(260px,100%);padding:8px 12px;text-align:center;border-left:0;border-top:3px solid #70b8f2}
.hierarchy-manager h3,.hierarchy-supervisor h3{font-size:13px;margin:0 0 4px}
.hierarchy-manager p,.hierarchy-supervisor p{font-size:13px;margin:2px 0}
.hierarchy-stem{width:2px;height:18px;background:#54718f}
.hierarchy-supervisors{width:min(900px,100%);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;position:relative}
.hierarchy-supervisors:before{content:"";position:absolute;top:-1px;left:16.66%;right:16.66%;height:2px;background:#54718f}
.hierarchy-branch{display:flex;flex-direction:column;align-items:center;min-width:0}
.hierarchy-supervisor{width:min(230px,100%);padding:8px 10px;text-align:center;border-left:0;border-top:3px solid #70b8f2;position:relative}
.hierarchy-branch .hierarchy-stem{height:16px}
.hierarchy-shift{width:100%;min-height:72px}
.hierarchy-fixed{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:16px}
.hierarchy-fixed .team{min-width:0}
@media(max-width:650px){.hierarchy-supervisors{gap:10px}.hierarchy-fixed{grid-template-columns:1fr}.hierarchy-supervisor{padding:7px 5px}.hierarchy-supervisor h3{font-size:12px}}

table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:11px;border-bottom:1px solid var(--line)}th{color:#a9bed4;font-size:12px;text-transform:uppercase}
.hidden{display:none!important}.notice{padding:12px;border-radius:8px;background:#132f4d;color:#c4d7e9}.danger{background:#6b2929}.pill{display:inline-block;padding:3px 8px;border-radius:20px;background:#183e61;font-size:12px}
footer{color:#829ab3;text-align:center;padding:24px;font-size:12px}
@media(max-width:650px){header{padding:14px;align-items:flex-start;flex-direction:column}main{padding:15px}.tabs{flex-wrap:wrap}}
@media print{body{background:#fff!important;color:#111!important;font-size:11px}body *{visibility:hidden!important}#reportOutput,#reportOutput *{visibility:visible!important}#reportOutput{display:block!important;position:absolute;left:0;top:0;width:100%;padding:0;color:#111;background:#fff}#reportOutput h1,#reportOutput h2{color:#111}#reportOutput .report-day{break-inside:avoid;border:1px solid #bbb;margin:0 0 12px;padding:10px}#reportOutput .report-shift{display:grid;grid-template-columns:180px 1fr;gap:10px;padding:5px 0;border-bottom:1px solid #ddd}#reportOutput .report-shift:last-child{border:0}.no-print{display:none!important}header,footer{display:none!important}@page{size:A4 portrait;margin:12mm}}</style></head>
<body>
<header><div class="brand">KWL <span style="color:#66aee7">FLEET</span><small>SHIFT PLANNER</small></div><nav><button class="secondary" id="managerBtn">Manager</button><button class="secondary" id="tvBtn">TV display</button></nav></header>
<main>
<section id="login" class="panel hidden"><h2>Manager sign in</h2><p class="muted">Enter the workshop rota password.</p><div class="row"><input id="password" type="password" placeholder="Manager password"><button id="loginBtn">Sign in</button></div><p id="loginError" class="muted"></p></section>
<section id="app">
<div class="top"><div><h1 id="heading">Workshop rota</h1><div class="muted" id="subheading">Live shift overview</div></div><div class="row"><button id="prevWeek" class="secondary">← Previous</button><strong id="weekLabel"></strong><button id="nextWeek" class="secondary">Next →</button><label class="week-picker">Jump to week<input id="weekPicker" type="date" aria-label="Choose any date to view its week"></label><button id="thisWeek" class="secondary">This week</button></div></div>
<div class="tabs" id="tabs"><button class="active" data-tab="rota">Rota</button><button data-tab="staff">Staff</button><button data-tab="overrides">Overrides</button></div>
<div id="rotaTab"><div class="panel"><div class="top"><div><strong>Weekly allocation</strong><div class="muted" id="rotationLabel"></div></div><span class="pill">Updates live</span></div><div class="cards" id="teams"></div></div><div class="panel no-print" style="margin-top:18px"><div class="top"><div><strong>Rota report · potential attendance</strong><div class="muted">Choose a date range to see who is scheduled on each shift, including part-time patterns, temporary moves and recorded absences.</div></div></div><div class="row" style="margin-top:12px"><label>Employee<select id="reportEmployee"><option value="">All employees</option></select></label><label>Date range<input id="reportRange" type="text" placeholder="Select start and end dates" readonly style="min-width:250px;cursor:pointer"></label><button id="makeReport">Generate PDF report</button></div><p class="muted">Your browser’s print window will open. Choose “Save as PDF” to export it.</p></div><div id="reportOutput" class="hidden"></div></div>
<div id="staffTab" class="hidden"><div class="panel"><h2>Team members</h2><div class="panel" style="margin-top:18px"><h3>Import holidays from PDF</h3><p class="muted">Drop a holiday PDF here or choose a file. The planner will read names and dates, then let you check every entry before saving.</p><div id="holidayDrop" tabindex="0" role="button" style="border:2px dashed #5485ad;border-radius:10px;padding:26px;text-align:center;background:#0a2038;cursor:pointer"><strong>Drop PDF here</strong><div class="muted">or click to browse · PDF files only</div><input id="holidayPdf" type="file" accept="application/pdf,.pdf" hidden></div><p id="holidayScanStatus" class="muted"></p><div id="holidayReview"></div></div><form id="employeeForm" class="grid"><label>Employee name<input id="employeeName" required placeholder="Full name"></label><label>Team<select id="employeeTeam"><option value="early">Early team</option><option value="late">Late team</option><option value="days">Days</option><option value="front_desk">Front Desk</option><option value="testers">Testers</option><option value="workshop_manager">Workshop Manager</option><option value="early_supervisor">Early Supervisor</option><option value="late_supervisor">Late Supervisor</option><option value="mot_reception">MOT Reception</option></select></label><label>Working pattern<select id="workPattern"><option value="full">Full time · every day</option><option value="part">Part time · selected days</option></select></label><fieldset id="workDays" class="hidden" style="border:1px solid var(--line);border-radius:8px;grid-column:1/-1"><legend>Days worked</legend><div class="row"><label><input type="checkbox" name="workday" value="0" checked> Mon</label><label><input type="checkbox" name="workday" value="1" checked> Tue</label><label><input type="checkbox" name="workday" value="2" checked> Wed</label><label><input type="checkbox" name="workday" value="3" checked> Thu</label><label><input type="checkbox" name="workday" value="4" checked> Fri</label><label><input type="checkbox" name="workday" value="5"> Sat</label><label><input type="checkbox" name="workday" value="6"> Sun</label></div></fieldset><div style="align-self:end"><button>Add employee</button></div></form><div id="employees"></div><div id="absenceEditor" class="panel hidden" style="margin-top:18px"><h3 id="absenceHeading">Add absence</h3><form id="absenceForm" class="grid"><input id="absenceEmployee" type="hidden"><label>From<input id="absenceStart" type="date" required></label><label>To<input id="absenceEnd" type="date" required></label><label>Absence type<select id="absenceType"><option value="full_day">Full day</option><option value="half_day">Half day</option><option value="sick">Sick</option></select></label><label>Note (optional)<input id="absenceNote" placeholder="Optional note"></label><div class="row" style="align-self:end"><button>Save absence</button><button type="button" class="secondary" id="cancelAbsence">Cancel</button></div></form></div><div id="absenceRecords"></div></div></div>
<div id="overridesTab" class="hidden"><div class="panel"><h2>Temporary shift override</h2><p class="muted">Use for holiday cover, sickness or temporary moves. The repeating rotation remains unchanged.</p><form id="overrideForm" class="grid"><label>Employee<select id="overrideEmployee"></select></label><label>From<input id="overrideStart" type="date" required></label><label>To<input id="overrideEnd" type="date" required></label><label>Temporary shift<select id="overrideShift"><option value="early">Early</option><option value="late">Late</option><option value="days">Days</option><option value="front_desk">Front Desk</option><option value="testers">Testers · 06:30–15:00</option><option value="workshop_manager">Workshop Manager</option><option value="early_supervisor">Early Supervisor</option><option value="late_supervisor">Late Supervisor</option><option value="mot_reception">MOT Reception · 08:00–16:30</option><option value="off">Off</option></select></label><label>Reason<input id="overrideNote" placeholder="Optional note"></label><div style="align-self:end"><button>Save override</button></div></form><div id="overrides"></div></div></div>
</section>
<section id="tv" class="hidden"><div class="top"><div><h1>Workshop shift board</h1><div class="muted" id="tvDate"></div></div><span class="pill">LIVE WORKSHOP ROTA</span></div><div class="cards" id="tvTeams"></div><div class="panel hidden" id="tvAuthPanel"><h2>Manager sign in</h2><p class="muted" id="tvAuthPrompt">Sign in to add an absence.</p><form id="tvAuthForm" class="row"><input id="tvAuthPassword" type="password" placeholder="Manager password" autocomplete="current-password" required><button type="submit">Sign in</button><button type="button" class="secondary" id="tvAuthCancel">Cancel</button></form><p class="muted" id="tvAuthError"></p></div><div class="panel hidden" id="tvAddAbsence"><h2 id="tvAbsenceHeading">Add absence</h2><form id="tvAbsenceForm" class="grid"><input id="tvAbsenceEmployee" type="hidden"><label>From<input id="tvAbsenceStart" type="date" required></label><label>To<input id="tvAbsenceEnd" type="date" required></label><label>Absence type<select id="tvAbsenceType"><option value="full_day">Annual leave / full day</option><option value="half_day">Half day</option><option value="sick">Sick</option></select></label><label>Note (optional)<input id="tvAbsenceNote" placeholder="Optional note"></label><div class="row" style="align-self:end"><button type="submit">Save absence</button><button type="button" class="secondary" id="tvCancelAbsence">Cancel</button></div></form><p class="muted" id="tvAbsenceStatus"></p></div><div class="panel" id="tvAbsencePanel"><h2>Absences this week</h2><div id="tvAbsences"></div></div></section>
</main><footer>KWL Fleet Workshops · Shift Planner</footer>
<script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
<script>
const $=id=>document.getElementById(id);let weekOffset=0,token=sessionStorage.getItem('kwl_manager_token')||'',mode='manager',employees=[],overrides=[],absences=[];
const absenceNames={full_day:'FULL DAY',half_day:'HALF DAY',sick:'SICK'};
const names={workshop_manager:'Workshop Manager',early:'Early Shift · 06:00–14:30',late:'Late Shift · 11:30–20:00',days:'Days · 09:00–17:00',front_desk:'Front Desk · 07:00–15:00',testers:'Testers · 06:30–15:00',early_supervisor:'Early Supervisor',late_supervisor:'Late Supervisor',mot_reception:'MOT Reception · 08:00–16:30',off:'Off'};
const teams=['workshop_manager','early','late','days','front_desk','testers','early_supervisor','late_supervisor','mot_reception'];
const displayTeams=['workshop_manager','early_supervisor','early','late_supervisor','late','mot_reception','days','front_desk','testers'];
async function api(path,opts={}){const r=await fetch('/api'+path,{...opts,headers:{'content-type':'application/json','x-manager-token':token,...opts.headers}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.error||'Request failed');return d}
function monday(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function iso(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function displayDate(d){return new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric'})}
function parseLocalDate(value){const [y,m,d]=value.split('-').map(Number);return new Date(y,m-1,d)}
function displayIsoDate(value){return displayDate(new Date(value+'T00:00:00'))}
function shiftFor(emp,date,anchor){const weekStart=monday(date),anchorStart=monday(parseLocalDate(anchor));const weekNumber=Math.round((Date.UTC(weekStart.getFullYear(),weekStart.getMonth(),weekStart.getDate())-Date.UTC(anchorStart.getFullYear(),anchorStart.getMonth(),anchorStart.getDate()))/604800000);const parity=((weekNumber%2)+2)%2;let s=emp.team;if(s==='early')s=parity===0?'early':'late';else if(s==='late')s=parity===0?'late':'early';const supervisorParity=((Math.floor(weekNumber/2)%2)+2)%2;if(s==='early_supervisor')s=supervisorParity===0?'early_supervisor':'late_supervisor';else if(s==='late_supervisor')s=supervisorParity===0?'late_supervisor':'early_supervisor';return s}
function currentShift(emp,date,anchor){const ov=overrides.find(o=>o.employee_id===emp.id&&o.start_date<=iso(date)&&o.end_date>=iso(date));if(ov)return ov.shift;const workDays=Array.isArray(emp.work_days)?emp.work_days:JSON.parse(emp.work_days||'[0,1,2,3,4,5,6]');if(!workDays.includes((date.getDay()+6)%7))return null;return shiftFor(emp,date,anchor)}
async function refresh(){try{const data=await api('/rota?week='+iso(addDays(monday(new Date()),weekOffset*7)));employees=data.employees;overrides=data.overrides;absences=data.absences||[];render(data.anchor)}catch(e){$('teams').innerHTML='<div class="notice">'+e.message+'</div>'}}
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function render(anchor){const start=addDays(monday(new Date()),weekOffset*7),end=addDays(start,6);$('weekLabel').textContent=displayDate(start)+' – '+displayDate(end);$('weekPicker').value=iso(start);const anchorMonday=monday(parseLocalDate(anchor));const rotationWeek=Math.round((Date.UTC(start.getFullYear(),start.getMonth(),start.getDate())-Date.UTC(anchorMonday.getFullYear(),anchorMonday.getMonth(),anchorMonday.getDate()))/604800000);$('rotationLabel').textContent='Rotation week '+(rotationWeek+1)+' · '+(Math.abs(rotationWeek)%2===0?'Early base team on Early / Late base team on Late':'Early base team on Late / Late base team on Early')+' · Anchor '+displayDate(anchorMonday);const date=new Date(start);const buckets={};teams.forEach(t=>buckets[t]=[]);employees.filter(e=>e.active).forEach(e=>{const workDays=Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]');if(!workDays.length)return;const s=currentShift(e,date,anchor)||shiftFor(e,date,anchor);const dayLabel=workDays.length===7?'':' · '+workDays.map(d=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]).join(', ');const today=iso(new Date());const onLeaveToday=absences.some(a=>a.employee_id===e.id&&a.start_date<=today&&a.end_date>=today);(buckets[s]||buckets[e.team]||[]).push({id:e.id,name:e.name+dayLabel,onLeaveToday})});Object.values(buckets).forEach(list=>list.sort((a,b)=>Number(a.onLeaveToday)-Number(b.onLeaveToday)||a.name.localeCompare(b.name)));const teamCard=(t,extra='')=>{const working=buckets[t].filter(person=>!person.onLeaveToday),away=buckets[t].filter(person=>person.onLeaveToday);return '<div class="team '+t+' '+extra+'"><h3>'+names[t]+'</h3>'+(working.length?working.map(person=>'<button type="button" class="tv-person" data-employee-id="'+person.id+'">'+esc(person.name)+'</button>').join(''):'')+(away.length?'<div style="margin:10px 0 7px;border-top:2px solid #7f9bb8;padding-top:8px;font-size:11px;font-weight:800;letter-spacing:1px;color:#a9c8e5">ON LEAVE</div>'+away.map(person=>'<button type="button" class="tv-person" data-employee-id="'+person.id+'">'+esc(person.name)+' <strong>A/L</strong></button>').join(''):'')+(!working.length&&!away.length?'<p class="muted">No team members added</p>':'')+'</div>'};const hierarchy='<div class="hierarchy">'+teamCard('workshop_manager','hierarchy-manager')+'<div class="hierarchy-stem"></div><div class="hierarchy-supervisors"><div class="hierarchy-branch">'+teamCard('early_supervisor','hierarchy-supervisor')+'<div class="hierarchy-stem"></div>'+teamCard('early','hierarchy-shift')+'</div><div class="hierarchy-branch">'+teamCard('late_supervisor','hierarchy-supervisor')+'<div class="hierarchy-stem"></div>'+teamCard('late','hierarchy-shift')+'</div><div class="hierarchy-branch">'+teamCard('mot_reception','hierarchy-shift')+'</div></div><div class="hierarchy-fixed">'+teamCard('days')+teamCard('front_desk')+teamCard('testers')+'</div></div>';$('teams').innerHTML=hierarchy;$('tvTeams').innerHTML=hierarchy;const weekAbsences=absences.filter(a=>a.start_date<=iso(end)&&a.end_date>=iso(start));$('tvAbsences').innerHTML=weekAbsences.length?weekAbsences.map(a=>'<p><strong>'+esc(employees.find(e=>e.id===a.employee_id)?.name||'Staff member')+'</strong> <span class="pill">'+absenceNames[a.absence_type]+'</span> · '+displayIsoDate(a.start_date)+' to '+displayIsoDate(a.end_date)+(a.note?' · '+esc(a.note):'')+'</p>').join(''):'<p class="muted">No absences recorded for this week.</p>';$('tvDate').textContent=displayDate(start)+' – '+displayDate(end)+' · refreshed '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});renderEmployees()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function generateReport(){const range=$('reportRange').value.split(' to '),from=range[0],to=range[1],selectedEmployee=$('reportEmployee').value;if(!from||!to||to<from){alert('Choose a valid report date range.');return}const start=parseLocalDate(from),end=parseLocalDate(to);if((end-start)/86400000>366){alert('Please choose a period of 12 months or less.');return}const anchorText=$('rotationLabel').textContent.split('Anchor ')[1]?.split(' ·')[0];const anchorDate=anchorText?(()=>{const [d,m,y]=anchorText.split('/');return y+'-'+m+'-'+d})(): '2026-12-28';let html='<h1>KWL Fleet Workshops · Shift rota report</h1><p>Potential attendance · '+displayDate(start)+' to '+displayDate(end)+'</p><p>Generated '+new Date().toLocaleString('en-GB')+'</p>';for(let day=new Date(start);day<=end;day=addDays(day,1)){const dateIso=iso(day);html+='<section class="report-day"><h2>'+day.toLocaleDateString('en-GB',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})+'</h2>';for(const team of teams){const people=employees.filter(e=>e.active&&(!selectedEmployee||e.id===selectedEmployee)).map(e=>{const assigned=currentShift(e,day,anchorDate);if(assigned!==team)return null;const absence=absences.find(a=>a.employee_id===e.id&&a.start_date<=dateIso&&a.end_date>=dateIso);const override=overrides.find(o=>o.employee_id===e.id&&o.start_date<=dateIso&&o.end_date>=dateIso);let status='';if(absence)status=' — '+absenceNames[absence.absence_type]+(absence.note?' ('+absence.note+')':'');if(override)status+=' · temporary cover';return esc(e.name)+status}).filter(Boolean);html+='<div class="report-shift"><strong>'+names[team]+'</strong><span>'+(people.length?people.join(', '):'—')+'</span></div>'}html+='</section>'}$('reportOutput').innerHTML=html;$('reportOutput').classList.remove('hidden');window.print()}

function renderEmployees(){$('reportEmployee').innerHTML='<option value="">All employees</option>'+employees.filter(e=>e.active).sort((a,b)=>a.name.localeCompare(b.name)).map(e=>'<option value="'+e.id+'">'+esc(e.name)+'</option>').join('');$('employees').innerHTML='<table><thead><tr><th>Name</th><th>Base team</th><th>Working days</th><th></th></tr></thead><tbody>'+employees.map(e=>'<tr><td><button type="button" class="secondary" data-absence="'+e.id+'">'+esc(e.name)+'</button></td><td><select data-team="'+e.id+'">'+teams.map(t=>'<option value="'+t+'" '+(e.team===t?'selected':'')+'>'+names[t]+'</option>').join('')+'</select></td><td>'+((Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]')).length===7?'Full time':(Array.isArray(e.work_days)?e.work_days:JSON.parse(e.work_days||'[0,1,2,3,4,5,6]')).map(d=>['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]).join(', '))+'</td><td><button class="secondary" data-delete="'+e.id+'">Remove</button></td></tr>').join('')+'</tbody></table>';$('overrideEmployee').innerHTML=employees.map(e=>'<option value="'+e.id+'">'+esc(e.name)+'</option>').join('');$('absenceRecords').innerHTML=absences.map(a=>'<p>'+esc(employees.find(e=>e.id===a.employee_id)?.name||'Staff member')+' · '+absenceNames[a.absence_type]+' · '+displayIsoDate(a.start_date)+' to '+displayIsoDate(a.end_date)+' <button class="secondary" data-absence-delete="'+a.id+'">Delete</button></p>').join('')||'<p class="muted">No absences recorded.</p>';$('overrides').innerHTML=overrides.map(o=>'<p>'+esc(employees.find(e=>e.id===o.employee_id)?.name||'Staff member')+' · '+displayIsoDate(o.start_date)+' to '+displayIsoDate(o.end_date)+' · '+names[o.shift]+' <button class="secondary" data-override-delete="'+o.id+'">Delete</button></p>').join('')||'<p class="muted">No temporary overrides.</p>'}

let holidayCandidates=[];
async function loadExternalScript(src,ready){if(ready())return;await new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>reject(Error('Could not load the PDF scanning library. Check your internet connection and try again.'));document.head.appendChild(el)})}
function normalName(v){return String(v).toLowerCase().replace(/[^a-z0-9]/g,'')}
const firstNameAliases={robert:['rob','robbie','robert','bob','bobby'],william:['will','william','bill','billy'],james:['jim','jimmy','jamie','james'],john:['john','johnny','jon'],jonathan:['jon','jonny','jonathon','jonathan'],michael:['mike','mikey','michael'],anthony:['tony','anthony'],thomas:['tom','tommy','thomas'],richard:['rich','rick','ricky','dick','richard'],david:['dave','davey','david'],daniel:['dan','danny','daniel'],andrew:['andy','drew','andrew'],paul:['paul'],peter:['pete','peter'],stephen:['steve','stephen'],christopher:['chris','christopher'],nicholas:['nick','nicky','nicholas'],edward:['ed','eddie','ted','edward'],george:['george']};
function matchEmployeeName(value){
 const source=normalName(value);
 const active=employees.filter(e=>e.active);
 const exact=active.filter(e=>source.includes(normalName(e.name))).sort((a,b)=>b.name.length-a.name.length)[0];
 if(exact)return exact;
 const words=String(value).toLowerCase().match(/[a-z]+/g)||[];
 if(!words.length)return null;
 const surname=normalName(words[words.length-1]);
 const surnameMatches=active.filter(e=>{
  const parts=String(e.name).toLowerCase().match(/[a-z]+/g)||[];
  return parts.length>=2&&normalName(parts[parts.length-1])===surname;
 });
 // Calendar exports sometimes drop the first-name text fragment. Only use a
 // surname-only fallback when it identifies exactly one active employee.
 if(surnameMatches.length===1)return surnameMatches[0];
 if(words.length<2)return null;
 const first=normalName(words[0]);
 const matches=surnameMatches.filter(e=>{
  const parts=String(e.name).toLowerCase().match(/[a-z]+/g)||[];
  const canonical=normalName(parts[0]);
  const aliases=firstNameAliases[canonical]||[canonical];
  return aliases.includes(first)||firstNameAliases[first]?.includes(canonical);
 });
 return matches.length===1?matches[0]:null;
}
function parseHolidayText(text){const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),found=[],unmatched=[];for(const line of lines){const dates=line.match(/\b(?:\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/g)||[];if(!dates.length)continue;const matched=matchEmployeeName(line);if(!matched){unmatched.push(line);continue}const toIso=v=>{if(v.includes('-')&&v.match(/^\d{4}-/))return v;const p=v.split(/[\/.-]/).map(Number);let y,m,d;if(p[0]>31){[y,m,d]=p}else{[d,m,y]=p;if(y<100)y+=2000}const dt=new Date(y,m-1,d);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d?iso(dt):null};const start=toIso(dates[0]),end=toIso(dates[1]||dates[0]);if(!start||!end||end<start){unmatched.push(line);continue}found.push({employee_id:matched.id,name:matched.name,start_date:start,end_date:end,absence_type:'full_day',source:line,selected:true})}return {found,unmatched}}
function parseCalendarPdfItems(pages){
 const found=[],unmatched=[];
 for(const page of pages){
  const items=page.items.filter(i=>String(i.str||'').trim()).map(i=>({str:String(i.str).trim(),x:Number(i.transform?.[4]||0),y:Number(i.transform?.[5]||0),width:Number(i.width||0)}));
  // PDF exports can put parts of one name on slightly different text baselines.
  // Cluster nearby baselines before assigning fragments to calendar cells.
  const rows=[];
  for(const item of [...items].sort((a,b)=>b.y-a.y)){
   let row=rows.find(r=>Math.abs(r.y-item.y)<=9);
   if(!row){row={y:item.y,items:[]};rows.push(row)}
   row.items.push(item);
   row.y=row.items.reduce((sum,v)=>sum+v.y,0)/row.items.length;
  }
  rows.sort((a,b)=>b.y-a.y);
  for(const row of rows)row.items.sort((a,b)=>a.x-b.x);
  const dateRows=[];
  for(const row of rows){
   const dates=row.items.filter(i=>/^\d{1,2}$/.test(i.str)).sort((a,b)=>a.x-b.x);
   if(dates.length>=7)dateRows.push({y:row.y,dates:dates.slice(0,7)});
  }
  if(!dateRows.length)continue;
  for(let wi=0;wi<dateRows.length;wi++){
   const header=dateRows[wi],nextY=dateRows[wi+1]?.y??-Infinity;
   const centers=header.dates.map(d=>d.x);
   const dateByCol=header.dates.map((d,col)=>{const day=Number(d.str);const month=wi===0&&col===0&&day>=28?11:(wi===4&&day<=3?1:(wi>=5?1:12));return month===12&&day>=1&&day<=31?'2026-12-'+String(day).padStart(2,'0'):null});
   const eventRows=rows.filter(r=>r.y<header.y-3&&r.y>nextY+3);
   for(const row of eventRows){
    // Keep adjacent PDF text fragments together before assigning a calendar column.
    // A first name and surname can be separate PDF text items with different x positions.
    const chunks=[];
    for(const item of row.items){
     const last=chunks[chunks.length-1];
     const gap=last?item.x-(last.items[last.items.length-1].x+last.items[last.items.length-1].width):Infinity;
     if(last&&gap<=24)last.items.push(item);
     else chunks.push({x:item.x,items:[item]});
    }
    for(const chunk of chunks){
     const text=chunk.items.map(i=>i.str).join(' ').replace(/\s+/g,' ').trim();
     if(!/holiday/i.test(text)||/sickness|public holiday/i.test(text))continue;
     let col=0,best=Infinity;centers.forEach((cx,j)=>{const d=Math.abs(cx-chunk.x);if(d<best){best=d;col=j}});
     const date=dateByCol[col];if(!date)continue;
     const entries=text.split(/(?<=[yY])\s+(?=[A-Z])/).map(v=>v.trim()).filter(v=>/holiday/i.test(v));
     for(const entry of entries){
      const cleaned=entry.replace(/\s*-\s*Holiday\b/i,'').trim();
      const matched=matchEmployeeName(cleaned);
      if(matched)found.push({employee_id:matched.id,name:matched.name,start_date:date,end_date:date,absence_type:'full_day',source:entry,selected:true});
      else unmatched.push(entry+' · '+date);
     }
    }
   }
  }
 }
 const unique=new Map();for(const c of found)unique.set(c.employee_id+'|'+c.start_date,c);
 const sorted=[...unique.values()].sort((a,b)=>a.employee_id.localeCompare(b.employee_id)||a.start_date.localeCompare(b.start_date));
 const merged=[];for(const c of sorted){const prev=merged[merged.length-1];const next=prev?addDays(parseLocalDate(prev.end_date),1):null;if(prev&&prev.employee_id===c.employee_id&&iso(next)===c.start_date)prev.end_date=c.end_date;else merged.push({...c})}
 return {found:merged,unmatched};
}
async function scanHolidayPdf(file){
 if(!file||file.type!=='application/pdf'&&!file.name.toLowerCase().endsWith('.pdf'))throw Error('Please choose a PDF file.');
 if(file.size>20*1024*1024)throw Error('PDF must be smaller than 20 MB.');
 $('holidayScanStatus').textContent='Reading calendar layout…';$('holidayReview').innerHTML='';
 await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib);
 window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 const pdf=await window.pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let allText='',pages=[];
 for(let n=1;n<=pdf.numPages;n++){
  const page=await pdf.getPage(n),content=await page.getTextContent(),rows=new Map();
  for(const item of content.items){const y=Math.round((item.transform?.[5]||0)/3)*3;if(!rows.has(y))rows.set(y,[]);rows.get(y).push(item)}
  const txt=[...rows.entries()].sort((a,b)=>b[0]-a[0]).map(([,items])=>items.sort((a,b)=>(a.transform?.[4]||0)-(b.transform?.[4]||0)).map(x=>x.str).join(' ').replace(/\s+/g,' ').trim()).filter(Boolean).join('\n');
  pages.push({page,txt,items:content.items});allText+=txt+'\n';
 }
 if(allText.replace(/\s/g,'').length<25){
  $('holidayScanStatus').textContent='Scanned PDF detected. Running text recognition…';
  await loadExternalScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',()=>!!window.Tesseract);
  const worker=await Tesseract.createWorker('eng');try{for(const p of pages){const viewport=p.page.getViewport({scale:1.8}),canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height;await p.page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;const result=await worker.recognize(canvas);allText+=result.data.text+'\n';canvas.width=canvas.height=0}}finally{await worker.terminate()}
 }
 const calendar=parseCalendarPdfItems(pages);
 const parsed=calendar.found.length?calendar:parseHolidayText(allText);
 holidayCandidates=parsed.found;
 $('holidayScanStatus').textContent='Calendar scan complete · '+parsed.found.length+' possible holiday entries found'+(parsed.unmatched.length?' · '+parsed.unmatched.length+' line(s) need checking':'');
 renderHolidayReview(parsed.unmatched);
}function foundCount(n){return n+' '}
function renderHolidayReview(unmatched=[]){if(!holidayCandidates.length){$('holidayReview').innerHTML='<p class="notice">No holiday entries could be matched automatically. Check that the PDF contains employee names and dates, or enter the holidays manually below.</p>'+(unmatched.length?'<details><summary>Unmatched text from PDF</summary><pre style="white-space:pre-wrap">'+esc(unmatched.join('\n'))+'</pre></details>':'');return}$('holidayReview').innerHTML='<h4>Check before importing</h4><p class="muted">Only ticked entries will be saved. Check names and dates carefully.</p><div style="overflow-x:auto"><table><thead><tr><th>Import</th><th>Employee</th><th>From</th><th>To</th></tr></thead><tbody>'+holidayCandidates.map((c,i)=>'<tr><td><input type="checkbox" data-holiday-check="'+i+'" '+(c.selected?'checked':'')+'></td><td><select data-holiday-employee="'+i+'">'+employees.filter(e=>e.active).map(e=>'<option value="'+e.id+'" '+(e.id===c.employee_id?'selected':'')+'>'+esc(e.name)+'</option>').join('')+'</select></td><td><input type="date" data-holiday-start="'+i+'" value="'+c.start_date+'"></td><td><input type="date" data-holiday-end="'+i+'" value="'+c.end_date+'"></td></tr>').join('')+'</tbody></table></div><div class="row" style="margin-top:12px"><button id="importHolidays">Import selected holidays</button><button type="button" class="secondary" id="clearHolidayReview">Clear</button></div>'+(unmatched.length?'<details style="margin-top:12px"><summary>Unmatched text from PDF ('+unmatched.length+')</summary><pre style="white-space:pre-wrap">'+esc(unmatched.join('\n'))+'</pre></details>':'')}
$('holidayDrop').onclick=()=>$('holidayPdf').click();$('holidayDrop').ondragover=e=>{e.preventDefault();$('holidayDrop').style.borderColor='#7fc5ff';$('holidayDrop').style.background='#12385a'};$('holidayDrop').ondragleave=()=>{$('holidayDrop').style.borderColor='#5485ad';$('holidayDrop').style.background='#0a2038'};$('holidayDrop').ondrop=e=>{e.preventDefault();$('holidayDrop').ondragleave();const f=e.dataTransfer.files[0];scanHolidayPdf(f).catch(err=>$('holidayScanStatus').textContent=err.message)};$('holidayPdf').onchange=e=>scanHolidayPdf(e.target.files[0]).catch(err=>$('holidayScanStatus').textContent=err.message);
$('holidayReview').onchange=e=>{const d=e.target.dataset;if(d.holidayCheck!==undefined)holidayCandidates[Number(d.holidayCheck)].selected=e.target.checked;if(d.holidayEmployee!==undefined)holidayCandidates[Number(d.holidayEmployee)].employee_id=e.target.value;if(d.holidayStart!==undefined)holidayCandidates[Number(d.holidayStart)].start_date=e.target.value;if(d.holidayEnd!==undefined)holidayCandidates[Number(d.holidayEnd)].end_date=e.target.value};
$('holidayReview').onclick=async e=>{if(e.target.id==='clearHolidayReview'){$('holidayReview').innerHTML='';holidayCandidates=[];return}if(e.target.id==='importHolidays'){const selected=holidayCandidates.filter(c=>c.selected);if(!selected.length){alert('Select at least one holiday to import.');return}if(!confirm('Import '+selected.length+' holiday absence record(s)?'))return;let saved=0;try{for(const c of selected){if(!c.employee_id||!c.start_date||!c.end_date||c.end_date<c.start_date)throw Error('One or more entries has invalid details. Correct the dates before importing.');await api('/absences',{method:'POST',body:JSON.stringify({employee_id:c.employee_id,start_date:c.start_date,end_date:c.end_date,absence_type:'full_day',note:'Holiday imported from PDF'})});saved++}alert(saved+' holiday record(s) imported.');holidayCandidates=[];$('holidayReview').innerHTML='';$('holidayScanStatus').textContent='Import complete.';refresh()}catch(err){alert('Imported '+saved+' of '+selected.length+' entries. '+err.message);refresh()}}};

$('managerBtn').onclick=()=>{mode='manager';$('tv').classList.add('hidden');$('app').classList.remove('hidden');$('login').classList.toggle('hidden',!!token);$('tabs').classList.remove('hidden')};
$('tvBtn').onclick=()=>{mode='tv';$('login').classList.add('hidden');$('app').classList.add('hidden');$('tv').classList.remove('hidden');refresh()};
let pendingTvAbsenceEmployee='';function openTvAbsence(employeeId){const emp=employees.find(x=>x.id===employeeId);if(!emp)return;$('tvAbsenceEmployee').value=emp.id;$('tvAbsenceHeading').textContent='Add absence · '+emp.name;$('tvAbsenceStart').value=iso(new Date());$('tvAbsenceEnd').value=iso(new Date());$('tvAbsenceType').value='full_day';$('tvAbsenceNote').value='';$('tvAbsenceStatus').textContent='';$('tvAuthPanel').classList.add('hidden');$('tvAddAbsence').classList.remove('hidden');$('tvAddAbsence').scrollIntoView({behavior:'smooth',block:'nearest'})}\n$('tvTeams').onclick=e=>{const person=e.target.closest('[data-employee-id]');if(!person)return;pendingTvAbsenceEmployee=person.dataset.employeeId;if(!employees.some(x=>x.id===pendingTvAbsenceEmployee))return;if(!token){$('tvAuthError').textContent='';$('tvAuthPassword').value='';$('tvAuthPanel').classList.remove('hidden');$('tvAuthPanel').scrollIntoView({behavior:'smooth',block:'nearest'});return}openTvAbsence(pendingTvAbsenceEmployee)};\n$('tvAuthForm').onsubmit=async e=>{e.preventDefault();$('tvAuthError').textContent='Signing in…';try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({password:$('tvAuthPassword').value})});const data=await r.json();if(!r.ok)throw Error(data.error||'Sign in failed');token=data.token;sessionStorage.setItem('kwl_manager_token',token);$('tvAuthPassword').value='';openTvAbsence(pendingTvAbsenceEmployee)}catch(err){$('tvAuthError').textContent=err.message||'Manager sign-in failed. Please try again.'}};\n$('tvAuthCancel').onclick=()=>{$('tvAuthPanel').classList.add('hidden');pendingTvAbsenceEmployee=''};
$('tvCancelAbsence').onclick=()=>$('tvAddAbsence').classList.add('hidden');
$('tvAbsenceForm').onsubmit=async e=>{e.preventDefault();try{await api('/absences',{method:'POST',body:JSON.stringify({employee_id:$('tvAbsenceEmployee').value,start_date:$('tvAbsenceStart').value,end_date:$('tvAbsenceEnd').value,absence_type:$('tvAbsenceType').value,note:$('tvAbsenceNote').value})});$('tvAddAbsence').classList.add('hidden');await refresh()}catch(err){$('tvAbsenceStatus').textContent=err.message}};
$('loginBtn').onclick=async()=>{try{const d=await api('/login',{method:'POST',body:JSON.stringify({password:$('password').value})});token=d.token;sessionStorage.setItem('kwl_manager_token',token);$('login').classList.add('hidden');refresh()}catch(e){$('loginError').textContent='Sign in failed. Check the password.'}};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));['rota','staff','overrides'].forEach(t=>$(t+'Tab').classList.toggle('hidden',t!==b.dataset.tab))});
$('prevWeek').onclick=()=>{weekOffset--;refresh()};$('nextWeek').onclick=()=>{weekOffset++;refresh()};$('weekPicker').onchange=()=>{if(!$('weekPicker').value)return;const target=monday(parseLocalDate($('weekPicker').value)),base=monday(new Date());weekOffset=Math.round((target-base)/604800000);refresh()};$('thisWeek').onclick=()=>{weekOffset=0;refresh()};
const reportFrom=iso(monday(new Date())),reportTo=iso(addDays(monday(new Date()),6));flatpickr('#reportRange',{mode:'range',dateFormat:'Y-m-d',defaultDate:[reportFrom,reportTo],allowInput:false,clickOpens:true,showMonths:1,locale:{rangeSeparator:' to '}});$('makeReport').onclick=generateReport;window.addEventListener('afterprint',()=>{$('reportOutput').classList.add('hidden')});
$('workPattern').onchange=()=> $('workDays').classList.toggle('hidden',$('workPattern').value!=='part');$('employeeForm').onsubmit=async e=>{e.preventDefault();try{const work_days=$('workPattern').value==='part'?Array.from(document.querySelectorAll('input[name=workday]:checked')).map(x=>Number(x.value)):[0,1,2,3,4,5,6];if(!work_days.length){alert('Select at least one working day.');return}await api('/employees',{method:'POST',body:JSON.stringify({name:$('employeeName').value,team:$('employeeTeam').value,work_days})});$('employeeName').value='';$('workPattern').value='full';$('workDays').classList.add('hidden');refresh()}catch(e){alert(e.message)}};
$('employees').onclick=async e=>{if(e.target.dataset.delete){if(confirm('Remove this employee?'))await api('/employees/'+e.target.dataset.delete,{method:'DELETE'});refresh()}if(e.target.dataset.absence){const emp=employees.find(x=>x.id===e.target.dataset.absence);$('absenceEmployee').value=emp.id;$('absenceHeading').textContent='Add absence · '+emp.name;$('absenceEditor').classList.remove('hidden');$('absenceStart').value=iso(new Date());$('absenceEnd').value=$('absenceStart').value;$('absenceType').value='full_day';$('absenceNote').value='';$('absenceEditor').scrollIntoView({behavior:'smooth',block:'nearest'})}};
$('cancelAbsence').onclick=()=>$('absenceEditor').classList.add('hidden');
$('absenceForm').onsubmit=async e=>{e.preventDefault();try{await api('/absences',{method:'POST',body:JSON.stringify({employee_id:$('absenceEmployee').value,start_date:$('absenceStart').value,end_date:$('absenceEnd').value,absence_type:$('absenceType').value,note:$('absenceNote').value})});$('absenceEditor').classList.add('hidden');refresh()}catch(e){alert(e.message)}};
$('absenceRecords').onclick=async e=>{if(e.target.dataset.absenceDelete&&confirm('Delete this absence record?')){await api('/absences/'+e.target.dataset.absenceDelete,{method:'DELETE'});refresh()}};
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
    const [staff,ovs,abs,setting]=await Promise.all([env.DB.prepare('SELECT * FROM employees WHERE active=1 ORDER BY team,name').all(),env.DB.prepare('SELECT * FROM overrides ORDER BY start_date').all(),env.DB.prepare('SELECT * FROM absences ORDER BY start_date').all(),env.DB.prepare("SELECT value FROM settings WHERE key='rotation_anchor_monday'").first()]);
    return json({employees:staff.results||[],overrides:ovs.results||[],absences:abs.results||[],anchor:setting?.value||'2026-12-28'});
   }
   await requireAuth(request,env);
   if(path==='/api/employees'&&method==='POST'){const b=await request.json();if(!b.name?.trim()||!['workshop_manager','early','late','days','front_desk','testers','early_supervisor','late_supervisor','mot_reception'].includes(b.team))return json({error:'Name and valid team required'},400);const eid=id();await env.DB.prepare('INSERT INTO employees(id,name,team,work_days) VALUES(?,?,?,?)').bind(eid,b.name.trim(),b.team,JSON.stringify(Array.isArray(b.work_days)&&b.work_days.length?b.work_days:[0,1,2,3,4,5,6])).run();return json({id:eid},201)}
   if(path.startsWith('/api/employees/')&&method==='PATCH'){const eid=path.split('/').pop(),b=await request.json();if(!['workshop_manager','early','late','days','front_desk','testers','early_supervisor','late_supervisor'].includes(b.team))return json({error:'Invalid team'},400);await env.DB.prepare('UPDATE employees SET team=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(b.team,eid).run();return json({ok:true})}
   if(path.startsWith('/api/employees/')&&method==='DELETE'){await env.DB.prepare('DELETE FROM employees WHERE id=?').bind(path.split('/').pop()).run();return json({ok:true})}
   if(path==='/api/absences'&&method==='POST'){const b=await request.json();if(!b.employee_id||!b.start_date||!b.end_date||b.end_date<b.start_date||!['full_day','half_day','sick'].includes(b.absence_type))return json({error:'Complete valid absence details required'},400);const aid=id();await env.DB.prepare('INSERT INTO absences(id,employee_id,start_date,end_date,absence_type,note) VALUES(?,?,?,?,?,?)').bind(aid,b.employee_id,b.start_date,b.end_date,b.absence_type,b.note||'').run();return json({id:aid},201)}
   if(path.startsWith('/api/absences/')&&method==='DELETE'){await env.DB.prepare('DELETE FROM absences WHERE id=?').bind(path.split('/').pop()).run();return json({ok:true})}
   if(path==='/api/overrides'&&method==='POST'){const b=await request.json();if(!b.employee_id||!b.start_date||!b.end_date||b.end_date<b.start_date||!['workshop_manager','early','late','days','front_desk','testers','early_supervisor','late_supervisor','mot_reception','off'].includes(b.shift))return json({error:'Complete valid override details required'},400);const oid=id();await env.DB.prepare('INSERT INTO overrides(id,employee_id,start_date,end_date,shift,note) VALUES(?,?,?,?,?,?)').bind(oid,b.employee_id,b.start_date,b.end_date,b.shift,b.note||'').run();return json({id:oid},201)}
   if(path.startsWith('/api/overrides/')&&method==='DELETE'){await env.DB.prepare('DELETE FROM overrides WHERE id=?').bind(path.split('/').pop()).run();return json({ok:true})}
   return json({error:'Not found'},404);
  }catch(e){return json({error:e.message||'Server error'},e.message==='Manager sign-in required'?401:500)}
 }
};
