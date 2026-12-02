# JJ Studio
Web app (statis) pembuat video JJ viral dari foto + lagu, sinkron beat. Semua proses di browser.

## Deploy ke GitHub Pages
1. Push semua file ini ke repo (branch main).
2. Repo > Settings > Pages > Source: Deploy from branch > main / root.
3. Buka https://USERNAME.github.io/NAMA-REPO/ (pakai Chrome).

## Struktur
- index.html : shell
- css/style.css : tampilan
- js/presets.js : 61 gaya JJ (11 dasar + 5 keluarga x 10 variasi), kategori, transisi, ide konten
- js/engine.js : deteksi beat + drop, efek (zoom, shake, RGB split, blur, glow, velocity ramp), transisi, intensitas, rekam video
- js/app.js : halaman, penyimpanan proyek (IndexedDB), jembatan CapCut
