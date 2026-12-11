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
  const AUDIO_PERM_KEY = "mood_diary_audio_permission";

  const TRANSLATIONS = {
    ru: {
      navBoard: "Доска настроения",
      navMusic: "Музыка",
      navDiary: "Дневник",
      themeLabel: "Тема оформления",
      langLabel: "Язык сайта",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Музыка",
      musicAppTitle: "Музыка",
      musicAppSubtitle: "Добавляй треки со своего устройства, собирай плейлист и слушай под настроение.",
      musicAddTracksBtn: "➕ Добавить треки",
      musicNoTrack: "Трек не выбран",
      playBtn: "▶️ Играть",
      pauseBtn: "⏸️ Пауза",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "Перемотка трека",
      volumeLabel: "🔊",
      playlistHeading: "Плейлист",
      clearPlaylistBtn: "Очистить список",
      emptyPlaylist: "Плейлист пока пуст — нажми «Добавить треки», чтобы выбрать музыку с устройства.",
      nightOff: "🌙 Ночной черновик",
      nightOn: "🌙 Ночь: вкл",
      boardTitle: "Доска настроения",
      boardSubtitle: "Добавляй заметки, фото и видео из галереи, рисуй на холсте и отправляй готовый момент в дневник.",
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
      audioPermBadge: "🎵 Доступ к музыке",
      audioPermTitle: "Разрешить доступ к твоим аудиофайлам?",
      audioPermDesc: "Сайт откроет аудиофайлы твоего устройства, чтобы ты могла выбрать свой звук или музыку для воспроизведения.",
      permDeny: "Не разрешать",
      permAllow: "Разрешить",
      notesPrefix: "Мысли и цитаты: ",
      photosCount: "Фото из галереи на холсте: ",
      videosCount: "Видео из галереи на холсте: ",
      hasSketch: "Есть рисунок с холста."
    },
    en: {
      navBoard: "Mood Board",
      navMusic: "Music",
      navDiary: "Diary",
      themeLabel: "Theme",
      langLabel: "Site language",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Music",
      musicAppTitle: "Music",
      musicAppSubtitle: "Add tracks from your device, build your playlist, and listen to match your mood.",
      musicAddTracksBtn: "➕ Add tracks",
      musicNoTrack: "No track selected",
      playBtn: "▶️ Play",
      pauseBtn: "⏸️ Pause",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "Seek track",
      volumeLabel: "🔊",
      playlistHeading: "Playlist",
      clearPlaylistBtn: "Clear list",
      emptyPlaylist: "Playlist is empty — tap «Add tracks» to pick audio from your device.",
      nightOff: "🌙 Night draft",
      nightOn: "🌙 Night: on",
      boardTitle: "Mood Board",
      boardSubtitle: "Add notes, photos, and videos from your gallery, draw on the canvas, and send your moment to the diary.",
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
      audioPermBadge: "🎵 Audio Access",
      audioPermTitle: "Allow access to your audio files?",
      audioPermDesc: "The site will open audio files on your device so you can pick your own sound or music to play.",
      permDeny: "Don't allow",
      permAllow: "Allow",
      notesPrefix: "Thoughts & quotes: ",
      photosCount: "Gallery photos on canvas: ",
      videosCount: "Gallery videos on canvas: ",
      hasSketch: "Includes a canvas drawing."
    },
    uz: {
      navBoard: "Kayfiyat taxtasi",
      navMusic: "Musiqa",
      navDiary: "Kundalik",
      themeLabel: "Mavzu",
      langLabel: "Sayt tili",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Musiqa",
      musicAppTitle: "Musiqa",
      musicAppSubtitle: "Qurilmadan treklar qo'shing, pleylist tuzing va kayfiyatga mos tinglang.",
      musicAddTracksBtn: "➕ Trek qo'shish",
      musicNoTrack: "Trek tanlanmagan",
      playBtn: "▶️ Ijro",
      pauseBtn: "⏸️ Pauza",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "Trekni o'tkazish",
      volumeLabel: "🔊",
      playlistHeading: "Pleylist",
      clearPlaylistBtn: "Ro'yxatni tozalash",
      emptyPlaylist: "Pleylist bo'sh — qurilmadan audio tanlash uchun «Trek qo'shish»ni bosing.",
      nightOff: "🌙 Tungi qoralama",
      nightOn: "🌙 Tun: yoqiq",
      boardTitle: "Kayfiyat taxtasi",
      boardSubtitle: "Galereyadan rasm, video va eslatmalar qo'shing, chizing va lahzani kundalikka yuboring.",
      notePlaceholder: "Fikr yoki iqtibos yozing...",
      addNoteBtn: "✍️ + Eslatma",
      addNoteShort: "+ Eslatma",
      pickMedia: "Rasm yoki video tanlash",
      addMediaBtn: "✨ Taxtaga qo'shish",
      addShort: "✨ Qo'shish",
      drawOff: "✏️ Chizish",
      drawOn: "✏️ Chizish: yoqiq",
      eraserBtn: "🧼 O'chirg'ich",
      fillBtn: "🪣 Bo'yash",
      colorTitle: "Mo'yqalam rangi",
      colorLabel: "Rang:",
      sizeTitle: "Chiziq va o'chirg'ich qalinligi",
      sizeLabel: "Qalinlik:",
      clearDrawingBtn: "🗑️ Chizmani o'chirish",
      sendToDiaryBtn: "💌 Kundalikka yuborish",
      clearBoardBtn: "Taxtani tozalash",
      pinLoginTitle: "Kundalikka kirish",
      pinLoginSubtitle: "Yozuvlarni ochish uchun PIN-kodni kiriting.",
      pinCreateTitle: "Kundalik uchun PIN-kod yarating",
      pinCreateSubtitle: "U har kirishda yozuvlaringizni himoya qiladi.",
      pinPlaceholder: "PIN-kodni kiriting (kamida 4 belgi)",
      pinConfirmPlaceholder: "PIN-kodni takrorlang",
      pinOpenBtn: "Kundalikni ochish",
      pinCreateBtn: "PIN yaratish va kirish",
      pinShortErr: "PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinMismatchErr: "PIN-kodlar mos kelmadi.",
      pinWrongErr: "PIN-kod noto'g'ri. Qayta urinib ko'ring.",
      diaryTitle: "Mening kundaligim",
      diarySubtitle: "Shaxsiy yozuvlar, taxta lahzalari va rejalaringiz.",
      plansBtn: "📝 Rejalar",
      changePinBtn: "🔑 PINni o'zgartirish",
      logoutBtn: "🔒 Chiqish",
      plansHeading: "Mening rejalarim",
      planPlaceholder: "Yangi reja qo'shish...",
      addPlanBtn: "+ Qo'shish",
      noPlans: "Hozircha rejalar yo'q — birinchisini yuqorida qo'shing.",
      changePinHeading: "PIN-kodni o'zgartirish",
      oldPinPlaceholder: "Joriy PIN-kod",
      newPinPlaceholder: "Yangi PIN-kod (kamida 4 belgi)",
      saveNewPinBtn: "Yangi PINni saqlash",
      oldPinWrong: "Joriy PIN-kod noto'g'ri kiritildi.",
      newPinShort: "Yangi PIN-kod kamida 4 belgidan iborat bo'lishi kerak.",
      pinUpdated: "PIN-kod muvaffaqiyatli yangilandi!",
      newEntryHeading: "Yangi yozuv",
      entryTitlePlaceholder: "Yozuv sarlavhasi...",
      entryBodyPlaceholder: "Bugun nimalar haqida o'ylayapsiz?...",
      saveEntryBtn: "Yozuvni saqlash",
      noEntries: "Kundalik hozircha bo'sh. Birinchi yozuvni yozing yoki taxtadan lahza yuboring.",
      openMomentBtn: "🖼️ Lahzani ochish",
      deleteBtn: "O'chirish",
      momentTitle: "Kayfiyat taxtasidagi lahza",
      editBtn: "✏️ Tahrirlash",
      cancelBtn: "Bekor qilish",
      momentDescPlaceholder: "Lahza tavsifi...",
      saveChangesBtn: "💾 O'zgarishlarni saqlash",
      permBadge: "📱 Galereyaga ruxsat",
      permTitle: "Rasm va videolarga ruxsat berasizmi?",
      permDesc: "Sayt qurilmadagi galereya yoki fayllarni ochadi, toki tanlangan rasm yoki qisqa videoni taxtaga qo'sha olasiz.",
      audioPermBadge: "🎵 Audioga ruxsat",
      audioPermTitle: "Audio fayllarga ruxsat berasizmi?",
      audioPermDesc: "Sayt qurilmadagi audio fayllarni ochadi, toki o'z musiqangiz yoki ovozingizni qo'sha olasiz.",
      permDeny: "Ruxsat bermaslik",
      permAllow: "Ruxsat berish",
      notesPrefix: "Fikrlar va iqtiboslar: ",
      photosCount: "Taxtadagi galereya rasmlari: ",
      videosCount: "Taxtadagi galereya videolari: ",
      hasSketch: "Taxta chizmasi mavjud."
    },
    zh: {
      navBoard: "心情板",
      navMusic: "音乐",
      navDiary: "日记",
      themeLabel: "主题",
      langLabel: "网站语言",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 音乐",
      musicAppTitle: "音乐",
      musicAppSubtitle: "从设备添加音频，创建播放列表，伴随心情聆听。",
      musicAddTracksBtn: "➕ 添加曲目",
      musicNoTrack: "未选择曲目",
      playBtn: "▶️ 播放",
      pauseBtn: "⏸️ 暂停",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "播放进度",
      volumeLabel: "🔊",
      playlistHeading: "播放列表",
      clearPlaylistBtn: "清空列表",
      emptyPlaylist: "播放列表为空——点击“添加曲目”从设备选择音频。",
      nightOff: "🌙 夜间草稿",
      nightOn: "🌙 夜间：开启",
      boardTitle: "心情板",
      boardSubtitle: "添加便签、相册图片和视频，在画布上涂鸦，并将瞬间发送到日记。",
      notePlaceholder: "写下一句话或灵感...",
      addNoteBtn: "✍️ + 便签",
      addNoteShort: "+ 便签",
      pickMedia: "选择图片或视频",
      addMediaBtn: "✨ 添加到画布",
      addShort: "✨ 添加",
      drawOff: "✏️ 绘画",
      drawOn: "✏️ 绘画：开启",
      eraserBtn: "🧼 橡皮擦",
      fillBtn: "🪣 填充",
      colorTitle: "画笔颜色",
      colorLabel: "颜色：",
      sizeTitle: "画笔和橡皮擦粗细",
      sizeLabel: "粗细：",
      clearDrawingBtn: "🗑️ 清除涂鸦",
      sendToDiaryBtn: "💌 发送到日记",
      clearBoardBtn: "清空画布",
      pinLoginTitle: "登录私人日记",
      pinLoginSubtitle: "输入 PIN 码以查看你的日记。",
      pinCreateTitle: "为你的日记设置 PIN 码",
      pinCreateSubtitle: "每次进入时它将保护你的内容。",
      pinPlaceholder: "输入 PIN 码（至少 4 位）",
      pinConfirmPlaceholder: "再次输入 PIN 码",
      pinOpenBtn: "打开日记",
      pinCreateBtn: "创建 PIN 并进入",
      pinShortErr: "PIN 码至少需要 4 个字符。",
      pinMismatchErr: "两次输入的 PIN 码不一致。",
      pinWrongErr: "PIN 码错误，请重试。",
      diaryTitle: "我的日记",
      diarySubtitle: "私人记录、心情板瞬间和你的计划。",
      plansBtn: "📝 计划",
      changePinBtn: "🔑 修改 PIN",
      logoutBtn: "🔒 锁定",
      plansHeading: "我的计划",
      planPlaceholder: "添加新计划...",
      addPlanBtn: "+ 添加",
      noPlans: "还没有计划——在上方添加第一条吧。",
      changePinHeading: "修改 PIN 码",
      oldPinPlaceholder: "当前 PIN 码",
      newPinPlaceholder: "新 PIN 码（至少 4 位）",
      saveNewPinBtn: "保存新 PIN",
      oldPinWrong: "当前 PIN 码不正确。",
      newPinShort: "新 PIN 码至少需要 4 个字符。",
      pinUpdated: "PIN 码已成功更新！",
      newEntryHeading: "新日记",
      entryTitlePlaceholder: "日记标题...",
      entryBodyPlaceholder: "今天在想什么？...",
      saveEntryBtn: "保存日记",
      noEntries: "日记里还没有内容。写下第一篇日记，或从心情板发送一个瞬间。",
      openMomentBtn: "🖼️ 查看瞬间",
      deleteBtn: "删除",
      momentTitle: "心情板瞬间",
      editBtn: "✏️ 编辑",
      cancelBtn: "取消",
      momentDescPlaceholder: "瞬间描述...",
      saveChangesBtn: "💾 保存更改",
      permBadge: "📱 相册访问",
      permTitle: "允许访问照片和视频吗？",
      permDesc: "网站将打开你设备的相册或文件，方便你将照片或短视频添加到心情板。",
      audioPermBadge: "🎵 音频访问",
      audioPermTitle: "允许访问你的音频文件吗？",
      audioPermDesc: "网站将打开你设备上的音频文件，方便你选择自己的音乐或声音播放。",
      permDeny: "不允许",
      permAllow: "允许",
      notesPrefix: "想法与摘录：",
      photosCount: "画布上的相册照片：",
      videosCount: "画布上的相册视频：",
      hasSketch: "包含画布涂鸦。"
    },
    ko: {
      navBoard: "무드보드",
      navMusic: "음악",
      navDiary: "일기",
      themeLabel: "테마",
      langLabel: "사이트 언어",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 음악",
      musicAppTitle: "음악",
      musicAppSubtitle: "기기의 트랙을 추가하고 플레이리스트를 만들어 기분에 맞게 감상하세요.",
      musicAddTracksBtn: "➕ 트랙 추가",
      musicNoTrack: "선택된 트랙 없음",
      playBtn: "▶️ 재생",
      pauseBtn: "⏸️ 일시정지",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "재생 위치",
      volumeLabel: "🔊",
      playlistHeading: "플레이리스트",
      clearPlaylistBtn: "목록 지우기",
      emptyPlaylist: "플레이리스트가 비어 있습니다 — 기기에서 오디오를 고르려면 «트랙 추가»를 누르세요.",
      nightOff: "🌙 야간 초안",
      nightOn: "🌙 야간: 켜짐",
      boardTitle: "무드보드",
      boardSubtitle: "갤러리의 사진·동영상과 메모를 추가하고, 캔버스에 그림을 그린 뒤 일기로 보내세요.",
      notePlaceholder: "생각이나 문장을 적어보세요...",
      addNoteBtn: "✍️ + 메모",
      addNoteShort: "+ 메모",
      pickMedia: "사진 또는 동영상 선택",
      addMediaBtn: "✨ 캔버스에 추가",
      addShort: "✨ 추가",
      drawOff: "✏️ 그리기",
      drawOn: "✏️ 그리기: 켜짐",
      eraserBtn: "🧼 지우개",
      fillBtn: "🪣 채우기",
      colorTitle: "브러시 색상",
      colorLabel: "색상:",
      sizeTitle: "브러시 및 지우개 굵기",
      sizeLabel: "굵기:",
      clearDrawingBtn: "🗑️ 그림 지우기",
      sendToDiaryBtn: "💌 일기로 보내기",
      clearBoardBtn: "캔버스 지우기",
      pinLoginTitle: "일기장 잠금 해제",
      pinLoginSubtitle: "기록을 열려면 PIN 번호를 입력하세요.",
      pinCreateTitle: "일기장 PIN 번호 만들기",
      pinCreateSubtitle: "로그인할 때마다 기록을 안전하게 보호합니다.",
      pinPlaceholder: "PIN 입력 (4자 이상)",
      pinConfirmPlaceholder: "PIN 다시 입력",
      pinOpenBtn: "일기 열기",
      pinCreateBtn: "PIN 만들고 시작",
      pinShortErr: "PIN은 4자 이상이어야 합니다.",
      pinMismatchErr: "PIN 번호가 일치하지 않습니다.",
      pinWrongErr: "잘못된 PIN 번호입니다. 다시 시도하세요.",
      diaryTitle: "내 일기",
      diarySubtitle: "개인 기록, 보드 순간, 그리고 내 계획.",
      plansBtn: "📝 계획",
      changePinBtn: "🔑 PIN 변경",
      logoutBtn: "🔒 잠그기",
      plansHeading: "내 계획",
      planPlaceholder: "새 계획 추가...",
      addPlanBtn: "+ 추가",
      noPlans: "아직 계획이 없어요 — 위에서 첫 계획을 추가해보세요.",
      changePinHeading: "PIN 번호 변경",
      oldPinPlaceholder: "현재 PIN 번호",
      newPinPlaceholder: "새 PIN 번호 (4자 이상)",
      saveNewPinBtn: "새 PIN 저장",
      oldPinWrong: "현재 PIN 번호가 올바르지 않습니다.",
      newPinShort: "새 PIN은 4자 이상이어야 합니다.",
      pinUpdated: "PIN 번호가 변경되었습니다!",
      newEntryHeading: "새 일기 쓰기",
      entryTitlePlaceholder: "제목...",
      entryBodyPlaceholder: "오늘 어떤 생각이 드나요?...",
      saveEntryBtn: "일기 저장",
      noEntries: "아직 일기가 없습니다. 첫 일기를 쓰거나 무드보드에서 순간을 보내보세요.",
      openMomentBtn: "🖼️ 순간 보기",
      deleteBtn: "삭제",
      momentTitle: "무드보드 순간",
      editBtn: "✏️ 수정",
      cancelBtn: "취소",
      momentDescPlaceholder: "순간 설명...",
      saveChangesBtn: "💾 변경사항 저장",
      permBadge: "📱 갤러리 접근",
      permTitle: "사진 및 동영상 접근을 허용할까요?",
      permDesc: "선택한 사진이나 짧은 동영상을 무드보드에 추가할 수 있도록 기기 갤러리 또는 파일을 엽니다.",
      audioPermBadge: "🎵 오디오 접근",
      audioPermTitle: "오디오 파일 접근을 허용할까요?",
      audioPermDesc: "나만의 음악이나 소리를 선택해 재생할 수 있도록 기기의 오디오 파일을 엽니다.",
      permDeny: "허용 안 함",
      permAllow: "허용",
      notesPrefix: "생각과 문장: ",
      photosCount: "캔버스 갤러리 사진: ",
      videosCount: "캔버스 갤러리 동영상: ",
      hasSketch: "캔버스 그림이 포함되어 있습니다."
    },
    de: {
      navBoard: "Moodboard",
      navMusic: "Musik",
      navDiary: "Tagebuch",
      themeLabel: "Design",
      langLabel: "Seitensprache",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Musik",
      musicAppTitle: "Musik",
      musicAppSubtitle: "Füge Titel von deinem Gerät hinzu, erstelle eine Playlist und höre passend zur Stimmung.",
      musicAddTracksBtn: "➕ Titel hinzufügen",
      musicNoTrack: "Kein Titel gewählt",
      playBtn: "▶️ Abspielen",
      pauseBtn: "⏸️ Pause",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "Position",
      volumeLabel: "🔊",
      playlistHeading: "Playlist",
      clearPlaylistBtn: "Liste leeren",
      emptyPlaylist: "Playlist ist leer — tippe auf «Titel hinzufügen», um Audio vom Gerät zu wählen.",
      nightOff: "🌙 Nacht-Entwurf",
      nightOn: "🌙 Nacht: an",
      boardTitle: "Moodboard",
      boardSubtitle: "Füge Notizen, Fotos und Videos aus der Galerie hinzu, male auf der Leinwand und sende den Moment ins Tagebuch.",
      notePlaceholder: "Schreibe einen Gedanken oder ein Zitat...",
      addNoteBtn: "✍️ + Notiz",
      addNoteShort: "+ Notiz",
      pickMedia: "Foto oder Video wählen",
      addMediaBtn: "✨ Zur Leinwand",
      addShort: "✨ Hinzufügen",
      drawOff: "✏️ Malen",
      drawOn: "✏️ Malen: an",
      eraserBtn: "🧼 Radierer",
      fillBtn: "🪣 Füllen",
      colorTitle: "Pinsel-Farbe",
      colorLabel: "Farbe:",
      sizeTitle: "Pinsel- & Radierer-Stärke",
      sizeLabel: "Stärke:",
      clearDrawingBtn: "🗑️ Zeichnung löschen",
      sendToDiaryBtn: "💌 Ins Tagebuch senden",
      clearBoardBtn: "Leinwand leeren",
      pinLoginTitle: "Tagebuch-Login",
      pinLoginSubtitle: "Gib deine PIN ein, um deine Einträge zu öffnen.",
      pinCreateTitle: "Erstelle eine PIN für dein Tagebuch",
      pinCreateSubtitle: "Sie schützt deine Einträge bei jedem Öffnen.",
      pinPlaceholder: "PIN eingeben (mind. 4 Zeichen)",
      pinConfirmPlaceholder: "PIN wiederholen",
      pinOpenBtn: "Tagebuch öffnen",
      pinCreateBtn: "PIN erstellen & öffnen",
      pinShortErr: "Die PIN muss mindestens 4 Zeichen lang sein.",
      pinMismatchErr: "Die PINs stimmen nicht überein.",
      pinWrongErr: "Falsche PIN. Bitte versuche es erneut.",
      diaryTitle: "Mein Tagebuch",
      diarySubtitle: "Persönliche Einträge, Board-Momente und deine Pläne.",
      plansBtn: "📝 Pläne",
      changePinBtn: "🔑 PIN ändern",
      logoutBtn: "🔒 Sperren",
      plansHeading: "Meine Pläne",
      planPlaceholder: "Neuen Plan hinzufügen...",
      addPlanBtn: "+ Hinzufügen",
      noPlans: "Noch keine Pläne — füge oben den ersten hinzu.",
      changePinHeading: "PIN ändern",
      oldPinPlaceholder: "Aktuelle PIN",
      newPinPlaceholder: "Neue PIN (mind. 4 Zeichen)",
      saveNewPinBtn: "Neue PIN speichern",
      oldPinWrong: "Die aktuelle PIN ist falsch.",
      newPinShort: "Die neue PIN muss mindestens 4 Zeichen lang sein.",
      pinUpdated: "PIN erfolgreich aktualisiert!",
      newEntryHeading: "Neuer Eintrag",
      entryTitlePlaceholder: "Titel des Eintrags...",
      entryBodyPlaceholder: "Worüber denkst du heute nach?...",
      saveEntryBtn: "Eintrag speichern",
      noEntries: "Dein Tagebuch ist noch leer. Schreibe den ersten Eintrag oder sende einen Moment vom Moodboard.",
      openMomentBtn: "🖼️ Moment öffnen",
      deleteBtn: "Löschen",
      momentTitle: "Moodboard-Moment",
      editBtn: "✏️ Bearbeiten",
      cancelBtn: "Abbrechen",
      momentDescPlaceholder: "Beschreibung des Moments...",
      saveChangesBtn: "💾 Änderungen speichern",
      permBadge: "📱 Galeriezugriff",
      permTitle: "Zugriff auf Fotos und Videos erlauben?",
      permDesc: "Die Seite öffnet die Galerie oder Dateien deines Geräts, damit du ein Foto oder kurzes Video hinzufügen kannst.",
      audioPermBadge: "🎵 Audiozugriff",
      audioPermTitle: "Zugriff auf deine Audiodateien erlauben?",
      audioPermDesc: "Die Seite öffnet Audiodateien auf deinem Gerät, damit du eigene Musik oder Klänge abspielen kannst.",
      permDeny: "Nicht erlauben",
      permAllow: "Erlauben",
      notesPrefix: "Gedanken & Zitate: ",
      photosCount: "Galeriefotos auf der Leinwand: ",
      videosCount: "Galerievideos auf der Leinwand: ",
      hasSketch: "Enthält eine Zeichnung."
    },
    es: {
      navBoard: "Tablero de ánimo",
      navMusic: "Música",
      navDiary: "Diario",
      themeLabel: "Tema",
      langLabel: "Idioma del sitio",
      themeCoquette: "🎀 Coquette Pink",
      themeLavender: "🪻 Lavender Dream",
      themeMatcha: "🍵 Matcha Milk",
      themePeach: "🍑 Peach Sorbet",
      themeSky: "☁️ Baby Blue Sky",
      musicBtn: "🎵 Música",
      musicAppTitle: "Música",
      musicAppSubtitle: "Añade pistas desde tu dispositivo, arma tu lista y escucha según tu ánimo.",
      musicAddTracksBtn: "➕ Añadir pistas",
      musicNoTrack: "Sin pista seleccionada",
      playBtn: "▶️ Reproducir",
      pauseBtn: "⏸️ Pausa",
      shuffleBtn: "🔀",
      repeatBtn: "🔁",
      seekLabel: "Posición",
      volumeLabel: "🔊",
      playlistHeading: "Lista de reproducción",
      clearPlaylistBtn: "Vaciar lista",
      emptyPlaylist: "La lista está vacía — pulsa «Añadir pistas» para elegir audio de tu dispositivo.",
      nightOff: "🌙 Borrador nocturno",
      nightOn: "🌙 Noche: activa",
      boardTitle: "Tablero de ánimo",
      boardSubtitle: "Añade notas, fotos y videos de tu galería, dibuja en el lienzo y envía el momento a tu diario.",
      notePlaceholder: "Escribe un pensamiento o cita...",
      addNoteBtn: "✍️ + Nota",
      addNoteShort: "+ Nota",
      pickMedia: "Elegir foto o video",
      addMediaBtn: "✨ Añadir al lienzo",
      addShort: "✨ Añadir",
      drawOff: "✏️ Dibujar",
      drawOn: "✏️ Dibujando: on",
      eraserBtn: "🧼 Borrador",
      fillBtn: "🪣 Rellenar",
      colorTitle: "Color del pincel",
      colorLabel: "Color:",
      sizeTitle: "Grosor de pincel y borrador",
      sizeLabel: "Grosor:",
      clearDrawingBtn: "🗑️ Borrar dibujo",
      sendToDiaryBtn: "💌 Enviar al diario",
      clearBoardBtn: "Limpiar lienzo",
      pinLoginTitle: "Entrar al diario",
      pinLoginSubtitle: "Ingresa tu PIN para abrir tus notas.",
      pinCreateTitle: "Crea un PIN para tu diario",
      pinCreateSubtitle: "Protegerá tus entradas cada vez que entres.",
      pinPlaceholder: "Ingresa el PIN (mínimo 4 caracteres)",
      pinConfirmPlaceholder: "Repite el PIN",
      pinOpenBtn: "Abrir diario",
      pinCreateBtn: "Crear PIN y entrar",
      pinShortErr: "El PIN debe tener al menos 4 caracteres.",
      pinMismatchErr: "Los PIN no coinciden.",
      pinWrongErr: "PIN incorrecto. Inténtalo de nuevo.",
      diaryTitle: "Mi diario",
      diarySubtitle: "Notas personales, momentos del tablero y tus planes.",
      plansBtn: "📝 Planes",
      changePinBtn: "🔑 Cambiar PIN",
      logoutBtn: "🔒 Salir",
      plansHeading: "Mis planes",
      planPlaceholder: "Añadir un plan nuevo...",
      addPlanBtn: "+ Añadir",
      noPlans: "Aún no hay planes — añade el primero arriba.",
      changePinHeading: "Cambiar PIN",
      oldPinPlaceholder: "PIN actual",
      newPinPlaceholder: "Nuevo PIN (mínimo 4 caracteres)",
      saveNewPinBtn: "Guardar nuevo PIN",
      oldPinWrong: "El PIN actual es incorrecto.",
      newPinShort: "El nuevo PIN debe tener al menos 4 caracteres.",
      pinUpdated: "¡PIN actualizado con éxito!",
      newEntryHeading: "Nueva entrada",
      entryTitlePlaceholder: "Título de la entrada...",
      entryBodyPlaceholder: "¿En qué piensas hoy?...",
      saveEntryBtn: "Guardar entrada",
      noEntries: "Tu diario está vacío. Escribe tu primera entrada o envía un momento del tablero.",
      openMomentBtn: "🖼️ Ver momento",
      deleteBtn: "Eliminar",
      momentTitle: "Momento del tablero",
      editBtn: "✏️ Editar",
      cancelBtn: "Cancelar",
      momentDescPlaceholder: "Descripción del momento...",
      saveChangesBtn: "💾 Guardar cambios",
      permBadge: "📱 Acceso a galería",
      permTitle: "¿Permitir acceso a fotos y videos?",
      permDesc: "El sitio abrirá la galería o archivos de tu dispositivo para añadir una foto o video corto al tablero.",
      audioPermBadge: "🎵 Acceso a audio",
      audioPermTitle: "¿Permitir acceso a tus archivos de audio?",
      audioPermDesc: "El sitio abrirá los archivos de audio de tu dispositivo para reproducir tu propia música o sonido.",
      permDeny: "No permitir",
      permAllow: "Permitir",
      notesPrefix: "Pensamientos y citas: ",
      photosCount: "Fotos de galería en el lienzo: ",
      videosCount: "Videos de galería en el lienzo: ",
      hasSketch: "Incluye un dibujo del lienzo."
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.ru[key] || key;
  }

  let diaryUnlocked = false;
  let pendingFileInput = null;
  let pendingPermKind = "media";
  let drawingEnabled = false;
  let eraserEnabled = false;

  // Состояние приложения «Музыка»
  const playlist = [];
  let currentTrackIdx = -1;
  let shuffleEnabled = false;
  let repeatEnabled = false;
  const userAudioPlayer = new Audio();
  userAudioPlayer.volume = 0.8;

  const boardView = document.getElementById("boardView");
  const musicView = document.getElementById("musicView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navMusicBtn = document.getElementById("navMusicBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");

  const playerCurrentTitle = document.getElementById("playerCurrentTitle");
  const playerTimeLabel = document.getElementById("playerTimeLabel");
  const playerSeekInput = document.getElementById("playerSeekInput");
  const playerPlayPauseBtn = document.getElementById("playerPlayPauseBtn");
  const playerDisc = document.getElementById("playerDisc");
  const musicPlaylistEl = document.getElementById("musicPlaylist");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicTrackName = document.getElementById("musicTrackName");

  function formatDuration(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderPlaylist() {
    if (!musicPlaylistEl) return;
    musicPlaylistEl.innerHTML = "";

    if (!playlist.length) {
      const empty = document.createElement("li");
      empty.className = "subtitle";
      empty.textContent = t("emptyPlaylist");
      musicPlaylistEl.appendChild(empty);
      return;
    }

    playlist.forEach(function (track, idx) {
      const li = document.createElement("li");
      li.className = "playlist-item" + (idx === currentTrackIdx ? " active-track" : "");

      const titleSpan = document.createElement("span");
      titleSpan.className = "playlist-track-title";
      titleSpan.textContent = (idx === currentTrackIdx ? "🎧 " : "🎵 ") + track.name;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        removeTrackAt(idx);
      });

      li.addEventListener("click", function () {
        playTrackAt(idx, true);
      });

      li.append(titleSpan, delBtn);
      musicPlaylistEl.appendChild(li);
    });
  }

  function syncPlayerUI() {
    const activeTrack = currentTrackIdx >= 0 ? playlist[currentTrackIdx] : null;
    const playing = Boolean(activeTrack) && !userAudioPlayer.paused;

    if (playerCurrentTitle) {
      playerCurrentTitle.textContent = activeTrack ? activeTrack.name : t("musicNoTrack");
    }
    if (playerPlayPauseBtn) {
      playerPlayPauseBtn.textContent = playing ? t("pauseBtn") : t("playBtn");
    }
    if (playerDisc) {
      playerDisc.classList.toggle("spinning", playing);
    }
    if (musicToggleBtn) {
      musicToggleBtn.classList.toggle("hidden", !activeTrack);
      musicToggleBtn.textContent = playing ? "⏸️" : "▶️";
      musicToggleBtn.classList.toggle("active-tool", playing);
    }
    if (musicTrackName) {
      if (activeTrack) {
        musicTrackName.textContent = activeTrack.name;
        musicTrackName.classList.remove("hidden");
      } else {
        musicTrackName.classList.add("hidden");
      }
    }
    if (playerTimeLabel) {
      playerTimeLabel.textContent = formatDuration(userAudioPlayer.currentTime) + " / " + formatDuration(userAudioPlayer.duration);
    }
    if (playerSeekInput && isFinite(userAudioPlayer.duration) && userAudioPlayer.duration > 0) {
      playerSeekInput.value = String((userAudioPlayer.currentTime / userAudioPlayer.duration) * 100);
    } else if (playerSeekInput) {
      playerSeekInput.value = "0";
    }
    renderPlaylist();
  }

  function playTrackAt(idx, shouldPlay) {
    if (idx < 0 || idx >= playlist.length) {
      currentTrackIdx = -1;
      userAudioPlayer.pause();
      userAudioPlayer.removeAttribute("src");
      syncPlayerUI();
      return;
    }
    currentTrackIdx = idx;
    userAudioPlayer.src = playlist[idx].url;
    userAudioPlayer.loop = repeatEnabled;
    if (shouldPlay) {
      userAudioPlayer.play().then(syncPlayerUI).catch(syncPlayerUI);
    }
    syncPlayerUI();
  }

  function removeTrackAt(idx) {
    const removed = playlist[idx];
    if (removed && removed.url) {
      URL.revokeObjectURL(removed.url);
    }
    playlist.splice(idx, 1);

    if (!playlist.length) {
      currentTrackIdx = -1;
      userAudioPlayer.pause();
      userAudioPlayer.removeAttribute("src");
    } else if (idx === currentTrackIdx) {
      const nextIdx = Math.min(idx, playlist.length - 1);
      playTrackAt(nextIdx, !userAudioPlayer.paused);
    } else if (idx < currentTrackIdx) {
      currentTrackIdx -= 1;
    }
    syncPlayerUI();
  }

  function addFilesToPlaylist(fileList) {
    if (!fileList || !fileList.length) return;
    let firstAddedIdx = -1;
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!file) continue;
      const url = URL.createObjectURL(file);
      playlist.push({ name: file.name, url: url });
      if (firstAddedIdx === -1) firstAddedIdx = playlist.length - 1;
    }
    if (currentTrackIdx === -1 && firstAddedIdx !== -1) {
      playTrackAt(firstAddedIdx, true);
    } else {
      syncPlayerUI();
    }
  }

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

    syncPlayerUI();
    renderPlans();
    renderEntries();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // 1. Темы оформления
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

  // 2. Ночной черновик
  const nightBtn = document.getElementById("nightDraftBtn");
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

  // 3. Окно разрешения на доступ к фото/видео и к своим аудиофайлам
  const permModal = document.getElementById("mediaPermissionModal");
  const permBadgeEl = document.getElementById("permBadgeEl");
  const permTitleEl = document.getElementById("permTitleEl");
  const permDescEl = document.getElementById("permDescEl");
  const allowPermBtn = document.getElementById("allowMediaPermissionBtn");
  const denyPermBtn = document.getElementById("denyMediaPermissionBtn");

  function openPermissionModal(fileInputEl, kind) {
    pendingFileInput = fileInputEl;
    pendingPermKind = kind || "media";
    if (pendingPermKind === "audio") {
      permBadgeEl.textContent = t("audioPermBadge");
      permTitleEl.textContent = t("audioPermTitle");
      permDescEl.textContent = t("audioPermDesc");
    } else {
      permBadgeEl.textContent = t("permBadge");
      permTitleEl.textContent = t("permTitle");
      permDescEl.textContent = t("permDesc");
    }
    permModal.classList.add("open");
    permModal.setAttribute("aria-hidden", "false");
  }

  function closePermissionModal() {
    permModal.classList.remove("open");
    permModal.setAttribute("aria-hidden", "true");
    pendingFileInput = null;
  }

  allowPermBtn.addEventListener("click", function () {
    if (pendingPermKind === "audio") {
      localStorage.setItem(AUDIO_PERM_KEY, "granted");
    } else {
      localStorage.setItem(MEDIA_PERM_KEY, "granted");
    }
    const targetInput = pendingFileInput;
    closePermissionModal();
    if (targetInput) targetInput.click();
  });

  denyPermBtn.addEventListener("click", closePermissionModal);
  permModal.addEventListener("click", function (e) {
    if (e.target === permModal) closePermissionModal();
  });

  // 4. Загрузка своих аудиофайлов и управление приложением «Музыка»
  const audioFileInput = document.getElementById("audioFileInput");
  const musicPickBtn = document.getElementById("musicPickBtn");
  const musicAppAddBtn = document.getElementById("musicAppAddBtn");
  const playerPlayPauseBtnEl = document.getElementById("playerPlayPauseBtn");
  const playerPrevBtn = document.getElementById("playerPrevBtn");
  const playerNextBtn = document.getElementById("playerNextBtn");
  const playerShuffleBtn = document.getElementById("playerShuffleBtn");
  const playerRepeatBtn = document.getElementById("playerRepeatBtn");
  const playerVolumeInput = document.getElementById("playerVolumeInput");
  const playerVolumeValue = document.getElementById("playerVolumeValue");
  const clearPlaylistBtn = document.getElementById("clearPlaylistBtn");

  function triggerAudioPicker() {
    if (localStorage.getItem(AUDIO_PERM_KEY) === "granted") {
      audioFileInput.click();
    } else {
      openPermissionModal(audioFileInput, "audio");
    }
  }

  if (musicPickBtn && audioFileInput) {
    musicPickBtn.addEventListener("click", triggerAudioPicker);
    audioFileInput.addEventListener("change", function () {
      addFilesToPlaylist(audioFileInput.files);
      audioFileInput.value = "";
    });
  }

  if (musicAppAddBtn) {
    musicAppAddBtn.addEventListener("click", triggerAudioPicker);
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", function () {
      if (currentTrackIdx === -1 && playlist.length) {
        playTrackAt(0, true);
        return;
      }
      if (!playlist.length) return;
      if (userAudioPlayer.paused) {
        userAudioPlayer.play().then(syncPlayerUI).catch(syncPlayerUI);
      } else {
        userAudioPlayer.pause();
        syncPlayerUI();
      }
    });
  }

  if (playerPlayPauseBtnEl) {
    playerPlayPauseBtnEl.addEventListener("click", function () {
      if (!playlist.length) return;
      if (currentTrackIdx === -1) {
        playTrackAt(0, true);
        return;
      }
      if (userAudioPlayer.paused) {
        userAudioPlayer.play().then(syncPlayerUI).catch(syncPlayerUI);
      } else {
        userAudioPlayer.pause();
        syncPlayerUI();
      }
    });
  }

  if (playerPrevBtn) {
    playerPrevBtn.addEventListener("click", function () {
      if (!playlist.length) return;
      const prevIdx = currentTrackIdx <= 0 ? playlist.length - 1 : currentTrackIdx - 1;
      playTrackAt(prevIdx, true);
    });
  }

  if (playerNextBtn) {
    playerNextBtn.addEventListener("click", function () {
      if (!playlist.length) return;
      if (shuffleEnabled && playlist.length > 1) {
        let rand = Math.floor(Math.random() * playlist.length);
        if (rand === currentTrackIdx) rand = (currentTrackIdx + 1) % playlist.length;
        playTrackAt(rand, true);
      } else {
        const nextIdx = (currentTrackIdx + 1) % playlist.length;
        playTrackAt(nextIdx, true);
      }
    });
  }

  if (playerShuffleBtn) {
    playerShuffleBtn.addEventListener("click", function () {
      shuffleEnabled = !shuffleEnabled;
      playerShuffleBtn.classList.toggle("active-tool", shuffleEnabled);
    });
  }

  if (playerRepeatBtn) {
    playerRepeatBtn.addEventListener("click", function () {
      repeatEnabled = !repeatEnabled;
      userAudioPlayer.loop = repeatEnabled;
      playerRepeatBtn.classList.toggle("active-tool", repeatEnabled);
    });
  }

  if (playerSeekInput) {
    playerSeekInput.addEventListener("input", function () {
      if (!isFinite(userAudioPlayer.duration) || userAudioPlayer.duration <= 0) return;
      const pct = Number(playerSeekInput.value) || 0;
      userAudioPlayer.currentTime = (pct / 100) * userAudioPlayer.duration;
      syncPlayerUI();
    });
  }

  if (playerVolumeInput) {
    playerVolumeInput.addEventListener("input", function () {
      const volPct = Math.max(0, Math.min(100, Number(playerVolumeInput.value) || 0));
      userAudioPlayer.volume = volPct / 100;
      if (playerVolumeValue) playerVolumeValue.textContent = volPct + "%";
    });
  }

  if (clearPlaylistBtn) {
    clearPlaylistBtn.addEventListener("click", function () {
      playlist.forEach(function (tr) {
        if (tr.url) URL.revokeObjectURL(tr.url);
      });
      playlist.length = 0;
      currentTrackIdx = -1;
      userAudioPlayer.pause();
      userAudioPlayer.removeAttribute("src");
      syncPlayerUI();
    });
  }

  userAudioPlayer.addEventListener("timeupdate", syncPlayerUI);
  userAudioPlayer.addEventListener("loadedmetadata", syncPlayerUI);
  userAudioPlayer.addEventListener("play", syncPlayerUI);
  userAudioPlayer.addEventListener("pause", syncPlayerUI);
  userAudioPlayer.addEventListener("ended", function () {
    if (repeatEnabled) return;
    if (!playlist.length) {
      syncPlayerUI();
      return;
    }
    if (shuffleEnabled && playlist.length > 1) {
      let rand = Math.floor(Math.random() * playlist.length);
      if (rand === currentTrackIdx) rand = (currentTrackIdx + 1) % playlist.length;
      playTrackAt(rand, true);
    } else if (currentTrackIdx + 1 < playlist.length) {
      playTrackAt(currentTrackIdx + 1, true);
    } else {
      syncPlayerUI();
    }
  });

  function setupMediaPicker(fileInputEl, labelEl, textEl) {
    labelEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (localStorage.getItem(MEDIA_PERM_KEY) === "granted") {
        fileInputEl.click();
      } else {
        openPermissionModal(fileInputEl, "media");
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

  // 5. Навигация между Доской, Музыкой, ПИН-экраном и Дневником
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  function setActiveNav(activeBtn) {
    [navBoardBtn, navMusicBtn, navDiaryBtn].forEach(function (btn) {
      if (btn) btn.classList.toggle("active", btn === activeBtn);
    });
  }

  function showBoardView() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    musicView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    setActiveNav(navBoardBtn);
    syncDrawCanvasSize();
  }

  function showMusicView() {
    diaryUnlocked = false;
    boardView.classList.add("hidden");
    musicView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    setActiveNav(navMusicBtn);
    syncPlayerUI();
  }

  function showPinGate() {
    boardView.classList.add("hidden");
    musicView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    setActiveNav(navDiaryBtn);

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
    musicView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    setActiveNav(navDiaryBtn);
    renderPlans();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoardView);
  if (navMusicBtn) navMusicBtn.addEventListener("click", showMusicView);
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

  // 6. Смена ПИН-кода и блок Планов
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

  // 7. Холст элементов (мышь + тач для телефона/планшета)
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
      } else {
        const txt = document.createElement("div");
        txt.textContent = item.content || "";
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
          if (!e.target.closest(".tool-btn") && e.target.tagName !== "VIDEO") {
            startDrag(e.clientX, e.clientY);
          }
        });
        document.addEventListener("mousemove", function (e) {
          moveDrag(e.clientX, e.clientY);
        });
        document.addEventListener("mouseup", endDrag);

        el.addEventListener("touchstart", function (e) {
          if (!e.target.closest(".tool-btn") && e.target.tagName !== "VIDEO" && e.touches[0]) {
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

  // 8. Рисование, ластик и заливка холста
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");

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

  // 9. Записи дневника и модальное окно моментов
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
    const clean = (content || "").trim();
    if (!clean) return;
    activeModalItems.push({
      id: Date.now() + Math.random(),
      type: type,
      content: clean,
      x: 24 + ((activeModalItems.length * 30) % 240),
      y: 24 + ((activeModalItems.length * 24) % 180),
      rot: 0,
      scale: 1
    });
    refreshModalCanvas();
  }

  document.getElementById("modalAddNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("modalNoteInput");
    addItemToModal("note", inp.value);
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

  // 10. Живая доска настроения
  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    localStorage.setItem(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    renderItemsIntoCanvas(itemsLayer, items, { editable: true, onChange: saveItems });
  }

  function addItem(type, content) {
    const clean = (content || "").trim();
    if (!clean) return;
    setDrawingMode(false);
    items.push({
      id: Date.now() + Math.random(),
      type: type,
      content: clean,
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
    addItem("note", inp.value);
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
    items = [];
    saveItems();
    renderBoard();
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawingMode(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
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
    const drawingSnapshot = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;

    const parts = [];
    if (notes.length) parts.push(t("notesPrefix") + notes.join(", "));
    if (imgs > 0) parts.push(t("photosCount") + imgs);
    if (vids > 0) parts.push(t("videosCount") + vids);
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
