(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("form-submit");
  const isPt = document.documentElement.lang && document.documentElement.lang.toLowerCase().startsWith("pt");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const cfg = window.CONTACT_FORM || {};
    const subject = (document.getElementById("f-subject").value || "").trim();
    const message = (document.getElementById("f-message").value || "").trim();
    const reply = (document.getElementById("f-reply").value || "").trim();
    const trap = (document.getElementById("f-website").value || "").trim();
    if (!subject || !message || trap) return;

    submitBtn.disabled = true;
    statusEl.textContent = "";
    try {
      const payload = {
        access_key: cfg.accessKey,
        subject: "[SpendPulse Web] " + subject,
        message: message,
        from_name: "SpendPulse Privacy & Support"
      };
      if (reply) payload.email = reply;
      const res = await fetch(cfg.endpoint || "https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === true || data.success === "true")) {
        statusEl.style.color = "#15803d";
        statusEl.textContent = isPt ? "Mensagem enviada." : "Message sent.";
        form.reset();
      } else {
        statusEl.style.color = "#dc2626";
        statusEl.textContent = isPt ? "Não foi possível enviar a mensagem. Tente novamente." : "Message could not be sent. Please try again.";
      }
    } catch (err) {
      statusEl.style.color = "#dc2626";
      statusEl.textContent = isPt ? "Não foi possível enviar a mensagem. Tente novamente." : "Message could not be sent. Please try again.";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
