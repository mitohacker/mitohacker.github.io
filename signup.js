// Sends .signup forms to Kit without leaving the page. Without JavaScript the form posts to Kit normally.
document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    const status = form.querySelector("[role=status]");
    button.disabled = true;
    status.textContent = "Sending...";
    try {
      const reply = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await reply.json();
      if (data.status === "success") {
        form.querySelector(".row").remove();
        status.textContent = "Almost done. Check your inbox and click the link to confirm.";
        return;
      }
      if (data.status === "quarantined" && data.url) { location.href = data.url; return; } // Kit wants a robot check
      status.textContent = (data.errors && data.errors.messages || []).join(" ") || "That did not work. Check the address and try again.";
    } catch (error) {
      status.textContent = "Could not reach the mailing list. Try again, or write to kevin@daoofplay.com.";
    }
    button.disabled = false;
  });
});
