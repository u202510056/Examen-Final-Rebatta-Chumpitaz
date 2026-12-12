/* =========================================================
   HUERTO VECINAL — LÓGICA DE NAVEGACIÓN, HORARIOS Y VOZ
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------- DATOS DE HORARIOS -------------------- */
  const DAYS = ["Lunes 14", "Miércoles 16", "Viernes 18", "Sábado 19"];
  const HOURS = ["08:00 - 10:00", "10:30 - 12:30", "16:00 - 18:00"];

  const availableSlots = [
    {
      id: "lun-08",
      day: "Lunes 14",
      hour: "08:00 - 10:00",
      title: "Siembra de Aromáticas",
      detail: "Preparación de sustrato orgánico y trasplante de lavanda y romero en el Bancal Norte. Incluye herramientas."
    },
    {
      id: "mie-08",
      day: "Miércoles 16",
      hour: "08:00 - 10:00",
      title: "Riego y Poda Ligera",
      detail: "Revisión de goteo y poda de mantenimiento en hortalizas de hoja verde."
    },
    {
      id: "sab-08",
      day: "Sábado 19",
      hour: "08:00 - 10:00",
      title: "Jornada General de Cosecha",
      detail: "Recolección comunitaria de temporada y clasificación de semillas."
    },
    {
      id: "mie-10",
      day: "Miércoles 16",
      hour: "10:30 - 12:30",
      title: "Taller de Compostaje",
      detail: "Aireación de composteras, control de humedad y tamizado de humus."
    },
    {
      id: "vie-10",
      day: "Viernes 18",
      hour: "10:30 - 12:30",
      title: "Control Biológico",
      detail: "Aplicación preventiva de extracto de neem y monitoreo de polinizadores."
    },
    {
      id: "lun-16",
      day: "Lunes 14",
      hour: "16:00 - 18:00",
      title: "Germinación en Almácigos",
      detail: "Siembra protegida en bandejas germinadoras para el próximo ciclo."
    },
    {
      id: "vie-16",
      day: "Viernes 18",
      hour: "16:00 - 18:00",
      title: "Inventario y Herramientas",
      detail: "Limpieza, afilado y conteo de insumos del almacén vecinal."
    },
    {
      id: "sab-16",
      day: "Sábado 19",
      hour: "16:00 - 18:00",
      title: "Ruta Botánica Vecinal",
      detail: "Recorrido guiado para nuevos voluntarios e identificación de especies."
    }
  ];

  // Estado inicial de "Mis horarios"
  const myRegisteredIds = new Set(["lun-08", "sab-16"]);

  /* -------------------- NAVEGACIÓN ENTRE 3 PÁGINAS -------------------- */
  const views = {
    inicio: document.getElementById("view-inicio"),
    horarios: document.getElementById("view-horarios"),
    resultados: document.getElementById("view-resultados")
  };

  function navigateTo(viewName) {
    if (!views[viewName]) return;
    Object.values(views).forEach((section) => section.classList.remove("active"));
    views[viewName].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      navigateTo(el.getAttribute("data-nav"));
    });
  });

  const logoHome = document.getElementById("logo-home");
  if (logoHome) {
    logoHome.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("inicio");
    });
  }

  /* -------------------- MODALES INFORMATIVOS -------------------- */
  const modalBackdrop = document.getElementById("app-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOkBtn = document.getElementById("modal-ok-btn");

  const MODAL_CONTENT = {
    "modal-info": {
      title: "Información de Huerto Vecinal",
      html: "<p><strong>Huerto Vecinal</strong> es una iniciativa comunitaria dedicada a la agricultura urbana sostenible, el aprendizaje botánico y el fortalecimiento de la red vecinal.</p>"
    },
    "modal-ayuda": {
      title: "Centro de Ayuda",
      html: "<p>1. Usa <strong>Horarios</strong> para inscribirte en turnos disponibles.<br>2. Revisa <strong>Análisis / Resultados</strong> para ver métricas e inventario.<br>3. Usa el buscador superior para filtrar plantas y procesos.</p>"
    },
    "modal-planta": {
      title: "Lavanda Dentata (Lavandula dentata)",
      html: "<p><strong>Exposición:</strong> Pleno sol (6+ horas diarias).<br><strong>Riego:</strong> Moderado, dejando secar el sustrato entre riegos.<br><strong>Beneficio en el huerto:</strong> Atrae abejas polinizadoras y repele plagas de forma natural.</p>"
    },
    "modal-procesos": {
      title: "Procesos Botánicos",
      html: "<p><strong>Compostaje aeróbico:</strong> Relación 2:1 entre materia seca y húmeda.<br><strong>Germinación:</strong> Temperatura estable entre 18°C y 24°C con humedad constante.</p>"
    },
    "modal-cuidar": {
      title: "Guía Rápida: Cuidar Planta",
      html: "<p>Verifica la humedad a 3 cm de profundidad antes de regar. Retira hojas secas en la base para mejorar la ventilación y prevenir hongos.</p>"
    }
  };

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.remove("hidden");
  }

  function closeModal() {
    modalBackdrop.classList.add("hidden");
  }

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-modal");
      const info = MODAL_CONTENT[key];
      if (info) openModal(info.title, info.html);
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalOkBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  /* -------------------- BUSCADOR HEADER -------------------- */
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) {
      openModal("Búsqueda en Huerto Vecinal", "<p>Escribe el nombre de una planta (ej. <em>Lavanda</em>) o un proceso (ej. <em>Compostaje</em>) para consultar su ficha.</p>");
      return;
    }
    openModal(
      `Resultados para "${q}"`,
      `<p>Se encontró información botánica asociada a <strong>${q}</strong> en el catálogo de procesos y especies del Huerto Vecinal.</p>`
    );
  });

  /* -------------------- RENDERIZADO DE TABLAS DE HORARIOS -------------------- */
  const tbodyDisponibles = document.getElementById("tbody-disponibles");
  const tbodyMisHorarios = document.getElementById("tbody-mis-horarios");
  const misHorariosCount = document.getElementById("mis-horarios-count");

  function renderSchedules() {
    tbodyDisponibles.innerHTML = "";
    tbodyMisHorarios.innerHTML = "";
    misHorariosCount.textContent = `${myRegisteredIds.size} jornada(s) registrada(s)`;

    HOURS.forEach((hour) => {
      const trDisp = document.createElement("tr");
      const trMis = document.createElement("tr");

      const tdHour1 = document.createElement("td");
      tdHour1.className = "hour-cell";
      tdHour1.textContent = hour;
      trDisp.appendChild(tdHour1);

      const tdHour2 = document.createElement("td");
      tdHour2.className = "hour-cell";
      tdHour2.textContent = hour;
      trMis.appendChild(tdHour2);

      DAYS.forEach((day) => {
        const slot = availableSlots.find((s) => s.day === day && s.hour === hour);

        // Celda en "Horarios disponibles"
        const td1 = document.createElement("td");
        if (slot) {
          const isReg = myRegisteredIds.has(slot.id);
          td1.innerHTML = `
            <div class="slot-card ${isReg ? "registered" : ""}">
              <span class="slot-title">${slot.title}</span>
              <div class="slot-actions">
                <button type="button" class="btn-xs btn-xs-detail" data-detail="${slot.id}">Ver detalle</button>
                <button type="button" class="btn-xs btn-xs-register" data-register="${slot.id}">
                  ${isReg ? "Registrado ✓" : "Registrarse"}
                </button>
              </div>
            </div>
          `;
        } else {
          td1.innerHTML = `<span class="empty-slot">Sin turno</span>`;
        }
        trDisp.appendChild(td1);

        // Celda en "Mis horarios"
        const td2 = document.createElement("td");
        if (slot && myRegisteredIds.has(slot.id)) {
          td2.innerHTML = `
            <div class="slot-card registered">
              <span class="slot-title">${slot.title}</span>
              <div class="slot-actions">
                <button type="button" class="btn-xs btn-xs-detail" data-detail="${slot.id}">Ver detalle</button>
                <button type="button" class="btn-xs btn-xs-remove" data-remove="${slot.id}">Quitar</button>
              </div>
            </div>
          `;
        } else {
          td2.innerHTML = `<span class="empty-slot">—</span>`;
        }
        trMis.appendChild(td2);
      });

      tbodyDisponibles.appendChild(trDisp);
      tbodyMisHorarios.appendChild(trMis);
    });
  }

  document.getElementById("view-horarios").addEventListener("click", (e) => {
    const detailId = e.target.getAttribute("data-detail");
    const registerId = e.target.getAttribute("data-register");
    const removeId = e.target.getAttribute("data-remove");

    if (detailId) {
      const slot = availableSlots.find((s) => s.id === detailId);
      if (slot) {
        openModal(
          `${slot.title} (${slot.day} · ${slot.hour})`,
          `<p>${slot.detail}</p>`
        );
      }
    }

    if (registerId) {
      const slot = availableSlots.find((s) => s.id === registerId);
      if (slot && !myRegisteredIds.has(registerId)) {
        myRegisteredIds.add(registerId);
        renderSchedules();
        openModal("Registro confirmado", `<p>Te has registrado en <strong>${slot.title}</strong> (${slot.day}, ${slot.hour}). Ya aparece en <em>Mis horarios</em>.</p>`);
      }
    }

    if (removeId) {
      myRegisteredIds.delete(removeId);
      renderSchedules();
    }
  });

  renderSchedules();

  /* -------------------- PÁGINA 3: NARRACIÓN POR VOZ Y CONTROLES -------------------- */
  const btnNarrarDatos = document.getElementById("btn-narrar-datos");
  const narrarBtnLabel = document.getElementById("narrar-btn-label");
  const voiceStatusText = document.getElementById("voice-status-text");

  btnNarrarDatos.addEventListener("click", () => {
    const textoNarracion =
      "Resultados de Huerto Vecinal: 28 jornadas exitosas, 94.5 horas trabajadas, 16 jornadas asistidas, " +
      "estado de inventario óptimo al 88 por ciento, y 4 jornadas pendientes. " +
      "Detalle: Cosecha acumulada de 42 kilogramos de hortalizas y sistema de riego calibrado al 100 por ciento.";

    if ("speechSynthesis" in window) {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        narrarBtnLabel.textContent = "Narración por voz";
        voiceStatusText.textContent = "Narración detenida.";
        return;
      }

      const utterance = new SpeechSynthesisUtterance(textoNarracion);
      utterance.lang = "es-ES";
      utterance.rate = 1;

      utterance.onstart = () => {
        narrarBtnLabel.textContent = "Detener narración";
        voiceStatusText.textContent = "Narrando resultados en voz alta...";
      };

      utterance.onend = () => {
        narrarBtnLabel.textContent = "Narración por voz";
        voiceStatusText.textContent = "Narración finalizada.";
      };

      window.speechSynthesis.speak(utterance);
    } else {
      voiceStatusText.textContent = "Simulación activa: " + textoNarracion;
    }
  });

  // Simulación de "Narra tu solicitud"
  const btnNarrarSolicitud = document.getElementById("btn-narrar-solicitud");
  const micFeedback = document.getElementById("mic-feedback");
  let listeningSim = false;

  btnNarrarSolicitud.addEventListener("click", () => {
    listeningSim = !listeningSim;
    if (listeningSim) {
      btnNarrarSolicitud.textContent = "Escuchando solicitud...";
      micFeedback.textContent = "Micrófono simulado activo: di qué métrica o jornada deseas consultar.";
      setTimeout(() => {
        if (listeningSim) {
          listeningSim = false;
          btnNarrarSolicitud.textContent = "Narra tu solicitud";
          micFeedback.textContent = 'Solicitud capturada: "Mostrar estado de inventario y jornadas pendientes".';
        }
      }, 3200);
    } else {
      btnNarrarSolicitud.textContent = "Narra tu solicitud";
      micFeedback.textContent = "Captura de voz pausada.";
    }
  });

  // Botón "Ver más"
  const btnVerMas = document.getElementById("btn-ver-mas");
  const extraResultsBox = document.getElementById("extra-results-box");

  btnVerMas.addEventListener("click", () => {
    const isHidden = extraResultsBox.classList.toggle("hidden");
    btnVerMas.textContent = isHidden ? "Ver más" : "Ver menos";
  });
});
