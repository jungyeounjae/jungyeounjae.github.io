const GITHUB_USER = "jungyeounjae";

gsap.registerPlugin(ScrollTrigger);

function animateIntro() {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(".header", { y: -24, opacity: 0, duration: 0.7 })
    .from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
    .from(".hero__line", { y: 48, opacity: 0, duration: 0.9, stagger: 0.12 }, "-=0.35")
    .from(".hero__bio", { y: 20, opacity: 0, duration: 0.7 }, "-=0.45")
    .from(".meta-pill", { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
    .from(".hero__cta", { y: 16, opacity: 0, duration: 0.6 }, "-=0.25")
    .from(".stat-card", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.2");

  gsap.to(".bg-glow--1", {
    x: 40,
    y: 30,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".bg-glow--2", {
    x: -30,
    y: -20,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

function animateRepoCards(cards) {
  gsap.from(cards, {
    scrollTrigger: {
      trigger: "#repos-grid",
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 0.75,
    stagger: 0.1,
    ease: "power3.out",
  });
}

function renderMetaPills(user) {
  const meta = document.getElementById("hero-meta");
  const pills = [];

  if (user.company) {
    pills.push({ label: user.company });
  }
  if (user.location) {
    pills.push({ label: user.location });
  }
  if (user.blog) {
    pills.push({
      label: "Qiita / Blog",
      href: user.blog,
    });
  }

  meta.innerHTML = pills
    .map(({ label, href }) =>
      href
        ? `<a class="meta-pill meta-pill--link" href="${href}" target="_blank" rel="noreferrer">${label}</a>`
        : `<span class="meta-pill">${label}</span>`
    )
    .join("");
}

function renderStats(user) {
  document.querySelector('[data-stat="repos"]').textContent = user.public_repos;
  document.querySelector('[data-stat="followers"]').textContent = user.followers;
  document.querySelector('[data-stat="following"]').textContent = user.following;
  document.querySelector('[data-stat="location"]').textContent =
    user.location || "—";
}

function createRepoCard(repo) {
  const card = document.createElement("a");
  card.className = "repo-card";
  card.href = repo.html_url;
  card.target = "_blank";
  card.rel = "noreferrer";

  const description = repo.description || "No description";
  const language = repo.language || "—";
  const stars = repo.stargazers_count ?? 0;

  card.innerHTML = `
    <h3 class="repo-card__name">${repo.name}</h3>
    <p class="repo-card__desc">${description}</p>
    <div class="repo-card__meta">
      <span class="repo-card__lang">${language}</span>
      <span>★ ${stars}</span>
      <span>Updated ${new Date(repo.updated_at).toLocaleDateString("ja-JP")}</span>
    </div>
  `;

  return card;
}

async function loadGitHubData() {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`),
    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=12`
    ),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error("GitHub API request failed");
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  document.getElementById("hero-name").textContent = user.name || user.login;
  document.getElementById("hero-bio").textContent =
    user.bio || "Server developer";

  renderMetaPills(user);
  renderStats(user);

  const grid = document.getElementById("repos-grid");
  grid.innerHTML = "";

  const visibleRepos = repos.filter((repo) => !repo.fork);
  visibleRepos.forEach((repo) => grid.appendChild(createRepoCard(repo)));

  animateRepoCards(grid.querySelectorAll(".repo-card"));
}

async function init() {
  animateIntro();

  try {
    await loadGitHubData();
  } catch {
    document.getElementById("hero-bio").textContent =
      "GitHub API の読み込みに失敗しました。";
    document.getElementById("repos-grid").innerHTML =
      '<p class="repos__subtitle">Could not load repositories.</p>';
  }
}

init();
