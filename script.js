document.addEventListener("DOMContentLoaded", () => {
  // ORDER MODAL
  const form = document.getElementById("brewForm");
  const modal = document.getElementById("orderModal");
  const orderIdDisplay = document.getElementById("orderIdDisplay");
  const closeModal = document.getElementById("closeModal");

  if (form && modal && orderIdDisplay && closeModal) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const orderId = "BB" + Math.floor(100000 + Math.random() * 900000);
      orderIdDisplay.textContent = orderId;
      modal.style.display = "flex";
    });

    closeModal.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  // OUR STORY MODAL (works for both buttons)
  const storyModal = document.getElementById("storyModal");
  const openStoryNav = document.getElementById("openStoryModal");
  const openStoryBtn = document.getElementById("openStoryFromButton");
  const closeStoryModal = document.getElementById("closeStoryModal");

  if (openStoryNav) {
    openStoryNav.addEventListener("click", (e) => {
      e.preventDefault();
      storyModal.style.display = "flex";
    });
  }

  if (openStoryBtn) {
    openStoryBtn.addEventListener("click", (e) => {
      e.preventDefault();
      storyModal.style.display = "flex";
    });
  }

  if (closeStoryModal) {
    closeStoryModal.addEventListener("click", () => {
      storyModal.style.display = "none";
    });
  }
});
