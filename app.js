const asilar = [
    { id: 1, ad: "Hepatit B (1. Doz) — Doğumda" },
    { id: 2, ad: "Hepatit B (2. Doz) — 1. Ay Sonu" },
    { id: 3, ad: "BCG (Verem) & DaBT-İPA-Hib & KPA — 2. Ay Sonu" },
    { id: 4, ad: "DaBT-İPA-Hib & KPA (2. Doz) — 4. Ay Sonu" },
    { id: 5, ad: "Hepatit B & DaBT-İPA-Hib & KPA & OPA — 6. Ay Sonu" },
    { id: 6, ad: "KKK & Suçiçeği & KPA (Pekiştirme) — 12. Ay Sonu" }
];

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
}

function selectChip(kategori, deger, btn) {
    document.querySelectorAll(`#${kategori}-chips .chip`).forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`${kategori}-tur`).value = deger;
}

function kayitEkle(kategori) {
    const tur = document.getElementById(`${kategori}-tur`).value;
    const not = document.getElementById(`${kategori}-not`).value.trim();
    const simdi = new Date();
    const saat = simdi.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const gun = simdi.toLocaleDateString('tr-TR');

    const kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    kayitlar.unshift({
        id: Date.now(),
        tur,
        not,
        gun,
        saat
    });

    localStorage.setItem(kategori, JSON.stringify(kayitlar));
    document.getElementById(`${kategori}-not`).value = '';
    ekraniGuncelle();
}

function kayitSil(kategori, id) {
    let kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    kayitlar = kayitlar.filter(k => k.id !== id);
    localStorage.setItem(kategori, JSON.stringify(kayitlar));
    ekraniGuncelle();
}

function listeyiGuncelle(kategori) {
    const liste = document.getElementById(`${kategori}-liste`);
    const kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    document.getElementById(`${kategori}-toplam`).textContent = `${kayitlar.length} kayıt`;

    if (kayitlar.length === 0) {
        liste.innerHTML = `<div class="empty-state">Henüz kayıt eklenmedi.</div>`;
        return;
    }

    liste.innerHTML = kayitlar.map(k => `
        <li>
            <div>
                <div>
                    <span class="entry-title">${k.tur}</span>
                    <span class="entry-time">${k.gun} • ${k.saat}</span>
                </div>
                ${k.not ? `<div class="entry-note">${k.not}</div>` : ''}
            </div>
            <button class="delete-btn" title="Sil" onclick="kayitSil('${kategori}', ${k.id})">✕</button>
        </li>
    `).join('');
}

function istatistikleriGuncelle() {
    const bugun = new Date().toLocaleDateString('tr-TR');
    const bebekKayitlar = (JSON.parse(localStorage.getItem('bebek')) || []).filter(k => k.gun === bugun);
    const anneKayitlar = (JSON.parse(localStorage.getItem('anne')) || []).filter(k => k.gun === bugun);

    document.getElementById('stat-beslenme').textContent = bebekKayitlar.filter(k => k.tur.includes('Beslenme')).length;
    document.getElementById('stat-uyku').textContent = bebekKayitlar.filter(k => k.tur.includes('Uyku')).length;
    document.getElementById('stat-bez').textContent = bebekKayitlar.filter(k => k.tur.includes('Bez')).length;

    const suSayisi = anneKayitlar.filter(k => k.tur.includes('Su')).length;
    document.getElementById('stat-su').textContent = `${suSayisi} / 12`;
    document.getElementById('stat-vitamin').textContent = anneKayitlar.filter(k => k.tur.includes('Vitamin')).length;
}

function asilariYukle() {
    const asiDurum = JSON.parse(localStorage.getItem('asiDurum')) || {};
    const liste = document.getElementById('asi-liste');
    let tamamlanan = 0;

    liste.innerHTML = asilar.map(a => {
        const isDone = !!asiDurum[a.id];
        if (isDone) tamamlanan++;
        return `
            <li class="vaccine-item ${isDone ? 'done' : ''}">
                <label>
                    <input type="checkbox" ${isDone ? 'checked' : ''} onchange="asiIsaretle(${a.id}, this.checked)">
                    <span>${a.ad}</span>
                </label>
            </li>
        `;
    }).join('');

    document.getElementById('asi-ilerleme').textContent = `${tamamlanan} / ${asilar.length}`;
    document.getElementById('asi-progress').style.width = `${(tamamlanan / asilar.length) * 100}%`;
}

function asiIsaretle(id, durum) {
    const asiDurum = JSON.parse(localStorage.getItem('asiDurum')) || {};
    asiDurum[id] = durum;
    localStorage.setItem('asiDurum', JSON.stringify(asiDurum));
    asilariYukle();
}

function ekraniGuncelle() {
    listeyiGuncelle('bebek');
    listeyiGuncelle('anne');
    istatistikleriGuncelle();
}

ekraniGuncelle();
asilariYukle();
