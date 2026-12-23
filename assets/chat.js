/* ReseArchPro chat assistant: answers common questions from the website's own facts.
   No data leaves the page; nothing is stored. */
(function () {
  "use strict";
  var BN = document.documentElement.lang === "bn";
  var SEC = (document.body && document.body.getAttribute("data-section")) || "common";
  var WA = "https://wa.me/8801718200525";
  function waLink(t) { return WA + "?text=" + encodeURIComponent(t); }
  function L(en, bn) { return BN ? bn : en; }
  function a(href, text, ext) { return '<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + text + "</a>"; }

  function brand(n) { return '<span class="blogo"><img src="' + (BN ? "../" : "") + "assets/brands/" + n + '.svg" alt="" width="16" height="16"></span>'; }

  var PRICE_BD = L(
    "<b>Prices for students in Bangladesh (BDT):</b><ul><li>Thesis: undergraduate 20,000 to 30,000; MS (Master of Science) 40,000 to 50,000; PhD (Doctor of Philosophy) negotiable</li><li>Research paper: 40,000 to 50,000, depending on the project</li><li>Higher studies complete package: 40,000. Single services from 1,500</li></ul>" + a("local.html", "See all services"),
    "<b>বাংলাদেশের শিক্ষার্থীদের জন্য দাম (টাকা):</b><ul><li>থিসিস: আন্ডারগ্র্যাজুয়েট ২০,০০০ থেকে ৩০,০০০; এমএস ৪০,০০০ থেকে ৫০,০০০; পিএইচডি আলোচনা সাপেক্ষে</li><li>রিসার্চ পেপার: প্রজেক্ট অনুযায়ী ৪০,০০০ থেকে ৫০,০০০</li><li>উচ্চশিক্ষা কমপ্লিট প্যাকেজ: ৪০,০০০। আলাদা সার্ভিস ১,৫০০ থেকে শুরু</li></ul>" + a("local.html", "সব সার্ভিস দেখুন"));
  var PRICE_INTL = L(
    "<b>Prices for international students:</b><ul><li>Research paper: 2,000 to 3,000 USD, depending on the project</li><li>Thesis: we give a quote after the free call</li></ul>" + a("international.html", "See both services"),
    "<b>আন্তর্জাতিক শিক্ষার্থীদের জন্য দাম:</b><ul><li>রিসার্চ পেপার: প্রজেক্ট অনুযায়ী ২,০০০ থেকে ৩,০০০ ইউএসডি</li><li>থিসিস: ফ্রি কলের পর কোটেশন দিই</li></ul>" + a("international.html", "দুটি সার্ভিস দেখুন"));

  var KB = [
    { id: "greet", keys: ["hi", "hello", "hey", "salam", "assalamu", "good morning", "good evening", "হাই", "হ্যালো", "আসসালামু", "সালাম"],
      ans: L("Hello! Ask us about our services, prices, the free call, contact details or our founders.", "হ্যালো! আমাদের সার্ভিস, দাম, ফ্রি কল, যোগাযোগ বা প্রতিষ্ঠাতা সম্পর্কে জিজ্ঞেস করুন।") },
    { id: "phone", keys: ["phone", "number", "call you", "whatsapp", "contact", "reach", "mobile", "messenger", "ফোন", "নম্বর", "নাম্বার", "যোগাযোগ", "হোয়াটসঅ্যাপ", "মোবাইল"],
      ans: L(brand("whatsapp") + "WhatsApp: <b>+880 1718-200525</b>, " + a(WA, "message us here", true) + "<br>" + brand("messenger") + a("https://m.me/61597562558855", "Messenger", true) + "<br>" + "<span class=\"nowrap\">" + brand("gmail") + "<b>junaidahmedrupok@gmail.com</b></span>",
             brand("whatsapp") + "হোয়াটসঅ্যাপ: <b>+৮৮০ ১৭১৮-২০০৫২৫</b>, " + a(WA, "এখানে মেসেজ দিন", true) + "<br>" + brand("messenger") + a("https://m.me/61597562558855", "মেসেঞ্জার", true) + "<br>" + "<span class=\"nowrap\">" + brand("gmail") + "<b>junaidahmedrupok@gmail.com</b></span>") },
    { id: "email", keys: ["email", "e-mail", "mail", "gmail", "ইমেইল", "মেইল"],
      ans: L("Our email is <b>" + a("mailto:junaidahmedrupok@gmail.com", "junaidahmedrupok@gmail.com") + "</b>. For a faster answer, message us on " + a(WA, "WhatsApp", true) + ".",
             "আমাদের ইমেইল <b>" + a("mailto:junaidahmedrupok@gmail.com", "junaidahmedrupok@gmail.com") + "</b>। দ্রুত উত্তরের জন্য " + a(WA, "হোয়াটসঅ্যাপে", true) + " মেসেজ দিন।") },
    { id: "location", keys: ["where", "location", "address", "office", "located", "dhaka", "visit", "কোথায়", "ঠিকানা", "অফিস", "লোকেশন", "ঢাকা"],
      ans: L("We're based in Dhaka, Bangladesh, and we work fully online, so you can join from anywhere in the world.", "আমরা ঢাকা, বাংলাদেশ থেকে কাজ করি, আর পুরো কাজ অনলাইনে হয়। তাই পৃথিবীর যেকোনো জায়গা থেকে যুক্ত হতে পারবেন।") },
    { id: "online", keys: ["online", "in person", "offline", "zoom", "meet", "video call", "অনলাইন", "সরাসরি", "অফলাইন"],
      ans: L("Everything is online, on WhatsApp or a video call, so it works wherever you are.", "সব কাজ অনলাইনে হয়, হোয়াটসঅ্যাপ বা ভিডিও কলে। তাই আপনি যেখানেই থাকুন, সমস্যা নেই।") },
    { id: "services", keys: ["service", "services", "offer", "provide", "what do you do", "help with", "package", "সার্ভিস", "সেবা", "প্যাকেজ", "কী করেন", "কি করেন"],
      ans: SEC === "intl"
        ? L("For international students we offer two services: " + a("intl-thesis.html", "Thesis Mentoring") + " and " + a("intl-research.html", "Research Paper Mentoring") + ". You do the work, and we guide you and give feedback.", "আন্তর্জাতিক শিক্ষার্থীদের জন্য আমাদের দুটি সার্ভিস: " + a("intl-thesis.html", "থিসিস মেন্টরিং") + " আর " + a("intl-research.html", "রিসার্চ পেপার মেন্টরিং") + "।")
        : SEC === "bd"
        ? L("For students in Bangladesh we offer three services: " + a("thesis.html", "Thesis Mentoring") + ", " + a("research.html", "Research Paper Mentoring") + " and " + a("higher-studies.html", "Higher Studies Service") + " for the USA, Europe, Canada, Australia and New Zealand.", "বাংলাদেশের শিক্ষার্থীদের জন্য আমাদের তিনটি সার্ভিস: " + a("thesis.html", "থিসিস মেন্টরিং") + ", " + a("research.html", "রিসার্চ পেপার মেন্টরিং") + " আর আমেরিকা, ইউরোপ, কানাডা, অস্ট্রেলিয়া ও নিউজিল্যান্ডের জন্য " + a("higher-studies.html", "উচ্চশিক্ষা সার্ভিস") + "।")
        : L("We mentor students on their own theses and research papers, and help with higher studies applications. " + a("local.html", "Services in Bangladesh") + " · " + a("international.html", "Services for international students"), "আমরা শিক্ষার্থীদের নিজেদের থিসিস ও রিসার্চ পেপারে মেন্টর করি, আর উচ্চশিক্ষার আবেদনে সাহায্য করি। " + a("local.html", "বাংলাদেশের সার্ভিস") + " · " + a("international.html", "আন্তর্জাতিক সার্ভিস")) },
    { id: "thesis", keys: ["thesis", "dissertation", "থিসিস"],
      ans: SEC === "intl"
        ? L("Our " + a("intl-thesis.html", "Thesis Mentoring") + " gives you guidance and feedback from topic to writing. You write the thesis yourself. We give a quote after the free call.", "আমাদের " + a("intl-thesis.html", "থিসিস মেন্টরিং") + "-এ টপিক থেকে লেখা পর্যন্ত গাইডেন্স ও ফিডব্যাক পাবেন। থিসিস আপনি নিজেই লিখবেন। ফ্রি কলের পর কোটেশন দিই।")
        : L("Our " + a("thesis.html", "Thesis Mentoring") + " gives you guidance and feedback at all seven stages. You write the thesis yourself. Undergraduate: 20,000 to 30,000 BDT. MS: 40,000 to 50,000 BDT. PhD: negotiable.", "আমাদের " + a("thesis.html", "থিসিস মেন্টরিংয়ে") + " সাতটি ধাপেই গাইডেন্স ও ফিডব্যাক পাবেন। থিসিস আপনি নিজেই লিখবেন। আন্ডারগ্র্যাজুয়েট: ২০,০০০ থেকে ৩০,০০০ টাকা। এমএস: ৪০,০০০ থেকে ৫০,০০০ টাকা। পিএইচডি: আলোচনা সাপেক্ষে।") },
    { id: "research", keys: ["research", "paper", "publish", "publication", "journal", "conference", "reviewer", "literature", "রিসার্চ", "পেপার", "পাবলিকেশন", "জার্নাল", "গবেষণা"],
      ans: SEC === "intl"
        ? L("Our " + a("intl-research.html", "Research Paper Mentoring") + " gives you guidance and feedback from literature review to submission, plus help with answering reviewers. You write the paper yourself. It costs 2,000 to 3,000 USD, depending on the project.", "আমাদের " + a("intl-research.html", "রিসার্চ পেপার মেন্টরিং") + "-এ লিটারেচার রিভিউ থেকে সাবমিশন পর্যন্ত গাইডেন্স ও ফিডব্যাক পাবেন। পেপার আপনি নিজেই লিখবেন। খরচ প্রজেক্ট অনুযায়ী ২,০০০ থেকে ৩,০০০ ইউএসডি।")
        : L("Our " + a("research.html", "Research Paper Mentoring") + " gives you guidance and feedback from literature review to submission, plus help with answering reviewers. You write the paper yourself. It costs 40,000 to 50,000 BDT, depending on the project and task type.", "আমাদের " + a("research.html", "রিসার্চ পেপার মেন্টরিং") + "-এ লিটারেচার রিভিউ থেকে সাবমিশন পর্যন্ত গাইডেন্স ও ফিডব্যাক পাবেন, রিভিউয়ারদের উত্তর দিতেও সাহায্য করি। পেপার আপনি নিজেই লিখবেন। খরচ প্রজেক্ট অনুযায়ী ৪০,০০০ থেকে ৫০,০০০ টাকা।") },
    { id: "higher", keys: ["higher stud", "abroad", "usa", "america", "europe", "canada", "australia", "zealand", "admission", "scholarship", "funded", "phd", "master", "university", "sop", "lor", "cv", "professor", "application", "উচ্চশিক্ষা", "বিদেশ", "আমেরিকা", "ইউরোপ", "কানাডা", "অস্ট্রেলিয়া", "স্কলারশিপ", "ভর্তি", "পিএইচডি", "মাস্টার্স", "এসওপি", "প্রফেসর"],
      ans: L("Our " + a("higher-studies.html", "Higher Studies Service") + " covers the USA, Europe, Canada, Australia and New Zealand: university shortlisting, emailing professors, CV (and Europass CV for Europe), SOP (Statement of Purpose) mentoring, LOR (Letter of Recommendation) drafts and completing applications. The complete package is 40,000 BDT, and single services start from 1,500 BDT.",
             "আমাদের " + a("higher-studies.html", "উচ্চশিক্ষা সার্ভিসে") + " আমেরিকা, ইউরোপ, কানাডা, অস্ট্রেলিয়া ও নিউজিল্যান্ডের জন্য ইউনিভার্সিটি শর্টলিস্ট, প্রফেসরদের ইমেইল, সিভি (ইউরোপের জন্য ইউরোপাস সিভি), এসওপি মেন্টরিং, এলওআর ড্রাফট আর আবেদন সম্পন্ন করা আছে। কমপ্লিট প্যাকেজ ৪০,০০০ টাকা, আলাদা সার্ভিস ১,৫০০ টাকা থেকে।") },
    { id: "price", keys: ["price", "prices", "cost", "fee", "fees", "charge", "how much", "taka", "bdt", "usd", "dollar", "budget", "দাম", "খরচ", "ফি", "টাকা", "কত"],
      ans: SEC === "intl" ? PRICE_INTL : SEC === "bd" ? PRICE_BD : PRICE_BD + "<br><br>" + PRICE_INTL },
    { id: "payment", keys: ["pay", "payment", "bkash", "nagad", "installment", "instalment", "পেমেন্ট", "বিকাশ", "নগদ", "কিস্তি"],
      ans: SEC === "intl"
        ? L("Message us on " + a(WA, "WhatsApp", true) + " and we'll arrange payment with you. We agree the scope and price in writing first.", a(WA, "হোয়াটসঅ্যাপে", true) + " মেসেজ দিন, পেমেন্টের ব্যবস্থা আমরা একসাথে ঠিক করব। আগে লিখিতভাবে কাজ ও দাম ঠিক হয়।")
        : L("In Bangladesh you pay by bKash or Nagad, after we agree the scope and price in writing. The higher studies Complete Package is paid in three parts. Students abroad can message us on " + a(WA, "WhatsApp", true) + " to arrange payment.", "বাংলাদেশে বিকাশ বা নগদে পেমেন্ট করবেন, লিখিতভাবে কাজ ও দাম ঠিক হওয়ার পর। উচ্চশিক্ষার কমপ্লিট প্যাকেজ তিন ধাপে দেওয়া যায়। বিদেশ থেকে হলে " + a(WA, "হোয়াটসঅ্যাপে", true) + " মেসেজ দিন।") },
    { id: "founder", keys: ["qualification", "qualified", "founder", "who are you", "who is", "experience", "expert", "background", "award", "junaid", "arafat", "talha", "cofounder", "co-founder", "team", "credential", "about you", "about us", "যোগ্যতা", "প্রতিষ্ঠাতা", "অভিজ্ঞতা", "কে আপনি", "জুনাইদ", "আরাফাত", "তালহা", "পুরস্কার", "আমাদের সম্পর্কে"],
      ans: L("ReseArchPro was founded by <b>Junaid Ahmed</b>, a machine learning researcher at CAIR (Center for Artificial Intelligence and Robotics), Southeast University, Dhaka, and a Computer Science and Engineering graduate of RUET (Rajshahi University of Engineering &amp; Technology). He has 11 conference papers with IEEE (Institute of Electrical and Electronics Engineers) and Springer, 1 journal article, 2 best paper awards, and has mentored students since 2019. The co-founder is <b>Arafat Ashrafi Talha</b>, Identity Security Engineer at Eitekh Canada Inc., with an MSc (Master of Science) in Advanced Networking &amp; Cyber Security from Brainware University, Kolkata. " + a("about.html", "More about us"),
             "ReseArchPro-এর প্রতিষ্ঠাতা <b>জুনাইদ আহমেদ</b>, সাউথইস্ট ইউনিভার্সিটির CAIR-এ মেশিন লার্নিং গবেষক এবং রুয়েট থেকে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং গ্র্যাজুয়েট। আইইইই ও স্প্রিঙ্গারে তাঁর ১১টি কনফারেন্স পেপার, ১টি জার্নাল আর্টিকেল ও ২টি বেস্ট পেপার অ্যাওয়ার্ড আছে, আর ২০১৯ থেকে শিক্ষার্থীদের গাইড করছেন। সহ-প্রতিষ্ঠাতা <b>আরাফাত আশরাফি তালহা</b>, Eitekh Canada Inc.-এর আইডেন্টিটি সিকিউরিটি ইঞ্জিনিয়ার, কলকাতার ব্রেনওয়্যার ইউনিভার্সিটি থেকে সাইবার সিকিউরিটিতে MSc করেছেন। " + a("about.html", "আমাদের সম্পর্কে আরও")) },
    { id: "book", keys: ["book", "free call", "appointment", "consult", "meeting", "schedule", "talk", "start", "বুক", "কল", "অ্যাপয়েন্টমেন্ট", "পরামর্শ", "শুরু"],
      ans: L("The first call is free: 15 minutes on WhatsApp or video, with no obligation. " + a("book.html", "Book your free call here") + ".", "প্রথম কল ফ্রি: হোয়াটসঅ্যাপ বা ভিডিওতে ১৫ মিনিট, কোনো বাধ্যবাধকতা নেই। " + a("book.html", "এখানে ফ্রি কল বুক করুন") + "।") },
    { id: "ownwork", keys: ["write my", "write it for", "write for me", "do my thesis", "do my paper", "do my research", "ghostwrit", "complete my", "plagiarism", "cheating", "লিখে দ", "থিসিস করে দ", "পেপার করে দ"],
      ans: L("No, you write your thesis, paper or SOP (Statement of Purpose) yourself, and it stays your own work. We guide you, review your drafts and code, and give feedback.", "না, থিসিস, পেপার বা এসওপি আপনি নিজেই লিখবেন, কাজটি আপনারই থাকবে। আমরা গাইড করি, আপনার ড্রাফট ও কোড রিভিউ করি আর ফিডব্যাক দিই।") },
    { id: "guarantee", keys: ["guarantee", "sure", "promise", "visa", "100%", "গ্যারান্টি", "নিশ্চিত", "ভিসা"],
      ans: L("No one can honestly guarantee admission, funding, publication or a visa. We give you strong, honest guidance and feedback on your work. We're a mentoring service, not a visa agent.", "ভর্তি, ফান্ডিং, পাবলিকেশন বা ভিসার গ্যারান্টি কেউ সৎভাবে দিতে পারে না। আমরা সৎ ও শক্ত গাইডেন্স আর আপনার কাজে ফিডব্যাক দিই। আমরা মেন্টরিং সার্ভিস, ভিসা এজেন্ট নই।") },
    { id: "subjects", keys: ["subject", "field", "cse", "computer", "engineering", "science", "business", "math", "physics", "বিষয়", "সাবজেক্ট", "ফিল্ড"],
      ans: L("We're strongest in computer science, data science, machine learning, statistics and engineering, and we help across other science fields too. Tell us your field in the " + a("book.html", "free call") + ".", "কম্পিউটার সায়েন্স, ডেটা সায়েন্স, মেশিন লার্নিং, পরিসংখ্যান ও ইঞ্জিনিয়ারিংয়ে আমরা সবচেয়ে শক্তিশালী, অন্যান্য বিজ্ঞান বিষয়েও সাহায্য করি। " + a("book.html", "ফ্রি কলে") + " আপনার বিষয় জানান।") },
    { id: "thanks", keys: ["thank", "thanks", "ok", "okay", "great", "ধন্যবাদ", "ঠিক আছে"],
      ans: L("You're welcome! Anything else, just ask, or message us on " + a(WA, "WhatsApp", true) + ".", "স্বাগতম! আর কিছু জানতে চাইলে জিজ্ঞেস করুন, অথবা " + a(WA, "হোয়াটসঅ্যাপে", true) + " মেসেজ দিন।") }
  ];
  var FALLBACK = L("We don't have an answer for that here. Message us on " + a(waLink("Hi ReseArchPro team, I have a question."), "WhatsApp", true) + " and we'll reply directly.",
                   "এর উত্তর এখানে নেই। " + a(waLink("Hi ReseArchPro team, I have a question."), "হোয়াটসঅ্যাপে", true) + " মেসেজ দিন, আমরা সরাসরি উত্তর দেব।");
  var CHIPS = [
    [L("Services", "সার্ভিস"), "services"], [L("Prices", "দাম"), "price"], [L("Phone and email", "ফোন ও ইমেইল"), "phone"],
    [L("Location", "লোকেশন"), "location"], [L("Founders' qualifications", "প্রতিষ্ঠাতাদের যোগ্যতা"), "founder"], [L("Book a free call", "ফ্রি কল বুক"), "book"]
  ];

  function norm(s) { return (" " + s.toLowerCase().replace(/[?!.,;:()]/g, " ") + " ").replace(/\s+/g, " "); }
  function match(q) {
    var t = norm(q), best = null, bestScore = 0;
    KB.forEach(function (k) {
      var sc = 0;
      k.keys.forEach(function (key) {
        var isAscii = /^[\x00-\x7f]+$/.test(key);
        var hit = isAscii ? (key.length <= 3 ? t.indexOf(" " + key + " ") !== -1 : t.indexOf(key) !== -1) : t.indexOf(key) !== -1;
        if (hit) sc += key.length > 4 ? 2 : 1;
      });
      if (k.id === "ownwork") sc *= 4;
      if (k.id === "greet" || k.id === "thanks") sc *= 0.5;
      if (sc > bestScore) { bestScore = sc; best = k; }
    });
    return best ? best.ans : FALLBACK;
  }

  // Build the widget
  var btn = document.createElement("button");
  btn.className = "chat-launch"; btn.type = "button";
  btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "rp-chat");
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="10.5" r="1.2" fill="currentColor"/><circle cx="12" cy="10.5" r="1.2" fill="currentColor"/><circle cx="15" cy="10.5" r="1.2" fill="currentColor"/></svg><span>' + L("Ask us", "প্রশ্ন করুন") + "</span>";
  var panel = document.createElement("div"); panel.setAttribute("role", "region");
  panel.id = "rp-chat"; panel.className = "chat-panel"; panel.hidden = true;
  panel.setAttribute("aria-label", L("Ask ReseArchPro", "ReseArchPro-কে জিজ্ঞেস করুন"));
  panel.innerHTML =
    '<header class="chat-head"><div><strong>' + L("ReseArchPro assistant", "ReseArchPro সহকারী") + "</strong><small>" + L("Instant answers about us", "আমাদের সম্পর্কে তাৎক্ষণিক উত্তর") + '</small></div><button type="button" class="chat-close" aria-label="' + L("Close", "বন্ধ করুন") + '">×</button></header>' +
    '<div class="chat-log" role="log" aria-live="polite"></div>' +
    '<div class="chat-chips"></div>' +
    '<form class="chat-form"><input type="text" maxlength="200" autocomplete="off" placeholder="' + L("Type your question", "আপনার প্রশ্ন লিখুন") + '" aria-label="' + L("Type your question", "আপনার প্রশ্ন লিখুন") + '"><button type="submit" aria-label="' + L("Send", "পাঠান") + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8z" fill="currentColor"/></svg></button></form>' +
    '<p class="chat-foot">' + L("Automatic answers from our website. Nothing you type is saved.", "আমাদের ওয়েবসাইট থেকে স্বয়ংক্রিয় উত্তর। আপনার লেখা কিছুই সংরক্ষণ হয় না।") + "</p>";
  document.body.appendChild(panel); document.body.appendChild(btn);
  var log = panel.querySelector(".chat-log"), form = panel.querySelector(".chat-form"), input = form.querySelector("input"), chips = panel.querySelector(".chat-chips");

  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function add(html, who) {
    var d = document.createElement("div"); d.className = "chat-msg chat-" + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function botSay(html) {
    var typing = document.createElement("div"); typing.className = "chat-msg chat-bot chat-typing"; typing.innerHTML = "<span></span><span></span><span></span>";
    log.appendChild(typing); log.scrollTop = log.scrollHeight;
    setTimeout(function () { typing.remove(); add(html, "bot"); }, 450);
  }
  CHIPS.forEach(function (c) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = c[0];
    b.addEventListener("click", function () { add(esc(c[0]), "user"); var k = KB.filter(function (x) { return x.id === c[1]; })[0]; botSay(k.ans); });
    chips.appendChild(b);
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault(); var q = input.value.trim(); if (!q) return;
    add(esc(q), "user"); input.value = ""; botSay(match(q));
  });
  var greeted = false;
  function openChat(open) {
    panel.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false"); btn.classList.toggle("is-open", open);
    if (open && !greeted) { greeted = true; botSay(L("Hi! 👋 Ask us anything about ReseArchPro: services, prices, contact details, location or our founders.", "হ্যালো! 👋 ReseArchPro সম্পর্কে যা জানতে চান জিজ্ঞেস করুন: সার্ভিস, দাম, যোগাযোগ, লোকেশন বা প্রতিষ্ঠাতা।")); }
    if (open) setTimeout(function () { input.focus(); }, 50);
  }
  btn.addEventListener("click", function () { openChat(panel.hidden); });
  panel.querySelector(".chat-close").addEventListener("click", function () { openChat(false); btn.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { openChat(false); btn.focus(); } });
})();
