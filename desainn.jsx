document.addEventListener("DOMContentLoaded", () => {
  // 1. KONFIGURASI NOMOR WHATSAPP ADMIN (Ganti dengan nomor Anda)
  const ADMIN_WHATSAPP = "6281234567890";

  // 2. TOGGLE MENU MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // 3. KALKULATOR ESTIMASI BUDGET & ROAS
  const budgetRange = document.getElementById("budgetRange");
  const aovRange = document.getElementById("aovRange");
  const industrySelect = document.getElementById("industrySelect");

  const budgetDisplay = document.getElementById("budgetDisplay");
  const aovDisplay = document.getElementById("aovDisplay");
  const estClicks = document.getElementById("estClicks");
  const estConversions = document.getElementById("estConversions");
  const estRevenue = document.getElementById("estRevenue");
  const estRoas = document.getElementById("estRoas");

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const hitungEstimasi = () => {
    const budget = Number(budgetRange.value);
    const aov = Number(aovRange.value);
    const selectedOption = industrySelect.options[industrySelect.selectedIndex];

    const cpc = Number(selectedOption.getAttribute("data-cpc")) || 4500;
    const conversionRate = Number(selectedOption.getAttribute("data-cr")) || 0.06;

    const clicks = Math.round(budget / cpc);
    const conversions = Math.max(1, Math.round(clicks * conversionRate));
    const revenue = conversions * aov;
    const roas = budget > 0 ? (revenue / budget).toFixed(1) : "0.0";

    budgetDisplay.textContent = formatRupiah(budget);
    aovDisplay.textContent = formatRupiah(aov);
    estClicks.textContent = clicks.toLocaleString("id-ID");
    estConversions.textContent = conversions.toLocaleString("id-ID");
    estRevenue.textContent = formatRupiah(revenue);
    estRoas.textContent = `${roas}x`;
  };

  if (budgetRange && aovRange && industrySelect) {
    budgetRange.addEventListener("input", hitungEstimasi);
    aovRange.addEventListener("input", hitungEstimasi);
    industrySelect.addEventListener("change", hitungEstimasi);
    hitungEstimasi(); // Jalankan saat halaman pertama kali dibuka
  }

  // 4. PILIH PAKET HARGA OTOMATIS KE FORM PEMESANAN
  const planButtons = document.querySelectorAll(".select-plan-btn");
  const selectedPlanInput = document.getElementById("selectedPlan");
  const orderSection = document.getElementById("pesan");

  planButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenPlan = btn.getAttribute("data-plan");
      if (selectedPlanInput && chosenPlan) {
        selectedPlanInput.value = chosenPlan;
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 5. FAQ ACCORDION INTERAKTIF
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // Tutup semua item lain agar tampilan tetap rapi
      accordionItems.forEach((el) => el.classList.remove("active"));

      if (!isOpen) {
        item.classList.add("active");
      }
    });
  });

  // 6. SUBMIT FORM KE WHATSAPP
  const orderForm = document.getElementById("orderForm");

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nama = document.getElementById("clientName").value.trim();
      const bisnis = document.getElementById("businessName").value.trim();
      const paket = document.getElementById("selectedPlan").value;
      const budget = document.getElementById("monthlyBudget").value.trim() || "Belum ditentukan";
      const catatan = document.getElementById("notes").value.trim() || "-";

      const pesan = [
        "Halo tim *AdsPro Digital*, saya tertarik menggunakan jasa pasang iklan Google Ads.",
        "",
        `*Nama:* ${nama}`,
        `*Bisnis / Website:* ${bisnis}`,
        `*Pilihan Paket:* ${paket}`,
        `*Estimasi Budget Iklan:* ${budget}`,
        `*Catatan / Target:* ${catatan}`,
        "",
        "Mohon info langkah selanjutnya untuk konsultasi dan setup kampanye. Terima kasih!",
      ].join("\n");

      const whatsappUrl = `https://wa.me/${087765394940}?text=${encodeURIComponent(pesan)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});