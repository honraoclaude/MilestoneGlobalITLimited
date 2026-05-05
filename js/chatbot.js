/* =============================================
   MILESTONE GLOBAL IT — AI CHATBOT WIDGET
   "Milo" — v2.0
   ============================================= */

(function () {
  'use strict';

  /* ─── CONFIG ──────────────────────────────── */
  const CFG = {
    botName:      'Milo',
    company:      'Milestone Global IT',
    agentEmail:   'hello@milestoneglobalit.com',
    agentPhone:   '+44 (0) 20 1234 5678',
    bHoursStart:  9,
    bHoursEnd:    18,
    bDays:        [1, 2, 3, 4, 5],
    storeKey:     'mg_chat_v2',
    convsKey:     'mg_convs_v2',
    typingMs:     980,
    typingMsLong: 1450,
    proactiveSec: 18,
  };

  /* ─── HELPERS ─────────────────────────────── */
  function isOnline() {
    const d = new Date();
    return CFG.bDays.includes(d.getDay()) &&
           d.getHours() >= CFG.bHoursStart &&
           d.getHours() < CFG.bHoursEnd;
  }

  function fmtTime() {
    return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  function uid() {
    return 'cv_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
  }

  function escHtml(s) {
    return s
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/\n/g, '<br>');
  }

  function parseMd(s) {
    return s
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '<span style="color:#2563EB;text-decoration:underline;cursor:pointer">$1</span>')
      .replace(/\n/g, '<br>');
  }

  function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
  function isValidPhone(v) { return /^[\d\s+\-().]{7,18}$/.test(v.trim()); }

  /* ─── KNOWLEDGE BASE ──────────────────────── */
  const KB = [
    {
      id: 'greeting',
      p: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'hiya', 'greetings', 'yo'],
      r: () => `Hi there! 👋 I'm **Milo**, your AI assistant at **Milestone Global IT**.\n\nI can help with:\n• Questions about our services & pricing\n• Booking a **free 30-min consultation**\n• Connecting you with the team\n\n${isOnline() ? '✅ The human team is **online** right now too!' : '💬 The team is offline — but I\'m here 24/7!'}\n\nWhat can I help you with today?`,
      q: ['Our Services', 'Book a Consultation', 'Pricing Info', 'Contact Us'],
    },
    {
      id: 'services',
      p: ['services', 'what do you do', 'what do you offer', 'offerings', 'what can you help', 'products', 'what you provide', 'what you build'],
      r: () => `We offer four core service areas:\n\n🤖 **AI Agent Development** — Chatbots, voice agents & automation\n💻 **IT Support & Solutions** — Setup, cloud, security & maintenance\n🌐 **Website & App Development** — Sites, e-commerce & mobile apps\n📈 **Digital Transformation** — CRM, automation & digital tools\n\nWhich area would you like to explore?`,
      q: ['AI Agents', 'IT Support', 'Web Development', 'Digital Transformation'],
    },
    {
      id: 'ai_agents',
      p: ['ai agent', 'chatbot', 'bot', 'automation', 'voice agent', 'artificial intelligence', 'ai assistant', 'virtual assistant', 'ai solution', 'ai chatbot', 'conversational', 'llm'],
      r: () => `Our **AI Agent Development** is our flagship offering! 🤖\n\nWe build:\n• **Custom chatbots** for websites, WhatsApp & social media\n• **Voice agents** that handle phone calls 24/7\n• **Sales & lead bots** that qualify and nurture prospects\n• **Workflow automation** that connects all your tools\n\n✅ Most agents live within **1–3 weeks**\n✅ Handles **80%+ of queries** automatically\n✅ Integrates with your existing systems\n\nWant to see what we could build for your business?`,
      q: ['Book Free Consultation', 'AI Agent Pricing', 'See a Case Study'],
    },
    {
      id: 'it_support',
      p: ['it support', 'technical support', 'tech support', 'help desk', 'system setup', 'network', 'cybersecurity', 'cloud', 'server', 'computer', 'software issue', 'hardware'],
      r: () => `Our **IT Support & Solutions** keep your business running smoothly 💻\n\n• **System Setup & Config** — Hardware, software & networks\n• **Cloud Services** — AWS, Azure & Google Cloud migration\n• **Cybersecurity** — Firewalls, endpoint security & audits\n• **Data Backup & Recovery** — Automated, always-on protection\n\n💡 Flexible monthly plans from **£99/month**.\n\nWould you like to discuss your IT needs?`,
      q: ['IT Support Pricing', 'Book Consultation', 'Emergency Support'],
    },
    {
      id: 'web_dev',
      p: ['website', 'web development', 'web design', 'app', 'mobile app', 'e-commerce', 'ecommerce', 'online store', 'web app', 'landing page', 'shopify', 'woocommerce'],
      r: () => `We create stunning, high-converting digital experiences 🌐\n\n• **Responsive Websites** — Fast, SEO-optimised & mobile-first\n• **E-Commerce Platforms** — Shopify, WooCommerce & custom\n• **Mobile Apps** — Native iOS & Android\n• **Web Applications** — Custom portals, dashboards & tools\n\nMost websites delivered in **2–4 weeks** with SSL, hosting setup & basic SEO included.\n\nShall I get you a quote?`,
      q: ['Website Pricing', 'Book Consultation', 'See Our Portfolio'],
    },
    {
      id: 'digital_transform',
      p: ['digital transformation', 'crm', 'process automation', 'workflow', 'business automation', 'digital tools', 'modernise', 'paperless', 'go digital', 'digitise'],
      r: () => `Ready to modernise your business? 📈\n\nOur Digital Transformation service covers:\n• **Process Automation** — Eliminate manual, repetitive tasks\n• **CRM Setup** — HubSpot, Salesforce, Zoho & more\n• **Digital Tools** — Project management & communication platforms\n• **Strategy Consulting** — Your personal digital roadmap\n\nWe've helped businesses save **40–70 hours per week** through automation.\n\nWould you like a free strategy call?`,
      q: ['Book Strategy Call', 'See Case Studies', 'Pricing Info'],
    },
    {
      id: 'pricing',
      p: ['price', 'pricing', 'cost', 'how much', 'rates', 'fees', 'charges', 'budget', 'affordable', 'quote', 'package', 'plan'],
      r: () => `Here's a rough pricing guide 💰\n\n🤖 **AI Agents** — From **£1,500** one-time or **£150/month**\n💻 **IT Support** — From **£99/month**\n🌐 **Websites** — From **£800** one-time\n📱 **Mobile Apps** — From **£3,500** one-time\n📈 **Digital Transformation** — Custom quote\n\nAll pricing is tailored to your specific needs. The best next step is our **free 30-minute consultation** — absolutely no commitment!\n\nWould you like to book one?`,
      q: ['Book Free Consultation', 'Get a Custom Quote', 'Talk to Sales'],
    },
    {
      id: 'consultation',
      p: ['book', 'consultation', 'appointment', 'meeting', 'schedule', 'demo', 'free consultation', 'book a call', 'arrange', 'get started'],
      r: () => `Excellent choice! 📅\n\nOur **free 30-minute consultation** covers:\n✓ Understanding your business challenges\n✓ How technology can help you grow\n✓ Custom recommendations — no fluff\n✓ A no-obligation quote\n\nLet me take a few quick details to get you booked in.`,
      q: null,
      action: 'collect',
      ctype: 'consultation',
    },
    {
      id: 'contact',
      p: ['contact', 'reach you', 'phone number', 'email address', 'address', 'location', 'office', 'find you', 'where are you', 'get in touch'],
      r: () => `Here's how to reach the team 📞\n\n📧 **Email:** hello@milestoneglobalit.com\n📞 **Phone:** +44 (0) 20 1234 5678\n📍 **Office:** 123 Innovation Street, London, EC1A 1BB\n\n🕐 **Hours:** Mon–Fri, 9am – 6pm GMT\n\nOr I can take your details and have someone call **you** back!`,
      q: ['Call Me Back', 'Send an Email', 'Book Consultation'],
    },
    {
      id: 'hours',
      p: ['hours', 'open', 'when are you', 'business hours', 'working hours', 'available', 'opening times', 'office hours'],
      r: () => `Our business hours 🕐\n\n**Monday – Friday:** 9:00 AM – 6:00 PM GMT\n**Saturday – Sunday:** Closed\n\nI'm available **24/7** to answer questions and collect your details. The team will follow up during working hours.\n\n${isOnline() ? '✅ Team is **online right now!**' : '💬 Team is currently **offline** — leave a message and they\'ll respond first thing tomorrow.'}`,
      q: ['Book Consultation', 'Leave a Message', 'Contact Info'],
    },
    {
      id: 'about',
      p: ['about', 'who are you', 'company', 'milestone', 'team', 'experience', 'founded', 'history', 'background', 'tell me about'],
      r: () => `Milestone Global IT Limited — proudly based in London 🇬🇧\n\n✅ **5+ years** delivering IT & AI solutions\n✅ **150+ local businesses** served\n✅ **50+ AI agents** deployed\n✅ **98%** client retention rate\n\nOur mission: make enterprise-grade technology accessible and affordable for every local business.\n\n**Your growth. Our mission.** 🚀`,
      q: ['Our Services', 'See Portfolio', 'Book Consultation'],
    },
    {
      id: 'timeline',
      p: ['how long', 'timeline', 'when can', 'delivery', 'turnaround', 'timeframe', 'deadline', 'how quickly', 'how fast', 'time to build'],
      r: () => `Typical delivery timelines ⏱️\n\n🤖 **AI Chatbot:** 1–2 weeks\n🤖 **AI Voice Agent:** 2–4 weeks\n🌐 **Standard Website:** 2–3 weeks\n🛒 **E-Commerce Site:** 3–5 weeks\n📱 **Mobile App:** 6–10 weeks\n📈 **Digital Transformation:** Ongoing (first wins in 2–4 weeks)\n\nWe also offer **rush delivery** for time-sensitive projects!`,
      q: ['Book Consultation', 'Get a Quote', 'Our Services'],
    },
    {
      id: 'security',
      p: ['security', 'data protection', 'gdpr', 'privacy', 'safe', 'secure', 'protection', 'compliance', 'data safe', 'data handling'],
      r: () => `Data security is our top priority 🔒\n\n✅ **UK GDPR compliant** — all data handled lawfully\n✅ **AES-256 encryption** — at rest and in transit\n✅ **Audited infrastructure** — certified cloud hosting\n✅ **No data selling** — ever\n✅ **You own your data** — full portability & deletion rights\n\nWe provide a full **Data Processing Agreement (DPA)** on request.`,
      q: ['Book Consultation', 'Contact Us'],
    },
    {
      id: 'integration',
      p: ['integrate', 'integration', 'connect', 'api', 'hubspot', 'salesforce', 'whatsapp', 'existing system', 'work with', 'compatible', 'zapier', 'make'],
      r: () => `We integrate with most popular platforms 🔌\n\n**CRM:** HubSpot, Salesforce, Zoho, Pipedrive\n**E-Commerce:** Shopify, WooCommerce, Magento\n**Messaging:** WhatsApp, Messenger, SMS\n**Booking:** Calendly, Acuity, Simplybook\n**Email:** Mailchimp, ActiveCampaign, Klaviyo\n**Automation:** Zapier, Make (Integromat)\n**Productivity:** Google Workspace, Microsoft 365\n\nHave a specific integration in mind?`,
      q: ['Book Consultation', 'Talk to Sales', 'Contact Us'],
    },
    {
      id: 'portfolio',
      p: ['portfolio', 'case study', 'case studies', 'examples', 'past work', 'clients', 'results', 'success stories', 'previous projects'],
      r: () => `Recent success stories 🏆\n\n🤖 **Local Retailer** — AI chatbot handling 85% of queries, 40% cost saving\n🛒 **Fashion Boutique** — E-commerce launch generating £120K in year one\n📞 **Healthcare Clinic** — Voice AI booking with zero missed calls\n🏗️ **Construction Firm** — Digital overhaul saving 72 hours/week\n\nFull case studies are on our Portfolio page.`,
      q: ['Book Consultation', 'Our Services', 'Get a Quote'],
    },
    {
      id: 'emergency',
      p: ['emergency', 'urgent', 'critical', 'down', 'broken', 'not working', 'crashed', 'help now', 'immediate'],
      r: () => `I understand this is urgent! 🚨\n\nFor emergency IT support:\n📞 **Call directly:** +44 (0) 20 1234 5678\n📧 **Email:** support@milestoneglobalit.com\n\n${isOnline() ? '✅ The team is **online right now** — they should pick up immediately.' : '⚠️ The team is **currently offline** — please call and leave a voicemail. We monitor urgent messages 24/7.'}\n\nShall I also log your details so someone calls you back?`,
      q: ['Yes, log my details', 'No, I\'ll call directly', 'Contact Info'],
    },
    {
      id: 'escalate',
      p: ['human', 'agent', 'person', 'real person', 'speak to someone', 'talk to a human', 'support team', 'escalate', 'connect me', 'not helpful', 'live chat'],
      r: () => `Of course! Let me connect you with the team. 👨‍💼\n\n${isOnline() ? '✅ Great — the team is **online right now** and should respond shortly.' : '💬 The team is **currently offline** but will get back to you first thing in the morning.'}\n\nLet me take a few quick details so they can reach you.`,
      q: null,
      action: 'collect',
      ctype: 'escalation',
    },
    {
      id: 'callback',
      p: ['call me back', 'call me', 'ring me', 'phone me', 'give me a call', 'callback', 'call back'],
      r: () => `No problem — I'll arrange a callback for you! 📞\n\nWe'll call you within ${isOnline() ? '2 hours' : '1 business day'}. Just share a few details:`,
      q: null,
      action: 'collect',
      ctype: 'callback',
    },
    {
      id: 'thanks',
      p: ['thank you', 'thanks', 'cheers', 'appreciate', 'helpful', 'great', 'perfect', 'awesome', 'brilliant', 'excellent', 'wonderful', 'fantastic'],
      r: () => `You're very welcome! 😊 Happy to help.\n\nIs there anything else I can assist you with today?`,
      q: ['Our Services', 'Book Consultation', "No, that's all"],
    },
    {
      id: 'goodbye',
      p: ["that's all", 'no thanks', 'all done', 'exit', 'goodbye', 'bye', 'see you', 'nothing else', 'all good', 'no more', "i'm done"],
      r: () => `Thanks for chatting with Milestone Global IT! 👋\n\nWhenever you need help with AI agents, IT support, or digital transformation — I'm here 24/7. Have a brilliant day! 🌟`,
      q: null,
    },
    {
      id: 'whatsapp',
      p: ['whatsapp', 'whats app', 'message', 'chat on whatsapp'],
      r: () => `We support WhatsApp for business communications! 📱\n\nYou can reach us via WhatsApp at **+44 (0) 20 1234 5678**.\n\nWe can also build you a **WhatsApp AI agent** that automatically handles customer messages on your business number — available 24/7!`,
      q: ['WhatsApp AI Agent', 'Book Consultation', 'Contact Us'],
    },
    {
      id: 'refund',
      p: ['refund', 'money back', 'cancel', 'cancellation', 'dispute', 'complaint'],
      r: () => `I want to make sure this gets handled properly for you. 🤝\n\nFor billing, cancellations, or complaints, please contact:\n📧 **billing@milestoneglobalit.com**\n📞 **+44 (0) 20 1234 5678**\n\nOur team aims to respond to all billing queries within **1 business day**.\n\nAlternatively, I can log your details and have someone contact you directly.`,
      q: ['Log My Details', 'Contact Us', 'No, that\'s fine'],
    },
  ];

  /* ─── COLLECTION STEP CONFIGS ─────────────── */
  const FLOWS = {
    consultation: [
      { key: 'name',    ask: "👤 What's your **full name**?",                                 validate: v => v.trim().length > 1,    err: 'Please enter your name (at least 2 characters).' },
      { key: 'email',   ask: "📧 And your **email address**?",                                validate: isValidEmail,                err: 'Please enter a valid email address.' },
      { key: 'phone',   ask: "📞 **Phone number?** *(optional — press Enter to skip)*",      validate: () => true,                  err: '' },
      { key: 'service', ask: "🛠️ Which service are you most interested in?",                  validate: v => v.trim().length > 1,    err: 'Please select or type a service.', quick: ['AI Agents', 'IT Support', 'Web Development', 'Digital Transformation', 'Not sure yet'] },
      { key: 'message', ask: "💬 Anything specific you'd like to cover in the consultation? *(optional)*", validate: () => true, err: '' },
    ],
    escalation: [
      { key: 'name',    ask: "👤 What's your **name**?",                                      validate: v => v.trim().length > 1,    err: 'Please enter your name.' },
      { key: 'email',   ask: "📧 Your **email address** so we can follow up?",               validate: isValidEmail,                err: 'Please enter a valid email address.' },
      { key: 'issue',   ask: "💬 Briefly describe what you need help with:",                  validate: v => v.trim().length > 4,    err: 'Please describe your query (at least 5 characters).' },
    ],
    callback: [
      { key: 'name',    ask: "👤 What's your **name**?",                                      validate: v => v.trim().length > 1,    err: 'Please enter your name.' },
      { key: 'phone',   ask: "📞 What's the best **phone number** to reach you on?",         validate: isValidPhone,                err: 'Please enter a valid phone number.' },
      { key: 'time',    ask: "🕐 Any preferred time for the call? *(optional — e.g. 'after 2pm')*", validate: () => true,         err: '' },
    ],
  };

  /* ─── STATE ───────────────────────────────── */
  const S = {
    open:          false,
    gdprOk:        false,
    collecting:    null,
    step:          0,
    data:          {},
    msgs:          [],
    convId:        null,
    unread:        0,
    welcomeSent:   false,
    initialized:   false,
  };

  /* ─── DOM REFS ────────────────────────────── */
  let D = {};

  /* ─── STORAGE ─────────────────────────────── */
  function loadPersist() {
    try {
      const s = JSON.parse(localStorage.getItem(CFG.storeKey) || '{}');
      if (s.gdprOk) S.gdprOk = true;
      if (s.convId)  S.convId  = s.convId;
    } catch (_) {}
  }

  function savePersist() {
    try {
      localStorage.setItem(CFG.storeKey, JSON.stringify({ gdprOk: S.gdprOk, convId: S.convId }));
    } catch (_) {}
  }

  function saveConv() {
    if (!S.convId) S.convId = uid();
    try {
      const all  = JSON.parse(localStorage.getItem(CFG.convsKey) || '[]');
      const idx  = all.findIndex(c => c.id === S.convId);
      const conv = {
        id:        S.convId,
        type:      S.collecting || 'chat',
        name:      S.data.name   || null,
        email:     S.data.email  || null,
        phone:     S.data.phone  || null,
        service:   S.data.service || null,
        issue:     S.data.issue  || null,
        msgs:      S.msgs,
        ts:        new Date().toISOString(),
        status:    'open',
        online:    isOnline(),
      };
      if (idx >= 0) all[idx] = conv;
      else all.unshift(conv);
      localStorage.setItem(CFG.convsKey, JSON.stringify(all));
    } catch (_) {}
  }

  /* ─── CACHE DOM (widget lives in index.html) ── */
  function cacheD() {
    D = {
      root:       document.getElementById('mchatRoot'),
      btn:        document.getElementById('mchatBtn'),
      panel:      document.getElementById('mchatPanel'),
      close:      document.getElementById('mchatClose'),
      minimise:   document.getElementById('mchatMinimise'),
      msgs:       document.getElementById('mchatMsgs'),
      quick:      document.getElementById('mchatQuick'),
      input:      document.getElementById('mchatInput'),
      send:       document.getElementById('mchatSend'),
      badge:      document.getElementById('mchatBadge'),
      gdpr:       document.getElementById('mchatGdpr'),
      gdprBtn:    document.getElementById('mchatGdprAccept'),
      attach:     document.getElementById('mchatAttach'),
      fileInput:  document.getElementById('mchatFile'),
      icoChat:    document.getElementById('mchatIcoChat'),
      icoX:       document.getElementById('mchatIcoX'),
      statusDot:  document.getElementById('mchatStatusDot'),
      statusText: document.getElementById('mchatStatusText'),
    };
  }

  /* ─── SET STATUS LABEL ────────────────────── */
  function applyStatus() {
    if (!D.statusDot || !D.statusText) return;
    if (isOnline()) {
      D.statusDot.classList.remove('offline');
      D.statusText.textContent = 'Online — Typically replies instantly';
    } else {
      D.statusDot.classList.add('offline');
      D.statusText.textContent = 'Offline — We reply within a few hours';
    }
  }

  /* ─── OPEN / CLOSE ────────────────────────── */
  function openPanel() {
    S.open = true;
    D.panel.classList.add('is-open');
    D.btn.classList.add('is-open');
    D.btn.setAttribute('aria-expanded', 'true');
    D.icoChat.classList.add('hidden');
    D.icoX.classList.remove('hidden');
    clearBadge();
    setTimeout(() => D.input.focus(), 300);
    if (!S.welcomeSent && S.gdprOk) sendWelcome();
  }

  function closePanel() {
    S.open = false;
    D.panel.classList.remove('is-open');
    D.btn.classList.remove('is-open');
    D.btn.setAttribute('aria-expanded', 'false');
    D.icoChat.classList.remove('hidden');
    D.icoX.classList.add('hidden');
  }

  /* ─── BADGE ───────────────────────────────── */
  function showBadge(n) {
    D.badge.textContent = n;
    D.badge.classList.remove('hidden');
    S.unread = n;
  }
  function clearBadge() {
    D.badge.classList.add('hidden');
    S.unread = 0;
  }

  /* ─── MESSAGES ────────────────────────────── */
  function addBotMsg(text, delay) {
    if (delay) {
      return new Promise(res => {
        addTyping();
        setTimeout(() => { removeTyping(); res(addBotMsg(text)); }, delay);
      });
    }
    const ts = fmtTime();
    S.msgs.push({ role: 'bot', text, ts });

    const row = document.createElement('div');
    row.className = 'mchat-row';
    row.innerHTML = `
      <div class="mchat-mini-av">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="8" width="18" height="13" rx="3" stroke="#fff" stroke-width="2" fill="none"/>
          <circle cx="9" cy="14" r="1.5" fill="#fff"/>
          <circle cx="15" cy="14" r="1.5" fill="#fff"/>
        </svg>
      </div>
      <div class="mchat-group">
        <div class="mchat-bubble bot">${parseMd(text)}</div>
        <span class="mchat-time">${ts}</span>
      </div>
    `;
    D.msgs.appendChild(row);
    scrollBot();
    if (!S.open) showBadge(S.unread + 1);
    return row;
  }

  function addUserMsg(text) {
    const ts = fmtTime();
    S.msgs.push({ role: 'user', text, ts });
    const row = document.createElement('div');
    row.className = 'mchat-row user';
    row.innerHTML = `
      <div class="mchat-group" style="align-items:flex-end">
        <div class="mchat-bubble user">${escHtml(text)}</div>
        <span class="mchat-time">${ts}</span>
      </div>
    `;
    D.msgs.appendChild(row);
    scrollBot();
  }

  function addSysMsg(text) {
    const el = document.createElement('div');
    el.className = 'mchat-sys';
    el.textContent = text;
    D.msgs.appendChild(el);
    scrollBot();
  }

  function addTyping() {
    removeTyping();
    const row = document.createElement('div');
    row.id = 'mchatTyping';
    row.className = 'mchat-row typing';
    row.innerHTML = `
      <div class="mchat-mini-av">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="8" width="18" height="13" rx="3" stroke="#fff" stroke-width="2" fill="none"/>
          <circle cx="9" cy="14" r="1.5" fill="#fff"/>
          <circle cx="15" cy="14" r="1.5" fill="#fff"/>
        </svg>
      </div>
      <div class="mchat-bubble bot">
        <span class="mchat-dot"></span>
        <span class="mchat-dot"></span>
        <span class="mchat-dot"></span>
      </div>
    `;
    D.msgs.appendChild(row);
    scrollBot();
  }

  function removeTyping() {
    const t = document.getElementById('mchatTyping');
    if (t) t.remove();
  }

  function scrollBot() {
    D.msgs.scrollTop = D.msgs.scrollHeight;
  }

  /* ─── QUICK REPLIES ───────────────────────── */
  function setQuick(replies) {
    D.quick.innerHTML = '';
    if (!replies || !replies.length) return;
    replies.forEach(label => {
      const b = document.createElement('button');
      b.className     = 'mchat-qbtn';
      b.textContent   = label;
      b.addEventListener('click', () => { clearQuick(); handleMsg(label); });
      D.quick.appendChild(b);
    });
  }

  function clearQuick() { D.quick.innerHTML = ''; }

  /* ─── COLLECTION FLOW ─────────────────────── */
  function startCollection(type) {
    S.collecting = type;
    S.step = 0;
    S.data = {};
    askStep();
  }

  function askStep() {
    const steps = FLOWS[S.collecting];
    if (!steps) return;
    const cur = steps[S.step];
    setTimeout(() => {
      addTyping();
      setTimeout(() => {
        removeTyping();
        addBotMsg(cur.ask);
        setQuick(cur.quick || null);
      }, CFG.typingMs);
    }, 300);
  }

  function processCollectionInput(text) {
    const steps = FLOWS[S.collecting];
    const cur   = steps[S.step];

    if (!cur.validate(text)) {
      addTyping();
      setTimeout(() => {
        removeTyping();
        addBotMsg(`⚠️ ${cur.err} Please try again.`);
      }, 500);
      return;
    }

    S.data[cur.key] = text.trim();
    S.step++;

    if (S.step >= steps.length) {
      finishCollection();
    } else {
      askStep();
    }
  }

  function finishCollection() {
    const type = S.collecting;
    clearQuick();

    addTyping();
    setTimeout(() => {
      removeTyping();

      if (type === 'consultation') {
        addBotMsg(
          `Perfect, thank you **${S.data.name}**! 🎉\n\nHere's a summary of your booking request:\n📧 **Email:** ${S.data.email}${S.data.phone ? '\n📞 **Phone:** ' + S.data.phone : ''}\n🛠️ **Service:** ${S.data.service}${S.data.message ? '\n💬 **Notes:** ' + S.data.message : ''}\n\nOur team will email **${S.data.email}** within **1 business day** to confirm your free consultation slot.\n\nIs there anything else I can help with in the meantime?`
        );
        addSysMsg('📬 Booking request logged · Notification sent to hello@milestoneglobalit.com');
        setQuick(['Our Services', 'Pricing Info', "No, I'm all set!"]);
      } else if (type === 'escalation') {
        addBotMsg(
          `Thanks **${S.data.name}**! Your query has been flagged for the team.\n\n📋 **Issue noted:** ${S.data.issue}\n\n${isOnline() ? '✅ The team is online and will be with you shortly at **' + S.data.email + '**.' : '💬 The team is offline but will respond to **' + S.data.email + '** first thing tomorrow.'}\n\nAnything else I can help with?`
        );
        addSysMsg('🔔 Support escalation sent · hello@milestoneglobalit.com notified');
        setQuick(['Our Services', 'Pricing Info', "No, that's great thanks"]);
      } else if (type === 'callback') {
        addBotMsg(
          `All sorted, **${S.data.name}**! 📞\n\nWe'll call you on **${S.data.phone}**${S.data.time ? ' around ' + S.data.time : ' during business hours'}.\n\n${isOnline() ? '✅ Expect a call within **2 hours**.' : '💬 Expect a call **first thing tomorrow morning**.'}\n\nAnything else I can help with?`
        );
        addSysMsg('📬 Callback request logged · hello@milestoneglobalit.com notified');
        setQuick(['Our Services', 'Pricing Info', "No, thanks!"]);
      }

      saveConv();
      savePersist();
      S.collecting = null;
      S.step = 0;

    }, CFG.typingMsLong);
  }

  /* ─── FILE UPLOAD ─────────────────────────── */
  function handleFile(file) {
    const ts  = fmtTime();
    const row = document.createElement('div');
    row.className = 'mchat-row user';
    row.innerHTML = `
      <div class="mchat-group" style="align-items:flex-end">
        <div class="mchat-file-bubble">
          <span class="mchat-file-ico">📎</span>
          <span><strong>${escHtml(file.name)}</strong><br><small style="opacity:.75">${(file.size / 1024).toFixed(1)} KB</small></span>
        </div>
        <span class="mchat-time">${ts}</span>
      </div>
    `;
    D.msgs.appendChild(row);
    S.msgs.push({ role: 'user', text: `[File: ${file.name}]`, ts });
    scrollBot();

    setTimeout(() => {
      addTyping();
      setTimeout(() => {
        removeTyping();
        addBotMsg(`Thanks for sharing **${file.name}**! 📎 I've made a note of it.\n\nThe team will review it when they follow up. Is there anything else you'd like to tell us about it?`);
        setQuick(['Add a note', 'Book Consultation', 'Contact Us']);
      }, CFG.typingMs);
    }, 500);
  }

  /* ─── INTENT DETECTION ────────────────────── */
  function detect(text) {
    const low = text.toLowerCase().trim();
    for (const item of KB) {
      if (item.p.some(p => low.includes(p))) return item;
    }
    return null;
  }

  /* ─── HANDLE MESSAGE ──────────────────────── */
  function handleMsg(text) {
    if (!text.trim()) return;
    clearQuick();
    addUserMsg(text);

    if (S.collecting) { processCollectionInput(text); return; }
    if (!S.gdprOk) return;

    const intent = detect(text);
    const delay  = CFG.typingMs + Math.random() * 350;

    addTyping();
    setTimeout(() => {
      removeTyping();
      if (intent) {
        addBotMsg(intent.r());
        setQuick(intent.q || null);
        if (intent.action === 'collect') startCollection(intent.ctype);
      } else {
        addBotMsg(`I'm not quite sure how to answer that — sorry! 😊\n\nHere are some things I can help with:`);
        setQuick(['Our Services', 'Book a Consultation', 'Pricing Info', 'Contact Us', 'Talk to a Human']);
      }
      saveConv();
    }, delay);
  }

  /* ─── WELCOME ─────────────────────────────── */
  function sendWelcome() {
    if (S.welcomeSent) return;
    S.welcomeSent = true;
    if (!S.convId) { S.convId = uid(); savePersist(); }

    setTimeout(() => {
      addTyping();
      setTimeout(() => {
        removeTyping();
        addBotMsg(`Hi there! 👋 Welcome to **Milestone Global IT**!\n\nI'm **Milo**, your AI assistant. I can help with:\n• Questions about our services & pricing\n• Booking a free 30-min consultation\n• Connecting you with the team\n\n${isOnline() ? '✅ The team is also **online right now!**' : '💬 The team is offline but I\'m here 24/7!'}\n\nHow can I help you today?`);
        setQuick(['Our Services', 'Book a Consultation', 'Pricing Info', 'Talk to a Human']);
      }, 850);
    }, 550);
  }

  /* ─── GDPR ACCEPT ─────────────────────────── */
  function acceptGdpr() {
    S.gdprOk = true;
    D.gdpr.classList.add('hidden');
    savePersist();
    if (!S.welcomeSent) sendWelcome();
  }

  /* ─── SEND ────────────────────────────────── */
  function doSend() {
    const text = D.input.value.trim();
    if (!text) return;
    D.input.value = '';
    D.input.style.height = 'auto';
    D.send.disabled = true;
    handleMsg(text);
  }

  /* ─── EVENTS ──────────────────────────────── */
  function bindEvents() {
    D.btn.addEventListener('click', e => { e.stopPropagation(); S.open ? closePanel() : openPanel(); });
    D.close.addEventListener('click', closePanel);
    D.minimise.addEventListener('click', closePanel);

    document.addEventListener('click', e => {
      if (S.open && !D.root.contains(e.target)) closePanel();
    });

    D.gdprBtn.addEventListener('click', acceptGdpr);

    D.input.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 96) + 'px';
      D.send.disabled = !this.value.trim();
    });

    D.input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(); }
    });

    D.send.addEventListener('click', doSend);

    D.attach.addEventListener('click', () => {
      if (!S.gdprOk) { acceptGdpr(); return; }
      D.fileInput.click();
    });

    D.fileInput.addEventListener('change', e => {
      const f = e.target.files[0];
      if (f) handleFile(f);
      D.fileInput.value = '';
    });

    /* Proactive nudge */
    setTimeout(() => {
      if (!S.open && !S.welcomeSent) showBadge(1);
    }, CFG.proactiveSec * 1000);

    /* Keyboard accessibility */
    D.panel.addEventListener('keydown', e => {
      if (e.key === 'Escape') closePanel();
    });
  }

  /* ─── INIT ────────────────────────────────── */
  function init() {
    /* Widget HTML is already in index.html — just wire it up */
    if (S.initialized) return;
    const root = document.getElementById('mchatRoot');
    if (!root) {
      console.warn('Milo chatbot: #mchatRoot not found in the page.');
      return;
    }
    S.initialized = true;

    cacheD();
    loadPersist();
    applyStatus();

    /* Hide GDPR banner if user already accepted */
    if (S.gdprOk && D.gdpr) D.gdpr.classList.add('hidden');

    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
