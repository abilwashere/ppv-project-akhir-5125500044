
// demo-kit.js — Kit persiapan Demo Akhir RuangPENS
// Aktif hanya jika URL menggunakan ?demo=1

(function () {
  const aktif =
    new URLSearchParams(location.search).get("demo") === "1";

  const atur = Object.assign(
    {
      kunciStorage: [],
      isiContoh: null
    },
    window.DEMO_KIT || {}
  );

  // Menampilkan pesan jika terjadi error JavaScript
  function spanduk(pesan) {
    if (!document.body) {
      document.addEventListener(
        "DOMContentLoaded",
        () => spanduk(pesan)
      );
      return;
    }

    let panelError = document.getElementById("demo-kit-error");

    if (!panelError) {
      panelError = document.createElement("div");
      panelError.id = "demo-kit-error";
      panelError.setAttribute("role", "alert");

      panelError.style.cssText =
        "position:fixed;left:12px;right:12px;bottom:12px;" +
        "z-index:99999;padding:10px 14px;border-radius:8px;" +
        "background:#b42318;color:#fff;font:14px system-ui;" +
        "display:flex;gap:10px;align-items:center;" +
        "justify-content:space-between";

      const teks = document.createElement("span");
      const tombol = document.createElement("button");

      tombol.textContent = "Muat ulang";
      tombol.style.cssText =
        "border:0;border-radius:6px;padding:6px 10px;cursor:pointer";

      tombol.addEventListener("click", () => location.reload());

      panelError.append(teks, tombol);
      document.body.append(panelError);
    }

    panelError.firstChild.textContent =
      "Terjadi kesalahan: " + pesan;
  }

  window.addEventListener("error", (e) => {
    spanduk(e.message || "Kesalahan tidak dikenal");
  });

  window.addEventListener("unhandledrejection", (e) => {
    spanduk(
      String(e.reason?.message || e.reason || "Kesalahan tidak dikenal")
    );
  });

  if (!aktif) return;

  // Membuat panel demo
  function buatPanel() {
    const panel = document.createElement("div");
    panel.id = "demo-kit-panel";

    panel.style.cssText =
      "position:fixed;top:12px;right:12px;z-index:99998;" +
      "background:#1f3b63;color:#fff;padding:8px 10px;" +
      "border-radius:8px;font:13px system-ui;" +
      "display:flex;gap:8px;align-items:center;flex-wrap:wrap";

    const waktu = document.createElement("strong");
    waktu.textContent = "00:00";

    function buatTombol(label, aksi) {
      const tombol = document.createElement("button");
      tombol.textContent = label;
      tombol.style.cssText =
        "border:0;border-radius:6px;padding:4px 8px;cursor:pointer";
      tombol.addEventListener("click", aksi);
      return tombol;
    }

    // Menghapus data demo dan memuat ulang aplikasi
    function reset() {
      atur.kunciStorage.forEach((kunci) => {
        try {
          localStorage.removeItem(kunci);
        } catch (error) {
          console.warn("Gagal menghapus data:", error);
        }
      });

      location.reload();
    }

    // Mengisi data contoh dan memuat ulang aplikasi
    function isi() {
      if (typeof atur.isiContoh !== "function") {
        spanduk("DEMO_KIT.isiContoh belum diatur");
        return;
      }

      try {
        atur.isiContoh();
        location.reload();
      } catch (error) {
        spanduk(error.message);
      }
    }

    panel.append(
      document.createTextNode("Demo"),
      waktu,
      buatTombol("Isi contoh", isi),
      buatTombol("Reset", reset)
    );

    document.body.append(panel);

    // Timer demo: peringatan menit ke-5 dan ke-7
    const mulai = Date.now();

    setInterval(() => {
      const detik = Math.floor((Date.now() - mulai) / 1000);
      const menit = Math.floor(detik / 60);

      waktu.textContent =
        String(menit).padStart(2, "0") +
        ":" +
        String(detik % 60).padStart(2, "0");

      panel.style.background =
        detik >= 420
          ? "#b42318"
          : detik >= 300
            ? "#b26a00"
            : "#1f3b63";
    }, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buatPanel);
  } else {
    buatPanel();
  }
})();
