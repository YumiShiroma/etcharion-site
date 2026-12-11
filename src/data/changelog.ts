export type ChangelogTag =
  | "UI"
  | "DFM"
  | "Panel"
  | "Stencil"
  | "Reports"
  | "Performance"
  | "Files"
  | "Export";

export interface ChangelogEntry {
  stage: string;
  tag: ChangelogTag;
  title: { en: string; ru: string };
  body: { en: string; ru: string };
}

// Public-safe entries only: behaviour, not a customer's board, path or count.
// The stage numbers are the program's own; docs/metrics-log.md is the source
// of record. Wording is edited for the site.
export const changelog: ChangelogEntry[] = [
  {
    stage: "0.0.1223",
    tag: "Performance",
    title: {
      en: "Multisampling follows the adapter, not a guess",
      ru: "Мультисэмплинг следует за адаптером, а не за догадкой",
    },
    body: {
      en: "The canvas asks the device which sample counts it actually supports, falls back 4 → 2 → 1, and writes the achieved count and render scale to the startup log. The old path validated against the WebGPU minimum set and could ask for a count the device then rejected.",
      ru: "Полотно спрашивает у устройства, какие кратности сэмплов оно действительно поддерживает, откатывается 4 → 2 → 1 и пишет достигнутую кратность и масштаб рендера в журнал запуска. Старый путь проверял только минимум WebGPU и мог запросить кратность, которую устройство затем отклоняло.",
    },
  },
  {
    stage: "0.0.1222",
    tag: "Performance",
    title: {
      en: "Render scale and MSAA are settings",
      ru: "Масштаб рендера и MSAA стали настройками",
    },
    body: {
      en: "The canvas draws through an offscreen multisampled target. Preferences → Performance offers render scale 1.0 / 1.5 / 2.0 and multisampling Off / 2x / 4x, saved in the layout; picking stays on the screen rectangle.",
      ru: "Полотно рисует через offscreen-цель с мультисэмплингом. «Настройки → Производительность» предлагают масштаб рендера 1.0 / 1.5 / 2.0 и мультисэмплинг «Выкл» / 2x / 4x; значения сохраняются в раскладке, а выбор объектов остаётся по экранному прямоугольнику.",
    },
  },
  {
    stage: "0.0.1218",
    tag: "UI",
    title: {
      en: "One set of theme tokens across the chrome",
      ru: "Единые токены темы для всего интерфейса",
    },
    body: {
      en: "Theme gains info, ok, warn, danger and scrim tokens. The command palette, export cards, aperture preview and state, stackup validation, topic captions, panel badges, canvas HUD, DFM labels, origin marks and the stencil dialog now read those tokens instead of hardcoded colours.",
      ru: "У темы появились токены info, ok, warn, danger и scrim. Палитра команд, карточки экспорта, предпросмотр и состояние апертуры, проверка стеков, подписи разделов, значки панели, HUD полотна, подписи DFM, метки начал координат и диалог трафарета теперь читают эти токены вместо жёстко заданных цветов.",
    },
  },
  {
    stage: "0.0.1217",
    tag: "UI",
    title: {
      en: "Apply is amber; selection has one edge",
      ru: "«Применить» янтарная; у выбора один контур",
    },
    body: {
      en: "The primary Apply button takes the accent fill while there is something to write and the soft surface when disabled. Selected chips, focused fields and row bands use solid amber, so the same selection no longer reads as two different edges.",
      ru: "Основная кнопка «Применить» получает янтарную заливку, пока есть что записывать, и мягкую поверхность в disabled. Выбранные чипы, поля в фокусе и полосы строк используют сплошной янтарный, поэтому один и тот же выбор больше не выглядит как два разных контура.",
    },
  },
  {
    stage: "0.0.1216",
    tag: "UI",
    title: {
      en: "The soft accent is opaque",
      ru: "Мягкий акцент стал непрозрачным",
    },
    body: {
      en: "Selected rows, cards, chips and text selection use one opaque tint in each theme. The translucent fill used to blend with whatever sat behind it, so the same selection read differently over a field and over a panel.",
      ru: "Выбранные строки, карточки, чипы и выделение текста используют один непрозрачный оттенок в каждой теме. Полупрозрачная заливка смешивалась с тем, что было позади, и один и тот же выбор читался по-разному на поле и на панели.",
    },
  },
  {
    stage: "0.0.1213",
    tag: "Files",
    title: {
      en: "Autosave, GPU choice and preference pages that fit",
      ru: "Автосохранение, выбор GPU и настройки, которые помещаются",
    },
    body: {
      en: "Files adds autosave with an interval, copies kept and Restore latest. Performance adds a GPU choice applied at the next launch. Editing, Files and Performance stack their columns below 720 points and keep the shortcut heading above its list.",
      ru: "«Файлы» получают автосохранение с интервалом, числом копий и «Восстановить последнюю». «Производительность» получает выбор GPU, применяемый при следующем запуске. «Правка», «Файлы» и «Производительность» складывают колонки ниже 720 точек, а заголовок клавиш остаётся над списком.",
    },
  },
  {
    stage: "0.0.1211",
    tag: "Files",
    title: {
      en: "Preferences use the chosen page layouts",
      ru: "Настройки используют выбранные макеты страниц",
    },
    body: {
      en: "Editing is two columns with pointer, zoom, selection and snapping on the left and a searchable shortcut list on the right. Files is four cards, and Performance shows V-Sync, panel cache, adapter, frame median, fps, objects and a frame-time graph.",
      ru: "«Правка» — две колонки: указатель, масштаб, выбор и привязки слева, список клавиш с поиском справа. «Файлы» — четыре карточки, «Производительность» показывает V-Sync, кэш панелей, адаптер, медиану кадра, fps, объекты и график времени кадра.",
    },
  },
  {
    stage: "0.0.1207",
    tag: "UI",
    title: {
      en: "Midnight and Light get their own palettes",
      ru: "У Midnight и Light свои палитры",
    },
    body: {
      en: "Midnight is a cooler navy instead of a near-copy of Dark. Light moves the panel to white, the canvas to a cooler grey and the text a step darker, so a control, its edge and its label separate without hover. Amber stays the accent.",
      ru: "Midnight стал более холодным синим вместо почти копии Dark. Light переводит панель в белый, полотно — в более холодный серый, а текст — на шаг темнее, чтобы контрол, его край и подпись разделялись без наведения. Янтарный остаётся акцентом.",
    },
  },
  {
    stage: "0.0.1206",
    tag: "Reports",
    title: {
      en: "Reports print opens a preview first",
      ru: "Печать отчёта сначала открывает предпросмотр",
    },
    body: {
      en: "The preview shows the fixed-width sheet the printer receives, and its Print sends it to CUPS. Without CUPS the preview still opens with Print disabled, so a missing print service is not a missing report.",
      ru: "Предпросмотр показывает лист фиксированной ширины, который получит принтер, а кнопка «Печать» отправляет его в CUPS. Без CUPS предпросмотр всё равно открывается, а печать отключена: отсутствие службы печати не прячет отчёт.",
    },
  },
  {
    stage: "0.0.1205",
    tag: "Reports",
    title: {
      en: "Report a problem shows the log it has",
      ru: "«Сообщить о проблеме» показывает журнал",
    },
    body: {
      en: "The preview carries 200 lines of startup.log, says how many it kept, opens at the newest line, and the actions are a bottom panel so the preview fills the window.",
      ru: "Предпросмотр несёт 200 строк startup.log, сообщает, сколько их сохранилось, открывается на последней строке, а действия вынесены в нижнюю панель, чтобы предпросмотр занимал окно.",
    },
  },
  {
    stage: "0.0.1203",
    tag: "UI",
    title: {
      en: "Resting controls keep a surface and an edge",
      ru: "Контролы в покое сохраняют поверхность и край",
    },
    body: {
      en: "Buttons and combo boxes were flat until the pointer hovered them, so in Dark a control disappeared into the panel. The field fill and the panel stroke now read at rest in Dark, Midnight and Light.",
      ru: "Кнопки и комбобоксы были плоскими до наведения, и в Dark контрол исчезал в панели. Заливка поля и контур панели теперь читаются в покое в Dark, Midnight и Light.",
    },
  },
  {
    stage: "0.0.1201",
    tag: "UI",
    title: {
      en: "The Parts table sorts by column",
      ru: "Таблица деталей сортируется по столбцу",
    },
    body: {
      en: "A double click on a caption walks board order, ascending, descending and back. References compare naturally (C2 before C10), positions and angles numerically, and the side order is Bottom, Inner, None, Top.",
      ru: "Двойной щелчок по заголовку перебирает порядок платы, возрастание, убывание и возврат. Обозначения сравниваются естественно (C2 раньше C10), позиции и углы — численно, а стороны идут в порядке Bottom, Inner, None, Top.",
    },
  },
  {
    stage: "0.0.1193",
    tag: "Panel",
    title: {
      en: "Delete tabs as a set",
      ru: "Удаление мостиков как набора",
    },
    body: {
      en: "The command is armed first, the tabs are picked second and the right button confirms. Every picked tab is outlined, and all of them are removed in one undo step.",
      ru: "Сначала взводится команда, затем выбираются мостики, а подтверждает правая кнопка. Каждый выбранный мостик обведён, и все они удаляются одним шагом отмены.",
    },
  },
  {
    stage: "0.0.1180",
    tag: "Panel",
    title: {
      en: "The stored panel is a full board",
      ru: "Сохранённая панель — полноценная плата",
    },
    body: {
      en: "Move, copy, mirror, align, trim, oversize, quick part, drawing, placement and the aperture tools edit a panel. Each document — source, panel and stencil — has its own undo stack and saved-depth marker.",
      ru: "Перемещение, копия, отражение, выравнивание, обрезка, увеличение, быстрая деталь, чертёж, размещение и апертуры правят панель. У каждого документа — исходника, панели и трафарета — своя история отмены и своя отметка сохранённой глубины.",
    },
  },
  {
    stage: "0.0.1174",
    tag: "Stencil",
    title: {
      en: "Stencil is a document of its own",
      ru: "Трафарет — отдельный документ",
    },
    body: {
      en: "Entering the mode copies the target, source or panel, and every paste, opening, fiducial and drawing edit lands in that copy. CAM and DFM keep editing the source and never see it; the copy is stored in the project and restored on open.",
      ru: "Вход в режим копирует цель — исходник или панель, — и каждая правка пасты, окна, фидуциала и чертежа попадает в копию. CAM и DFM продолжают править исходник и её не видят; копия хранится в проекте и восстанавливается при открытии.",
    },
  },
  {
    stage: "0.0.1171",
    tag: "Export",
    title: {
      en: "Drill format is a choice",
      ru: "Формат сверловки — это выбор",
    },
    body: {
      en: "Auto (3:3 in millimetres, 2:4 in inches), 2:4 or 3:3 applies to the file-format header and the fixed field itself. The dialog shows the group after the zeros, and the CLI takes --drill-format auto|2:4|3:3.",
      ru: "«Авто» (3:3 в миллиметрах, 2:4 в дюймах), 2:4 или 3:3 применяется к заголовку формата и к самому полю. Диалог показывает группу после нулей, а CLI принимает --drill-format auto|2:4|3:3.",
    },
  },
  {
    stage: "0.0.1170",
    tag: "Export",
    title: {
      en: "A third Gerber naming scheme: KiCad",
      ru: "Третья схема имён Gerber: KiCad",
    },
    body: {
      en: "Besides as-the-layer and Protel, names can follow KiCad: -F_Cu, -B_Cu, -In1_Cu, -F_Paste, -Edge_Cuts, -PTH.drl and -NPTH.drl. The CLI takes --gerber-names kicad.",
      ru: "Кроме «как у слоя» и Protel имена могут следовать KiCad: -F_Cu, -B_Cu, -In1_Cu, -F_Paste, -Edge_Cuts, -PTH.drl и -NPTH.drl. CLI принимает --gerber-names kicad.",
    },
  },
  {
    stage: "0.0.1167",
    tag: "Export",
    title: {
      en: "The CLI export takes the dialog's options",
      ru: "Экспорт в CLI принимает параметры диалога",
    },
    body: {
      en: "Units, Gerber precision and names, X2 attributes, drill zeros, one-file drill, G85 slots and DXF units are flags. Without flags the bytes stay the pinned defaults; an unknown option or value exits with code 2.",
      ru: "Единицы, точность и имена Gerber, атрибуты X2, нули сверловки, один файл, слоты G85 и единицы DXF — это флаги. Без флагов байты остаются закреплёнными по умолчанию; неизвестный параметр или значение завершает работу с кодом 2.",
    },
  },
];
