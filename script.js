{
  const root = document.documentElement;
  const tombol = [...document.querySelectorAll('[data-set]')];
  const bagian = [...document.querySelectorAll('main > section')];
  const warna = { muda: '#ffc62e', elegan: '#f1eddc' };
  const pelan = matchMedia('(prefers-reduced-motion: reduce)');

  let tujuan = root.dataset.mode;

  function tandai() {
    const m = root.dataset.mode;
    document.querySelectorAll('.mode [data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m));
    document.querySelector('meta[name=theme-color]').content = warna[m];
  }

  // Tinggi tiap bagian berbeda di kedua mode, jadi posisi gulir dijaga per bagian.
  function ganti(m, ke) {
    const batas = document.querySelector('.bar').offsetHeight;
    const kini = bagian.findLast(s => s.getBoundingClientRect().top <= batas + 2) || bagian[0];
    const k = kini.getBoundingClientRect();
    const porsi = Math.max(0, Math.min(1, (batas - k.top) / k.height));
    const terapkan = () => {
      root.dataset.mode = m;
      tandai();
      const t = ke ? document.getElementById(ke) : kini;
      const r = t.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top - document.querySelector('.bar').offsetHeight + (ke ? 0 : porsi * r.height), behavior: 'instant' });
    };
    const sama = tujuan === m;
    if (sama && !ke) return;
    tujuan = m;
    if (!sama && document.startViewTransition && !pelan.matches) {
      // Kalau tombol ditekan cepat berkali-kali, transisi lama memang dibatalkan.
      document.startViewTransition(terapkan).ready.catch(() => {});
    } else terapkan();
    try { localStorage.setItem('norman-mode', m) } catch {}
    history.replaceState(null, '', '#' + m);
    document.getElementById('kabar').textContent = 'Tampilan ' + (m === 'muda' ? 'Muda' : 'Elegan');
  }

  tombol.forEach(b => b.addEventListener('click', () => ganti(b.dataset.set, b.dataset.go)));
  addEventListener('hashchange', () => { const m = location.hash.slice(1); if (m === 'muda' || m === 'elegan') ganti(m) });

  // Tautan bagian tidak menulis hash, karena hash dipakai untuk mode.
  document.querySelectorAll('.bar nav a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.hash).scrollIntoView();
  }));

  const geser = document.getElementById('geser');
  geser.addEventListener('input', () => geser.parentElement.style.setProperty('--x', geser.value + '%'));
  // Usapan vertikal di atas gambar hanya menggulir halaman, tidak menggeser garis.
  let awal = geser.value;
  geser.addEventListener('pointerdown', () => { awal = geser.value });
  geser.addEventListener('pointercancel', () => { geser.value = awal; geser.dispatchEvent(new Event('input')) });
  tandai();
}
