document.addEventListener('DOMContentLoaded', () => {
    // KİNETİK ENERJİ DEĞİŞKENLERİ
    const btnKin = document.getElementById('btn-kinetik');
    const kinPanel = document.getElementById('kinetik-icerik');
    const kmSlider = document.getElementById('km-slider');
    const kvSlider = document.getElementById('kv-slider');
    const kmText = document.getElementById('km-val');
    const kvText = document.getElementById('kv-val');
    const kinEnergyDisplay = document.getElementById('total-kinetik');
    const kBall = document.getElementById('k-ball');
    
    // NOTLAR BÖLÜMÜ DEĞİŞKENLERİ
    const btnNotlar = document.getElementById('btn-notlar');
    const notlarPanel = document.getElementById('notlar-icerik');

    // Notlar Panelini Açma/Kapama
    btnNotlar.addEventListener('click', () => {
        notlarPanel.classList.toggle('hidden');
        if (!notlarPanel.classList.contains('hidden')) {
            notlarPanel.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Kinetik Paneli Açma
    btnKin.addEventListener('click', () => {
        kinPanel.classList.toggle('hidden');
        if (!kinPanel.classList.contains('hidden')) {
            kinPanel.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Kinetik Hesaplama ve Animasyon
    function updateKinetik() {
        const m = parseFloat(kmSlider.value);
        const v = parseFloat(kvSlider.value);

        kmText.innerText = m;
        kvText.innerText = v;

        // Ek = 1/2 * m * v^2
        const energy = 0.5 * m * (v * v);
        kinEnergyDisplay.innerText = energy.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

        // TOPU HAREKET ETTİRME (Hıza göre sağa sola gitsin)
        // Sol taraftan uzaklık hıza göre değişsin
        const position = (v * 1.8); 
        kBall.style.left = position + "%";
        
        // Hız arttıkça topun etrafında bir parlama/hız efekti olsun
        kBall.style.boxShadow = `0 0 ${v}px rgba(34, 197, 94, 0.8)`;
        
        // Kütle artınca top büyüsün
        const size = 30 + (m * 0.5);
        kBall.style.width = size + "px";
        kBall.style.height = size + "px";
    }

    kmSlider.addEventListener('input', updateKinetik);
    kvSlider.addEventListener('input', updateKinetik);
    
    // İlk hesaplama
    updateKinetik();
    // Değişkenleri Tanımlama
    const btnPot = document.getElementById('btn-potansiyel');
    const panel = document.getElementById('potansiyel-icerik');
    const mSlider = document.getElementById('m-slider');
    const hSlider = document.getElementById('h-slider');
    const mText = document.getElementById('m-val');
    const hText = document.getElementById('h-val');
    const energyDisplay = document.getElementById('total-energy');
    const ball = document.getElementById('ball');

    const g = 9.81;

    // 1. Laboratuvar Paneli Açma/Kapama
    btnPot.addEventListener('click', () => {
        panel.classList.toggle('hidden');
        if (!panel.classList.contains('hidden')) {
            panel.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // 2. Enerji Hesaplama ve Görselleştirme Fonksiyonu
    function updateSimulation() {
        const m = parseFloat(mSlider.value);
        const h = parseFloat(hSlider.value);

        // Değerleri metin olarak yaz
        mText.innerText = m;
        hText.innerText = h;

        // E = m * g * h
        const energy = m * g * h;
        energyDisplay.innerText = energy.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

        // TOPU HAREKET ETTİR (H yüksekliğine göre)
        // bottom: 10px (yer) + yükseklik değeri
        ball.style.bottom = (10 + (h * 1.5)) + "px";

        // TOPU BÜYÜT/KÜÇÜLT (M kütlesine göre)
        // Base size 40px + kütle etkisi
        const newSize = 40 + (m * 0.6);
        ball.style.width = newSize + "px";
        ball.style.height = newSize + "px";
        
        // Kütle çok ağırlaşınca rengi koyulaşsın (isteğe bağlı estetik)
        const brightness = 100 - (m / 2);
        ball.style.filter = `brightness(${brightness}%)`;
    }

    // 3. Dinamik Takip (Slider oynatıldığında çalıştır)
    mSlider.addEventListener('input', updateSimulation);
    hSlider.addEventListener('input', updateSimulation);

    // İlk açılışta hesaplamayı yap
    updateSimulation();
});