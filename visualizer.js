document.addEventListener("DOMContentLoaded", () => {
  const roomStage = document.getElementById("roomStage");
  const windowFrame = document.getElementById("windowFrame");
  const panes = document.querySelectorAll(".window-pane");
  const handles = document.querySelectorAll(".window-handle");
  const stageCaption = document.getElementById("stageCaption");
  const quoteLink = document.getElementById("quoteWithConfig");

  const state = {
    wall: { value: "#f1f5f9", label: "Soft Ivory" },
    frame: { value: "#ffffff", label: "Classic White" },
    glass: { value: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)", label: "Clear" },
    handle: { value: "#94a3b8", label: "Silver" }
  };

  function renderStage() {
    roomStage.style.backgroundColor = state.wall.value;
    windowFrame.style.borderColor = state.frame.value;
    windowFrame.style.backgroundColor = state.frame.value;

    panes.forEach((pane) => {
      pane.style.background = state.glass.value;
    });

    handles.forEach((handle) => {
      handle.style.backgroundColor = state.handle.value;
    });

    const summary = `Wall: ${state.wall.label} • Frame: ${state.frame.label} • Glass: ${state.glass.label} • Hardware: ${state.handle.label}`;
    stageCaption.textContent = summary;
    quoteLink.href = `quote.html?config=${encodeURIComponent(summary)}`;
  }

  document.querySelectorAll(".swatch-row").forEach((row) => {
    const group = row.getAttribute("data-group");
    const buttons = row.querySelectorAll(".swatch-btn");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        state[group] = {
          value: button.getAttribute("data-value"),
          label: button.getAttribute("data-label")
        };

        renderStage();
      });
    });
  });

  renderStage();
});
