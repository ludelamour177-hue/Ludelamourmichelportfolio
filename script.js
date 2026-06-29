/* =====================================================
   Lude Lamour-Michel — DLEAD Portfolio Script
   ===================================================== */

/* ── Competency Data ── */
const competencies = {
  1: {
    number: '01',
    title: 'Leadership and the Self',
    pdf: 'competency-1.pdf',
    reflection: `This competency has invited me to interrogate the interior landscape of my own leadership — examining how personal history, cultural identity, and spiritual formation shape the way I lead. Through critical self-reflection and engagement with leadership theory, I have come to understand that authentic leadership begins with the courage to know and name oneself. As a Haitian-American woman and educator, my identity is not incidental to my leadership; it is foundational to it. The T.I.F.I. framework emerged from this very conviction.`,
    evidence: [
      'Leadership Philosophy Paper — [Title Placeholder]',
      'Personal Leadership Narrative — [Title Placeholder]',
      'Reflective Journal Portfolio — [Artifact Placeholder]',
      'Self-Assessment Evaluation — [Artifact Placeholder]',
      'Values and Identity Mapping Exercise — [Artifact Placeholder]',
    ],
    application: `The insights gained through this competency directly shaped the T.I.F.I. program design. By engaging my own story of identity formation, I was better equipped to create a learning environment where Haitian adolescent girls could do the same. This competency also grounded my facilitation approach — prioritizing presence, vulnerability, and culturally-situated leadership modeling.`,
    growth: `I continue to deepen my understanding of how positionality intersects with leadership practice. I am committed to ongoing reflexivity, particularly as I enter professional and scholarly spaces that may not always center the cultural and faith-based values that anchor my leadership. This competency will continue to evolve as my leadership context expands.`,
  },
  2: {
    number: '02',
    title: 'Leadership with Others',
    pdf: 'competency-2.pdf',
    reflection: `Leadership is inherently relational, and this competency challenged me to examine the quality and intentionality of my relationships as a leader. I explored frameworks for collaborative leadership, conflict transformation, cross-cultural communication, and trust-building — all of which are essential to leading across difference with integrity and care. The mentorship relationships I cultivated with adolescent girls through T.I.F.I. were powerful sites for practicing this competency in real time.`,
    evidence: [
      'Group Leadership Project — [Title Placeholder]',
      'Collaborative Leadership Case Study — [Artifact Placeholder]',
      'T.I.F.I. Mentorship Session Documentation — [Artifact Placeholder]',
      'Peer Leadership Evaluation — [Artifact Placeholder]',
      'Community Dialogue Facilitation Notes — [Artifact Placeholder]',
    ],
    application: `In designing and implementing T.I.F.I., I cultivated relationships with participants, families, community partners, and co-facilitators. This required constant negotiation of trust, shared vision, and mutual accountability. The relational practices I developed through this competency — listening deeply, leading with humility, honoring diverse perspectives — became the connective tissue of the program.`,
    growth: `I continue to develop my capacity for leading in complex, multi-stakeholder environments. I am committed to learning from relational missteps and cultivating the kind of courageous dialogue that sustains community-based leadership over time.`,
  },
  3: {
    number: '03',
    title: 'Leadership through Organizations',
    pdf: 'competency-3.pdf',
    reflection: `This competency expanded my understanding of how leadership operates within and across institutional structures, systems, and cultures. I examined theories of organizational change, cultural dynamics in educational institutions, and the ways systemic inequities shape leadership possibilities for marginalized communities. This perspective deepened my commitment to leading in ways that disrupt rather than reinforce unjust organizational norms.`,
    evidence: [
      'Organizational Analysis Paper — [Title Placeholder]',
      'Systems Change Proposal — [Artifact Placeholder]',
      'T.I.F.I. Program Implementation Plan — [Artifact Placeholder]',
      'Stakeholder Engagement Strategy — [Artifact Placeholder]',
      'Institutional Policy Review — [Artifact Placeholder]',
    ],
    application: `Implementing T.I.F.I. required navigating multiple organizational contexts — schools, faith communities, and community organizations. This competency equipped me to understand organizational culture as both a resource and a potential barrier, and to build coalitions across institutional lines in service of a shared vision for adolescent leadership development.`,
    growth: `I am continuing to grow in my capacity to effect systemic change from within and beyond organizations. I am particularly interested in how faith-based institutions can become more intentional spaces for culturally responsive leadership development.`,
  },
  4: {
    number: '04',
    title: 'Leadership and Research',
    pdf: 'competency-4.pdf',
    reflection: `This competency grounded my practice in scholarly inquiry and evidence-based decision-making. I engaged qualitative and participatory research methodologies, and learned to approach research not as a neutral act but as a political and ethical one — particularly when researching within and for marginalized communities. My doctoral project is the fullest expression of this competency: research designed with, not just about, the participants it serves.`,
    evidence: [
      'Doctoral Project Research Design — T.I.F.I. Program Evaluation',
      'Literature Review — [Title Placeholder]',
      'Qualitative Research Methods Paper — [Artifact Placeholder]',
      'Participatory Action Research Reflection — [Artifact Placeholder]',
      'Program Outcome Analysis — [Artifact Placeholder]',
    ],
    application: `Research informed every stage of T.I.F.I. — from initial needs assessment to program design, implementation, and evaluation. I applied community-based participatory research principles to ensure that the voices of adolescent girls and their families remained central to the inquiry. This competency helped me see leadership practice and scholarly rigor as inseparable.`,
    growth: `I am committed to continuing as a practitioner-scholar whose research serves communities rather than merely describing them. I hope to publish findings from the T.I.F.I. study and contribute to a growing body of scholarship on culturally grounded leadership development for Haitian adolescent girls.`,
  },
  5: {
    number: '05',
    title: 'Leadership and Self-Care',
    pdf: 'competency-5.pdf',
    reflection: `This competency was, in many ways, the most countercultural — challenging dominant narratives that equate leadership effectiveness with self-sacrifice and overextension. I explored frameworks for sustainable leadership, sabbath rhythms, somatic awareness, and faith-based practices of renewal. For leaders from marginalized communities who are often expected to give beyond their capacity, self-care is not a luxury; it is a form of resistance and an act of leadership.`,
    evidence: [
      'Personal Self-Care Plan and Reflection — [Artifact Placeholder]',
      'Leadership Sustainability Paper — [Title Placeholder]',
      'Sabbath Practices Reflection Journal — [Artifact Placeholder]',
      'Peer Wellness Accountability Group Participation — [Artifact Placeholder]',
      'Faith and Flourishing Essay — [Artifact Placeholder]',
    ],
    application: `Integrating self-care into the T.I.F.I. program was a deliberate design choice. Participants were invited to understand rest, play, and spiritual renewal as dimensions of leadership formation — not as rewards for productivity. This competency also informed how I paced and structured the program to avoid replicating the burnout culture that many of the girls had already observed in adult leaders around them.`,
    growth: `I continue to practice and deepen habits of self-care that sustain my leadership for the long term. I am committed to modeling wholeness for the young leaders I serve, and to challenging the cultural norms — both in professional and community contexts — that make self-care seem selfish rather than necessary.`,
  },
};

/* ── Modal Logic ── */
const overlay   = document.getElementById('competencyModal');
const modalBody = document.getElementById('modalBody');
const closeBtn  = document.getElementById('modalClose');

function openModal(id) {
  const c = competencies[id];
  if (!c) return;

  const paperBlock = c.pdf ? `
    <div class="modal-pdf-wrap">
      <iframe class="modal-pdf-frame" src="${c.pdf}#view=FitH" title="${c.title} — Competency Paper"></iframe>
    </div>
    <a href="${c.pdf}" class="modal-pdf-link" target="_blank" rel="noopener">&#11015; Open paper in a new tab</a>` : '';

  modalBody.innerHTML = `
    <div class="modal-comp-num">${c.number}</div>
    <h2 class="modal-comp-title">${c.title}</h2>
    ${paperBlock}
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Competency card clicks
document.querySelectorAll('.competency-card').forEach(card => {
  card.addEventListener('click', () => {
    const id = parseInt(card.dataset.competency, 10);
    openModal(id);
  });
});

// Close button
closeBtn.addEventListener('click', closeModal);

// Click outside modal content
overlay.addEventListener('click', e => {
  if (e.target === overlay) closeModal();
});

// Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
});

/* ── Synthesis Modal ── */
const synthOverlay = document.getElementById('synthesisModal');
const synthClose   = document.getElementById('synthModalClose');
const openSynth    = document.getElementById('openSynthesis');

if (openSynth) {
  openSynth.addEventListener('click', () => {
    synthOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    synthClose.focus();
  });
}
if (synthClose) {
  synthClose.addEventListener('click', () => {
    synthOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
}
if (synthOverlay) {
  synthOverlay.addEventListener('click', e => {
    if (e.target === synthOverlay) {
      synthOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && synthOverlay && synthOverlay.classList.contains('open')) {
    synthOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── Mobile Nav Toggle ── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ── Sticky Navbar Shadow ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

/* ── Scroll-Spy Active Nav Link ── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -50% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

/* ── Animate-in on Scroll (subtle fade-up) ── */
const animTargets = document.querySelectorAll(
  '.overview-item, .outcome-card, .competency-card, .mentorship-card, .cv-card, .pub-category'
);

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  fadeObserver.observe(el);
});
