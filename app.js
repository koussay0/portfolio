// Edit these arrays to update the portfolio.
const projects = [
  {name:"Generalization in Reinforcement Learning", category:"Research", tech:["Python","Reinforcement learning","Procgen"], summary:"Explored ways to reduce the generalization gap in reinforcement learning agents.", detail:"Implemented five invariance variants and benchmarked them against PPO and IDAAC across CoinRun, StarPilot, Maze and Jumper using disjoint training and test levels. Presented the findings as a research poster.", art:0},
  {name:"Sudoku Reader", category:"Computer Vision", tech:["Python","OpenCV"], summary:"A computer vision system that reads printed Sudoku puzzles from photographs.", detail:"Processes an image of a printed Sudoku grid using OpenCV and Python to extract the puzzle.", art:1},
  {name:"Files Organization System", category:"Software", tech:["Flask","FastAPI","Pytest"], summary:"A bilingual file-processing application developed during my Tunisia Telecom internship.", detail:"Built a file management and data-cleaning system with a Flask web interface and a Windows desktop version. The application supports English and French.", art:2},
  {name:"SponsorMatch", category:"Software", tech:["Python","Streamlit","MongoDB"], summary:"A sponsorship platform for the Sports Management office at Kent State University.", detail:"Developed a sponsorship platform using Python, MongoDB and Streamlit. The team used Agile and Scrum practices.", art:3, url:"https://sponsormatch.kentcs.org"},
  {name:"RISC-V Simulator", category:"Systems", tech:["C++","HTML/CSS"], summary:"An instruction simulator that displays updated register values.", detail:"Implemented a RISC-V program simulator in C++ and built a static web interface to run the module.", art:4},
  {name:"Tomasulo Algorithm Simulator", category:"Systems", tech:["C++","Data structures"], summary:"A simulator for dynamic instruction scheduling and out-of-order execution.", detail:"Built a C++ simulator using advanced data structures to model dynamic scheduling and the use of multiple execution units.", art:5},
  {name:"Clash of Clans Mini Game", category:"Software", tech:["C++","Qt Designer","StarUML"], summary:"A 2D mini game built with C++ and Qt Designer.", detail:"Designed the game structure with StarUML and implemented the 2D application using C++ and Qt Designer.", art:1},
  {name:"Hospital Management System", category:"Software", tech:["C++","Qt Designer","StarUML"], summary:"A hospital simulator for managing appointments and reservations.", detail:"Designed and developed a hospital management simulator with a Qt interface and a system model built in StarUML.", art:2}
];
// Public repositories matched to the project descriptions.
const projectRepositories = {
  "Generalization in Reinforcement Learning":"Procgen-Policy-Generation-RL-ML",
  "Files Organization System":"Files-Organization-System-TT",
  "RISC-V Simulator":"Assembly-Risc-V-Simulator",
  "Tomasulo Algorithm Simulator":"Tomasulo-Algorithm-Simulation",
  "Clash of Clans Mini Game":"Project-Clash-Of-Clans",
  "Hospital Management System":"Project-Hospital-Management-System"
};
function repositoryUrl(name){
  return projectRepositories[name] ? "https://github.com/koussay0/"+projectRepositories[name] : null;
}
const journey = {
  Education:[
    ["2023 – 2027","American University in Cairo","BSc Computer Science, minor in Mathematics. Artificial Intelligence concentration. GPA 3.35/4.0."],
    ["Jan – May 2026","Kent State University","Computer Science studies. GPA 3.5/4.0. Coursework included software engineering, operating systems, databases and AI."]],
  Experience:[
    ["Jul – Sep 2026","Tunisia Telecom · Intern","Built a bilingual file management and data-processing system using Python, Flask and FastAPI."],
    ["Jan – Apr 2026","Kent State University · Student Assistant","Developed a sponsorship platform for the Sports Management office."],
    ["Aug 2022","Coworky · Project Intern","Worked with ReactJS, Odoo and front-end tools. Placed third in the internship competition."]],
  Achievements:[
    ["Apr 2026","NCUR 2026 · Research Poster","Presented “Bias in Research: Factors and Mitigations” in Richmond, Virginia. Received the Undergraduate Student Research Travel Award from Kent State."],
    ["2023 – 2027","Tomorrow’s Leaders Undergraduate Scholar","Earned a competitive fully funded scholarship at AUC with training in leadership, public speaking and civic engagement."],
    ["Aug 2025","Egyptian Collegiate Programming Contest","Competed in the qualification round hosted at AAST in Alexandria."],
    ["2019 – 2025","IYMC Ambassador","Promoted the International Youth Math Challenge in my region."],
    ["Jul 2022","Tunisian Collegiate Programming Contest","Participated in the national programming competition."],
    ["2023 – 2025","Leadership & AI Programs","Completed training through Aspire Leaders, McKinsey Forward, USAM Innovate and the InnovAItion Lab program."]]
};
const $ = id => document.getElementById(id);
const colors = [["#dce7c9","#456536","#a8c47c"],["#d8e3e2","#305c61","#9bbab5"],["#e8dfc8","#765b37","#cbb27b"],["#e1dced","#5b487b","#b6a4d1"],["#d4e4d8","#37674c","#95b99e"],["#eadbd0","#875b46","#cba68c"]];
function artwork(n) {
  const [bg,ink,mid] = colors[n];
  let shapes = "";
  if(n===0 || n===5) {
    for(let i=0;i<7;i++) shapes += `<ellipse cx="180" cy="90" rx="${28+i*12}" ry="${14+i*5}" transform="rotate(-24 180 90)" fill="none" stroke="${ink}" stroke-width="1.3"/>`;
    for(let i=0;i<9;i++) shapes += `<path d="M${105+i*15} 120 Q180 ${18+i*7} ${158+i*8} 48" fill="none" stroke="${ink}" opacity=".55"/>`;
  } else if(n===1) {
    for(let i=0;i<10;i++){let x=120+i*13.3;shapes+=`<path d="M${x} 30 L${x} 150 M120 ${30+i*13.3} H240" stroke="${ink}" stroke-width="${i%3===0?2:0.7}"/>`;}
    shapes+=`<g fill="${ink}" font-family="monospace" font-size="10"><text x="126" y="42">5</text><text x="166" y="55">3</text><text x="206" y="82">8</text><text x="139" y="122">2</text><text x="219" y="136">6</text></g>`;
  } else if(n===2 || n===3) {
    for(let i=0;i<3;i++) shapes+=`<rect x="${105+i*12}" y="${45+i*12}" width="120" height="65" rx="7" fill="${i===2?mid:bg}" stroke="${ink}" stroke-width="1.5"/>`;
    shapes+=`<path d="M145 89 H225 M145 100 H209 M145 111 H192" stroke="${ink}" stroke-width="2"/>`;
  } else {
    for(let i=0;i<5;i++){shapes+=`<rect x="${85+i*40}" y="${i%2?65:85}" width="29" height="31" rx="4" fill="${mid}" stroke="${ink}"/>`;if(i<4)shapes+=`<path d="M${114+i*40} ${i%2?80:100} l11 0 l0 ${i%2?20:-20} h11" fill="none" stroke="${ink}"/>`;}
  }
  return `<svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="grid${n}" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0 H0 V18" fill="none" stroke="${ink}" opacity=".13"/></pattern></defs><rect width="360" height="180" fill="${bg}"/><rect width="360" height="180" fill="url(#grid${n})"/>${shapes}</svg>`;
}
function renderProjects(category="All") {
  $("projects").innerHTML = "";
  projects.forEach((p,i)=>{
    if(category!=="All" && p.category!==category)return;
    const card=document.createElement("article");card.className="card";
    const repo=repositoryUrl(p.name);
    card.innerHTML=`<div class="card-art">${artwork(p.art)}<span class="card-number">P / ${String(i+1).padStart(2,"0")}</span></div><div class="card-body"><div class="card-meta">${t(p.category)}</div><h3><button class="project-title" type="button">${t(p.name)}</button></h3><p>${t(p.summary)}</p><div class="card-foot"><span>${p.tech.slice(0,2).map(t).join(" · ")}</span><span aria-hidden="true">↗</span></div>${repo?`<a class="repo-link" href="${repo}" target="_blank" rel="noopener noreferrer" aria-label="${t("GitHub repository")} · ${t(p.name)}">${t("GitHub repository")} ↗</a>`:""}</div>`;
    card.addEventListener("click",event=>{if(!event.target.closest("a"))openProject(i)});$("projects").append(card);
  });
}
function filters(id,items,selected,callback) {
  filterStates.set(id,{items,selected,callback});
  $(id).innerHTML="";
  items.forEach(item=>{const b=document.createElement("button");b.className="filter";b.textContent=t(item);b.setAttribute("aria-pressed",String(item===selected));b.onclick=()=>{filterStates.get(id).selected=item;[...$(id).children].forEach(x=>x.setAttribute("aria-pressed",String(x===b)));callback(item)};$(id).append(b)});
}
function openProject(i) {
  const p=projects[i];
  const repo=repositoryUrl(p.name);
  $("detail-content").innerHTML=`<div class="card-meta">${t(p.category)} / ${t("PROJECT")} ${i+1}</div><h2>${t(p.name)}</h2><p>${t(p.detail)}</p><div class="tags">${p.tech.map(tech=>`<span class="tag">${t(tech)}</span>`).join("")}</div>${repo?`<p><a class="secondary" href="${repo}" target="_blank" rel="noopener noreferrer">${t("GitHub repository")} ↗</a></p>`:""}${p.url?`<p><a class="secondary" href="${p.url}" target="_blank" rel="noopener noreferrer">${t("Visit project")} ↗</a></p>`:""}`;
  $("detail").showModal();
}
$("close").onclick=()=>$("detail").close();
$("detail").addEventListener("click",e=>{if(e.target===$("detail"))$("detail").close()});
function renderJourney(category) {
  $("timeline").innerHTML=journey[category].map(([date,title,desc])=>`<article class="entry"><div class="date">${localDate(date)}</div><div><h3>${t(title)}</h3><p>${t(desc)}</p></div></article>`).join("");
}
filters("filters",["All","Research","Computer Vision","Software","Systems"],"All",renderProjects);renderProjects();
filters("journey-tabs",Object.keys(journey),"Education",renderJourney);renderJourney("Education");
$("skills").innerHTML=["Python","C++","C","JavaScript","HTML / CSS","Flask","FastAPI","OpenCV","Streamlit","MongoDB","React","PHP / Laravel","Node.js","Qt Designer","Pytest"].map(s=>`<span class="tag">${s}</span>`).join("");
try{if(localStorage.getItem("theme")==="dark")document.body.classList.add("dark")}catch{}
$("theme").onclick=()=>{document.body.classList.toggle("dark");try{localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light")}catch{}};
$("menu").onclick=()=>{const open=$("navigation").classList.toggle("open");$("menu").setAttribute("aria-expanded",String(open))};
$("navigation").querySelectorAll("a").forEach(a=>a.onclick=()=>{$("navigation").classList.remove("open");$("menu").setAttribute("aria-expanded","false")});

// Project a parametric torus onto the canvas. Drag to rotate the form.
const canvas=$("form"),ctx=canvas.getContext("2d");
let rx=.68,ry=-.45,drag=null,w=0,h=0;
function resize(){
  const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
  w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();
}
function point(u,v){
  let R=1.02,r=.42,x=(R+r*Math.cos(v))*Math.cos(u),y=(R+r*Math.cos(v))*Math.sin(u),z=r*Math.sin(v);
  let y1=y*Math.cos(rx)-z*Math.sin(rx),z1=y*Math.sin(rx)+z*Math.cos(rx);
  let x1=x*Math.cos(ry)+z1*Math.sin(ry),z2=-x*Math.sin(ry)+z1*Math.cos(ry);
  let scale=Math.min(w*.30,h*.34)*3.8/(3.8-z2);
  return [w/2+x1*scale,h/2+y1*scale,z2];
}
function draw(){
  if(!w||!h)return;
  ctx.clearRect(0,0,w,h);
  const ring=(fixed,isU)=>{
    ctx.beginPath();
    for(let j=0;j<=100;j++){
      const t=j/100*Math.PI*2,[x,y]=isU?point(fixed,t):point(t,fixed);
      if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.strokeStyle=isU?"rgba(175,224,113,.65)":"rgba(210,247,143,.85)";ctx.lineWidth=.85;ctx.stroke();
  };
  for(let i=0;i<52;i++)ring(i/52*Math.PI*2,true);
  for(let i=0;i<20;i++)ring(i/20*Math.PI*2,false);
}
canvas.addEventListener("pointerdown",e=>{drag=[e.clientX,e.clientY,rx,ry];canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener("pointermove",e=>{if(!drag)return;ry=drag[3]+(e.clientX-drag[0])*.009;rx=drag[2]+(e.clientY-drag[1])*.009;$("coordinates").textContent=`X ${Math.round(rx*57)} / Y ${Math.round(ry*57)}`;draw()});
["pointerup","pointercancel","lostpointercapture"].forEach(t=>canvas.addEventListener(t,()=>drag=null));
new ResizeObserver(resize).observe(canvas);resize();
