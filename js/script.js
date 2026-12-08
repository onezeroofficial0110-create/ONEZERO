(() => {
  const $ = (selector) => document.querySelector(selector);
  const menuToggle = $("#menuToggle");
  const navigation = $("#navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const opened = navigation.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(opened));
      menuToggle.setAttribute("aria-label", opened ? "Fechar navegação" : "Abrir navegação");
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir navegação");
    }));
  }

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Avaliação local: não finge ser uma média pública nem envia dados pessoais.
  const ratingButtons = [...document.querySelectorAll("[data-rating]")];
  const ratingMessage = $("#ratingMessage");
  const storageKey = "onezero-racinglegacy-rating-v1";
  const paintRating = (rating) => ratingButtons.forEach((button) => {
    const active = Number(button.dataset.rating) <= rating;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(Number(button.dataset.rating) === rating));
  });
  let savedRating = 0;
  try { savedRating = Number(localStorage.getItem(storageKey) || 0); } catch (_) {}
  if (savedRating >= 1 && savedRating <= 5) {
    paintRating(savedRating);
    if (ratingMessage) ratingMessage.textContent = `Sua nota neste navegador: ${savedRating} de 5 estrelas.`;
  }
  ratingButtons.forEach((button) => button.addEventListener("click", () => {
    const rating = Number(button.dataset.rating);
    try { localStorage.setItem(storageKey, String(rating)); } catch (_) {}
    paintRating(rating);
    if (ratingMessage) ratingMessage.textContent = `Obrigado! Sua nota (${rating}/5) foi salva somente neste navegador.`;
  }));

  // Contagem real dos downloads do APK publicado como ativo de GitHub Release.
  // GitHub fornece downloads totais do arquivo, não pessoas únicas.
  const config = window.ONEZERO_CONFIG || {};
  const countEl = $("#downloadCount");
  const downloadButton = $("#downloadButton");
  const downloadButtonText = $("#downloadButtonText");
  if (config.githubRepo) {
    fetch(`https://api.github.com/repos/${config.githubRepo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" }
    }).then((response) => {
      if (!response.ok) throw new Error("Ainda não existe uma release pública");
      return response.json();
    }).then((release) => {
      const asset = (release.assets || []).find((item) => item.name.toLowerCase() === String(config.releaseAssetName || "racinglegacy.apk").toLowerCase());
      if (!asset) throw new Error("APK ainda não foi anexado à release");
      if (countEl) countEl.textContent = Number(asset.download_count || 0).toLocaleString("pt-BR");
      if (downloadButton && asset.browser_download_url) {
        downloadButton.href = asset.browser_download_url;
        downloadButton.removeAttribute("aria-disabled");
        downloadButton.classList.remove("is-pending");
        downloadButton.removeAttribute("target");
        downloadButton.removeAttribute("rel");
      }
      if (downloadButtonText) downloadButtonText.innerHTML = "BAIXAR PARA ANDROID<small>DOWNLOAD OFICIAL DO APK</small>";
      const version = document.querySelector(".version-pill");
      if (version && release.tag_name) version.textContent = release.tag_name.toUpperCase();
    }).catch(() => {
      if (countEl) countEl.textContent = "—";
      const statLabel = countEl?.nextElementSibling;
      if (statLabel) statLabel.textContent = "CONTAGEM APÓS PUBLICAR O APK";
      if (downloadButton) {
        downloadButton.href = `https://github.com/${config.githubRepo}/releases`;
        downloadButton.classList.add("is-pending");
        downloadButton.setAttribute("aria-disabled", "true");
      }
      if (downloadButtonText) downloadButtonText.innerHTML = "DOWNLOAD EM PREPARAÇÃO<small>O APK SERÁ DISPONIBILIZADO EM RELEASES</small>";
    });
  }

  // Tamanho do APK exibido a partir do arquivo local conhecido (aprox. 63 MB).
  const sizeEl = $("#apkSize");
  if (sizeEl) sizeEl.textContent = "63 MB";
})();
