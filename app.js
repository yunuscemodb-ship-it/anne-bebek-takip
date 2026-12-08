const asilar = [
    { id: 1, ad: "Hepatit B (1. Doz) - Doğumda" },
    { id: 2, ad: "Hepatit B (2. Doz) - 1. Ay Sonu" },
    { id: 3, ad: "BCG (Verem) & DaBT-İPA-Hib & KPA - 2. Ay Sonu" },
    { id: 4, ad: "DaBT-İPA-Hib & KPA (2. Doz) - 4. Ay Sonu" },
    { id: 5, ad: "Hepatit B & DaBT-İPA-Hib & KPA & OPA - 6. Ay Sonu" },
    { id: 6, ad: "KKK & Suçiçeği & KPA (Pekiştirme) - 12. Ay Sonu" }
];

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    event.target.classList.add('active');
}

function kayitEkle(kategori) {
    const tur = document.getElementById(`${kategori}-tur`).value;
    const not = document.getElementById(`${kategori}-not`).value;
    const zaman = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    const tarih = new Date().toLocaleDateString('tr-TR');

    const kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    kayitlar.unshift({ id: Date.now(), tur, not, tarih: `${tarih} ${zaman}` });
    localStorage.setItem(kategori, JSON.stringify(kayitlar));

    document.getElementById(`${kategori}-not`).value = '';
    listeyiGuncelle(kategori);
}

function kayitSil(kategori, id) {
    let kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    kayitlar = kayitlar.filter(k => k.id !== id);
    localStorage.setItem(kategori, JSON.stringify(kayitlar));
    listeyiGuncelle(kategori);
}

function listeyiGuncelle(kategori) {
    const liste = document.getElementById(`${kategori}-liste`);
    const kayitlar = JSON.parse(localStorage.getItem(kategori)) || [];
    liste.innerHTML = kayitlar.map(k => `
        <li>
            <div>
                <strong>${k.tur}</strong> <small>(${k.tarih})</small><br>
                <span>${k.not || '-'}</span>
            </div>
            <button style="width:auto; background:#e74c3c; padding:5px 10px;" onclick="kayitSil('${kategori}', ${k.id})">Sil</button>
        </li>
    `).join('');
}

function asilariYukle() {
    const asiDurum = JSON.parse(localStorage.getItem('asiDurum')) || {};
    const liste = document.getElementById('asi-liste');
    liste.innerHTML = asilar.map(a => `
        <li class="asi-item">
            <label>
                <input type="checkbox" ${asiDurum[a.id] ? 'checked' : ''} onchange="asiIsaretle(${a.id}, this.checked)">
                ${a.ad}
            </label>
        </li>
    `).join('');
}

function asiIsaretle(id, durum) {
    const asiDurum = JSON.parse(localStorage.getItem('asiDurum')) || {};
    asiDurum[id] = durum;
    localStorage.setItem('asiDurum', JSON.stringify(asiDurum));
}

// Sayfa yüklendiğinde verileri getir
listeyiGuncelle('bebek');
listeyiGuncelle('anne');
asilariYukle();
