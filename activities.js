// Activities extracted from the original Google Sites portfolio.
const activities = [
  ["AUC Robotics · Line Follower","Technical clubs","Apr 2024","Placed second with a team in the line follower competition. Subsequently joined the Development Committee to help plan engaging club sessions.","clubs"],
  ["IEEE AUC · IEEEXtreme 17","Technical clubs","Oct 2023","Competed in the international programming challenge with team FeniXes alongside Fatima Sayed and Sama Emad.","clubs"],
  ["3al Raseef Community Service Club","Community service","","Participated in visits to Mansheyet Nasser and a refugee children’s schooling center, supporting civic education activities for children.","clubs"],
  ["AUST Scouting Club","Community service","","Participated in hands-on scouting activities, including outdoor camping and tent setup.","clubs"],
  ["TeqFest · Organizer","Leadership & events","","Assisted as an usher, helping external visitors enter the multi-organization event at AUC.","clubs"],
  ["ES Entrepreneurship Bootcamp","Entrepreneurship","","Participated in training on entrepreneurship, financial management and startup development.","clubs"],
  ["La Voix Enfant Rural","Community service","","Contributed to association projects supported by GIZ Tunisia, the German Embassy in Tunis, AFD and Mercy Corps. Won the Le Défi Challenge with a team.","projects"],
  ["7assil Entrepreneurship Club","Entrepreneurship","","Participated as a member of the entrepreneurship club.","projects"],
  ["IYMC Ambassador","Leadership & events","2019 – 2025","Promoted the International Youth Math Challenge and recruited participants in Tunisia. Also participated in the challenge.","career"],
  ["Tomorrow’s Leaders Symposium","Leadership & events","2024","Served on the Action Committee for the annual symposium.","experiences"],
  ["Startup Without Borders","Entrepreneurship","May 2024","Attended the startup event.","experiences"],
  ["Summer Innovation Camp","Learning","Jun 2024","Selected for a camp organized by Amideast Tunisia, Carthage University and Avila University. Took AI: Promise, Peril and Issues.","experiences"],
  ["Finomics · AUC","Learning","Sep 2025","Participated in a simulated stock and bond trading competition.","experiences"],
  ["Egyptian Red Crescent Visit","Community service","Nov 2025","Learned about the organization’s history and visited its emergency central unit.","experiences"],
  ["Advocacy Training","Leadership & events","Fall 2025","Trained with AUC’s John D. Gerhart Center on advocacy, lobbying and government. Played the finance minister in a cabinet budget simulation.","training"],
  ["Emotional Intelligence & Leadership","Leadership & events","Spring 2025","Explored emotional intelligence and leadership styles, including how to select a style for the situation.","training"],
  ["Ain Sokhna Leadership Workshop","Leadership & events","Fall 2025","Completed a two-day off-site workshop focused on emotional intelligence, empathy and understanding context.","training"],
  ["VeryNile Visit","Community service","Fall 2025","Explored social enterprise recycling and revenue models and collected plastic waste from the Nile.","training"],
  ["Mentorship Session","Leadership & events","Fall 2023","Connected with senior Tomorrow’s Leaders students and learned the expectations of the mentorship program.","training"],
  ["Homesickness Workshop","Learning","Fall 2023","Explored strategies for adapting to studying abroad and managing homesickness.","training"],
  ["Anti-Sexual Harassment Training","Learning","Spring 2024","Learned to recognize harassment, understand related biases and identify reporting options.","training"],
  ["Nomads Skillshare Scholarship","Learning","","Received a scholarship for online training and joined the community’s workshops and activities.","career"],
  ["Aspire Leaders Program","Learning","2023 – 2024","Completed the online program, with training in networking, professional communication, portfolio design and LinkedIn.","career"],
  ["McKinsey Forward Program","Learning","2023","Completed online training on workplace readiness and professional development.","career"],
  ["Coworky · Four Internships in a Month","Technical clubs","Aug 2022","Completed challenges in Odoo, ReactJS, Python and HTML/CSS. Placed third with the team.","career"],
  ["Heritage Story Website","Entrepreneurship","","Created a static heritage-story website in the AIx Egypt program using Canva.","projects","https://koussayjaballah.my.canva.site"],
  ["AIx Portfolio Website","Technical clubs","","Designed a static portfolio using Canva during the AIx Egypt program.","projects","https://koussayjaballah.my.canva.site/final-aixe"],
];
function renderActivities(category="All") {
  const grid=document.getElementById("activity-grid");
  grid.innerHTML="";
  activities.filter(a=>category==="All"||a[1]===category).forEach(([title,group,date,description,source,url])=>{
    const item=document.createElement("article");
    item.className="activity-card";
    item.innerHTML=`<div class="card-meta">${group}${date?" · "+date:""}</div><h3>${title}</h3><p>${description}</p>`;
    grid.append(item);
  });
}
filters("activity-filters",["All","Technical clubs","Community service","Leadership & events","Entrepreneurship","Learning"],"All",renderActivities);
renderActivities();

// Certificate titles follow the available CV and certificate file labels.
const certificates = [
  ["OCI Generative AI Professional","Oracle","Professional certification",""],
  ["AI Career Essentials","AIx Egypt","Professional certification",""],
  ["Artificial Intelligence Certificate","Avila University and Carthage University","Course certificate","2024"],
  ["Open Source Software Development Methods","Coursera","Course certificate",""],
  ["Arduino Platform and C Programming","Coursera","Course certificate",""],
  ["Introduction to IoT and Embedded Systems","Coursera","Course certificate",""],
  ["Python Course","US Embassy","Course certificate",""],
  ["One Million Arab Coders","","Course certificate",""],
  ["IFit Iowa","","Course certificate",""],
  ["African Voice","","Course certificate",""],
  ["HP Funding Course","","Course certificate",""],
  ["Aspire Leaders Program","Aspire Institute","Program completion","2024"]
];
function renderCertificates(category="All") {
  const grid=document.getElementById("certificate-grid");
  grid.innerHTML="";
  certificates.filter(c=>category==="All"||c[2]===category).forEach(([title,issuer,type,year])=>{
    const card=document.createElement("article");
    card.className="activity-card certificate-card";
    card.innerHTML=`<div class="certificate-icon" aria-hidden="true">✧</div><div class="card-meta">${type}${year?" · "+year:""}</div><h3>${title}</h3>${issuer?`<p>${issuer}</p>`:""}`;
    grid.append(card);
  });
}
filters("certificate-filters",["All","Professional certification","Course certificate","Program completion"],"All",renderCertificates);
renderCertificates();
