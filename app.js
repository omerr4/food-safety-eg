let allTopics = [];

// تحميل المواضيع من topics.json
async function loadTopics() {
  try {
    const res = await fetch('topics.json');
    allTopics = await res.json();
    renderTopics(allTopics);
  } catch (err) {
    console.error('تعذر تحميل المواضيع:', err);
  }
}

function renderTopics(topics) {
  const grid = document.getElementById('topicsGrid');
  if (topics.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-slate-500 py-8">لا توجد مواضيع مطابقة لبحثك.</p>`;
    return;
  }

  grid.innerHTML = topics.map(t => `
    <article class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition">
      <img src="${t.infographic}" alt="${t.title}" class="w-full h-44 object-cover bg-slate-100" />
      <div class="p-5 flex flex-col flex-1">
        <div class="flex items-center justify-between text-xs mb-2">
          <span class="bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-full">${t.category}</span>
          <span class="text-slate-400">${t.readTime}</span>
        </div>
        <h3 class="text-lg font-extrabold text-slate-800 mb-2 leading-snug">${t.title}</h3>
        <p class="text-slate-600 text-sm mb-4 flex-1">${t.summary}</p>
        <div class="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-teal-700">
          <span>${t.type}</span>
          <span>قراءة التفاصيل ←</span>
        </div>
      </div>
    </article>
  `).join('');
}

function filterTopics() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('categoryFilter').value;

  const filtered = allTopics.filter(t => {
    const matchesCat = cat === 'all' || t.category === cat;
    const matchesQuery = t.title.toLowerCase().includes(query) || t.summary.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  renderTopics(filtered);
}

document.getElementById('searchInput').addEventListener('input', filterTopics);
document.getElementById('categoryFilter').addEventListener('change', filterTopics);

// منطق حاسبة البطاقة الغذائية (معايير إشارات المرور لكل 100 جم أطعمة صلبة)
function rateValue(val, low, high) {
  if (val <= low) return { label: 'منخفض (ممتاز)', cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
  if (val <= high) return { label: 'متوسط (باِعتدال)', cls: 'bg-amber-100 text-amber-800 border-amber-300' };
  return { label: 'مرتفع (انتبه)', cls: 'bg-rose-100 text-rose-800 border-rose-300' };
}

document.getElementById('calcBtn').addEventListener('click', () => {
  const sugar = parseFloat(document.getElementById('sugarInput').value) || 0;
  const fat = parseFloat(document.getElementById('fatInput').value) || 0;
  const salt = parseFloat(document.getElementById('saltInput').value) || 0;

  const sRate = rateValue(sugar, 5, 22.5);
  const fRate = rateValue(fat, 1.5, 5);
  const saltRate = rateValue(salt, 0.3, 1.5);

  const resBox = document.getElementById('calcResult');
  resBox.classList.remove('hidden');
  resBox.innerHTML = `
    <div class="p-4 rounded-xl border ${sRate.cls}">
      <div class="text-xs font-bold mb-1">السكر (${sugar} جم)</div>
      <div class="text-sm font-extrabold">${sRate.label}</div>
    </div>
    <div class="p-4 rounded-xl border ${fRate.cls}">
      <div class="text-xs font-bold mb-1">الدهون المشبعة (${fat} جم)</div>
      <div class="text-sm font-extrabold">${fRate.label}</div>
    </div>
    <div class="p-4 rounded-xl border ${saltRate.cls}">
      <div class="text-xs font-bold mb-1">الملح (${salt} جم)</div>
      <div class="text-sm font-extrabold">${saltRate.label}</div>
    </div>
  `;
});

loadTopics();
