// ══════════════════════════════════════════
//  Aryan Panchal Portfolio — scripts.js
// ══════════════════════════════════════════

// ── THEME ──────────────────────────────────
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('portfolio-theme', t);
}
function applyInitialTheme() {
  const saved = localStorage.getItem('portfolio-theme');
  setTheme(saved || 'dark');
}
themeToggle.addEventListener('click', () => {
  setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ── SCROLL REVEAL ──────────────────────────
function revealOnScroll() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.section, .card').forEach(el => obs.observe(el));
}

// ── SMOOTH LINKS ───────────────────────────
function smoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nav = document.querySelector('.site-nav');
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        document.getElementById('mobileNavToggle').setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// ── MOBILE NAV ─────────────────────────────
function mobileNav() {
  const btn = document.getElementById('mobileNavToggle');
  const nav = document.querySelector('.site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}

// ── ACTIVE NAV ─────────────────────────────
function activeSectionObserver() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.site-nav .nav-link');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.getAttribute('id');
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href').replace('#','') === id));
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));
}

// ── WRITEUP FILTER ─────────────────────────
function initWriteupFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.writeup-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(c => {
        const match = f === 'all' || c.dataset.tag === f;
        c.classList.toggle('hidden', !match);
      });
    });
  });
}

// ── WRITEUP MODAL ──────────────────────────
const WRITEUPS = {
  'port-scanner': {
    tag: 'Tool',
    date: 'June 2026',
    title: 'Building a Python port scanner from scratch',
    body: `
      <p>One of the first security tools I built was a port scanner in Python. The goal was simple: given an IP address, find out which ports are open and what services are running on them.</p>
      <h3>What is a port scanner?</h3>
      <p>Ports are like doors on a computer. Port 80 is HTTP, port 443 is HTTPS, port 22 is SSH, and so on. A port scanner tries to "knock" on each door and see if it's open.</p>
      <h3>The core idea — socket.connect_ex()</h3>
      <p>Python's built-in <code>socket</code> library does all the heavy lifting. The key function is <code>connect_ex()</code>, which attempts a TCP connection and returns <code>0</code> if the port is open, or an error code if it's closed.</p>
      <pre><code>import socket

def scan_port(host, port):
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(0.5)
    result = sock.connect_ex((host, port))
    sock.close()
    return result == 0  # True = open</code></pre>
      <h3>Making it fast with threads</h3>
      <p>Scanning ports one by one is slow — 1024 ports at 0.5s timeout = 8 minutes. Using <code>ThreadPoolExecutor</code> with 200 threads brings that down to under 10 seconds.</p>
      <h3>What I learned</h3>
      <ul>
        <li>How TCP handshakes work at a code level</li>
        <li>Why timeouts matter for filtered vs closed ports</li>
        <li>The difference between SOCK_STREAM (TCP) and SOCK_DGRAM (UDP)</li>
        <li><strong>Always get permission before scanning — unauthorized scanning is illegal.</strong></li>
      </ul>
    `
  },
  'tcp-udp': {
    tag: 'Concept',
    date: 'May 2026',
    title: 'TCP vs UDP — what every developer should know',
    body: `
      <p>As a developer who started doing cybersecurity, understanding TCP and UDP properly changed how I think about network tools.</p>
      <h3>TCP — the reliable one</h3>
      <p>TCP (Transmission Control Protocol) guarantees delivery. It does a <strong>3-way handshake</strong> before any data is sent: SYN → SYN-ACK → ACK. If a packet is lost, it's retransmitted. This is why web browsers, SSH, and databases use TCP.</p>
      <pre><code># TCP port scanning works because of the handshake:
# Open port:   SYN → SYN-ACK  (connection accepted)
# Closed port: SYN → RST      (refused)
# Filtered:    SYN → (silence) (firewall blocking)</code></pre>
      <h3>UDP — the fast one</h3>
      <p>UDP (User Datagram Protocol) just fires packets and doesn't check if they arrive. No handshake, no guarantee. This makes it much faster but unreliable. DNS, video streaming, and games use UDP.</p>
      <h3>Why this matters for security</h3>
      <ul>
        <li>TCP scanning is reliable — you know a port is open if you get a SYN-ACK</li>
        <li>UDP scanning is harder — no response doesn't necessarily mean the port is closed</li>
        <li>Tools like Nmap have special techniques to handle UDP scanning</li>
      </ul>
    `
  },
  'first-thm': {
    tag: 'CTF',
    date: 'May 2026',
    title: 'My first TryHackMe room — what I learned',
    body: `
      <p>I'd been doing web development for a while before trying cybersecurity. Opening my first TryHackMe room was a totally different mindset — instead of building things, you're looking for what's broken.</p>
      <h3>The room: Introductory Researching</h3>
      <p>This room is free and teaches you how to research unknown topics the way a hacker does — using <code>man</code> pages, search engines, exploit databases, and documentation effectively.</p>
      <h3>The mindset shift</h3>
      <p>As a developer, I was used to thinking "how do I make this work?" Security flipped that: "how can this break? What did the developer assume that I can violate?"</p>
      <h3>Tools I used for the first time</h3>
      <ul>
        <li><code>man</code> — manual pages in Linux, surprisingly powerful</li>
        <li><strong>Exploit-DB</strong> — a searchable database of known vulnerabilities</li>
        <li><strong>Google dorks</strong> — advanced search syntax to find hidden information</li>
      </ul>
      <h3>Key takeaway</h3>
      <p>Security research is 80% knowing how to find information and 20% knowing what to do with it. The ability to research effectively is the most important skill, especially for beginners.</p>
    `
  },
  'nmap-cheatsheet': {
    tag: 'Concept',
    date: 'April 2026',
    title: 'Nmap cheat sheet — commands I use daily',
    body: `
      <p>Nmap (Network Mapper) is the first tool I got serious about. Here's my personal reference built from learning and practice.</p>
      <h3>Basic scans</h3>
      <pre><code>nmap 192.168.1.1          # basic scan (1000 common ports)
nmap 192.168.1.1 -p-      # all 65535 ports (slow)
nmap 192.168.1.1 -p 22,80,443   # specific ports</code></pre>
      <h3>Discovery &amp; info</h3>
      <pre><code>nmap -sV 192.168.1.1      # detect service versions
nmap -O  192.168.1.1      # OS fingerprinting (needs root)
nmap -sC 192.168.1.1      # run default scripts
nmap -A  192.168.1.1      # all of the above combined</code></pre>
      <h3>Speed options</h3>
      <pre><code>nmap -T1 ...   # paranoid (very slow, evades IDS)
nmap -T3 ...   # default
nmap -T4 ...   # aggressive (faster, noisier)
nmap -T5 ...   # insane (fastest, unreliable)</code></pre>
      <h3>Safe practice targets</h3>
      <ul>
        <li><code>127.0.0.1</code> — your own machine, always safe</li>
        <li><code>scanme.nmap.org</code> — official Nmap test host, legal to scan</li>
        <li>Your home router and local network</li>
      </ul>
      <p><strong>Never scan hosts you don't own or have explicit permission to scan.</strong></p>
    `
  }
};

function initWriteupModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');

  document.querySelectorAll('.writeup-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.writeup;
      const data = WRITEUPS[key];
      if (!data) return;
      document.getElementById('modal-tag').textContent = data.tag;
      document.getElementById('modal-date').textContent = data.date;
      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-body').innerHTML = data.body;
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// ── ANIMATE PROGRESS BARS ON SCROLL ───────
function animateProgressBars() {
  const bars = document.querySelectorAll('.lp-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target;
        const target = fill.style.width;
        fill.style.width = '0%';
        requestAnimationFrame(() => {
          setTimeout(() => { fill.style.width = target; }, 80);
        });
        obs.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
}

// ── INIT ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyInitialTheme();
  revealOnScroll();
  smoothLinks();
  mobileNav();
  activeSectionObserver();
  initWriteupFilter();
  initWriteupModal();
  animateProgressBars();
});