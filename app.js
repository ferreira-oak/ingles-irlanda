// SUBSTITUA PELAS SUAS CHAVES DO SUPABASE
const SUPABASE_URL = 'https://shmkbwogtavtcfxqfxnf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ScPOfhKblZ2JAtnRrvOudg_GLTq5jdj';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let currentUser = null;
let userProgress = {};

// Verifica sessão ao abrir a página
supabaseClient.auth.onAuthStateChange((event, session) => {
  if (session) {
    currentUser = session.user;
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('app-section').classList.remove('hidden');
    document.getElementById('user-email').innerText = currentUser.email;
    loadProgress();
  } else {
    currentUser = null;
    document.getElementById('auth-section').classList.remove('hidden');
    document.getElementById('app-section').classList.add('hidden');
  }
});

async function signIn() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) document.getElementById('auth-msg').innerText = error.message;
}

async function signUp() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const { error } = await supabaseClient.auth.signUp({ email, password });
  if (error) document.getElementById('auth-msg').innerText = error.message;
  else document.getElementById('auth-msg').innerText = 'Conta criada! Clique em Entrar.';
}

async function signOut() {
  await supabaseClient.auth.signOut();
}

async function loadProgress() {
  const { data, error } = await supabaseClient
    .from('user_progress')
    .select('item_key, status, text_answer, numeric_value');
  
  if (data) {
    userProgress = {};
    data.forEach(row => {
      userProgress[row.item_key] = row;
    });
  }
  renderWeek();
}

async function toggleCheck(itemKey, isChecked) {
  userProgress[itemKey] = { ...userProgress[itemKey], status: isChecked };
  await supabaseClient.from('user_progress').upsert({
    user_id: currentUser.id,
    item_key: itemKey,
    status: isChecked,
    updated_at: new Date()
  }, { onConflict: 'user_id, item_key' });
}

function renderWeek() {
  const weekNum = document.getElementById('week-select').value;
  const weekData = COURSE_DATA.weeks[weekNum];;
  const container = document.getElementById('content-area');
  
  if (!weekData) {
    container.innerHTML = '<div class="card"><p>Conteúdo desta semana em estruturação.</p></div>';
    return;
  }

  let html = `<div class="card"><h3>${weekData.title}</h3><p><strong>Objetivo:</strong> ${weekData.goal}</p></div>`;
  
  weekData.days.forEach((day, dIdx) => {
    const dayNum = dIdx + 1;
    const tasks = ['Ouvi', 'Repeti', 'Criei frases próprias', 'Fiz a simulação', 'Gravei o dever'];
    
    html += `
      <div class="card">
        <h4>Dia ${dayNum} — ${day.title}</h4>
        <p><strong>Situação:</strong> ${day.situation}</p>
        <p><strong>Molde:</strong> <code>${day.pattern}</code></p>
        <p><em>"${day.phrase}"</em></p>
        <div class="checklist">
          <strong>Checklist de conclusão:</strong>
          ${tasks.map((task, tIdx) => {
            const key = `w${weekNum}_d${dayNum}_t${tIdx}`;
            const checked = userProgress[key]?.status ? 'checked' : '';
            return `<label><input type="checkbox" ${checked} onchange="toggleCheck('${key}', this.checked)"> ${task}</label>`;
          }).join('')}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}