// Add a project by copying one object in this array and editing its details.
const projects = [
  {
    name: "Expense Tracker App",
    description: "A React practice project for adding and managing expenses with reusable components, props and state.",
    tech: ["React", "CSS"],
    code: "https://react-expense-tracker-app-sigma.vercel.app/"
  },
  {
    name: "University Website",
    description: "A responsive university website built to practise layouts, styling and frontend development.",
    tech: ["HTML", "CSS", "JavaScript"],
    code: "https://university-app-d841.vercel.app/"
  },
  {
    name: "Calculator App",
    description: "This is  frontend Calculator App ",
    tech: ["HTML", "CSS", "JavaScript"],
    code: "https://calculator-app-green-xi.vercel.app/"
  },
  {
    name: "Quiz-App",
    description: "A quiz App which i created for frontend",
    tech: [ "HTML" , "CSS" , "JavaScript"],
    code: "https://quiz-app-rose-xi-34.vercel.app/"
  },
  {
    name : "Saylani website",
    description : "This is Saylani Website Which i created for my Assignment ",
    tech : ["HTML" , "CSs" , "Javascript"],
    code : "https://saylani-website-brown.vercel.app/"
  },
  {
    name: "Sticky Note App",
    description :"This is Sticky Note App ",
    tech : ["HTLM" , "CSS" ,"Javascript"],
   code :"https://sticky-note-application.vercel.app/"
  }


];
const grid = document.getElementById("projectsGrid");
projects.forEach((p, i) => {
  const card = document.createElement("article"); card.className = "project";
  const tags = p.tech.map(t => `<span>${t}</span>`).join("");
  const demo = p.demo ? `<a href="${p.demo}" target="_blank" rel="noreferrer">Live Demo ↗</a>` : "";

  card.innerHTML = `<span class="num">
  PROJECT ${String(i + 1).padStart(2, "0")}
  </span><h3>${p.name}</h3>
  <p>${p.description}</p>
  <div class="tags">${tags}</div>
  <div class="project-links">${demo}<a href="${p.code}" target="_blank" rel="noreferrer">Source Code ↗</a></div>`;
  grid.appendChild(card);
});

const toggle = document.getElementById("menuToggle"), nav = document.getElementById("navLinks");
toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
document.getElementById("year").textContent = new Date().getFullYear();
