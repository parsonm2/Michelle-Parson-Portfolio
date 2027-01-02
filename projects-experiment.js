(() => {
  const projectDetails = {
    thirdspace: {
      title: "ThirdSpace",
      description: "A social connection service built on community, trust and empathy. Winner of Best Prototype at the MSU 2026 Designathon.",
      href: "thirdspace.html"
    },
    jeep: {
      title: "Jeep × CarPlay Concept",
      description: "Redesigning Apple CarPlay setup to be more obvious in a 2019 Jeep Compass.",
      href: "jeep.html"
    },
    wespeak: {
      title: "We Speak!",
      description: "A language-learning game designed to make classroom fun more accessible.",
      href: "wespeak.html"
    },
    bestdressed: {
      title: "Best Dressed",
      description: "A create-your-own-adventure dress-up game built with Python and Pygame.",
      href: "bestdressed.html"
    }
  };

  const dialog = document.querySelector(".project-dialog");
  const closeButton = document.querySelector(".dialog-close");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogDescription = document.querySelector("#dialog-description");
  const expandLink = document.querySelector("[data-dialog-expand]");
  const pageLink = document.querySelector("[data-dialog-page]");

  if (!dialog || !closeButton || !dialogTitle || !dialogDescription || !expandLink || !pageLink) return;

  document.querySelectorAll(".project-image-link[data-project]").forEach((coverLink) => {
    coverLink.addEventListener("click", (event) => {
      if (typeof dialog.showModal !== "function") return;

      const project = projectDetails[coverLink.dataset.project];
      if (!project) return;

      event.preventDefault();
      dialogTitle.textContent = project.title;
      dialogDescription.textContent = project.description;
      expandLink.href = project.href;
      pageLink.href = project.href;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
