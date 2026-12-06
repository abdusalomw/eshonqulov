// 2D obyektlar uchun SVG chizmalar
const OBJECT_SVG = {
    questionBoard: `
        <svg width="130" height="125" viewBox="0 0 130 125">
            <rect x="20" y="95" width="8" height="30" fill="#475569"/>
            <rect x="102" y="95" width="8" height="30" fill="#475569"/>
            <rect x="8" y="12" width="114" height="85" rx="5" fill="#09151e" stroke="#00ff88" stroke-width="2.5"/>
            <rect x="16" y="20" width="98" height="16" fill="#00ff88" fill-opacity="0.2"/>
            <text x="65" y="31" fill="#00ff88" font-size="9" font-weight="bold" text-anchor="middle">SAVOL TAXTACHASI</text>
            <line x1="22" y1="48" x2="105" y2="48" stroke="#38bdf8" stroke-width="2"/>
            <line x1="22" y1="60" x2="92" y2="60" stroke="#94a3b8" stroke-width="2"/>
            <line x1="22" y1="72" x2="98" y2="72" stroke="#94a3b8" stroke-width="2"/>
            <text x="65" y="88" fill="#ffbe0b" font-size="8" text-anchor="middle">[O'QISH UCHUN BOSING]</text>
        </svg>`,
    ticketBooth: `
        <svg width="105" height="125" viewBox="0 0 110 130">
            <rect x="10" y="15" width="90" height="115" rx="4" fill="#1e293b" stroke="#475569" stroke-width="2"/>
            <rect x="10" y="15" width="90" height="18" fill="#ff2a55"/>
            <text x="55" y="27" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">CHIPTAXONA</text>
            <rect x="24" y="42" width="62" height="42" rx="3" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5"/>
            <rect x="30" y="92" width="50" height="6" fill="#64748b"/>
        </svg>`,
    workerRoom: `
        <svg width="95" height="130" viewBox="0 0 95 135">
            <rect x="12" y="10" width="71" height="125" rx="3" fill="#273244" stroke="#64748b" stroke-width="2"/>
            <rect x="20" y="22" width="55" height="16" fill="#090d16" stroke="#ffbe0b"/>
            <text x="47.5" y="33" fill="#ffbe0b" font-size="7.5" font-weight="bold" text-anchor="middle">XODIMLAR XONASI</text>
            <rect x="22" y="48" width="51" height="35" fill="#1e293b" stroke="#475569"/>
            <circle cx="72" cy="82" r="4" fill="#00ff88"/>
        </svg>`,
    container: `
        <svg width="110" height="90" viewBox="0 0 115 95">
            <rect x="8" y="15" width="99" height="78" rx="3" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
            <line x1="30" y1="15" x2="30" y2="93" stroke="#0f294a" stroke-width="3"/>
            <line x1="57" y1="15" x2="57" y2="93" stroke="#0f294a" stroke-width="3"/>
            <line x1="84" y1="15" x2="84" y2="93" stroke="#0f294a" stroke-width="3"/>
            <rect x="35" y="40" width="45" height="16" fill="#090d16"/>
            <text x="57.5" y="51" fill="#38bdf8" font-size="8" text-anchor="middle">CARGO BOX</text>
        </svg>`
};

// Har bir bekat uchun 2D me'moriy fon
function getStationArchitectureSVG(line, idx) {
    const accent = line === "chilonzor" ? "#ff2a55" : "#00a8ff";
    if (idx % 3 === 0) {
        return `<svg width="100%" height="100%" preserveAspectRatio="none">
            <rect width="100%" height="100%" fill="#0d1420"/>
            <rect x="10%" y="0" width="4%" height="92%" fill="#182234" stroke="#283548"/>
            <rect x="48%" y="0" width="4%" height="92%" fill="#182234" stroke="#283548"/>
            <rect x="86%" y="0" width="4%" height="92%" fill="#182234" stroke="#283548"/>
            <line x1="0" y1="68" x2="100%" y2="68" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/>
        </svg>`;
    } else if (idx % 3 === 1) {
        return `<svg width="100%" height="100%" preserveAspectRatio="none">
            <rect width="100%" height="100%" fill="#0b111c"/>
            <path d="M 60,320 L 60,115 Q 210,25 360,115 L 360,320" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.35"/>
            <path d="M 440,320 L 440,115 Q 590,25 740,115 L 740,320" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.35"/>
        </svg>`;
    } else {
        return `<svg width="100%" height="100%" preserveAspectRatio="none">
            <rect width="100%" height="100%" fill="#0f1726"/>
            <line x1="0" y1="64" x2="100%" y2="64" stroke="${accent}" stroke-width="3" stroke-opacity="0.5"/>
            <rect x="14%" y="95" width="72%" height="115" rx="8" fill="#141e30" stroke="#1e293b"/>
        </svg>`;
    }
}

// =========================================================
// 1. CHILONZOR YO'LI (13 BEKAT — CTF{...} FORMAT SAQLANGAN)
// =========================================================
const chilonzorStations = [
    {
        id: "ch-1", line: "chilonzor", name: "Chinor",
        x: 130, y: 620, labelPos: "right",
        category: "INTRO / OSINT",
        formatHint: "CTF{...}",
        questionHTML: "Yo'nalishning birinchi bekati. Yuk konteyneri ichida unutilgan chipta raqami yozilgan: <div class='code-snippet'>CTF{chinor_2026_start}</div>",
        plainAnswer: "CTF{chinor_2026_start}",
        caseSensitive: true
    },
    {
        id: "ch-2", line: "chilonzor", name: "Olmazor",
        x: 130, y: 535, labelPos: "left",
        category: "WEB / INSPECT",
        formatHint: "CTF{...}",
        questionHTML: "Xodimlar xonasi eshigi qulflangan. Brauzerda <b>F12 (Inspect Element)</b> ochib, yashirin atributni toping.<div id='olmazor-secret' data-flag='CTF{inspect_dom_node}' style='display:none'></div>",
        plainAnswer: "CTF{inspect_dom_node}",
        caseSensitive: true
    },
    {
        id: "ch-3", line: "chilonzor", name: "Chilonzor",
        x: 130, y: 455, labelPos: "left",
        category: "CRYPTO / BASE64",
        formatHint: "CTF{...}",
        questionHTML: "Chiptaxona chekidagi Base64 kodni oddiy matnga dekodlang:<div class='code-snippet'>Q1RGe2NoaWxvbnpvcl9iNjRfb2t9</div>",
        plainAnswer: "CTF{chilonzor_b64_ok}",
        caseSensitive: true
    },
    {
        id: "ch-4", line: "chilonzor", name: "Mirzo Ulug'bek",
        x: 130, y: 375, labelPos: "left",
        category: "CRYPTO / CAESAR",
        formatHint: "CTF{...}",
        questionHTML: "Har bir lotin harfi alifboda 3 ta oldinga surilgan (Caesar +3). Asl flagni tiklang:<div class='code-snippet'>FWI{fdhvdu_vkliw_rn}</div>",
        plainAnswer: "CTF{caesar_shift_ok}",
        caseSensitive: true
    },
    {
        id: "ch-5", line: "chilonzor", name: "Novza",
        x: 175, y: 325, labelPos: "left",
        category: "MISC / REVERSE",
        formatHint: "CTF{...}",
        questionHTML: "Terminal xotirasida parol teskari tartibda yozilgan:<div class='code-snippet'>}ko_esrever_azvon{FTC</div>",
        plainAnswer: "CTF{novza_reverse_ok}",
        caseSensitive: true
    },
    {
        id: "ch-6", line: "chilonzor", name: "Milliy bog'",
        x: 220, y: 275, labelPos: "left",
        category: "ENCODING / HEX",
        formatHint: "CTF{...}",
        questionHTML: "16-lik (Hex) sanoq tizimidagi kodni ASCII matnga aylantiring:<div class='code-snippet'>4354467b6865785f7061726b5f636f64657d</div>",
        plainAnswer: "CTF{hex_park_code}",
        caseSensitive: true
    },
    {
        id: "ch-7", line: "chilonzor", name: "Xalqlar do'stligi",
        x: 335, y: 260, labelPos: "bottom",
        category: "WEB / CONSOLE",
        formatHint: "CTF{...}",
        questionHTML: "Brauzer konsolini (<b>F12 -> Console</b>) oching va sahifani yangilang yoki taxtachani bosing — tizim logida flag chiqadi.",
        onOpen: () => console.log("%c[XALQLAR DO'STLIGI]: CTF{console_log_active}", "color:#00ff88;font-size:15px;font-weight:bold;"),
        plainAnswer: "CTF{console_log_active}",
        caseSensitive: true
    },
    {
        id: "ch-8", line: "chilonzor", name: "Paxtakor",
        x: 450, y: 245, labelPos: "bottom",
        category: "ENCODING / BINARY",
        formatHint: "CTF{...}",
        questionHTML: "8-bitli ikkilik (Binary) kodni matnga o'giring:<div class='code-snippet'>01000011 01010100 01000110 01111011 01110000 01100001 01111000 01110100 01100001 01101011 01101111 01110010 01011111 01100010 01101001 01101110 01111101</div>",
        plainAnswer: "CTF{paxtakor_bin}",
        caseSensitive: true
    },
    {
        id: "ch-9", line: "chilonzor", name: "Mustaqillik maydoni",
        x: 540, y: 260, labelPos: "bottom",
        category: "FORENSICS / META",
        formatHint: "CTF{...}",
        questionHTML: "Arxiv hujjati metama'lumotlari:<br>Fayl: <code>report_2026.pdf</code><br>Author: <code>CTF{meta_square_ok}</code>",
        plainAnswer: "CTF{meta_square_ok}",
        caseSensitive: true
    },
    {
        id: "ch-10", line: "chilonzor", name: "Amir Temur xiyoboni",
        x: 630, y: 275, labelPos: "bottom",
        category: "CRYPTO / ROT13",
        formatHint: "CTF{...}",
        questionHTML: "ROT13 shifrlangan yozuvni oching:<div class='code-snippet'>PGS{nzve_grzhe_13}</div>",
        plainAnswer: "CTF{amir_temur_13}",
        caseSensitive: true
    },
    {
        id: "ch-11", line: "chilonzor", name: "Hamid Olimjon",
        x: 725, y: 248, labelPos: "top",
        category: "WEB / COOKIES",
        formatHint: "CTF{...}",
        questionHTML: "Brauzeringizga <code>metro_token</code> nomli Cookie yozildi. <b>DevTools -> Application -> Cookies</b> bo'limidan qiymatini oling.",
        onOpen: () => { document.cookie = "metro_token=CTF{cookie_pass_ok}; path=/"; },
        plainAnswer: "CTF{cookie_pass_ok}",
        caseSensitive: true
    },
    {
        id: "ch-12", line: "chilonzor", name: "Pushkin",
        x: 925, y: 168, labelPos: "bottom",
        category: "WEB / URL ENCODE",
        formatHint: "CTF{...}",
        questionHTML: "URL-kodlangan so'rovni dekodlang:<div class='code-snippet'>CTF%7Bpushkin_url_ok%7D</div>",
        plainAnswer: "CTF{pushkin_url_ok}",
        caseSensitive: true
    },
    {
        id: "ch-13", line: "chilonzor", name: "Buyuk Ipak Yo'li",
        x: 1030, y: 115, labelPos: "right",
        category: "FINAL / MULTI-STAGE",
        formatHint: "CTF{...}",
        questionHTML: "Avval satrni teskari o'giring (Reverse), so'ng Base64 dan dekodlang:<div class='code-snippet'>=0TZ2AjM2ITM19Gdh12by9mYyV2bz9mcjl2Zh1WZlR3Y</div>",
        plainAnswer: "CTF{chilonzor_master_2026}",
        caseSensitive: true
    }
];

// =========================================================
// 2. O'ZBEKISTON YO'LI (11 BEKAT — TO'G'RIDAN-TO'G'RI JAVOB)
// =========================================================
const ozbekistonStations = [
    {
        id: "uz-1", line: "ozbekiston", name: "Beruniy",
        x: 150, y: 70, labelPos: "right",
        category: "IT / DASTURIY TA'MINOT",
        formatHint: "Dastur nomi (qavslarsiz)",
        questionHTML: "Windows'dagi oddiy rasm chizish dasturi qanday nomlanadi?",
        plainAnswer: "Paint",
        caseSensitive: false
    },
    {
        id: "uz-2", line: "ozbekiston", name: "Tinchlik",
        x: 245, y: 135, labelPos: "bottom",
        category: "IT / KLAVIATURA",
        formatHint: "Qisqa javob (qavslarsiz)",
        questionHTML: "Shift tugmasini bosib turib harf yozilsa nima bo'ladi?",
        plainAnswer: "Bosh harf yoziladi",
        caseSensitive: false
    },
    {
        id: "uz-3", line: "ozbekiston", name: "Chorsu",
        x: 340, y: 175, labelPos: "bottom",
        category: "IT / OFIS DASTURLARI",
        formatHint: "Tugmalar birikmasi (Masalan: Ctrl + A)",
        questionHTML: "Matnli hujjatda so'zni qalin (bold) qilish uchun qaysi tugmalar bosiladi?",
        plainAnswer: "Ctrl + B",
        caseSensitive: false
    },
    {
        id: "uz-4", line: "ozbekiston", name: "G'afur G'ulom",
        x: 395, y: 192, labelPos: "top",
        category: "IT / KIBERXAVFSIZLIK",
        formatHint: "Atama nomi (qavslarsiz)",
        questionHTML: "Telefon ekranini qulfdan chiqarish uchun kiritiladigan raqamli parol nima deyiladi?",
        plainAnswer: "PIN kod",
        caseSensitive: false
    },
    {
        id: "uz-5", line: "ozbekiston", name: "Alisher Navoiy",
        x: 450, y: 205, labelPos: "top",
        category: "IT / MOBIL TEXNOLOGIYALAR",
        formatHint: "Bitta so'z (qavslarsiz)",
        questionHTML: "Smartfonga o'rnatiladigan dasturlar odatda nima deb ataladi?",
        plainAnswer: "Ilovalar",
        caseSensitive: false
    },
    {
        id: "uz-6", line: "ozbekiston", name: "O'zbekiston",
        x: 535, y: 315, labelPos: "left",
        category: "IT / DASTURLASH",
        formatHint: "Til nomi (qavslarsiz)",
        questionHTML: "Bolalarga dasturlashni o'rgatish uchun yaratilgan, rangli bloklardan iborat til qaysi?",
        plainAnswer: "Scratch",
        caseSensitive: false
    },
    {
        id: "uz-7", line: "ozbekiston", name: "Kosmonavtlar",
        x: 615, y: 395, labelPos: "left",
        category: "IT / KOMPYUTER TARIXI",
        formatHint: "Model nomi (qavslarsiz)",
        questionHTML: "Apple kompaniyasining birinchi kompyuteri qanday nomlangan?",
        plainAnswer: "Apple I",
        caseSensitive: false
    },
    {
        id: "uz-8", line: "ozbekiston", name: "Oybek",
        x: 710, y: 455, labelPos: "bottom",
        category: "IT / INTERNET TARIXI",
        formatHint: "Dastlabki nomi (qavslarsiz)",
        questionHTML: "Google qidiruv tizimining dastlabki nomi qanday bo'lgan?",
        plainAnswer: "BackRub",
        caseSensitive: false
    },
    {
        id: "uz-9", line: "ozbekiston", name: "Toshkent",
        x: 815, y: 435, labelPos: "top",
        category: "IT / DASTURLASH",
        formatHint: "Inglizcha atama (qavslarsiz)",
        questionHTML: "Dasturdagi xatolarni topib tuzatish jarayoni inglizcha qanday ataladi?",
        plainAnswer: "Debugging",
        caseSensitive: false
    },
    {
        id: "uz-10", line: "ozbekiston", name: "Mashinasozlar",
        x: 930, y: 445, labelPos: "top",
        category: "IT / PLATFORMA",
        formatHint: "To'liq vazifasi (qavslarsiz)",
        questionHTML: "GitHub qanday platforma?",
        plainAnswer: "Dastur kodini saqlash va hamkorlik",
        caseSensitive: false
    },
    {
        id: "uz-11", line: "ozbekiston", name: "Do'stlik",
        x: 1050, y: 490, labelPos: "right",
        category: "IT / TARMOQLAR",
        formatHint: "Kabel turi (qavslarsiz)",
        questionHTML: "Kompyuter tarmoqlarida qurilmalarni mahalliy tarmoq (LAN) orqali ulashda ishlatiladigan standart kabel qanday nomlanadi?",
        plainAnswer: "Ethernet",
        caseSensitive: false
    }
];

let solvedIds = new Set();
let activeLineList = [];
let activeIndex = -1;
let currentFilter = "all";

// SHA-256 xeshlash
async function sha256(message, caseSensitive) {
    const normalized = caseSensitive ? message.trim() : message.trim().toLowerCase().replace(/\s+/g, ' ');
    const msgBuffer = new TextEncoder().encode(normalized);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function initApp() {
    for (let st of [...chilonzorStations, ...ozbekistonStations]) {
        st.answerHash = await sha256(st.plainAnswer, st.caseSensitive);
        delete st.plainAnswer;
    }

    updateCounters();
    renderMapStations();
    // Ikkala yo'nalishda 20 tadan tarkib, yo'ldan ajralib turadigan ranglar va alohida raqamlar
    startLiveTrains("track-chilonzor", "trains-chilonzor", 20, "CH", "#ff2a55", "#ff9ebb");
    startLiveTrains("track-ozbekiston", "trains-ozbekiston", 20, "UZ", "#00a8ff", "#7dd3fc");
}

// Yo'nalishlar bo'yicha hisoblagichlarni yangilash
function updateCounters() {
    const chSolved = chilonzorStations.filter(s => solvedIds.has(s.id)).length;
    const uzSolved = ozbekistonStations.filter(s => solvedIds.has(s.id)).length;

    document.getElementById("chilonzor-solved").textContent = chSolved;
    document.getElementById("ozbekiston-solved").textContent = uzSolved;
    document.getElementById("total-solved").textContent = chSolved + uzSolved;
}

// Xaritada bekatlarni chizish
function renderMapStations() {
    const layer = document.getElementById("stations-layer");
    layer.innerHTML = "";

    const showCh = currentFilter === "all" || currentFilter === "chilonzor";
    const showUz = currentFilter === "all" || currentFilter === "ozbekiston";

    document.getElementById("track-chilonzor").style.opacity = showCh ? "1" : "0.18";
    document.getElementById("trains-chilonzor").style.opacity = showCh ? "1" : "0.12";
    document.getElementById("track-ozbekiston").style.opacity = showUz ? "1" : "0.18";
    document.getElementById("trains-ozbekiston").style.opacity = showUz ? "1" : "0.12";

    const drawList = (list, color, visible) => {
        list.forEach((st, idx) => {
            const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
            g.setAttribute("class", `station-node ${solvedIds.has(st.id) ? 'solved' : ''}`);
            g.style.opacity = visible ? "1" : "0.25";

            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", st.x);
            circle.setAttribute("cy", st.y);
            circle.setAttribute("r", 7.5);
            circle.setAttribute("fill", "#070a0f");
            circle.setAttribute("stroke", color);
            circle.setAttribute("stroke-width", "3");

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            let tx = st.x, ty = st.y;
            if (st.labelPos === "left") { tx -= 14; ty += 4; text.setAttribute("text-anchor", "end"); }
            else if (st.labelPos === "right") { tx += 14; ty += 4; text.setAttribute("text-anchor", "start"); }
            else if (st.labelPos === "top") { ty -= 14; text.setAttribute("text-anchor", "middle"); }
            else { ty += 20; text.setAttribute("text-anchor", "middle"); }

            text.setAttribute("x", tx);
            text.setAttribute("y", ty);
            text.setAttribute("class", "station-label");
            text.textContent = st.name;

            g.appendChild(circle);
            g.appendChild(text);
            g.addEventListener("click", () => openStation2D(list, idx, false));
            layer.appendChild(g);
        });
    };

    drawList(chilonzorStations, "#ff2a55", showCh);
    drawList(ozbekistonStations, "#00a8ff", showUz);
}

// Har bir liniyada 20 ta raqamlangan poyezdning sekin real-time harakati
// Yo'ldan ajralib turishi uchun alohida kontur, old fara va alohida raqam nishoni bilan
function startLiveTrains(trackId, layerId, count, prefix, colorForward, colorBackward) {
    const track = document.getElementById(trackId);
    const layer = document.getElementById(layerId);
    const totalLength = track.getTotalLength();

    const trains = [];
    for (let i = 0; i < count; i++) {
        const trainCode = `${prefix}-${String(i + 1).padStart(2, '0')}`;
        const direction = i % 2 === 0 ? 1 : -1;
        const progress = (i / count) * totalLength;
        const speed = 0.11 + (i % 3) * 0.01; // Tartibli, sekin real-time tezlik

        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");

        // Vagon korpusi (yo'ldan ajralib turishi uchun qora tashqi ramka bilan)
        const trainBodyGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");

        const body = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        body.setAttribute("x", "-13");
        body.setAttribute("y", "-5");
        body.setAttribute("width", "26");
        body.setAttribute("height", "10");
        body.setAttribute("rx", "3");
        body.setAttribute("fill", direction === 1 ? colorForward : colorBackward);
        body.setAttribute("stroke", "#070a0f");
        body.setAttribute("stroke-width", "1.8");

        // Poyezdning old qismi (kabina va yorug'lik farasi)
        const frontCap = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        frontCap.setAttribute("x", "8");
        frontCap.setAttribute("y", "-4");
        frontCap.setAttribute("width", "4");
        frontCap.setAttribute("height", "8");
        frontCap.setAttribute("rx", "1.5");
        frontCap.setAttribute("fill", "#ffffff");

        trainBodyGroup.appendChild(body);
        trainBodyGroup.appendChild(frontCap);

        // Raqam uchun alohida fon va yozuv (poyezd ustida aniq ajralib turadi)
        const badgeBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        badgeBg.setAttribute("x", "-15");
        badgeBg.setAttribute("y", "-17");
        badgeBg.setAttribute("width", "30");
        badgeBg.setAttribute("height", "10");
        badgeBg.setAttribute("rx", "2");
        badgeBg.setAttribute("fill", "rgba(7, 10, 15, 0.85)");
        badgeBg.setAttribute("stroke", direction === 1 ? colorForward : colorBackward);
        badgeBg.setAttribute("stroke-width", "0.8");

        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", "0");
        label.setAttribute("y", "-9.5");
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("class", "train-number-tag");
        label.setAttribute("fill", "#ffffff");
        label.textContent = trainCode;

        group.appendChild(trainBodyGroup);
        group.appendChild(badgeBg);
        group.appendChild(label);
        layer.appendChild(group);

        trains.push({ group, trainBodyGroup, body, badgeBg, progress, direction, speed });
    }

    function animate() {
        trains.forEach(t => {
            t.progress += t.speed * t.direction;

            if (t.progress >= totalLength) {
                t.progress = totalLength;
                t.direction = -1;
                t.body.setAttribute("fill", colorBackward);
                t.badgeBg.setAttribute("stroke", colorBackward);
            } else if (t.progress <= 0) {
                t.progress = 0;
                t.direction = 1;
                t.body.setAttribute("fill", colorForward);
                t.badgeBg.setAttribute("stroke", colorForward);
            }

            const pt = track.getPointAtLength(t.progress);
            const lookAhead = Math.min(totalLength, Math.max(0, t.progress + (t.direction * 2)));
            const pt2 = track.getPointAtLength(lookAhead);

            let angle = 0;
            if (pt2.x !== pt.x || pt2.y !== pt.y) {
                angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI);
            }

            t.group.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
            t.trainBodyGroup.setAttribute("transform", `rotate(${angle})`);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// 2D Bekat sahnasini ochish
function openStation2D(lineList, index, viaTrain = false) {
    activeLineList = lineList;
    activeIndex = index;
    const st = lineList[index];

    if (st.onOpen) st.onOpen();

    document.getElementById("map-screen").classList.add("hidden");
    document.getElementById("station-screen").classList.remove("hidden");

    if (viaTrain) {
        const overlay = document.getElementById("transit-overlay");
        overlay.classList.remove("hidden");
        setTimeout(() => overlay.classList.add("hidden"), 400);
    }

    const lineBadge = document.getElementById("station-line-badge");
    const wallSign = document.getElementById("wall-sign-text");

    if (st.line === "chilonzor") {
        lineBadge.textContent = "CHILONZOR YO'LI";
        lineBadge.className = "badge red";
        wallSign.style.borderColor = "#ff2a55";
    } else {
        lineBadge.textContent = "O'ZBEKISTON YO'LI";
        lineBadge.className = "badge blue";
        wallSign.style.borderColor = "#00a8ff";
    }

    document.getElementById("current-station-title").textContent = `${st.name} bekati`;
    wallSign.textContent = st.name;
    document.getElementById("station-category").textContent = st.category;
    document.getElementById("platform-code").textContent = `PLATFORMA #${String(index + 1).padStart(2, '0')}`;
    document.getElementById("challenge-text-area").innerHTML = st.questionHTML;
    document.getElementById("answer-format-hint").textContent = st.formatHint;

    document.getElementById("station-architecture-bg").innerHTML = getStationArchitectureSVG(st.line, index);

    // Qo'shni bekatlarga o'tish tugmalari
    const prevBtn = document.getElementById("prev-station-btn");
    const nextBtn = document.getElementById("next-station-btn");

    if (index > 0) {
        prevBtn.disabled = false;
        document.getElementById("prev-station-name").textContent = lineList[index - 1].name;
    } else {
        prevBtn.disabled = true;
        document.getElementById("prev-station-name").textContent = "Oxirgi bekat (Boshlanish)";
    }

    if (index < lineList.length - 1) {
        nextBtn.disabled = false;
        document.getElementById("next-station-name").textContent = lineList[index + 1].name;
    } else {
        nextBtn.disabled = true;
        document.getElementById("next-station-name").textContent = "Oxirgi bekat (Tugash)";
    }

    const inputEl = document.getElementById("answer-input");
    const feedbackEl = document.getElementById("answer-feedback");
    inputEl.value = "";
    inputEl.placeholder = st.line === "chilonzor" ? "CTF{...}" : "Javobni yozing...";

    if (solvedIds.has(st.id)) {
        feedbackEl.style.color = "#00ff88";
        feedbackEl.textContent = "✅ Ushbu bekat allaqachon o'zlashtirilgan!";
    } else {
        feedbackEl.textContent = "";
    }

    // 2D obyektlarni chizish
    const floor = document.getElementById("station-objects-container");
    floor.innerHTML = "";

    const objects = [
        {
            svg: OBJECT_SVG.ticketBooth,
            name: "Chiptaxona",
            title: `${st.name} — Chiptaxona`,
            body: "Chiptaxona shtat rejimida ishlamoqda. Bekat topshirig'i platformadagi <b>Savol Taxtachasi</b>da joylashgan."
        },
        {
            svg: OBJECT_SVG.questionBoard,
            name: "Savol Taxtachasi",
            isBoard: true,
            title: `${st.name} — Savol Taxtachasi`,
            body: `<div>${st.questionHTML}</div><hr style="margin:12px 0;border-color:#1e293b;"><small style="color:#94a3b8;">Javob shakli: <b>${st.formatHint}</b></small>`
        },
        {
            svg: OBJECT_SVG.container,
            name: "Yuk konteyneri",
            title: "Texnik konteyner",
            body: "Konteyner muhrlangan. Topshiriq ma'lumotlari Savol Taxtachasida berilgan."
        },
        {
            svg: OBJECT_SVG.workerRoom,
            name: "Ishchilar xonasi",
            title: "Navbatchilik xonasi",
            body: "Xizmat xonasi yopiq. Ushbu bekatda yordamchi maslahat (hint) berilmaydi."
        }
    ];

    objects.forEach(obj => {
        const div = document.createElement("div");
        div.className = `interactive-item ${obj.isBoard ? 'question-board-item' : ''}`;
        div.innerHTML = `
            <div class="item-svg-box">${obj.svg}</div>
            <div class="item-name">${obj.name}</div>
        `;
        div.addEventListener("click", () => {
            if (st.onOpen) st.onOpen();
            openModal(obj.title, obj.body);
        });
        floor.appendChild(div);
    });
}

document.getElementById("open-board-btn").addEventListener("click", () => {
    if (activeIndex < 0) return;
    const st = activeLineList[activeIndex];
    if (st.onOpen) st.onOpen();
    openModal(`${st.name} — Savol Taxtachasi`, `<div>${st.questionHTML}</div><hr style="margin:12px 0;border-color:#1e293b;"><small style="color:#94a3b8;">Javob shakli: <b>${st.formatHint}</b></small>`);
});

document.getElementById("prev-station-btn").addEventListener("click", () => {
    if (activeIndex > 0) openStation2D(activeLineList, activeIndex - 1, true);
});

document.getElementById("next-station-btn").addEventListener("click", () => {
    if (activeIndex < activeLineList.length - 1) openStation2D(activeLineList, activeIndex + 1, true);
});

function openModal(title, html) {
    document.getElementById("modal-obj-title").textContent = title;
    document.getElementById("modal-obj-body").innerHTML = html;
    document.getElementById("object-modal").classList.remove("hidden");
}

document.getElementById("close-modal-btn").addEventListener("click", () => {
    document.getElementById("object-modal").classList.add("hidden");
});

document.getElementById("back-to-map").addEventListener("click", () => {
    document.getElementById("station-screen").classList.add("hidden");
    document.getElementById("map-screen").classList.remove("hidden");
    renderMapStations();
});

// Javobni tekshirish
document.getElementById("submit-answer-btn").addEventListener("click", async () => {
    if (activeIndex < 0) return;
    const st = activeLineList[activeIndex];
    const userVal = document.getElementById("answer-input").value.trim();
    const feedback = document.getElementById("answer-feedback");

    if (!userVal) return;

    const userHash = await sha256(userVal, st.caseSensitive);
    if (userHash === st.answerHash) {
        solvedIds.add(st.id);
        updateCounters();
        feedback.style.color = "#00ff88";
        feedback.textContent = "✅ To'g'ri javob! Bekat muvaffaqiyatli ochildi.";
    } else {
        feedback.style.color = "#ff2a55";
        feedback.textContent = "❌ Noto'g'ri javob. Savol taxtachasidagi shartni qayta tekshiring.";
    }
});

// Filtr tugmalari
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderMapStations();
    });
});

initApp();