const modalData = {
  encuentros:{title:"Encuentros ALTRUA 2027",description:"Una serie conceptual de tres grandes conferencias para abrir conversaciones sobre bienestar personal, liderazgo, principios, propósito y reinvención. La programación se publicará cuando los encuentros estén confirmados.",meta:"3 experiencias · Formato en vivo · Acceso digital"},
  bienestar:{title:"El bienestar también se construye",description:"Una experiencia dedicada al bienestar personal, las decisiones cotidianas y la construcción de una vida con mayor equilibrio e intención. Perfil de conferencista de muestra: Martha Beato. Participación por confirmar.",meta:"Bienestar personal · Encuentro de muestra · 2027"},
  liderazgo:{title:"Principios para avanzar",description:"Una conversación sobre liderazgo, principios, decisiones y la construcción de una trayectoria con sentido. Perfil de conferencista de muestra: Ney Díaz. Participación por confirmar.",meta:"Liderazgo y éxito · Encuentro de muestra · 2027"},
  proposito:{title:"El valor de comenzar de nuevo",description:"Una experiencia para explorar el propósito, los cambios y las posibilidades que aparecen cuando nos atrevemos a reinventarnos. Perfil de conferencista de muestra: Tania Báez. Participación por confirmar.",meta:"Propósito y reinvención · Encuentro de muestra · 2027"},
  "video-liderazgo":{title:"Liderar comienza por uno mismo",description:"Una conferencia demostrativa sobre coherencia, responsabilidad e influencia. El liderazgo empieza en la manera en que pensamos, decidimos y actuamos.",meta:"Liderazgo · 35 minutos · Contenido de muestra"},
  "video-emprende":{title:"La idea también necesita disciplina",description:"Una mirada al proceso de convertir una idea en acción: enfoque, constancia, aprendizaje y ejecución.",meta:"Emprendimiento · 42 minutos · Contenido de muestra"},
  "video-bienestar":{title:"El equilibrio se aprende",description:"Una reflexión sobre las pequeñas decisiones que ayudan a construir una vida más consciente y equilibrada.",meta:"Bienestar · 28 minutos · Contenido de muestra"},
  "video-educacion":{title:"Aprender para abrir caminos",description:"El conocimiento como punto de partida para desarrollar habilidades, ampliar oportunidades y construir nuevos caminos.",meta:"Educación · 31 minutos · Contenido de muestra"}
};
const backdrop=document.getElementById("modal-backdrop");
const modalTitle=document.getElementById("modal-title");
const modalDescription=document.getElementById("modal-description");
const modalMeta=document.getElementById("modal-meta");
function openModal(key){const item=modalData[key];if(!item)return;modalTitle.textContent=item.title;modalDescription.textContent=item.description;modalMeta.textContent=item.meta;backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.querySelector(".modal-close").focus()}
function closeModal(){backdrop.classList.remove("open");backdrop.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll("[data-modal]").forEach(el=>el.addEventListener("click",()=>openModal(el.dataset.modal)));
document.querySelector(".modal-close").addEventListener("click",closeModal);
document.querySelector(".modal-confirm").addEventListener("click",closeModal);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menuToggle.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(opened))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
let activeFilter="todas";
const cards=[...document.querySelectorAll(".conference-card")],search=document.getElementById("library-search"),empty=document.getElementById("empty-state");
function filterCards(){const term=search.value.trim().toLocaleLowerCase("es");let shown=0;cards.forEach(card=>{const matchesCategory=activeFilter==="todas"||card.dataset.category===activeFilter;const matchesText=(card.dataset.title+" "+card.dataset.category).toLocaleLowerCase("es").includes(term);const visible=matchesCategory&&matchesText;card.hidden=!visible;if(visible)shown++});empty.hidden=shown!==0}
document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-chip").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;filterCards()}));
search.addEventListener("input",filterCards);
document.getElementById("year").textContent=new Date().getFullYear();
