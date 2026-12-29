// وظائف الواجهة الأمامية التجريبية لمنصة STAT MASTER
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // تبويبات تسجيل الدخول وإنشاء الحساب
  const tabs = document.querySelectorAll("[data-tab]");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    document.getElementById("loginForm")?.classList.toggle("hidden", tab.dataset.tab !== "login");
    document.getElementById("registerForm")?.classList.toggle("hidden", tab.dataset.tab !== "register");
    const msg = document.getElementById("authMessage"); if (msg) msg.textContent = "";
  }));

  // تخزين تجريبي محلي فقط، وليس بديلًا عن Backend آمن
  const register = document.getElementById("registerForm");
  register?.addEventListener("submit", e => {
    e.preventDefault();
    const user = {
      name: document.getElementById("regName").value.trim(),
      email: document.getElementById("regEmail").value.trim().toLowerCase(),
      grade: document.getElementById("regGrade").value,
      password: document.getElementById("regPassword").value
    };
    localStorage.setItem("statMasterUser", JSON.stringify(user));
    localStorage.setItem("statMasterLoggedIn", "yes");
    location.href = "dashboard.html";
  });
  document.getElementById("loginForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("statMasterUser") || "null");
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const msg = document.getElementById("authMessage");
    if (saved && saved.email === email && saved.password === password) {
      localStorage.setItem("statMasterLoggedIn", "yes"); location.href = "dashboard.html";
    } else if (!saved) {
      msg.textContent = "مفيش حساب تجريبي محفوظ على الجهاز ده. أنشئ حسابًا أولًا.";
    } else {
      msg.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
    }
  });

  const user = JSON.parse(localStorage.getItem("statMasterUser") || "null");
  const nameTarget = document.getElementById("studentName");
  if (nameTarget && user?.name) nameTarget.textContent = user.name;
  document.querySelectorAll("[data-logout]").forEach(btn => btn.addEventListener("click", e => {
    e.preventDefault(); localStorage.removeItem("statMasterLoggedIn"); location.href = "account.html";
  }));
  document.querySelectorAll("[data-demo]").forEach(btn => btn.addEventListener("click", () => alert(btn.dataset.demo)));

  // صفحة تفاصيل الكورس
  const params = new URLSearchParams(location.search);
  const courseData = {
    "1": ["📊", "أساسيات الإحصاء", "الأول الثانوي: مدخل مبسط لفهم الإحصاء والمفاهيم الأساسية."],
    "2": ["📈", "الإحصاء المتقدم", "الثاني الثانوي: شرح موضوعات المنهج والتطبيق على المسائل."],
    "3": ["🎯", "مراجعة الإحصاء النهائية", "الثالث الثانوي: مراجعة وتدريبات استعدادًا للامتحان."]
  };
  const course = courseData[params.get("grade") || "1"];
  if (document.getElementById("courseTitle")) {
    document.getElementById("courseIcon").textContent = course[0];
    document.getElementById("courseTitle").textContent = course[1];
    document.getElementById("courseDesc").textContent = course[2];
  }

  // امتحانات تجريبية تفاعلية
  const banks = {
    "1": [
      ["ما المقصود بالإحصاء؟", ["جمع البيانات وتنظيمها وتحليلها", "رسم الأشكال فقط", "حفظ الأرقام"], 0],
      ["أي مما يلي يُعد بيانات؟", ["لون السماء", "درجات الطلاب", "كلاهما"], 2],
      ["ما فائدة تنظيم البيانات؟", ["تصعيب قراءتها", "تسهيل فهمها", "إخفاؤها"], 1],
      ["الجدول التكراري يساعد على:", ["تنظيم البيانات", "حذف البيانات", "تغيير النتائج"], 0],
      ["العينة هي:", ["كل المجتمع دائمًا", "جزء من المجتمع", "نتيجة الامتحان"], 1]
    ],
    "2": [
      ["المتوسط الحسابي يساوي:", ["مجموع القيم ÷ عددها", "أكبر قيمة فقط", "أصغر قيمة فقط"], 0],
      ["الوسيط هو:", ["القيمة الأكثر تكرارًا", "القيمة الوسطى بعد الترتيب", "مجموع القيم"], 1],
      ["المنوال هو:", ["الأكثر تكرارًا", "الأقل تكرارًا", "متوسط القيم"], 0],
      ["المدى يساوي:", ["الأكبر + الأصغر", "الأكبر − الأصغر", "عدد القيم"], 1],
      ["قبل إيجاد الوسيط نرتب القيم:", ["تصاعديًا أو تنازليًا", "عشوائيًا", "لا نحتاج ترتيبًا"], 0]
    ],
    "3": [
      ["إذا كانت القيم 2، 4، 6 فالمتوسط:", ["3", "4", "6"], 1],
      ["إذا كانت القيم مرتبة 1، 3، 5 فالوسيط:", ["1", "3", "5"], 1],
      ["من مقاييس النزعة المركزية:", ["المتوسط", "المدى فقط", "التباين فقط"], 0],
      ["المدى للقيم 3، 8، 10 يساوي:", ["7", "8", "13"], 0],
      ["المنوال للقيم 2، 2، 4، 5 هو:", ["2", "4", "5"], 0]
    ]
  };
  let activeQuestions = [], index = 0, score = 0, answered = false;
  const quiz = document.getElementById("quiz");
  document.querySelectorAll("[data-exam]").forEach(btn => btn.addEventListener("click", () => {
    activeQuestions = banks[btn.dataset.exam]; index = 0; score = 0;
    quiz.classList.remove("hidden"); quiz.scrollIntoView({behavior:"smooth"}); showQuestion();
  }));
  function showQuestion() {
    if (!quiz) return;
    answered = false;
    const q = activeQuestions[index];
    document.getElementById("quizTitle").textContent = "السؤال التدريبي";
    document.getElementById("questionCount").textContent = `السؤال ${index + 1} من ${activeQuestions.length}`;
    document.getElementById("questionArea").innerHTML = `<h3 class="question">${q[0]}</h3><div class="answers">${q[1].map((a,i)=>`<button class="answer" type="button" data-answer="${i}">${a}</button>`).join("")}</div>`;
    document.getElementById("quizResult").textContent = "";
    document.getElementById("nextQuestion").classList.remove("hidden");
    document.getElementById("restartQuiz").classList.add("hidden");
    document.querySelectorAll("[data-answer]").forEach(a => a.addEventListener("click", () => {
      if (answered) return; answered = true;
      const chosen = Number(a.dataset.answer);
      document.querySelectorAll("[data-answer]").forEach((option,i) => {
        option.disabled = true;
        if (i === q[2]) option.classList.add("correct");
        if (i === chosen && chosen !== q[2]) option.classList.add("wrong");
      });
      if (chosen === q[2]) score++;
    }));
  }
  document.getElementById("nextQuestion")?.addEventListener("click", () => {
    if (!answered) { alert("اختار إجابة الأول."); return; }
    index++;
    if (index < activeQuestions.length) showQuestion();
    else {
      document.getElementById("questionArea").innerHTML = `<div class="result-score">${score} / ${activeQuestions.length}</div><h3>انتهى الاختبار التجريبي</h3>`;
      document.getElementById("questionCount").textContent = "النتيجة";
      document.getElementById("nextQuestion").classList.add("hidden");
      document.getElementById("restartQuiz").classList.remove("hidden");
      document.getElementById("quizResult").textContent = score >= 4 ? "ممتاز! استمر في التدريب." : "راجع الدرس وحاول مرة تانية.";
    }
  });
  document.getElementById("restartQuiz")?.addEventListener("click", () => {
    index = 0; score = 0; showQuestion();
  });
});