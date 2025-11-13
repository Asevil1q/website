// script.js (module)
import * as THREE from "https://unpkg.com/three@0.161.0/build/three.module.js";

/* ============================
   Новости (спорт + киберспорт)
   ============================ */
const sportNews = [
  { id:1, title:"Барселона представила нового капитана сезона 2025/26", date:"2025-10-28", views:10200,
    img:"https://www.barcamania.com/sites/default/files/2025/august-2025/11.08/058-8C4A2252.jpg",
    text:"Клуб официально представил капитана сезона 2025/26 и план развития молодежной академии." },

  { id:2, title:"Шорт-лист EA SPORTS Player of the Month — октябрь 2025", date:"2025-10-30", views:8700,
    img:"https://resources.premierleague.pulselive.com/photo-resources/2025/10/30/62fe8b80-ad63-48b0-922f-e5f48f3fb61e/POTM_NOMINEES_16x9-1-.png?width=1440",
    text:"Названы восемь игроков Премьер‑Лиги, претендующих на награду за лучший месяц. Мэтти Кэш («Астон Вилла»)" },

  { id:3, title:"Атлетико Мадрид уверенно победило в дерби против Реала Мадрида", date:"2025-10-27", views:9400,
    img:"https://uz.kursiv.media/wp-content/uploads/2025/09/g13b9chw0aawihv.jpg",
    text:"Матч завершился 5:2 в пользу «Атлетико Мадрид» после внезапного камбэка во втором тайме." },

  { id:4, title:"Егор Дёмин реализовал свой первый 2-очковый бросок в НБА", date:"2025-10-29", views:9800,
    img:"https://www.sports.ru/dynamic_images/news/111/696/595/3/share/01c9c2_no_logo_no_text.jpg",
    text:"Российский защитник «Нетс» впервые забил с ближней дистанции. В матче против «Филадельфии» Егор Дёмин воспользовался заслоном, прошел под кольцо и набрал 2 очка через центрового «Сиксерс» Андре Драммонда. До этого попадания все попытки броска россиянина в НБА были трехочковыми. Дёмин закончил встречу с 5 очками (2 из 4 с игры, 1 из 2 из-за дуги) и 2 передачами за 15,5 минуты на паркете. «Бруклин» разгромно уступил «Филадельфии» – 105:129" },

  { id:5, title:"Сможет ли Макс Ферстаппен выиграть титул чемпиона Формулы-1 в 2025 году?", date:"2025-10-30", views:9900,
    img:"https://www.rbc.ua/static/img/f/9/f9ptum5x0aabx8i_1300x820.jpg",
    text:"После тяжелого уик-энда в Мексике Макс Ферстаппен все еще имеет шансы на чемпионство в Формуле-1. Осталось всего несколько гонок, и вот где он может изменить ситуацию. В турнирной таблице чемпионата мира Формулы-1 все может измениться очень быстро. Всего несколько недель назад чемпионат представлял собой гонку между двумя гонщиками McLaren, Ландо Норрисом и Оскаром Пайастри. После нескольких блестящих уверенных выступлений и кучи очков, Макс Ферстаппен вернулся в борьбу за титул чемпиона мира. Осталось всего несколько гонок. В Остине на Гран-при США Ферстаппен выглядел неудержимым, взяв победу и в спринте, и в основной гонке со спокойной уверенностью четырехкратного чемпиона мира. Но в Мексике все было сложнее. Стартовав с пятой позиции на решетке, он упорно боролся, чтобы финишировать третьим позади Ландо Норриса и Шарля Леклерка в том уик-энде, который оказался лимитированным по повреждениям. Это была сильная гонка. В сложный уик-энд оказаться на подиуме для нас — отличный результат, - сказал Ферстаппен после гонки." }
];

const esportsNews = [
  { id:1, title:"The MongolZ и G2 Esports одержали победы в своих первых матчах на IEM Chengdu 2025", date:"2025-10-29", views:10500,
    img:"https://www.offstage.ru/img/a954da8ced735d522406b8468.jpg",
    text:"Соперником монголов выступила HEROIC — команда Содбаяра «Techno4K» Мунхболда уступила на первой карте Overpass 10:13, однако оказалась сильнее на следующих Inferno и Ancient — победы 13:6 и 13:5 соответственно. В параллельном матче G2 Esports выиграла у 3DMAX со счётом 2:0 (13:8 на Inferno и 13:8 на Train)." },

  { id:2, title:"Десять легенд Counter-Strike номинированы в Зал славы HLTV", date:"2025-10-26", views:8200,
    img:"https://prosports.kz/storage/images/38b27776782d92f4527554f748f9c70c_ku0ruhVDXBbNRtCVOqtzO21KEfK943cabtgPQ9fj.png.webp",
    text:"Впервые в списке номинантов появились: Питер dupreeh Расмуссен (Дания) — единственный игрок, посетивший все 19 мейджоров по CS:GO и пятикратный чемпион мира. орген XeqtR Йоханнессен (Норвегия) — тактический гений ранней эпохи CS, оказавший огромное влияние на развитие стратегии." },

  { id:3, title:"В ARC Raiders автоматически возвращают лут, потерянный из-за читеров", date:"2025-10-24", views:7600,
    img:"https://storage.yandexcloud.net/s3-metaratings-storage/images/97/e3/97e355e89a4e13e4fcf5f9c20a272bf6.jpg",
    text:"Система самостоятельно фиксирует нарушения и компенсирует потери, отправляя игрокам специальное уведомление с формулировкой о том, что ARC Raiders «основана на командной работе, а не на нечестном преимуществе»." },

  { id:4, title:"Российская команда проиграла Team Falcons в финале турнира по Dota 2 в Сербии", date:"2025-09-12", views:4300,
    img:"https://s-cdn.sportbox.ru/images/styles/1200-auto/fp_fotos/13/c1/0df24eb4754481a19ae10dd90430341765357b70307aa178551872.jpg",
    text:"Российская команда BB Team проигралав гранд-финале турнира Fissure Playground 2 по Dota 2, который прошел в Белграде. Соперником российской команды били действующие чемпионы TI Team Falcons. Встреча завершилась со счетом 1-3. За Team Falcons играют россиянин Станислав Malr1ne Поторак, а словак Оливер skiter Лепко, иорданец Аммар ATF Аль-Ассаф, датчанин Андреас Cr1t- Нильсен и американец У Sneyking Цзинцзюнь." },

  { id:5, title:"FUT Esports — Nemiga Gaming: кто зажжет в матче CCT Season 3?", date:"2025-08-30", views:5200,
    img:"https://www.vseprosport.by/images/uploads2018/thumbs/800x450/319444.webp",
    text:"FUT Esports прошли в полуфинал не без нервов. В четвертьфинале против Partizan Esports (2-1) 1 ноября матч начался с тревожного сигнала — поражения на Dust2 (8:13). Но затем они собрались, включили характер и мощно закрыли две оставшиеся карты: Mirage (13:7) и Nuke (13:7). Эта серия показала, что FUT умеют перестраиваться на ходу и действовать хладнокровно даже под давлением." }
];

/* ============================
   Определяем страницу
   ============================ */
const page = document.body.dataset.page || "";

/* ============================
   Theme toggle — светлая/тёмная тема
   ============================ */
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  const savedTheme = localStorage.getItem("prenews-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeBtn.textContent = "☀️";
  } else themeBtn.textContent = "🌙";

  themeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    themeBtn.textContent = isLight ? "☀️" : "🌙";
    localStorage.setItem("prenews-theme", isLight ? "light" : "dark");
  });
}

/* ============================
   Page transition
   ============================ */
const transition = document.createElement("div");
transition.className = "page-transition";
document.body.appendChild(transition);

document.querySelectorAll('a[href$=".html"]').forEach(a=>{
  a.addEventListener("click", (e)=>{
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    transition.classList.add("active");
    setTimeout(()=> window.location.href = a.href, 420);
  });
});
window.addEventListener("pageshow", ()=> transition.classList.remove("active"));

/* ============================
   Preloader
   ============================ */
window.addEventListener("load", ()=>{
  const pre = document.getElementById("preloader");
  if (pre) setTimeout(()=>{ pre.classList.add("hidden"); setTimeout(()=> pre.remove(), 900); }, 900);
});

/* ============================
   3D Background
   ============================ */
function init3D(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  container.appendChild(renderer.domElement);

  const particleCount = 2500;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  for (let i=0;i<particleCount;i++){
    positions[i*3] = (Math.random()-0.5) * 40;
    positions[i*3+1] = (Math.random()-0.5) * 40;
    positions[i*3+2] = (Math.random()-0.5) * 40;
    sizes[i] = Math.random() * 1.5 + 0.2;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes,1));

  const material = new THREE.PointsMaterial({ color:0x00bfff, size:0.08, transparent:true, opacity:0.7 });
  const points = new THREE.Points(geometry, material);
  scene.add(points);
  camera.position.z = 25;

  function animate(){
    requestAnimationFrame(animate);
    points.rotation.y += 0.0008;
    points.rotation.x += 0.0004;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", ()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
init3D("background3D");

/* ============================
   Helpers
   ============================ */
function enhanceCards() {
  document.querySelectorAll('.news-card img').forEach(img=>{
    if (img.complete) img.classList.add('loaded');
    else img.addEventListener('load', ()=> img.classList.add('loaded'));
  });

  const cards = document.querySelectorAll('.news-card');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  cards.forEach(c=>obs.observe(c));
}
enhanceCards();

function debounce(fn, wait=150){
  let t;
  return (...args)=>{ clearTimeout(t); t = setTimeout(()=> fn(...args), wait); };
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ============================
   Новости — страницы sport/esports
   ============================ */
if ((page === "sport-news" || page === "esports-news") && document.getElementById("newsList")) {
  const isSport = page === "sport-news";
  const baseData = isSport ? sportNews.slice() : esportsNews.slice();
  const container = document.getElementById("newsList");
  const search = document.getElementById("searchInput");
  const sort = document.getElementById("sortSelect");

function renderList() {
  const storageKey = isSport ? "userSportNews" : "userEsportNews";
  const userNews = JSON.parse(localStorage.getItem(storageKey)) || [];
  const userNewsWithId = userNews.map((n, i) => ({ ...n, id: `u${i}` }));
  let combined = [...userNewsWithId, ...baseData];

  const q = search.value.trim().toLowerCase();
  combined = combined.filter(item => item.title.toLowerCase().includes(q) || item.text.toLowerCase().includes(q));

  const s = sort.value;
  if (s === "newest") combined.sort((a,b)=> new Date(b.date) - new Date(a.date));
  if (s === "oldest") combined.sort((a,b)=> new Date(a.date) - new Date(b.date));
  if (s === "popular") combined.sort((a,b)=> b.views - a.views);

  // обрезаем текст, если он длиннее 150 символов
  container.innerHTML = combined.map(item => {
    const shortText = item.text.length > 150 
      ? item.text.slice(0, 150) + "..." 
      : item.text;

    return `
      <article class="news-card" data-id="${item.id}">
        <img src="${item.img}" alt="${escapeHtml(item.title)}">
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(shortText)} <span class="read-more"></span></p>
        <small>📅 ${item.date} — 👁️ ${item.views}</small>
      </article>
    `;
  }).join('');

  enhanceCards();
}


  search.addEventListener("input", debounce(renderList, 200));
  sort.addEventListener("change", renderList);
  renderList();

  // === Модальное окно с комментами ===
  const modal = document.getElementById("newsModal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = modal.querySelector(".close");

function openNewsDetail(item) {
  const commentsKey = `comments_${isSport ? 'sport' : 'esports'}_${item.id}`;
  const comments = JSON.parse(localStorage.getItem(commentsKey)) || [];

  modalBody.innerHTML = `
    <img src="${item.img}" alt="${escapeHtml(item.title)}">
    <h1>${escapeHtml(item.title)}</h1>
    <p>${escapeHtml(item.text)}</p>
    <small>📅 ${item.date} — 👁️ ${item.views}</small>

    <div class="comments-section">
      <h3>💬 Комментарии (${comments.length})</h3>
      <div class="comments-list">
        ${comments.map((c, idx) => `
          <div class="comment" data-index="${idx}">
            <strong>${escapeHtml(c.nick)}</strong>: ${escapeHtml(c.text)}
            <span class="like-btn">👍 ${c.likes || 0}</span>
            <span class="dislike-btn">👎 ${c.dislikes || 0}</span>
          </div>`).join('')}
      </div>
      <div class="comment-input">
        <input type="text" id="commentNick" placeholder="Ваш ник" maxlength="20">
        <input type="text" id="commentText" placeholder="Напиши комментарий..." maxlength="150">
        <button id="sendComment">Отправить</button>
      </div>
    </div>
  `;

  const nickInput = modalBody.querySelector("#commentNick");
  const textInput = modalBody.querySelector("#commentText");
  const btn = modalBody.querySelector("#sendComment");
  const list = modalBody.querySelector(".comments-list");
  const title = modalBody.querySelector("h3");

  function addComment() {
    const nick = nickInput.value.trim() || "Аноним";
    const text = textInput.value.trim();
    if (!text) return;

    const newComment = { nick, text, likes: 0, dislikes: 0 };
    comments.push(newComment);
    localStorage.setItem(commentsKey, JSON.stringify(comments));

    const div = document.createElement("div");
    const idx = comments.length - 1;
    div.className = "comment";
    div.dataset.index = idx;
    div.innerHTML = `<strong>${escapeHtml(nick)}</strong>: ${escapeHtml(text)}
                     <span class="like-btn">👍 0</span>
                     <span class="dislike-btn">👎 0</span>`;
    list.appendChild(div);

    attachLikeDislike(div, idx);

    textInput.value = "";
    title.textContent = `💬 Комментарии (${comments.length})`;
  }

function attachLikeDislike(commentDiv, index) {
  const likeBtn = commentDiv.querySelector(".like-btn");
  const dislikeBtn = commentDiv.querySelector(".dislike-btn");

  function animateBtn(btn, color) {
    const originalColor = btn.style.backgroundColor;
    btn.style.transform = "scale(1.3)";
    btn.style.transition = "transform 0.15s ease, background-color 0.15s ease";
    btn.style.backgroundColor = color;
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      btn.style.backgroundColor = originalColor || "";
    }, 150);
  }

  likeBtn.onclick = () => {
    comments[index].likes = (comments[index].likes || 0) + 1;
    likeBtn.textContent = `👍 ${comments[index].likes}`;
    localStorage.setItem(commentsKey, JSON.stringify(comments));
    animateBtn(likeBtn, "#2ecc71"); // зелёный для лайка
  };

  dislikeBtn.onclick = () => {
    comments[index].dislikes = (comments[index].dislikes || 0) + 1;
    dislikeBtn.textContent = `👎 ${comments[index].dislikes}`;
    localStorage.setItem(commentsKey, JSON.stringify(comments));
    animateBtn(dislikeBtn, "#e74c3c"); // красный для дизлайка
  };
}



  // Привязываем лайки/дизлайки для уже существующих комментариев
  list.querySelectorAll(".comment").forEach((div) => {
    attachLikeDislike(div, div.dataset.index);
  });

  btn.onclick = addComment;
  textInput.addEventListener("keydown", e => {
    if (e.key === "Enter") addComment();
  });

  modal.style.display = "flex";
}


  function closeModal() {
    modal.style.display = "none";
  }

  closeBtn.onclick = closeModal;
  window.onclick = e => { if (e.target === modal) closeModal(); };

  container.addEventListener("click", e => {
    const card = e.target.closest(".news-card");
    if (!card) return;
    const id = card.dataset.id;

    const storageKey = isSport ? "userSportNews" : "userEsportNews";
    const userNews = JSON.parse(localStorage.getItem(storageKey)) || [];
    const userNewsWithId = userNews.map((n, i) => ({ ...n, id: `u${i}` }));
    const combined = [...userNewsWithId, ...baseData];

    const newsItem = combined.find(n => n.id == id);
    if (newsItem) openNewsDetail(newsItem);
  });
}


/* ============================
   Пользовательские новости
   ============================ */
const form = document.getElementById("newsForm");
if (form) {
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const title = document.getElementById("newsTitle").value.trim();
    const text = document.getElementById("newsText").value.trim();
    const img = document.getElementById("newsImage").value.trim();
    const category = document.getElementById("newsCategory").value;
    if (!title || !text || !img || !category) return alert("Заполните все поля!");

    const newNews = { title, text, img, date:new Date().toISOString().split("T")[0], views:0 };
    const storageKey = category === "sport" ? "userSportNews" : "userEsportNews";
    const existing = JSON.parse(localStorage.getItem(storageKey)) || [];
    existing.unshift(newNews);
    localStorage.setItem(storageKey, JSON.stringify(existing));

    document.getElementById("successMessage").classList.remove("hidden");
    form.reset();
  });
}

function loadUserNews(category, containerId) {
  const storageKey = category === "sport" ? "userSportNews" : "userEsportNews";
  const saved = JSON.parse(localStorage.getItem(storageKey)) || [];
  if (!saved.length) return;
  const container = document.getElementById(containerId);
  if (!container) return;

  saved.forEach(n=>{
    const card = document.createElement("article");
    card.classList.add("news-card");
    card.innerHTML = `
      <img src="${n.img}" alt="${n.title}">
      <h2>${n.title}</h2>
      <p>${n.text}</p>
      <small>📅 ${n.date} — 👁️ ${n.views}</small>
      <a href="news-detail.html?id=${n.id}&type=${category}" class="read-more">Читать подробнее ➜</a>
    `;
    container.prepend(card);
  });
}

if (window.location.pathname.includes("sport-news.html")) loadUserNews("sport", "newsList");
if (window.location.pathname.includes("esports-news.html")) loadUserNews("esports", "newsList");

document.addEventListener("DOMContentLoaded", () => {
  const sportBtn = document.getElementById("sportBtn");
  const sportModules = document.getElementById("sportModules");

  if (sportBtn && sportModules) {
    // показываем/скрываем модули при клике на кнопку
    sportBtn.addEventListener("click", () => {
      sportModules.classList.toggle("hidden");
      sportModules.classList.toggle("visible");
    });

    // переход на отдельную страницу при клике на вид спорта
    sportModules.querySelectorAll(".sport-module").forEach(module => {
      module.addEventListener("click", () => {
        const sport = module.dataset.sport;
        switch(sport) {
          case "football":
            window.location.href = "football.html";
            break;
          case "basketball":
            window.location.href = "basketball.html";
            break;
          case "tennis":
            window.location.href = "tennis.html";
            break;
          case "hockey":
            window.location.href = "hockey.html";
            break;
          case "formula1":
            window.location.href = "formula1.html";
            break;
          default:
            console.log("Страница для этого спорта не определена");
        }
      });
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const gameBtn = document.getElementById("gameBtn");
  const gameModules = document.getElementById("gameModules");

  if (gameBtn && gameModules) {
    gameBtn.addEventListener("click", () => {
      gameModules.classList.toggle("hidden");
      gameModules.classList.toggle("visible");
    });

    gameModules.querySelectorAll(".sport-module").forEach(module => {
      module.addEventListener("click", () => {
        const game = module.dataset.game;
        window.location.href = `esports-${game}.html`; // создайте отдельные страницы для каждой игры
      });
    });
  }
});

/* === Профиль пользователя === */
document.addEventListener("DOMContentLoaded", () => {
  const profileIcon = document.getElementById("profileIcon");
  if (!profileIcon) return;

  const user = JSON.parse(localStorage.getItem("prenewsUser"));
  const isLogged = localStorage.getItem("prenewsLogged") === "true";

  if (isLogged && user) {
    // Меняем иконку на "аватар"
    profileIcon.innerHTML = `<img src="https://api.dicebear.com/8.x/identicon/svg?seed=${user.username}" alt="avatar">`;
    profileIcon.title = `👋 ${user.username} (нажмите, чтобы выйти)`;

    profileIcon.addEventListener("click", () => {
      if (confirm("Выйти из аккаунта?")) {
        localStorage.removeItem("prenewsLogged");
        window.location.reload();
      }
    });
  } else {
    profileIcon.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }
});


function filterHighlights(category) {
  const cards = document.querySelectorAll('.highlight-card');
  cards.forEach(card => {
    if(category === 'all' || card.dataset.category === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });

  document.querySelectorAll('.highlights-categories button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

const players = {
  messi: {
    name: "Лионель Месси",
    sport: "Футбол",
    age: 36,
    team: "Интер Майами",
    totalGoals: 805,
    seasonGoals: 40,
    assists: 19,
    matches: 45,
    img: "https://img.championat.com/s/732x488/news/big/o/u/messi-vyskazalsya-ob-argentine-i-barselone_1761684805869519562.jpg"
  },
  donk: {
    name: "Данил Крышковец",
    sport: "Counter-Strike 2",
    age: 18,
    team: "Team Spirit",
    role: "Рифлер",
    achievements: "Major Winner, Major MVP, BLAST, IEM Cologne",
    prizemoney: "$781,081",
    rating: 1.34,
    img: "https://img-cdn.hltv.org/gallerypicture/K-G8CCzpFD4-IxV7rMHg-w.jpg?auto=compress&ixlib=java-2.1.0&m=%2Fm.png&mw=107&mx=20&my=473&q=75&w=800&s=ced6b3f59ca7a58c32709ef168c6689a"
  },
  verstappen: {
    name: "Макс Ферстапен",
    sport: "Формула 1",
    age: 26,
    team: "Red Bull Racing",
    wins: 68,
    podiums: 123,
    championships: 202,
    img: "https://img.redbull.com/images/c_limit,w_1500,h_1000/f_auto,q_auto/redbullcom/2022/5/5/esxtfazwc5k0xntwv20i/max-verstappen-profile-pic"
  },
  notail: {
    name: "N0tail",
    sport: "Dota 2",
    age: 27,
    team: "OG",
    wins: 45,
    tournaments: 25,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiMms0pXC_0GoWue-dLBBRNSqD194YPiQcAQ&s"
  }
};

const modal = document.getElementById("playerModal");
const modalBody = document.getElementById("modalBody");

document.querySelectorAll('.player-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.player;
    const p = players[key];
    modalBody.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h2>${p.name}</h2>
      <p>Спорт: <span>${p.sport}</span></p>
      <p>Возраст: <span>${p.age} лет</span></p>
      ${p.team ? `<p>Команда: <span>${p.team}</span></p>` : ''}
      ${p.totalGoals ? `<p>Общий счёт голов: <span>${p.totalGoals}</span></p>` : ''}
      ${p.seasonGoals ? `<p>Голы за сезон: <span>${p.seasonGoals}</span></p>` : ''}
      ${p.assists ? `<p>Ассисты: <span>${p.assists}</span></p>` : ''}
      ${p.matches ? `<p>Матчи: <span>${p.matches}</span></p>` : ''}
      ${p.wins ? `<p>Победы: <span>${p.wins}</span></p>` : ''}
      ${p.podiums ? `<p>Подиумы: <span>${p.podiums}</span></p>` : ''}
      ${p.championships ? `<p>Чемпионаты: <span>${p.championships}</span></p>` : ''}
      ${p.tournaments ? `<p>Турниры: <span>${p.tournaments}</span></p>` : ''}
      ${p.role ? `<p>Роль: <span>${p.role}</span></p>` : ''}
${p.achievements ? `<p>Достижения: <span>${p.achievements}</span></p>` : ''}
${p.prizemoney ? `<p>Призовые: <span>${p.prizemoney}</span></p>` : ''}
${p.rating ? `<p>Рейтинг HLTV: <span>${p.rating}</span></p>` : ''}
    `;
    modal.style.display = "flex";
  });
});

document.querySelector(".close").addEventListener('click', () => {
  modal.style.display = "none";
});

window.addEventListener('click', (e) => {
  if(e.target === modal) modal.style.display = "none";
});

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("subscribePopup");
    const closeBtn = document.getElementById("closePopup");
    const laterBtn = document.getElementById("laterBtn");
    const subscribeBtn = document.getElementById("subscribeBtn");

    // Показать popup через 3 секунды
    setTimeout(() => {
      popup.classList.add("show");
    }, 3000);

    // Закрытие окна
    [closeBtn, laterBtn].forEach(btn => {
      btn.addEventListener("click", () => popup.classList.remove("show"));
    });

    // Подписка
    subscribeBtn.addEventListener("click", () => {
      popup.innerHTML = "<h3>✅ Спасибо за подписку!</h3><p>Теперь ты получаешь уведомления о матчах.</p>";
      setTimeout(() => popup.classList.remove("show"), 2000);
    });
  });

function updateMiniClock() {
    const timeElem = document.getElementById("miniClockTime");
    const dateElem = document.getElementById("miniClockDate");
    if (!timeElem || !dateElem) return;

    const now = new Date();
    const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString('ru-RU', { weekday: 'short', day: '2-digit', month: 'short' });

    timeElem.textContent = time;
    dateElem.textContent = date;
}

// Обновляем каждую секунду
setInterval(updateMiniClock, 1000);
updateMiniClock();


document.querySelectorAll('.vote-perc').forEach(el => {
  el.addEventListener('click', () => {
    const parent = el.closest('.odds');

    // Снимаем галочки со всех процентов в этом блоке
    parent.querySelectorAll('.vote-perc').forEach(p => p.classList.remove('voted'));

    // Добавляем галочку к выбранному
    el.classList.add('voted');
  });
});


export { sportNews, esportsNews };
