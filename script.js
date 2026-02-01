const menuData = {
  workplace: `
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">SOLUTIONS</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">Employee Engagement</li>
        <li class="hover:underline cursor-pointer">Culture Transformation</li>
        <li class="hover:underline cursor-pointer">Selection & Assessment</li>
      </ul>
    </div>
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">ROLE-BASED</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">For Managers</li>
        <li class="hover:underline cursor-pointer">For HR Leaders</li>
      </ul>
    </div>`,
  strengths: `
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">GET STARTED</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">About CliftonStrengths</li>
        <li class="hover:underline cursor-pointer">Take the Assessment</li>
      </ul>
    </div>
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">TEAMS</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">Strengths-Based Culture</li>
        <li class="hover:underline cursor-pointer">Manager Training</li>
      </ul>
    </div>`,
  research: `
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">GLOBAL DATA</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">World Poll</li>
        <li class="hover:underline cursor-pointer">State of the Global Workplace</li>
      </ul>
    </div>`,
  news: `
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">LATEST NEWS</h3>
      <ul class="space-y-3 text-sm">
        <li class="group/item cursor-pointer">
          <p class="font-semibold group-hover/item:text-green-700">Daily Global Analytics</p>
          <p class="text-gray-500 text-xs text-pretty">The latest trends shaping the world today.</p>
        </li>
        <li class="group/item cursor-pointer">
          <p class="font-semibold group-hover/item:text-green-700">Gallup Podcast</p>
          <p class="text-gray-500 text-xs">Listen to experts discuss workplace and social issues.</p>
        </li>
      </ul>
    </div>
    <div>
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">TOPICS</h3>
      <ul class="space-y-3 text-sm">
        <li class="hover:underline cursor-pointer">Economy & Finance</li>
        <li class="hover:underline cursor-pointer">Education & Families</li>
        <li class="hover:underline cursor-pointer">Politics & Government</li>
        <li class="hover:underline cursor-pointer">World Regions</li>
      </ul>
    </div>
    <div class="col-span-2 border-l border-gray-100 pl-8">
      <h3 class="font-bold text-green-800 mb-4 text-xs tracking-widest">FEATURED INSIGHT</h3>
      <div class="flex gap-4">
        <div class="w-1/2">
           <p class="font-serif font-bold text-lg leading-tight mb-2">
             How AI is Redefining the Future of Work in 2026
           </p>
           <p class="text-sm text-gray-600 mb-4">
             New data shows a shift in how employees perceive job security...
           </p>
           <button class="text-xs font-bold text-green-800 border-b-2 border-green-800 pb-1 hover:text-green-600 hover:border-green-600 transition-all">
             READ ARTICLE
           </button>
        </div>
        <div class="w-1/2 bg-gray-200 h-32 rounded-sm overflow-hidden">
           <div class="w-full h-full bg-gradient-to-br from-green-100 to-gray-300 flex items-center justify-center text-gray-400">
             [Image]
           </div>
        </div>
      </div>
    </div>`,
};

let navLinks = document.querySelectorAll(".nav-link");
let megaMenu = document.getElementById("mega-menu");
let menuContent = document.getElementById("menu-content");
let header = document.querySelector("header");

let timeout = null;

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    clearTimeout(timeout);
    let type = link.getAttribute("data-menu");

    if (menuData[type]) {
      menuContent.innerHTML = menuData[type];
      showMenu();
    } else {
      hideMenu();
    }
  });
});

header.addEventListener("mouseleave", () => {
  timeout = setTimeout(hideMenu, 100);
});

megaMenu.addEventListener("mouseenter", () => {
  clearTimeout(timeout);
});

function showMenu() {
  megaMenu.classList.remove("invisible", "opacity-0", "-translate-y-2");
  megaMenu.classList.add("visible", "opacity-100", "translate-y-0");
}
function hideMenu() {
  megaMenu.classList.add("invisible", "opacity-0", "-translate-y-2");
  megaMenu.classList.remove("visible", "opacity-100", "translate-y-0");
}
