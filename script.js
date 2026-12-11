(function () {
  const THEME_KEY = "mood_diary_theme";
  const NIGHT_KEY = "mood_diary_night";
  const LANG_KEY = "mood_diary_lang";
  const BOARD_KEY = "mood_diary_board_items";
  const DRAWING_KEY = "mood_diary_board_drawing";
  const PIN_KEY = "mood_diary_pin_code";
  const ENTRIES_KEY = "mood_diary_entries_v1";
  const PLANS_KEY = "mood_diary_plans_v1";
  const MEDIA_PERM_KEY = "mood_diary_media_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Доска настроения",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Музыка",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Доска настроения",
      boardSubtitle: "Добавляй заметки, фото, видео и музыку, рисуй на холсте и отправляй готовый момент в дневник.",
      notePlaceholder: "Напиши мысль или цитату...",
      addNoteBtn: "✍️ + Заметка",
      addNoteShort: "+ Заметка",
      pickMedia: "Выбрать фото или видео",
      addMediaBtn: "✨ Добавить на холст",
      addShort: "✨ Добавить",
      drawOff: "✏️ Рисовать",
      drawOn: "✏️ Рисую: вкл",
      eraserBtn: "🧼 Ластик",
      fillBtn: "🪣 Заливка",
      colorTitle: "Цвет кисти",
      colorLabel: "Цвет:",
      sizeTitle: "Толщина кисти и ластика",
      sizeLabel: "Толщина:",
      clearDrawingBtn: "🗑️ Стереть рисунок",
      sendToDiaryBtn: "💌 Отправить в дневник",
      clearBoardBtn: "Очистить холст",
      pinLoginTitle: "Вход в личный дневник",
      pinLoginSubtitle: "Введи ПИН-код, чтобы открыть свои записи.",
      pinCreateTitle: "Придумай ПИН-код для дневника",
      pinCreateSubtitle: "Он будет защищать твои записи при каждом входе.",
      pinPlaceholder: "Введи ПИН-код (минимум 4 символа)",
      pinConfirmPlaceholder: "Повтори ПИН-код",
      pinOpenBtn: "Открыть дневник",
      pinCreateBtn: "Создать ПИН и войти",
      pinShortErr: "ПИН-код должен быть не короче 4 символов.",
      pinMismatchErr: "ПИН-коды не совпадают.",
      pinWrongErr: "Неверный ПИН-код. Попробуй ещё раз.",
      diaryTitle: "Мой дневник",
      diarySubtitle: "Личные записи, моменты с доски и твои планы.",
      plansBtn: "📝 Планы",
      changePinBtn: "🔑 Сменить ПИН",
      logoutBtn: "🔒 Выйти",
      plansHeading: "Мои планы",
      planPlaceholder: "Добавить новый план...",
      addPlanBtn: "+ Добавить",
      noPlans: "Пока планов нет — добавь первый выше.",
      changePinHeading: "Смена ПИН-кода",
      oldPinPlaceholder: "Текущий ПИН-код",
      newPinPlaceholder: "Новый ПИН-код (минимум 4 символа)",
      saveNewPinBtn: "Сохранить новый ПИН",
      oldPinWrong: "Текущий ПИН-код введён неверно.",
      newPinShort: "Новый ПИН-код должен быть не короче 4 символов.",
      pinUpdated: "ПИН-код успешно обновлён!",
      newEntryHeading: "Новая запись",
      entryTitlePlaceholder: "Заголовок записи...",
      entryBodyPlaceholder: "О чём ты думаешь сегодня?...",
      saveEntryBtn: "Сохранить запись",
      noEntries: "В дневнике пока пусто. Напиши первую запись или отправь момент с доски настроения.",
      openMomentBtn: "🖼️ Открыть момент",
      deleteBtn: "Удалить",
      momentTitle: "Момент с доски настроения",
      editBtn: "✏️ Исправить",
      cancelBtn: "Отмена",
      momentDescPlaceholder: "Описание момента...",
      saveChangesBtn: "💾 Сохранить изменения",
      permBadge: "📱 Доступ к галерее",
      permTitle: "Разрешить доступ к фото и видео?",
      permDesc: "Сайт откроет галерею или файлы твоего устройства, чтобы ты могла добавить выбранное фото или короткое видео на доску настроения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      audioCount: "Аудиофайлов на холсте: ",
      hasSketch: "Есть рисунок с холста."
    },
    en: {
      navBoard: "Mood Board",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Music",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, videos, and music, draw on the canvas, and send your moment to the diary.",
      notePlaceholder: "Write a thought or quote...",
      addNoteBtn: "✍️ + Note",
      addNoteShort: "+ Note",
      pickMedia: "Choose photo or video",
      addMediaBtn: "✨ Add to canvas",
      addShort: "✨ Add",
      drawOff: "✏️ Draw",
      drawOn: "✏️ Drawing: on",
      eraserBtn: "🧼 Eraser",
      fillBtn: "🪣 Fill",
      colorTitle: "Brush color",
      colorLabel: "Color:",
      sizeTitle: "Brush & eraser size",
      sizeLabel: "Size:",
      clearDrawingBtn: "🗑️ Clear drawing",
      sendToDiaryBtn: "💌 Send to diary",
      clearBoardBtn: "Clear canvas",
      pinLoginTitle: "Diary Login",
      pinLoginSubtitle: "Enter your PIN to open your entries.",
      pinCreateTitle: "Create a PIN for your diary",
      pinCreateSubtitle: "It will protect your entries every time you sign in.",
      pinPlaceholder: "Enter PIN (at least 4 characters)",
      pinConfirmPlaceholder: "Confirm PIN",
      pinOpenBtn: "Open diary",
      pinCreateBtn: "Create PIN & enter",
      pinShortErr: "PIN must be at least 4 characters long.",
      pinMismatchErr: "PINs do not match.",
      pinWrongErr: "Incorrect PIN. Please try again.",
      diaryTitle: "My Diary",
      diarySubtitle: "Personal notes, board moments, and your plans.",
      plansBtn: "📝 Plans",
      changePinBtn: "🔑 Change PIN",
      logoutBtn: "🔒 Lock",
      plansHeading: "My Plans",
      planPlaceholder: "Add a new plan...",
      addPlanBtn: "+ Add",
      noPlans: "No plans yet — add your first one above.",
      changePinHeading: "Change PIN",
      oldPinPlaceholder: "Current PIN",
      newPinPlaceholder: "New PIN (at least 4 characters)",
      saveNewPinBtn: "Save new PIN",
      oldPinWrong: "Current PIN is incorrect.",
      newPinShort: "New PIN must be at least 4 characters long.",
      pinUpdated: "PIN updated successfully!",
      newEntryHeading: "New Entry",
      entryTitlePlaceholder: "Entry title...",
      entryBodyPlaceholder: "What are you thinking about today?...",
      saveEntryBtn: "Save entry",
      noEntries: "Your diary is empty. Write your first entry or send a moment from the mood board.",
      openMomentBtn: "🖼️ Open moment",
      deleteBtn: "Delete",
      momentTitle: "Mood Board Moment",
      editBtn: "✏️ Edit",
      cancelBtn: "Cancel",
      momentDescPlaceholder: "Moment description...",
      saveChangesBtn: "💾 Save changes",
      permBadge: "📱 Gallery Access",
      permTitle: "Allow access to photos and videos?",
      permDesc: "The site will open your device gallery or files so you can add a selected photo or short video to the mood board.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      audioCount: "Audio tracks on canvas: ",
      hasSketch: "Includes a canvas drawing."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  let diaryUnlocked = false;
  let pendingMediaInput = null;
  let drawingEnabled = false;
  let eraserEnabled = false;

  // Общий плеер для аудиокарточек на доске и в моментах дневника
  const sharedAudio = new Audio();
  let activeAudioBtn = null;

  function stopSharedAudio() {
    sharedAudio.pause();
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  }

  function toggleCardAudio(src, btnEl) {
    if (!src) return;
    if (activeAudioBtn === btnEl && !sharedAudio.paused) {
      stopSharedAudio();
      return;
    }
    stopSharedAudio();
    sharedAudio.src = src;
    activeAudioBtn = btnEl;
    btnEl.textContent = "⏸️";
    sharedAudio.play().catch(function () {
      stopSharedAudio();
    });
  }

  sharedAudio.addEventListener("ended", stopSharedAudio);
  sharedAudio.addEventListener("pause", function () {
    if (activeAudioBtn) {
      activeAudioBtn.textContent = "▶️";
      activeAudioBtn = null;
    }
  });

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const nightBtn = document.getElementById("nightDraftBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key));
    });

    if (nightBtn) {
      const isNight = document.body.classList.contains("night-mode");
      nightBtn.textContent = isNight ? t("nightOn") : t("nightOff");
    }

    if (toggleDrawBtn) {
      toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? t("drawOn") : t("drawOff");
    }

    const boardFileInput = document.getElementById("mediaFileInput");
    const boardFileName = document.getElementById("mediaFileName");
    if (boardFileName && (!boardFileInput || !boardFileInput.files || !boardFileInput.files[0])) {
      boardFileName.textContent = t("pickMedia");
    }

    const modalFileInput = document.getElementById("modalMediaFileInput");
    const modalFileName = document.getElementById("modalMediaFileName");
    if (modalFileName && (!modalFileInput || !modalFileInput.files || !modalFileInput.files[0])) {
      modalFileName.textContent = t("pickMedia");
    }

    const savedPin = localStorage.getItem(PIN_KEY);
    if (pinGateTitle && pinGateSubtitle && pinSubmitBtn) {
      if (!savedPin) {
        pinGateTitle.textContent = t("pinCreateTitle");
        pinGateSubtitle.textContent = t("pinCreateSubtitle");
        pinSubmitBtn.textContent = t("pinCreateBtn");
      } else {
        pinGateTitle.textContent = t("pinLoginTitle");
        pinGateSubtitle.textContent = t("pinLoginSubtitle");
        pinSubmitBtn.textContent = t("pinOpenBtn");
      }
    }

    renderPlans();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "coquette";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) {
      nightBtn.textContent = enabled ? t("nightOn") : t("nightOff");
    }
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const permModal = document.getElementById("mediaPermissionModal");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl) {
    pendingMediaInput = fileInputEl;
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingMediaInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    localStorage.setItem(MEDIA_PERM_KEY, "granted");
    const targetInput = pendingMediaInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  // Кнопка «🎵 Музыка» открывает выбор аудиофайла на любом телефоне
  const musicPickBtn = document.getElementById("musicPickBtn");
  const audioPickInput = document.getElementById("audioPickInput");
  if (musicPickBtn && audioPickInput) {
    musicPickBtn.addEventListener("click", function () {
      audioPickInput.click();
    });
    audioPickInput.addEventListener("change", function () {
      const file = audioPickInput.files && audioPickInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        addItem("audio", {
          name: file.name.replace(/\.[^/.]+$/, ""),
          src: ev.target.result
        });
      };
      reader.readAsDataURL(file);
      audioPickInput.value = "";
    });
  }

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl);
      }
    });

    fileInputEl.addEventListener("change", function () {
      const file = fileInputEl.files && fileInputEl.files[0];
      textEl.textContent = file ? file.name : t("pickMedia");
    });
  }

  function readGalleryMedia(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error(t("pickMedia")));
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          const img = new Image();
          img.onload = function () {
            const maxSide = 800;
            let width = img.width;
            let height = img.height;
            if (width > maxSide || height > maxSide) {
              if (width > height) {
                height = Math.round((height * maxSide) / width);
                width = maxSide;
              } else {
                width = Math.round((width * maxSide) / height);
                height = maxSide;
              }
            }
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = width;
            tempCanvas.height = height;
            const tCtx = tempCanvas.getContext("2d");
            tCtx.drawImage(img, 0, 0, width, height);
            resolve({ type: "image", content: tempCanvas.toDataURL("image/jpeg", 0.85) });
          };
          img.onerror = function () {
            resolve({ type: "image", content: ev.target.result });
          };
          img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      if (file.type.startsWith("video/")) {
        if (file.size > 8 * 1024 * 1024) {
          reject(new Error("<= 8 MB"));
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          resolve({ type: "video", content: ev.target.result });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      reject(new Error(t("pickMedia")));
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    syncDrawCanvasSize();
  }

  function showPinGate() {
    stopSharedAudio();
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = t("pinCreateTitle");
      pinGateSubtitle.textContent = t("pinCreateSubtitle");
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = t("pinCreateBtn");
    } else {
      pinGateTitle.textContent = t("pinLoginTitle");
      pinGateSubtitle.textContent = t("pinLoginSubtitle");
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = t("pinOpenBtn");
    }
  }

  function openDiarySection() {
    if (!diaryUnlocked) {
      showPinGate();
      return;
    }
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoardView);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = t("pinShortErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = t("pinMismatchErr");
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiarySection();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = t("pinWrongErr");
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiarySection();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  const openChangePinBtn = document.getElementById("openChangePinBtn");
  const changePinBox = document.getElementById("changePinBox");
  openChangePinBtn.addEventListener("click", function () {
    changePinBox.classList.toggle("open");
  });

  document.getElementById("changePinForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const oldVal = document.getElementById("oldPinInput").value.trim();
    const newVal = document.getElementById("newPinInput").value.trim();
    const msg = document.getElementById("changePinMsg");
    const currentPin = localStorage.getItem(PIN_KEY);

    if (oldVal !== currentPin) {
      msg.textContent = t("oldPinWrong");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    if (newVal.length < 4) {
      msg.textContent = t("newPinShort");
      msg.style.color = "#e53935";
      msg.classList.remove("hidden");
      return;
    }
    localStorage.setItem(PIN_KEY, newVal);
    document.getElementById("oldPinInput").value = "";
    document.getElementById("newPinInput").value = "";
    msg.textContent = t("pinUpdated");
    msg.style.color = "#2e7d32";
    msg.classList.remove("hidden");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function savePlans(list) {
    localStorage.setItem(PLANS_KEY, JSON.stringify(list));
  }

  function renderPlans() {
    const planList = document.getElementById("planList");
    if (!planList) return;
    const plans = loadPlans();
    planList.innerHTML = "";
    if (!plans.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("noPlans");
      planList.appendChild(empty);
      return;
    }
    plans.forEach(function (plan, index) {
      const li = document.createElement("li");
      li.className = "plan-item";

      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[index].done = !plans[index].done;
        savePlans(plans);
        renderPlans();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(index, 1);
        savePlans(plans);
        renderPlans();
      });

      li.append(span, delBtn);
      planList.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("planInput");
    const title = input.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    input.value = "";
    renderPlans();
  });

  function renderItemsIntoCanvas(targetCanvas, itemList, options) {
    const isEditable = Boolean(options && options.editable);
    const onChange = options && options.onChange;
    targetCanvas.innerHTML = "";

    function applyTransform(el, item) {
      el.style.transform = "rotate(" + (item.rot || 0) + "deg) scale(" + (item.scale || 1) + ")";
    }

    itemList.forEach(function (item) {
      item.rot = item.rot || 0;
      item.scale = item.scale || 1;

      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 20) + "px";
      el.style.top = (item.y || 20) + "px";
      applyTransform(el, item);

      if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else if (item.type === "audio" && item.content && item.content.src) {
        const row = document.createElement("div");
        row.className = "audio-sticker-row";

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "audio-play-mini";
        playBtn.textContent = "▶️";
        playBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCardAudio(item.content.src, playBtn);
        });

        const label = document.createElement("span");
        label.className = "audio-sticker-name";
        label.textContent = "🎵 " + (item.content.name || "Audio");

        row.append(playBtn, label);
        el.appendChild(row);
      } else {
        const txt = document.createElement("div");
        txt.textContent = typeof item.content === "string" ? item.content : "";
        el.appendChild(txt);
      }

      if (isEditable) {
        const tools = document.createElement("div");
        tools.className = "item-tools";

        const rotBtn = document.createElement("button");
        rotBtn.type = "button";
        rotBtn.className = "tool-btn";
        rotBtn.textContent = "↻";
        rotBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.rot = ((item.rot || 0) + 12) % 360;
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "tool-btn";
        zoomBtn.textContent = "+";
        zoomBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          item.scale = (item.scale || 1) >= 1.5 ? 1 : Number(((item.scale || 1) + 0.25).toFixed(2));
          applyTransform(el, item);
          if (onChange) onChange();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tool-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          const idx = itemList.indexOf(item);
          if (idx !== -1) {
            itemList.splice(idx, 1);
            if (onChange) onChange();
            renderItemsIntoCanvas(targetCanvas, itemList, options);
          }
        });

        tools.append(rotBtn, zoomBtn, delBtn);
        el.appendChild(tools);

        let offsetX = 0;
        let offsetY = 0;
        let dragging = false;

        function startDrag(cx, cy) {
          dragging = true;
          const rect = el.getBoundingClientRect();
          offsetX = cx - rect.left;
          offsetY = cy - rect.top;
        }

        function moveDrag(cx, cy) {
          if (!dragging) return;
          const cRect = targetCanvas.getBoundingClientRect();
          const x = Math.max(0, Math.min(cx - cRect.left - offsetX, targetCanvas.clientWidth - el.offsetWidth));
          const y = Math.max(0, Math.min(cy - cRect.top - offsetY, targetCanvas.clientHeight - el.offsetHeight));
          el.style.left = x + "px";
          el.style.top = y + "px";
          item.x = Math.round(x);
          item.y = Math.round(y);
        }

        function endDrag() {
          if (dragging) {
            dragging = false;
            if (onChange) onChange();
          }
        }

        el.addEventListener("mousedown", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && !e.target.closest(".audio-play-mini") && e.target.tagName !== "VIDEO" && e.touches[0]) {
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchmove", function (e) {
          if (dragging && e.touches[0]) {
            moveDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        document.addEventListener("touchend", endDrag);
      }

      targetCanvas.appendChild(el);
    });
  }

  function updateBrushSizeLabel() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) {
      brushSizeValue.textContent = size + "px";
    }
    if (brushSizePreview) {
      const visualDot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = visualDot + "px";
      brushSizePreview.style.height = visualDot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#ec6f99";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }

  if (brushSizeInput) {
    updateBrushSizeLabel();
    brushSizeInput.addEventListener("input", updateBrushSizeLabel);
  }
  if (brushColorInput) {
    brushColorInput.addEventListener("input", updateBrushSizeLabel);
  }

  const drawCtx = drawCanvas.getContext("2d");
  let isStroking = false;
  let hasDrawnStroke = false;

  function saveDrawingData() {
    if (!hasDrawnStroke) {
      localStorage.removeItem(DRAWING_KEY);
      return;
    }
    try {
      localStorage.setItem(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
    } catch (err) {}
  }

  function syncDrawCanvasSize() {
    const w = Math.max(1, boardContainer.clientWidth);
    const h = Math.max(1, boardContainer.clientHeight);
    if (drawCanvas.width === w && drawCanvas.height === h) return;

    const prevDataUrl = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    drawCanvas.width = w;
    drawCanvas.height = h;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";

    if (prevDataUrl) {
      const img = new Image();
      img.onload = function () {
        drawCtx.drawImage(img, 0, 0, w, h);
        hasDrawnStroke = true;
      };
      img.src = prevDataUrl;
    }
  }

  function syncToolButtons() {
    const activeCanvas = drawingEnabled || eraserEnabled;
    boardContainer.classList.toggle("drawing-active", activeCanvas);
    if (toggleDrawBtn) {
      const penActive = drawingEnabled && !eraserEnabled;
      toggleDrawBtn.classList.toggle("active-tool", penActive);
      toggleDrawBtn.textContent = penActive ? t("drawOn") : t("drawOff");
    }
    if (toggleEraserBtn) {
      toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    }
    updateBrushSizeLabel();
  }

  function setDrawingMode(enabled) {
    drawingEnabled = enabled;
    if (!enabled) eraserEnabled = false;
    isStroking = false;
    syncToolButtons();
    syncDrawCanvasSize();
  }

  function setEraserMode(enabled) {
    eraserEnabled = enabled;
    drawingEnabled = enabled;
    isStroking = false;
    syncToolButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) {
      setDrawingMode(false);
    } else {
      eraserEnabled = false;
      setDrawingMode(true);
    }
  });

  if (toggleEraserBtn) {
    toggleEraserBtn.addEventListener("click", function () {
      if (eraserEnabled) {
        setEraserMode(false);
      } else {
        setEraserMode(true);
      }
    });
  }

  if (fillCanvasBtn) {
    fillCanvasBtn.addEventListener("click", function () {
      syncDrawCanvasSize();
      const fillColor = (brushColorInput && brushColorInput.value) || "#ec6f99";
      drawCtx.save();
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.fillStyle = fillColor;
      drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);
      drawCtx.restore();
      hasDrawnStroke = true;
      saveDrawingData();
    });
  }

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getCanvasPoint(clientX, clientY) {
    const rect = drawCanvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startStroke(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    hasDrawnStroke = true;
    const pt = getCanvasPoint(clientX, clientY);
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#ec6f99";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function moveStroke(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getCanvasPoint(clientX, clientY);
    drawCtx.save();
    if (eraserEnabled) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.strokeStyle = brushColorInput.value || "#ec6f99";
    }
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function endStroke() {
    if (!isStroking) return;
    isStroking = false;
    drawCtx.closePath();
    saveDrawingData();
  }

  drawCanvas.addEventListener("mousedown", function (e) {
    startStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mousemove", function (e) {
    moveStroke(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", endStroke);

  drawCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    startStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    moveStroke(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener("touchend", endStroke);
  window.addEventListener("resize", syncDrawCanvasSize);

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function saveEntries(list) {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(list));
  }

  const momentModal = document.getElementById("momentModal");
  const modalWindow = momentModal.querySelector(".modal-window");
  const modalBoardCanvas = document.getElementById("modalBoardCanvas");
  let activeEntryId = null;
  let activeModalItems = [];
  let initialModalItems = [];
  let initialModalContent = "";
  let isModalEditing = false;

  function refreshModalCanvas() {
    renderItemsIntoCanvas(modalBoardCanvas, activeModalItems, { editable: isModalEditing });
  }

  function closeMomentModal() {
    stopSharedAudio();
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    momentModal.classList.remove("open");
    momentModal.setAttribute("aria-hidden", "true");
  }

  function openMomentModal(entry) {
    activeEntryId = entry.id;
    initialModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    activeModalItems = JSON.parse(JSON.stringify(entry.board_items || []));
    initialModalContent = entry.content || "";
    isModalEditing = false;
    modalWindow.classList.remove("editing");

    document.getElementById("modalMomentTitle").textContent = entry.title || t("momentTitle");
    document.getElementById("modalMomentMeta").textContent = entry.created_at;

    const textEl = document.getElementById("modalMomentText");
    textEl.innerHTML = "";
    const p = document.createElement("div");
    p.textContent = entry.content || "";
    textEl.appendChild(p);

    if (entry.drawing_data) {
      const sketchImg = document.createElement("img");
      sketchImg.src = entry.drawing_data;
      sketchImg.alt = "";
      sketchImg.className = "moment-sketch-preview";
      textEl.appendChild(sketchImg);
    }

    document.getElementById("modalContentTextarea").value = entry.content || "";

    refreshModalCanvas();
    momentModal.classList.add("open");
    momentModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("modalEditBtn").addEventListener("click", function () {
    isModalEditing = true;
    modalWindow.classList.add("editing");
    refreshModalCanvas();
  });

  document.getElementById("modalCancelEditBtn").addEventListener("click", function () {
    activeModalItems = JSON.parse(JSON.stringify(initialModalItems));
    document.getElementById("modalContentTextarea").value = initialModalContent;
    isModalEditing = false;
    modalWindow.classList.remove("editing");
    refreshModalCanvas();
  });

  function addItemToModal(type, content) {
    if (!isModalEditing) return;
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value.trim());
    inp.value = "";
  });

  const modalFileInput = document.getElementById("modalMediaFileInput");
  const modalFileLabel = document.getElementById("modalMediaFileLabel");
  const modalFileName = document.getElementById("modalMediaFileName");
  setupMediaPicker(modalFileInput, modalFileLabel, modalFileName);

  document.getElementById("modalAddMediaBtn").addEventListener("click", async function () {
    const file = modalFileInput.files && modalFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItemToModal(media.type, media.content);
      modalFileInput.value = "";
      modalFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("modalSaveForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const entries = loadEntries();
    const idx = entries.findIndex(function (item) {
      return item.id === activeEntryId;
    });
    if (idx !== -1) {
      entries[idx].content = document.getElementById("modalContentTextarea").value.trim();
      entries[idx].board_items = activeModalItems;
      saveEntries(entries);
      renderEntries();
      openMomentModal(entries[idx]);
    }
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeMomentModal);
  momentModal.addEventListener("click", function (e) {
    if (e.target === momentModal) closeMomentModal();
  });

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = t("noEntries");
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.textContent = entry.title;
      const metaEl = document.createElement("div");
      metaEl.className = "entry-meta";
      metaEl.textContent = entry.created_at;
      info.append(titleEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "header-actions";

      const hasMomentVisuals = (Array.isArray(entry.board_items) && entry.board_items.length > 0) || Boolean(entry.drawing_data);
      if (hasMomentVisuals) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "secondary-btn";
        viewBtn.textContent = t("openMomentBtn");
        viewBtn.addEventListener("click", function () {
          openMomentModal(entry);
        });
        actions.appendChild(viewBtn);
      }

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = t("deleteBtn");
      delBtn.addEventListener("click", function () {
        const updated = loadEntries().filter(function (it) {
          return it.id !== entry.id;
        });
        saveEntries(updated);
        renderEntries();
      });
      actions.appendChild(delBtn);

      top.append(info, actions);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");

    const now = new Date();
    const formattedDate = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      created_at: formattedDate,
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      board_items: [],
      drawing_data: null
    });
    saveEntries(entries);
    titleInp.value = "";
    contentInp.value = "";
    renderEntries();
  });

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    try {
      localStorage.setItem(BOARD_KEY, JSON.stringify(items));
    } catch (err) {}
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    if (typeof content === "string" && !content.trim()) return;
    if (!content) return;
    setDrawingMode(false);
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: content,
      x: 28 + ((items.length * 32) % 260),
      y: 28 + ((items.length * 26) % 200),
      rot: 0,
      scale: 1
    });
    saveItems();
    renderBoard();
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    addItem("note", inp.value.trim());
    inp.value = "";
  });

  const boardFileInput = document.getElementById("mediaFileInput");
  const boardFileLabel = document.getElementById("mediaFileLabel");
  const boardFileName = document.getElementById("mediaFileName");
  setupMediaPicker(boardFileInput, boardFileLabel, boardFileName);

  document.getElementById("addMediaBtn").addEventListener("click", async function () {
    const file = boardFileInput.files && boardFileInput.files[0];
    if (!file) return;
    try {
      const media = await readGalleryMedia(file);
      addItem(media.type, media.content);
      boardFileInput.value = "";
      boardFileName.textContent = t("pickMedia");
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    stopSharedAudio();
    items = [];
    saveItems();
    renderBoard();
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    stopSharedAudio();
    const notes = items.filter(function (it) {
      return it.type === "note";
    }).map(function (it) {
      return "«" + it.content + "»";
    });
    const imgs = items.filter(function (it) {
      return it.type === "image";
    }).length;
    const vids = items.filter(function (it) {
      return it.type === "video";
    }).length;
    const audios = items.filter(function (it) {
      return it.type === "audio";
    }).length;
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
    if (audios > 0) parts.push(t("audioCount") + audios);
    if (drawingSnapshot) parts.push(t("hasSketch"));
    if (!parts.length) parts.push(t("momentTitle"));

    const now = new Date();
    const formattedDate = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      created_at: formattedDate,
      title: t("momentTitle"),
      content: parts.join("\n"),
      board_items: JSON.parse(JSON.stringify(items)),
      drawing_data: drawingSnapshot
    });
    saveEntries(entries);

    items = [];
    saveItems();
    renderBoard();
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
    showPinGate();
  });

  applyLanguage(currentLang);
  syncDrawCanvasSize();
  renderBoard();
})();
