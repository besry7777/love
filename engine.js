/* ============================================================================
   1. BRAND-NEW STORY DATA: "เครื่องอบผ้าหมายเลข 7" (G1-G5)
   ============================================================================ */
const G1 = {
    project: "เครื่องอบผ้าหมายเลข 7",
    format: "vertical_9:16",
    genre: "urban_horror_story",
    style_preset: "NEON-FLUOR-RAIN",
    duration_seconds: 86.0,
    duration_source: "estimated",
    language: "Thai",
    color_palette: {
        black: "#07090D",
        slate_teal: "#102026",
        steel_gray: "#3A434D",
        fluor_cyan: "#74C6BE",
        sodium_amber: "#D89A4B",
        warning_red: "#C42B34",
        mist_blue: "#97A9B4",
        text_bright: "#EDF3F5"
    },
    subtitle_style: "red_pill",
    hud: { enabled: true }
};

const G2 = {
    characters: [
        {
            id: "C1",
            name: "มิน",
            age: 24,
            gender: "female",
            hair: "dark_bob",
            glasses: true,
            clothing: {
                top: "#2D424D",
                bottom: "#11161C",
                shoes: "#BAC4CA"
            }
        },
        {
            id: "C2",
            name: "ชายเสื้อกันฝนสีหม่น",
            age: 40,
            gender: "male",
            hair: "hidden_hood",
            clothing: {
                top: "#1D2A27",
                bottom: "#0B0E11",
                shoes: "#090B0D"
            }
        }
    ]
};

const G3 = {
    narration: `คืนฝนตกหนักตอนตีหนึ่งกว่า... มินแวะเอาผ้าไปซักที่ร้านสะดวกซักริมซอย ซึ่งทั้งร้านมีเธออยู่แค่คนเดียว

ด้านในมีเครื่องอบผ้าเรียงกันอยู่เจ็ดเครื่อง แต่หน้าประตูเครื่องที่เจ็ด... มีกระดาษสีเหลืองซีดแปะทับไว้ว่า เครื่องเสีย ห้ามหยอดเหรียญ

มินเอาผ้าใส่เครื่องที่สาม นั่งรอเล่นมือถือไปเงียบ ๆ จนกระทั่งไฟในร้านกระพริบดับไปเสี้ยววินาที... แล้วเครื่องหมายเลขเจ็ดก็เริ่มหมุนเอง

ตอนแรกเธอนึกว่าอาจเป็นผ้ารองเท้าที่ลูกค้าคนก่อนลืมไว้ แต่ยิ่งฟังใกล้ ๆ... เสียงกระแทกข้างในมันเป็นจังหวะเหมือนคนกำลังทุบกระจก

มินยังไม่กล้าเดินเข้าไปเปิด เธอเลยเหลือบมองจอทีวีกล้องวงจรปิดเหนือประตูทางเข้า... แต่ในจอนั้นกลับมีผู้ชายใส่เสื้อกันฝนยืนก้มหน้าอยู่ข้างหลังเธอ

เธอสะดุ้งสุดตัวแล้วรีบหันขวับกลับไปมอง แต่ทั้งร้านว่างเปล่า มีเพียงรอยเท้าเปียกน้ำสีดำ... ที่เดินตรงไปหยุดอยู่หน้าเครื่องที่เจ็ด

วินาทีนั้นหน้าปัดเครื่องที่เจ็ดก็ดังติ๊ดยาว ๆ ตัวเลขดับวูบลงพร้อมเสียงคลิกล็อกปลดประตู... แล้วฝาเครื่องก็ค่อย ๆ แง้มเปิดออกเอง

สิ่งที่กลิ้งหล่นออกมาตรงหน้ามิน ไม่ใช่เสื้อผ้า... แต่เป็นโทรศัพท์ที่มีหน้าจอขึ้นภาพตัวเธอเองกำลังยืนอยู่ ซึ่งมุมกล้องนั้น... ถ่ายออกมาจากด้านในถัง

จู่ ๆ ประตูร้านก็ล็อกดังกริ๊ก... ไฟทุกดวงดับสนิท เหลือแค่เสียงเครื่องอบผ้าหมายเลขแปดที่เพิ่งติดขึ้นมา ทั้งที่เมื่อกี้ ร้านนี้มีแค่เจ็ดเครื่อง`
};

const G5 = {
    mood: "industrial_urban_dread",
    bpm: 58,
    key: "F",
    mode: "locrian",
    scaleFreqs: [43.65, 46.25, 51.91, 58.27, 61.74, 69.30, 77.78]
};

const G4 = {
    scenes: [
        {
            id: "S1",
            label: "คืนฝนตก • ร้าน 24 ชม.",
            text: "คืนฝนตกหนักตอนตีหนึ่งกว่า... มินแวะเอาผ้าไปซักที่ร้านสะดวกซักริมซอย ซึ่งทั้งร้านมีเธออยู่แค่คนเดียว",
            highlightWords: ["ตีหนึ่งกว่า", "แค่คนเดียว"],
            bg: { variant: "laundromat_exterior", rain: true, flicker: 0.12 },
            camera: { zoomFrom: 1.0, zoomTo: 1.06, panX: 0, panY: -12 },
            hud: { chip: "ซอย 11 • เวลา 01:14 น. • ฝนตกหนัก" },
            characters: [
                { id: "C1", x: 430, y: 1590, scale: 1.0, flip: false, pose: "walk", face: "neutral" }
            ],
            props: [
                { type: "laundry_basket", x: 495, y: 1410, scale: 0.9 }
            ],
            cards: [
                {
                    type: "title_card",
                    title: "เครื่องอบผ้าหมายเลข 7",
                    subtitle: "เรื่องเล่าคืนฝนตก • ร้านสะดวกซัก 24 ชม.",
                    appearAtText: "ร้านสะดวกซักริมซอย"
                }
            ],
            sfx: [
                { name: "rain_thunder", atText: "ตีหนึ่งกว่า" },
                { name: "neon_buzz", atText: "ร้านสะดวกซัก" },
                { name: "footstep_wet", atText: "แค่คนเดียว" }
            ],
            ambient: "rain_street",
            transition: "fade",
            holdAfter: 0.25
        },
        {
            id: "S2",
            label: "ป้ายเตือนหน้าเครื่อง 7",
            text: "ด้านในมีเครื่องอบผ้าเรียงกันอยู่เจ็ดเครื่อง แต่หน้าประตูเครื่องที่เจ็ด... มีกระดาษสีเหลืองซีดแปะทับไว้ว่า เครื่องเสีย ห้ามหยอดเหรียญ",
            highlightWords: ["เครื่องที่เจ็ด", "ห้ามหยอดเหรียญ"],
            bg: { variant: "laundromat_row", rain: false, flicker: 0.18 },
            camera: { zoomFrom: 1.02, zoomTo: 1.09, panX: -18, panY: 0 },
            hud: { chip: "ด้านในร้าน • เครื่องที่ 1–7" },
            characters: [
                { id: "C1", x: 250, y: 1610, scale: 0.98, flip: false, pose: "idle", face: "curious" }
            ],
            props: [
                { type: "sticky_note_warn", x: 845, y: 1185, scale: 1.0 }
            ],
            cards: [
                {
                    type: "notice_card",
                    badge: "ป้ายหน้าเครื่อง #07",
                    headline: "เครื่องเสีย ห้ามหยอดเหรียญ",
                    subline: "แปะทับด้วยเทปเหลืองซีดมานานแล้ว",
                    appearAtText: "กระดาษสีเหลืองซีด"
                }
            ],
            sfx: [
                { name: "fluor_flicker", atText: "ด้านใน" },
                { name: "tape_peel", atText: "กระดาษสีเหลืองซีด" },
                { name: "low_drone_swell", atText: "ห้ามหยอดเหรียญ" }
            ],
            ambient: "laundromat_hum",
            transition: "fade",
            holdAfter: 0.22
        },
        {
            id: "S3",
            label: "ไฟกระพริบ • หมุนเอง",
            text: "มินเอาผ้าใส่เครื่องที่สาม นั่งรอเล่นมือถือไปเงียบ ๆ จนกระทั่งไฟในร้านกระพริบดับไปเสี้ยววินาที... แล้วเครื่องหมายเลขเจ็ดก็เริ่มหมุนเอง",
            highlightWords: ["ไฟในร้านกระพริบ", "เริ่มหมุนเอง"],
            bg: { variant: "laundromat_closeup_m7", rain: false, flicker: 0.72 },
            camera: { zoomFrom: 1.0, zoomTo: 1.1, panX: 0, panY: -8 },
            hud: { chip: "เครื่องอบผ้า #07 • 01:16 น." },
            characters: [],
            props: [
                { type: "drum_spin_fx", x: 540, y: 1080, scale: 1.0, triggerAtText: "เริ่มหมุนเอง", mode: "spin" }
            ],
            cards: [
                {
                    type: "led_counter",
                    machine: "DRYER #07",
                    readout: "07:00",
                    statusText: "ไม่มีการหยอดเหรียญ • กำลังหมุนเอง",
                    appearAtText: "เครื่องหมายเลขเจ็ด"
                }
            ],
            sfx: [
                { name: "power_zap", atText: "ไฟในร้านกระพริบ" },
                { name: "breaker_clunk", atText: "ดับไป" },
                { name: "coin_reject", atText: "เครื่องหมายเลขเจ็ด" },
                { name: "drum_spin_start", atText: "เริ่มหมุนเอง" }
            ],
            ambient: "laundromat_hum",
            transition: "flash_cyan",
            holdAfter: 0.22
        },
        {
            id: "S4",
            label: "เสียงทุบจากในถัง",
            text: "ตอนแรกเธอนึกว่าอาจเป็นผ้ารองเท้าที่ลูกค้าคนก่อนลืมไว้ แต่ยิ่งฟังใกล้ ๆ... เสียงกระแทกข้างในมันเป็นจังหวะเหมือนคนกำลังทุบกระจก",
            highlightWords: ["เสียงกระแทกข้างใน", "เหมือนคนกำลังทุบกระจก"],
            bg: { variant: "laundromat_closeup_m7", rain: false, flicker: 0.45 },
            camera: { zoomFrom: 1.06, zoomTo: 1.18, panX: 0, panY: 16 },
            hud: { chip: "ด้านหน้าประตูเหล็ก • จับจังหวะกระแทก" },
            characters: [],
            props: [
                { type: "drum_spin_fx", x: 540, y: 1080, scale: 1.08, triggerAtText: "เสียงกระแทกข้างใน", mode: "knock" }
            ],
            cards: [
                {
                    type: "warning_stamp",
                    text: "มีเสียงทุบจากด้านใน",
                    appearAtText: "เหมือนคนกำลังทุบกระจก"
                }
            ],
            sfx: [
                { name: "drum_thump_heavy", atText: "เสียงกระแทกข้างใน" },
                { name: "glass_knock_wet", atText: "เหมือนคนกำลังทุบกระจก" },
                { name: "heartbeat_fast", atText: "ทุบกระจก" }
            ],
            ambient: "laundromat_hum",
            transition: "fade",
            holdAfter: 0.22
        },
        {
            id: "S5",
            label: "ภาพในกล้องวงจรปิด",
            text: "มินยังไม่กล้าเดินเข้าไปเปิด เธอเลยเหลือบมองจอทีวีกล้องวงจรปิดเหนือประตูทางเข้า... แต่ในจอนั้นกลับมีผู้ชายใส่เสื้อกันฝนยืนก้มหน้าอยู่ข้างหลังเธอ",
            highlightWords: ["กล้องวงจรปิด", "ยืนก้มหน้าอยู่ข้างหลังเธอ"],
            bg: { variant: "laundromat_cctv", rain: true, flicker: 0.28 },
            camera: { zoomFrom: 1.0, zoomTo: 1.12, panX: 0, panY: -24 },
            hud: { chip: "CAM-02 • LIVE MONITOR" },
            characters: [
                { id: "C1", x: 260, y: 1660, scale: 0.92, flip: false, pose: "scared", face: "scared" }
            ],
            props: [
                { type: "cctv_screen_feed", x: 540, y: 690, scale: 1.0, triggerAtText: "ผู้ชายใส่เสื้อกันฝน" }
            ],
            cards: [
                {
                    type: "cctv_badge",
                    camId: "CAM-02 • REC 01:17:44",
                    alertText: "ตรวจพบบุคคล: 2 คน",
                    appearAtText: "กล้องวงจรปิด"
                }
            ],
            sfx: [
                { name: "vhs_static", atText: "กล้องวงจรปิด" },
                { name: "radar_blip", atText: "ผู้ชายใส่เสื้อกันฝน" },
                { name: "metal_screech", atText: "ข้างหลังเธอ" }
            ],
            ambient: "laundromat_hum",
            transition: "cut_static",
            holdAfter: 0.28
        },
        {
            id: "S6",
            label: "รอยเท้าหน้าเครื่อง 7",
            text: "เธอสะดุ้งสุดตัวแล้วรีบหันขวับกลับไปมอง แต่ทั้งร้านว่างเปล่า มีเพียงรอยเท้าเปียกน้ำสีดำ... ที่เดินตรงไปหยุดอยู่หน้าเครื่องที่เจ็ด",
            highlightWords: ["ทั้งร้านว่างเปล่า", "รอยเท้าเปียกน้ำ"],
            bg: { variant: "laundromat_floor_tracks", rain: false, flicker: 0.22 },
            camera: { zoomFrom: 1.0, zoomTo: 1.08, panX: 0, panY: 20 },
            hud: { chip: "พื้นกระเบื้อง • เวลา 01:18 น." },
            characters: [
                { id: "C1", x: 215, y: 1580, scale: 0.95, flip: false, pose: "scared", face: "scared" }
            ],
            props: [
                { type: "wet_footprints", x: 540, y: 1200, scale: 1.0, triggerAtText: "รอยเท้าเปียกน้ำ" }
            ],
            cards: [
                {
                    type: "evidence_checklist",
                    title: "สิ่งที่เห็นในร้านตอน 01:18 น.",
                    rows: [
                        { text: "ไม่มีใครยืนอยู่ข้างหลังมิน" },
                        { text: "ประตูร้านไม่เคยขยับเปิด" },
                        { text: "รอยเท้าหยุดหน้าเครื่อง #7" }
                    ],
                    appearAtText: "ทั้งร้านว่างเปล่า"
                }
            ],
            sfx: [
                { name: "sharp_inhale_whoosh", atText: "หันขวับ" },
                { name: "wet_drip_echo", atText: "รอยเท้าเปียกน้ำ" },
                { name: "sub_drop", atText: "หน้าเครื่องที่เจ็ด" }
            ],
            ambient: "laundromat_hum",
            transition: "fade",
            holdAfter: 0.22
        },
        {
            id: "S7",
            label: "E-07 • ฝาแง้มเปิดออก",
            text: "วินาทีนั้นหน้าปัดเครื่องที่เจ็ดก็ดังติ๊ดยาว ๆ ตัวเลขดับวูบลงพร้อมเสียงคลิกล็อกปลดประตู... แล้วฝาเครื่องก็ค่อย ๆ แง้มเปิดออกเอง",
            highlightWords: ["ตัวเลขดับวูบ", "แง้มเปิดออกเอง"],
            bg: { variant: "laundromat_door_open", rain: false, flicker: 0.55 },
            camera: { zoomFrom: 1.03, zoomTo: 1.12, panX: 0, panY: -10 },
            hud: { chip: "เครื่อง #07 • ปลดล็อกอัตโนมัติ" },
            characters: [],
            props: [
                { type: "door_ajar_steam", x: 540, y: 1090, scale: 1.0, triggerAtText: "แง้มเปิดออกเอง" }
            ],
            cards: [
                {
                    type: "warning_stamp",
                    text: "ERROR : E-07",
                    appearAtText: "ตัวเลขดับวูบ"
                }
            ],
            sfx: [
                { name: "appliance_beep_long", atText: "ดังติ๊ดยาว ๆ" },
                { name: "latch_click", atText: "เสียงคลิกล็อก" },
                { name: "steam_hiss", atText: "แง้มเปิดออกเอง" },
                { name: "door_creak_metal", atText: "แง้มเปิดออกเอง" }
            ],
            ambient: "laundromat_hum",
            transition: "fade",
            holdAfter: 0.25
        },
        {
            id: "S8",
            label: "โทรศัพท์จากด้านในถัง",
            text: "สิ่งที่กลิ้งหล่นออกมาตรงหน้ามิน ไม่ใช่เสื้อผ้า... แต่เป็นโทรศัพท์ที่มีหน้าจอขึ้นภาพตัวเธอเองกำลังยืนอยู่ ซึ่งมุมกล้องนั้น... ถ่ายออกมาจากด้านในถัง",
            highlightWords: ["ไม่ใช่เสื้อผ้า", "ถ่ายออกมาจากด้านในถัง"],
            bg: { variant: "laundromat_door_open", rain: false, flicker: 0.35 },
            camera: { zoomFrom: 1.0, zoomTo: 1.14, panX: 0, panY: 28 },
            hud: { chip: "มุมกล้อง • ภายในถังเหล็ก" },
            characters: [
                { id: "C1", x: 250, y: 1620, scale: 1.0, flip: false, pose: "scared", face: "scared" }
            ],
            props: [
                { type: "fallen_phone", x: 645, y: 1475, scale: 1.05, triggerAtText: "แต่เป็นโทรศัพท์" }
            ],
            cards: [
                {
                    type: "phone_mockup",
                    titleText: "วิดีโอสด: 00:07",
                    bodyLines: ["มุมกล้องจากด้านในถัง #07", "เป้าหมาย: มิน (ยืนอยู่หน้าร้าน)"],
                    appearAtText: "หน้าจอขึ้นภาพ"
                }
            ],
            sfx: [
                { name: "glass_crackle", atText: "กลิ้งหล่น" },
                { name: "phone_vibrate_buzz", atText: "แต่เป็นโทรศัพท์" },
                { name: "bass_slam", atText: "ถ่ายออกมาจากด้านในถัง" }
            ],
            ambient: "laundromat_hum",
            transition: "flash_red",
            holdAfter: 0.35
        },
        {
            id: "S9",
            label: "ตอนจบ • เครื่องที่ 8",
            text: "จู่ ๆ ประตูร้านก็ล็อกดังกริ๊ก... ไฟทุกดวงดับสนิท เหลือแค่เสียงเครื่องอบผ้าหมายเลขแปดที่เพิ่งติดขึ้นมา ทั้งที่เมื่อกี้ ร้านนี้มีแค่เจ็ดเครื่อง",
            highlightWords: ["ประตูร้านก็ล็อก", "มีแค่เจ็ดเครื่อง"],
            bg: { variant: "ending_void", rain: false, flicker: 0.0 },
            camera: { zoomFrom: 1.04, zoomTo: 1.0, panX: 0, panY: 0 },
            hud: { chip: "จบตอน • เวลา 01:19 น." },
            characters: [],
            props: [
                { type: "led_machine_8", x: 540, y: 690, scale: 1.0, triggerAtText: "หมายเลขแปด" }
            ],
            cards: [
                {
                    type: "ending_card",
                    badge: "จบเรื่องสั้นคืนนี้",
                    headline: "เครื่องอบผ้าหมายเลข 8",
                    subline: "อย่าซักผ้าคนเดียวหลังตีหนึ่ง",
                    cta: "กดติดตามเพื่อฟังเรื่องหลอนถัดไป",
                    appearAtText: "มีแค่เจ็ดเครื่อง"
                }
            ],
            sfx: [
                { name: "door_deadbolt_lock", atText: "ล็อกดังกริ๊ก" },
                { name: "breaker_kill", atText: "ไฟทุกดวงดับสนิท" },
                { name: "drum_spin_start", atText: "หมายเลขแปด" },
                { name: "sub_boom_ending", atText: "มีแค่เจ็ดเครื่อง" }
            ],
            ambient: "dead_dark",
            transition: "fade_dark",
            holdAfter: 3.0
        }
    ]
};

/* ============================================================================
   2. PRNG, MATH & SAFE CANVAS HELPERS
   ============================================================================ */
function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t) {
    t = clamp(t, 0, 1);
    const c1 = 1.70158;
    return 1 + (c1 + 1) * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function hexToRgba(hex, alpha) {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${alpha})`;
}

function shadeHex(hex, percent) {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = clamp(((num >> 16) & 255) + Math.round(255 * percent), 0, 255);
    const g = clamp(((num >> 8) & 255) + Math.round(255 * percent), 0, 255);
    const b = clamp((num & 255) + Math.round(255 * percent), 0, 255);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function roundRectPath(ctx, x, y, w, h, r) {
    let tl, tr, br, bl;
    if (Array.isArray(r)) {
        [tl = 0, tr = tl, br = tl, bl = tr] = r;
    } else {
        tl = tr = br = bl = r || 0;
    }
    const maxR = Math.min(Math.abs(w), Math.abs(h)) / 2;
    tl = Math.min(tl, maxR);
    tr = Math.min(tr, maxR);
    br = Math.min(br, maxR);
    bl = Math.min(bl, maxR);
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
}

function getFlickerFactor(t, strength = 0.2) {
    if (strength <= 0) return 1.0;
    const step = Math.floor(t * 14);
    const rnd = mulberry32(step * 7919 + 41)();
    if (rnd < strength * 0.16) return 0.28 + rnd * 1.4;
    return 0.94 + Math.sin(t * 60) * 0.03 * strength;
}

/* ============================================================================
   3. THAI SEGMENTATION & AUDIO RMS SYNC ENGINE
   ============================================================================ */
const thaiSegmenter = (typeof Intl !== "undefined" && Intl.Segmenter)
    ? new Intl.Segmenter("th", { granularity: "word" })
    : null;

function segmentThaiWords(text) {
    if (!thaiSegmenter) return text.split(/(\s+)/);
    const out = [];
    for (const seg of thaiSegmenter.segment(text)) out.push(seg.segment);
    return out;
}

function computeTextWeight(str) {
    let w = 0;
    for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (ch === "\n" || ch === "." || ch === "…") w += 6;
        else if (ch === "," || ch === " ") w += 3;
        else w += 1;
    }
    return Math.max(1, w);
}

function splitNarrationIntoChunks(text) {
    const rawParts = text
        .replace(/\.\.\./g, "…")
        .split(/(\n+|…+|(?<=\s)แต่|(?<=\s)ซึ่ง|(?<=\s)แล้ว|(?<=\s)พร้อม|(?<=\s)มีเพียง|(?<=\s)เหลือแค่|(?<=\s)ทั้งที่)/)
        .filter(s => s && s.trim().length > 0);

    const merged = [];
    for (const part of rawParts) {
        const clean = part.replace(/\n+/g, " ").trim();
        if (!clean) continue;
        if (merged.length > 0 && clean.length < 15) {
            merged[merged.length - 1] += " " + clean;
        } else {
            merged.push(clean);
        }
    }
    return merged.length ? merged : [text.trim()];
}

const syncState = {
    isAudioLoaded: false,
    audioBuffer: null,
    audioDuration: G1.duration_seconds,
    rmsEnvelope: null,
    rmsStepSec: 0.02,
    speechStart: 0,
    speechEnd: G1.duration_seconds,
    pauses: [],
    sceneTimings: [],
    totalDuration: G1.duration_seconds
};

function analyzeAudioRMS(audioBuffer) {
    const sr = audioBuffer.sampleRate;
    const stepSamples = Math.max(1, Math.floor(sr * 0.02));
    const len = audioBuffer.length;
    const numFrames = Math.ceil(len / stepSamples);
    const ch0 = audioBuffer.getChannelData(0);
    const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : null;

    const rms = new Float32Array(numFrames);
    const sorted = [];

    for (let i = 0; i < numFrames; i++) {
        const s0 = i * stepSamples;
        const s1 = Math.min(len, s0 + stepSamples);
        let sumSq = 0;
        for (let j = s0; j < s1; j++) {
            const v = ch1 ? 0.5 * (ch0[j] + ch1[j]) : ch0[j];
            sumSq += v * v;
        }
        const val = Math.sqrt(sumSq / Math.max(1, s1 - s0));
        rms[i] = val;
        sorted.push(val);
    }

    sorted.sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0.1;
    const threshold = Math.max(0.004, p95 * 0.08);

    let firstActive = 0;
    while (firstActive < numFrames && rms[firstActive] < threshold) firstActive++;
    let lastActive = numFrames - 1;
    while (lastActive > firstActive && rms[lastActive] < threshold) lastActive--;

    const pauses = [];
    let silStart = -1;
    for (let i = firstActive; i <= lastActive; i++) {
        if (rms[i] < threshold) {
            if (silStart < 0) silStart = i;
        } else if (silStart >= 0) {
            const dur = (i - silStart) * 0.02;
            if (dur >= 0.22) {
                const st = silStart * 0.02;
                const en = i * 0.02;
                pauses.push({ start: st, end: en, mid: 0.5 * (st + en), duration: dur });
            }
            silStart = -1;
        }
    }

    syncState.rmsEnvelope = rms;
    syncState.speechStart = firstActive * 0.02;
    syncState.speechEnd = Math.max(syncState.speechStart + 1, Math.min(audioBuffer.duration, (lastActive + 1) * 0.02));
    syncState.pauses = pauses;
}

function snapToPause(targetTime, windowSec) {
    if (!syncState.isAudioLoaded || !syncState.pauses.length) return targetTime;
    let best = null;
    let bestScore = -1;
    for (const p of syncState.pauses) {
        const dist = Math.abs(p.mid - targetTime);
        if (dist <= windowSec) {
            const score = p.duration * 2.0 - dist * 0.6;
            if (score > bestScore) {
                bestScore = score;
                best = p.mid;
            }
        }
    }
    return best !== null ? best : targetTime;
}

function getEnvelopeAt(t) {
    if (syncState.isAudioLoaded && syncState.rmsEnvelope) {
        const idx = Math.floor(t / syncState.rmsStepSec);
        if (idx >= 0 && idx < syncState.rmsEnvelope.length) {
            return clamp(syncState.rmsEnvelope[idx] * 4.5, 0, 1);
        }
        return 0;
    }
    const s = getSceneAtTime(t);
    if (!s || t > s.speakEnd) return 0;
    return clamp(Math.sin(t * 15.7) * 0.4 + Math.sin(t * 26.3) * 0.35 + 0.35, 0, 1);
}

function buildSyncTimeline(existingNudges = {}) {
    const scenes = G4.scenes;
    const weights = scenes.map(sc => computeTextWeight(sc.text));
    const totalWeight = weights.reduce((a, b) => a + b, 0);

    let activeStart = 0.25;
    let activeSpan = G1.duration_seconds - 3.3;

    if (syncState.isAudioLoaded) {
        activeStart = syncState.speechStart;
        activeSpan = Math.max(4, syncState.speechEnd - syncState.speechStart);
    }

    const rawBounds = [activeStart];
    let acc = 0;
    for (let i = 0; i < scenes.length - 1; i++) {
        acc += weights[i];
        const est = activeStart + (acc / totalWeight) * activeSpan;
        rawBounds.push(Math.max(rawBounds[rawBounds.length - 1] + 0.9, snapToPause(est, 1.25)));
    }
    rawBounds.push(activeStart + activeSpan);

    const built = [];
    let cursor = 0;
    for (let i = 0; i < scenes.length; i++) {
        const sc = scenes[i];
        const nudge = existingNudges[sc.id] || 0;
        const baseStart = i === 0 ? 0 : Math.max(cursor + 0.08, rawBounds[i] + nudge);
        const speakEnd = Math.max(baseStart + 0.9, rawBounds[i + 1] + (i < scenes.length - 1 ? nudge : 0));
        const hold = sc.holdAfter || 0.2;
        const end = i === scenes.length - 1
            ? Math.max(speakEnd + Math.max(2.8, hold), syncState.isAudioLoaded ? syncState.audioDuration + 2.8 : G1.duration_seconds)
            : speakEnd + hold;

        const rawChunks = splitNarrationIntoChunks(sc.text);
        const cWeights = rawChunks.map(c => computeTextWeight(c));
        const totalCW = cWeights.reduce((a, b) => a + b, 0);
        const speakDur = Math.max(0.5, speakEnd - baseStart);
        const chunks = [];
        let cAcc = 0;
        for (let k = 0; k < rawChunks.length; k++) {
            const cStart = baseStart + (cAcc / totalCW) * speakDur;
            cAcc += cWeights[k];
            const cEnd = k === rawChunks.length - 1 ? end : baseStart + (cAcc / totalCW) * speakDur;
            chunks.push({ text: rawChunks[k], start: cStart, end: cEnd });
        }

        const resolveTextTime = (needle) => {
            if (!needle) return baseStart + 0.15;
            const idx = sc.text.indexOf(needle);
            if (idx < 0) return baseStart + 0.2;
            const est = baseStart + (idx / Math.max(1, sc.text.length)) * speakDur;
            return clamp(snapToPause(est, 0.38), baseStart, end - 0.1);
        };

        built.push({
            ...sc,
            start: baseStart,
            speakEnd,
            end,
            nudge,
            chunks,
            resolvedCards: (sc.cards || []).map(c => ({ ...c, startTime: resolveTextTime(c.appearAtText) })),
            resolvedSfx: (sc.sfx || []).map(fx => ({ ...fx, triggerTime: resolveTextTime(fx.atText) })),
            resolvedProps: (sc.props || []).map(p => ({ ...p, triggerTime: resolveTextTime(p.triggerAtText) }))
        });
        cursor = end;
    }

    syncState.sceneTimings = built;
    syncState.totalDuration = built[built.length - 1].end;
}

function getSceneAtTime(t) {
    const list = syncState.sceneTimings;
    for (let i = 0; i < list.length; i++) {
        if (t >= list[i].start && t < list[i].end) return list[i];
    }
    return list[list.length - 1];
}

/* ============================================================================
   4. LAUNDROMAT PROCEDURAL BACKGROUNDS & MACHINE RENDERERS (1080x1920)
   ============================================================================ */
const W = 1080;
const H = 1920;
const PAL = G1.color_palette;
const bgCache = new Map();
let grainCanvas = null;

function getGrainCanvas() {
    if (grainCanvas) return grainCanvas;
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d");
    const img = g.createImageData(256, 256);
    const rng = mulberry32(420707);
    for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.floor(rng() * 255);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 17;
    }
    g.putImageData(img, 0, 0);
    grainCanvas = c;
    return c;
}

function drawTileGrid(ctx, startY, endY, stepX, stepY, alpha = 0.16) {
    ctx.strokeStyle = hexToRgba(PAL.mist_blue, alpha);
    ctx.lineWidth = 2;
    for (let y = startY; y <= endY; y += stepY) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }
    for (let x = 0; x <= W; x += stepX) {
        ctx.beginPath();
        ctx.moveTo(x, startY);
        ctx.lineTo(x, endY);
        ctx.stroke();
    }
}

function drawLaundryMachine(ctx, x, y, w, h, numLabel, opts = {}) {
    const isLit = opts.lit !== false;
    const ledText = opts.ledText || "---";
    const ledColor = opts.ledColor || PAL.warning_red;
    const doorOpen = opts.doorOpen || false;

    // Contact shadow
    ctx.fillStyle = hexToRgba(PAL.black, 0.55);
    ctx.fillRect(x + 8, y + h - 8, w - 16, 22);

    // Body metallic gradient
    const bodyGrad = ctx.createLinearGradient(x, y, x + w, y);
    bodyGrad.addColorStop(0, shadeHex(PAL.steel_gray, -0.22));
    bodyGrad.addColorStop(0.28, shadeHex(PAL.steel_gray, 0.08));
    bodyGrad.addColorStop(0.75, PAL.steel_gray);
    bodyGrad.addColorStop(1, shadeHex(PAL.steel_gray, -0.3));
    ctx.fillStyle = bodyGrad;
    roundRectPath(ctx, x, y, w, h, 18);
    ctx.fill();
    ctx.strokeStyle = PAL.black;
    ctx.lineWidth = 5;
    ctx.stroke();

    // Top control bezel
    const panelH = h * 0.22;
    ctx.fillStyle = shadeHex(PAL.slate_teal, -0.18);
    roundRectPath(ctx, x + 12, y + 12, w - 24, panelH, 10);
    ctx.fill();

    // Digital readout box
    const dispW = w * 0.42;
    const dispH = panelH * 0.48;
    const dx = x + w - dispW - 26;
    const dy = y + 12 + (panelH - dispH) * 0.5;
    ctx.fillStyle = "#090B0D";
    roundRectPath(ctx, dx, dy, dispW, dispH, 6);
    ctx.fill();
    if (isLit) {
        ctx.fillStyle = ledColor;
        ctx.font = `700 ${Math.max(18, Math.floor(dispH * 0.62))}px "Share Tech Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ledText, dx + dispW / 2, dy + dispH / 2 + 1);
    }

    // Machine number badge
    ctx.fillStyle = PAL.text_bright;
    ctx.font = `800 ${Math.max(18, Math.floor(panelH * 0.34))}px "Prompt", sans-serif`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`#${numLabel}`, x + 28, y + 12 + panelH * 0.5);

    // Coin slot
    ctx.fillStyle = shadeHex(PAL.steel_gray, -0.35);
    ctx.fillRect(x + 28, y + 12 + panelH * 0.72, 34, 8);

    // Circular drum door
    const cx = x + w * 0.5;
    const cy = y + panelH + (h - panelH) * 0.48;
    const r = Math.min(w * 0.36, (h - panelH) * 0.35);

    ctx.fillStyle = "#080B0E";
    ctx.beginPath();
    ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
    ctx.fill();

    // Outer chrome ring
    if (!doorOpen) {
        const ringGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.4, cx, cy, r + 14);
        ringGrad.addColorStop(0, PAL.mist_blue);
        ringGrad.addColorStop(0.6, PAL.steel_gray);
        ringGrad.addColorStop(1, PAL.black);
        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = Math.max(10, r * 0.14);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Dark recessed glass
        const glassGrad = ctx.createRadialGradient(cx, cy - r * 0.2, 8, cx, cy, r);
        glassGrad.addColorStop(0, hexToRgba(PAL.slate_teal, 0.85));
        glassGrad.addColorStop(1, "#05070A");
        ctx.fillStyle = glassGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx.fill();

        // Diagonal specular reflection
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = hexToRgba(PAL.fluor_cyan, 0.1);
        ctx.beginPath();
        ctx.moveTo(cx - r, cy - r * 0.1);
        ctx.lineTo(cx + r * 0.3, cy - r);
        ctx.lineTo(cx + r, cy - r * 0.7);
        ctx.lineTo(cx - r * 0.4, cy + r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // Bottom lint kickplate
    ctx.fillStyle = shadeHex(PAL.slate_teal, -0.35);
    ctx.fillRect(x + 14, y + h - 38, w - 28, 22);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
}

function renderBackgroundVariant(variant) {
    if (bgCache.has(variant)) return bgCache.get(variant);

    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");

    if (variant === "laundromat_exterior") {
        // Midnight wet sky
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, PAL.black);
        sky.addColorStop(0.5, PAL.slate_teal);
        sky.addColorStop(1, "#090D12");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Distant street buildings silhouette
        ctx.fillStyle = "#080C10";
        ctx.fillRect(0, 320, 190, 920);
        ctx.fillRect(880, 260, 200, 980);

        // Sodium amber streetlamp far left
        ctx.fillStyle = "#181E24";
        ctx.fillRect(92, 420, 14, 1080);
        const lampGlow = ctx.createRadialGradient(130, 440, 10, 130, 480, 420);
        lampGlow.addColorStop(0, hexToRgba(PAL.sodium_amber, 0.55));
        lampGlow.addColorStop(0.5, hexToRgba(PAL.sodium_amber, 0.14));
        lampGlow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = lampGlow;
        ctx.fillRect(0, 120, 620, 880);
        ctx.fillStyle = PAL.sodium_amber;
        ctx.beginPath();
        ctx.arc(130, 440, 18, 0, Math.PI * 2);
        ctx.fill();

        // Storefront structure
        ctx.fillStyle = "#18242B";
        ctx.fillRect(140, 560, 800, 920);

        // Glowing cyan storefront fascia sign
        ctx.fillStyle = "#0A171A";
        ctx.fillRect(120, 520, 840, 125);
        ctx.strokeStyle = PAL.fluor_cyan;
        ctx.lineWidth = 6;
        ctx.strokeRect(128, 528, 824, 109);
        ctx.fillStyle = PAL.fluor_cyan;
        ctx.font = '800 54px "Prompt", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("ซัก-อบ 24 ชม.", 540, 584);
        ctx.textAlign = "left";

        // Storefront glass glow
        const intGlow = ctx.createLinearGradient(0, 645, 0, 1480);
        intGlow.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.34));
        intGlow.addColorStop(1, hexToRgba(PAL.slate_teal, 0.72));
        ctx.fillStyle = intGlow;
        ctx.fillRect(175, 675, 730, 805);

        // Faint row of machines seen through glass
        for (let i = 0; i < 4; i++) {
            drawLaundryMachine(ctx, 215 + i * 168, 995, 148, 390, i + 4, {
                lit: i === 3,
                ledText: i === 3 ? "E-07" : "---",
                ledColor: PAL.warning_red
            });
        }

        // Glass window mullions
        ctx.strokeStyle = "#0F161A";
        ctx.lineWidth = 14;
        ctx.strokeRect(175, 675, 730, 805);
        ctx.beginPath();
        ctx.moveTo(420, 675); ctx.lineTo(420, 1480);
        ctx.moveTo(660, 675); ctx.lineTo(660, 1480);
        ctx.stroke();

        // Wet sidewalk & asphalt road
        ctx.fillStyle = "#161E24";
        ctx.fillRect(0, 1475, W, 90);
        const road = ctx.createLinearGradient(0, 1565, 0, H);
        road.addColorStop(0, "#0A0E12");
        road.addColorStop(1, PAL.black);
        ctx.fillStyle = road;
        ctx.fillRect(0, 1565, W, H - 1565);

        // Cyan neon reflection on wet road
        const ref = ctx.createRadialGradient(540, 1650, 30, 540, 1690, 420);
        ref.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.25));
        ref.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ref;
        ctx.fillRect(0, 1500, W, 420);

    } else if (variant === "laundromat_row") {
        // Cold tiled room
        const wall = ctx.createLinearGradient(0, 0, 0, 1450);
        wall.addColorStop(0, "#0B1318");
        wall.addColorStop(0.5, PAL.slate_teal);
        wall.addColorStop(1, "#0F181D");
        ctx.fillStyle = wall;
        ctx.fillRect(0, 0, W, 1450);
        drawTileGrid(ctx, 220, 1440, 90, 90, 0.14);

        // Overhead fluorescent fixtures
        ctx.fillStyle = "#E7FFFC";
        roundRectPath(ctx, 110, 210, 350, 24, 12);
        ctx.fill();
        roundRectPath(ctx, 620, 210, 350, 24, 12);
        ctx.fill();
        const beam = ctx.createRadialGradient(540, 260, 40, 540, 720, 820);
        beam.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.34));
        beam.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = beam;
        ctx.fillRect(0, 0, W, H);

        // Floor
        ctx.fillStyle = "#172026";
        ctx.fillRect(0, 1440, W, H - 1440);
        drawTileGrid(ctx, 1440, H, 120, 96, 0.18);

        // Row of dryers #4-#7 visible clearly on wall
        const xs = [60, 290, 520, 750];
        xs.forEach((mx, i) => {
            const num = i + 4;
            drawLaundryMachine(ctx, mx, 900, 210, 560, num, {
                lit: num === 7,
                ledText: num === 7 ? "---" : "00",
                ledColor: num === 7 ? PAL.warning_red : PAL.fluor_cyan
            });
        });

    } else if (variant === "laundromat_closeup_m7" || variant === "laundromat_door_open") {
        // Dark surrounding wall
        ctx.fillStyle = "#0B1116";
        ctx.fillRect(0, 0, W, H);
        drawTileGrid(ctx, 0, 1520, 120, 120, 0.12);

        // Cold top wash
        const wash = ctx.createRadialGradient(540, 260, 20, 540, 620, 820);
        wash.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.28));
        wash.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, W, H);

        // Floor
        ctx.fillStyle = "#10181D";
        ctx.fillRect(0, 1510, W, H - 1510);
        drawTileGrid(ctx, 1510, H, 140, 100, 0.14);

        // Neighboring edges of machine #6
        drawLaundryMachine(ctx, -430, 500, 560, 1040, 6, { lit: false });

        // Hero Machine #7
        drawLaundryMachine(ctx, 175, 470, 730, 1070, 7, {
            lit: true,
            ledText: variant === "laundromat_door_open" ? "E-07" : "07:00",
            ledColor: PAL.warning_red,
            doorOpen: variant === "laundromat_door_open"
        });

    } else if (variant === "laundromat_cctv") {
        ctx.fillStyle = "#090E13";
        ctx.fillRect(0, 0, W, H);
        drawTileGrid(ctx, 0, 1500, 110, 110, 0.08);
        ctx.fillStyle = "#131C22";
        ctx.fillRect(0, 1500, W, H - 1500);

        // Ceiling pipe & bracket holding CRT/CCTV monitor
        ctx.fillStyle = "#1A2229";
        ctx.fillRect(515, 0, 50, 320);

        // Ambient glow behind monitor
        const mg = ctx.createRadialGradient(540, 690, 60, 540, 690, 520);
        mg.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.24));
        mg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = mg;
        ctx.fillRect(0, 180, W, 1050);

    } else if (variant === "laundromat_floor_tracks") {
        // Low-angle wet tile room looking straight toward machine #7
        const bg = ctx.createLinearGradient(0, 0, 0, 1080);
        bg.addColorStop(0, "#0A1015");
        bg.addColorStop(1, PAL.slate_teal);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, 1080);

        drawLaundryMachine(ctx, 330, 480, 420, 620, 7, {
            lit: true,
            ledText: "---",
            ledColor: PAL.warning_red
        });
        drawLaundryMachine(ctx, -60, 480, 360, 620, 6, { lit: false });
        drawLaundryMachine(ctx, 780, 480, 360, 620, 8, { lit: false });

        // Perspective tiled floor
        ctx.fillStyle = "#141D24";
        ctx.fillRect(0, 1080, W, H - 1080);
        ctx.strokeStyle = hexToRgba(PAL.mist_blue, 0.22);
        ctx.lineWidth = 3;
        for (let i = -5; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(540 + i * 75, 1080);
            ctx.lineTo(540 + i * 280, H);
            ctx.stroke();
        }
        for (let ry = 0; ry < 9; ry++) {
            const y = 1080 + Math.pow(ry / 8, 1.55) * (H - 1080);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
            ctx.stroke();
        }

    } else {
        // ending_void
        const vGrad = ctx.createRadialGradient(540, 760, 30, 540, 960, 1100);
        vGrad.addColorStop(0, "#141013");
        vGrad.addColorStop(0.5, "#09080A");
        vGrad.addColorStop(1, "#040507");
        ctx.fillStyle = vGrad;
        ctx.fillRect(0, 0, W, H);
    }

    bgCache.set(variant, c);
    return c;
}

/* ============================================================================
   5. CHARACTERS (มิน & ชายเสื้อกันฝน) & PROPS
   ============================================================================ */
function drawCapsule(ctx, x1, y1, x2, y2, r1, r2, fillCol, shadowCol) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const ang = Math.atan2(dy, dx);
    const len = Math.hypot(dx, dy);

    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.arc(0, 0, r1, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(len, 0, r2, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, -r1, 0, r1);
    grad.addColorStop(0, fillCol);
    grad.addColorStop(0.75, fillCol);
    grad.addColorStop(1, shadowCol);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = PAL.black;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
}

function drawCharacter(ctx, cfg, t, env) {
    const spec = G2.characters.find(c => c.id === cfg.id) || G2.characters[0];
    const sc = cfg.scale || 1.0;
    const flip = cfg.flip ? -1 : 1;
    const pose = cfg.pose || "idle";
    const face = cfg.face || "neutral";

    const bob = pose === "walk" ? Math.abs(Math.sin(t * 7.2)) * -14 : Math.sin(t * 2.2) * 4;
    const shiver = pose === "scared" ? Math.sin(t * 42) * 2.8 : 0;
    const legSwing = pose === "walk" ? Math.sin(t * 7.2) * 0.34 : 0;
    const armSwing = pose === "walk" ? Math.sin(t * 7.2) * 0.25 : (pose === "scared" ? -0.35 : 0);

    ctx.save();
    ctx.translate(cfg.x + shiver, cfg.y);

    // Contact shadow
    ctx.fillStyle = hexToRgba(PAL.black, 0.56);
    ctx.beginPath();
    ctx.ellipse(0, 0, 74 * sc, 18 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(sc * flip, sc);
    ctx.translate(0, bob);

    if (spec.id === "C2") {
        // Tall eerie wet raincoat figure
        ctx.fillStyle = spec.clothing.top;
        ctx.beginPath();
        ctx.moveTo(-25, -520);
        ctx.quadraticCurveTo(-80, -420, -92, -45);
        ctx.lineTo(94, -45);
        ctx.quadraticCurveTo(82, -420, 28, -520);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = PAL.black;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Deep hood hiding face
        ctx.fillStyle = "#0F1716";
        ctx.beginPath();
        ctx.ellipse(0, -545, 58, 72, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pale dim jawline
        ctx.fillStyle = "#8C989A";
        ctx.beginPath();
        ctx.arc(0, -508, 22, 0.15, Math.PI - 0.15);
        ctx.fill();

        // Drips falling from poncho hem
        ctx.fillStyle = hexToRgba(PAL.fluor_cyan, 0.55);
        for (let d = 0; d < 4; d++) {
            const dy = ((t * 140 + d * 45) % 85);
            ctx.beginPath();
            ctx.ellipse(-62 + d * 42, -32 + dy, 3, 7, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        return;
    }

    // Min (C1) — Thai female designer with bob hair, glasses, oversized hoodie
    const skin = "#D4B69F";
    const skinShadow = shadeHex(skin, -0.14);
    const hoodie = spec.clothing.top;
    const hoodieDark = shadeHex(hoodie, -0.2);

    // Legs
    drawCapsule(ctx, -22, -255, -24 + Math.sin(legSwing) * 65, -18, 21, 16, spec.clothing.bottom, "#07090D");
    drawCapsule(ctx, 22, -255, 24 - Math.sin(legSwing) * 65, -18, 21, 16, spec.clothing.bottom, "#07090D");
    ctx.fillStyle = spec.clothing.shoes;
    roundRectPath(ctx, -42, -22, 42, 18, 9); ctx.fill();
    roundRectPath(ctx, 8, -22, 42, 18, 9); ctx.fill();

    // Back arm
    drawCapsule(ctx, -44, -420, -58 - armSwing * 45, -260, 16, 13, hoodie, hoodieDark);

    // Oversized hoodie torso
    const tGrad = ctx.createLinearGradient(-56, -440, 56, -440);
    tGrad.addColorStop(0, shadeHex(hoodie, 0.1));
    tGrad.addColorStop(0.65, hoodie);
    tGrad.addColorStop(1, hoodieDark);
    ctx.fillStyle = tGrad;
    roundRectPath(ctx, -56, -440, 112, 198, [38, 38, 18, 18]);
    ctx.fill();
    ctx.strokeStyle = PAL.black;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Subtle cold cyan rim light on hoodie edge
    ctx.strokeStyle = hexToRgba(PAL.fluor_cyan, 0.35);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(52, -415);
    ctx.lineTo(52, -260);
    ctx.stroke();

    // Front arm
    const handX = pose === "scared" ? 42 : 60 + armSwing * 45;
    const handY = pose === "scared" ? -345 : -255;
    drawCapsule(ctx, 44, -420, handX, handY, 16, 13, hoodie, hoodieDark);
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(handX, handY + 6, 12, 0, Math.PI * 2);
    ctx.fill();

    // Neck & head
    ctx.fillStyle = skinShadow;
    ctx.fillRect(-14, -472, 28, 34);

    ctx.save();
    ctx.translate(0, -526);

    // Dark bob hair back
    ctx.fillStyle = "#10141A";
    roundRectPath(ctx, -64, -68, 126, 140, [62, 62, 22, 22]);
    ctx.fill();

    // Face
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(4, 0, 50, 62, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front hair bangs
    ctx.fillStyle = "#10141A";
    ctx.beginPath();
    ctx.arc(0, -16, 56, Math.PI * 0.96, Math.PI * 2.08);
    ctx.quadraticCurveTo(22, -24, -52, -10);
    ctx.closePath();
    ctx.fill();

    // Blink & Eyes
    const blink = (t + 0.6) % 4.1 > 3.94;
    if (blink) {
        ctx.strokeStyle = PAL.black;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(4, -2); ctx.lineTo(20, -2);
        ctx.moveTo(30, -2); ctx.lineTo(44, -2);
        ctx.stroke();
    } else {
        ctx.fillStyle = PAL.black;
        const r = face === "scared" ? 5.2 : 4.2;
        ctx.beginPath();
        ctx.arc(12, -2, r, 0, Math.PI * 2);
        ctx.arc(36, -2, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // Round thin glasses reflecting cyan glow
    ctx.strokeStyle = hexToRgba(PAL.mist_blue, 0.85);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(12, -2, 13, 0, Math.PI * 2);
    ctx.arc(36, -2, 13, 0, Math.PI * 2);
    ctx.stroke();

    // Brows
    ctx.strokeStyle = PAL.black;
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (face === "scared") {
        ctx.moveTo(2, -18); ctx.lineTo(18, -24);
        ctx.moveTo(29, -24); ctx.lineTo(44, -18);
    } else {
        ctx.moveTo(2, -19); ctx.lineTo(19, -19);
        ctx.moveTo(29, -19); ctx.lineTo(44, -19);
    }
    ctx.stroke();

    // Mouth
    ctx.fillStyle = PAL.black;
    if (face === "scared") {
        ctx.beginPath();
        ctx.ellipse(24, 28, 8, 10 + env * 4, 0, 0, Math.PI * 2);
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.moveTo(16, 26); ctx.lineTo(32, 26);
        ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
}

function drawRainOverlay(ctx, t, alpha = 0.25) {
    const rng = mulberry32(88011);
    ctx.save();
    ctx.strokeStyle = hexToRgba(PAL.mist_blue, alpha);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 64; i++) {
        const rx = rng() * W;
        const speed = 1300 + rng() * 600;
        const len = 45 + rng() * 55;
        const ry = ((rng() * H + t * speed) % (H + 140)) - 70;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - len * 0.22, ry + len);
    }
    ctx.stroke();
    ctx.restore();
}

function drawProp(ctx, prop, t) {
    ctx.save();
    ctx.translate(prop.x, prop.y);
    const sc = prop.scale || 1.0;
    ctx.scale(sc, sc);

    if (prop.type === "laundry_basket") {
        ctx.fillStyle = "#5D757D";
        roundRectPath(ctx, -44, -22, 88, 56, 12);
        ctx.fill();
        ctx.strokeStyle = PAL.black;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#B6CBD1";
        ctx.beginPath();
        ctx.ellipse(0, -24, 40, 16, 0, 0, Math.PI * 2);
        ctx.fill();
    } else if (prop.type === "sticky_note_warn") {
        ctx.rotate(-0.08);
        ctx.fillStyle = "#E6CE74";
        roundRectPath(ctx, -58, -58, 116, 116, 6);
        ctx.fill();
        ctx.strokeStyle = PAL.black;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Tape strip
        ctx.fillStyle = hexToRgba("#DDE4E0", 0.72);
        ctx.fillRect(-30, -70, 60, 22);

        ctx.fillStyle = PAL.warning_red;
        ctx.font = '800 26px "Prompt", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText("เครื่องเสีย", 0, -6);
        ctx.fillStyle = PAL.black;
        ctx.font = '700 21px "Prompt", sans-serif';
        ctx.fillText("ห้ามใช้!", 0, 28);
        ctx.textAlign = "left";
    } else if (prop.type === "drum_spin_fx") {
        const active = !prop.triggerTime || t >= prop.triggerTime;
        const speed = active ? (prop.mode === "knock" ? 5.2 : 3.4) : 0.0;
        const r = 212;

        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.clip();

        if (active) {
            ctx.save();
            ctx.rotate(t * speed);
            // Swirling dark cloth
            for (let k = 0; k < 5; k++) {
                ctx.rotate((Math.PI * 2) / 5);
                ctx.fillStyle = k % 2 === 0 ? "#1C2930" : "#0F171C";
                ctx.beginPath();
                ctx.ellipse(85, 20, 74, 38, 0.4, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();

            // Inner steam fog haze
            ctx.fillStyle = hexToRgba(PAL.mist_blue, 0.16);
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fill();

            if (prop.mode === "knock") {
                // Faint pale handprint pressing glass
                const handAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t * 4.5));
                ctx.fillStyle = hexToRgba("#DCE6EA", handAlpha);
                ctx.beginPath();
                ctx.ellipse(12, 18, 42, 52, 0.1, 0, Math.PI * 2);
                ctx.fill();
                for (let f = -2; f <= 2; f++) {
                    ctx.beginPath();
                    ctx.ellipse(12 + f * 18, -46 + Math.abs(f) * 8, 8, 28, f * 0.12, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        ctx.restore();

        // Pulsing red shockwave rings on knock
        if (active && prop.mode === "knock") {
            const pulse = ((t - (prop.triggerTime || 0)) % 0.95) / 0.95;
            ctx.strokeStyle = hexToRgba(PAL.warning_red, (1 - pulse) * 0.92);
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(0, 0, 75 + pulse * 240, 0, Math.PI * 2);
            ctx.stroke();
        }
    } else if (prop.type === "cctv_screen_feed") {
        // Outer TV housing
        const mw = 680, mh = 430;
        ctx.fillStyle = "#0F1419";
        roundRectPath(ctx, -mw / 2, -mh / 2, mw, mh, 24);
        ctx.fill();
        ctx.strokeStyle = PAL.steel_gray;
        ctx.lineWidth = 8;
        ctx.stroke();

        // Monochrome feed screen
        ctx.save();
        roundRectPath(ctx, -mw / 2 + 18, -mh / 2 + 18, mw - 36, mh - 36, 14);
        ctx.clip();

        const feedGrad = ctx.createLinearGradient(0, -mh / 2, 0, mh / 2);
        feedGrad.addColorStop(0, "#1C2926");
        feedGrad.addColorStop(1, "#0B1110");
        ctx.fillStyle = feedGrad;
        ctx.fillRect(-mw / 2, -mh / 2, mw, mh);

        // Mini Min facing away inside CCTV
        ctx.fillStyle = "#95A8A3";
        ctx.beginPath();
        ctx.arc(-85, 65, 32, 0, Math.PI * 2);
        roundRectPath(ctx, -125, 95, 80, 120, 22);
        ctx.fill();

        // Tall raincoat figure materializing right behind her
        const showGhost = !prop.triggerTime || t >= prop.triggerTime;
        if (showGhost) {
            const gAlpha = easeOutCubic(clamp((t - (prop.triggerTime || 0)) / 0.5, 0, 1));
            ctx.save();
            ctx.globalAlpha = gAlpha;
            ctx.fillStyle = "#070A09";
            ctx.beginPath();
            ctx.moveTo(45, -105);
            ctx.lineTo(-10, 210);
            ctx.lineTo(135, 210);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(58, -110, 34, 42, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Scanlines
        ctx.fillStyle = "rgba(0,0,0,0.22)";
        for (let sy = -mh / 2; sy < mh / 2; sy += 8) {
            ctx.fillRect(-mw / 2, sy, mw, 3);
        }

        // Blinking REC dot
        if (Math.floor(t * 2.5) % 2 === 0) {
            ctx.fillStyle = PAL.warning_red;
            ctx.beginPath();
            ctx.arc(-mw / 2 + 54, -mh / 2 + 52, 10, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = "#C5DDD8";
        ctx.font = '700 24px "Share Tech Mono", monospace';
        ctx.fillText("CAM-02 REC", -mw / 2 + 74, -mh / 2 + 60);
        ctx.restore();

    } else if (prop.type === "wet_footprints") {
        const steps = 6;
        const startT = prop.triggerTime || 0;
        for (let i = 0; i < steps; i++) {
            const appearT = startT + i * 0.28;
            if (t < appearT) continue;
            const alpha = easeOutCubic(clamp((t - appearT) / 0.25, 0, 1));
            const prog = i / (steps - 1);
            const fx = lerp(20, -45, prog) + (i % 2 === 0 ? -36 : 36);
            const fy = lerp(520, -50, prog);
            const fs = lerp(1.25, 0.52, prog);

            ctx.save();
            ctx.translate(fx, fy);
            ctx.scale(fs, fs);
            ctx.globalAlpha = alpha * 0.85;
            ctx.fillStyle = "#06080B";
            ctx.beginPath();
            ctx.ellipse(0, -18, 22, 34, 0, 0, Math.PI * 2);
            ctx.ellipse(0, 28, 16, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = hexToRgba(PAL.fluor_cyan, 0.35);
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
        }
    } else if (prop.type === "door_ajar_steam") {
        const openProg = prop.triggerTime ? easeOutCubic(clamp((t - prop.triggerTime) / 1.1, 0, 1)) : 0.7;
        const r = 212;

        // Deep black cavity inside drum
        ctx.fillStyle = "#030406";
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();

        // Thick billowing steam spilling out
        for (let s = 0; s < 6; s++) {
            const phase = ((t * 0.45 + s * 0.18) % 1);
            const sx = Math.sin(s * 2.1 + t) * 90;
            const sy = 120 + phase * 340;
            const sr = 70 + phase * 110;
            const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, sr);
            sg.addColorStop(0, hexToRgba(PAL.mist_blue, (1 - phase) * 0.38 * openProg));
            sg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        }

        // Swinging open door panel (ellipse perspective shift)
        ctx.save();
        ctx.translate(-r, 0);
        const squash = lerp(1, 0.28, openProg);
        ctx.scale(squash, 1);
        ctx.translate(r, 0);
        ctx.strokeStyle = PAL.mist_blue;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = hexToRgba(PAL.slate_teal, 0.55);
        ctx.fill();
        ctx.restore();

    } else if (prop.type === "fallen_phone") {
        const show = !prop.triggerTime || t >= prop.triggerTime;
        if (!show) { ctx.restore(); return; }
        const drop = easeOutBack(clamp((t - (prop.triggerTime || 0)) / 0.4, 0, 1));
        ctx.rotate(-0.22);
        ctx.scale(drop, drop);

        // Glowing light cone upward on wet tiles
        const glow = ctx.createRadialGradient(0, 0, 18, 0, -40, 290);
        glow.addColorStop(0, hexToRgba(PAL.fluor_cyan, 0.52));
        glow.addColorStop(0.5, hexToRgba(PAL.warning_red, 0.16));
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-300, -320, 600, 600);

        // Phone body
        ctx.fillStyle = "#080A0C";
        roundRectPath(ctx, -64, -104, 128, 208, 22);
        ctx.fill();
        ctx.strokeStyle = PAL.steel_gray;
        ctx.lineWidth = 6;
        ctx.stroke();

        // Lit screen showing camera feed dot
        ctx.fillStyle = "#19353B";
        roundRectPath(ctx, -52, -88, 104, 176, 14);
        ctx.fill();
        ctx.fillStyle = PAL.warning_red;
        ctx.beginPath();
        ctx.arc(0, -18, 16, 0, Math.PI * 2);
        ctx.fill();

        // Crack lines
        ctx.strokeStyle = "rgba(255,255,255,0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-40, -60); ctx.lineTo(12, 8); ctx.lineTo(44, -22);
        ctx.moveTo(12, 8); ctx.lineTo(-18, 70);
        ctx.stroke();

    } else if (prop.type === "led_machine_8") {
        const show = !prop.triggerTime || t >= prop.triggerTime;
        if (!show) { ctx.restore(); return; }
        const pulse = 0.65 + 0.35 * Math.sin(t * 5.2);
        const halo = ctx.createRadialGradient(0, 0, 20, 0, 0, 320);
        halo.addColorStop(0, hexToRgba(PAL.warning_red, 0.42 * pulse));
        halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = halo;
        ctx.fillRect(-340, -340, 680, 680);

        ctx.fillStyle = "#080608";
        roundRectPath(ctx, -190, -76, 380, 152, 18);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(PAL.warning_red, 0.6);
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = hexToRgba(PAL.warning_red, pulse);
        ctx.font = '700 84px "Share Tech Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("08:00", 0, 4);
        ctx.textAlign = "left";
    }

    ctx.restore();
}

/* ============================================================================
   6. HUD, GRAPHIC CARDS & THAI SUBTITLES
   ============================================================================ */
function wrapThaiLines(ctx, text, maxWidth) {
    const tokens = segmentThaiWords(text);
    const lines = [];
    let current = "";
    for (const tok of tokens) {
        const test = current + tok;
        if (ctx.measureText(test).width > maxWidth && current.trim().length > 0) {
            lines.push(current.trim());
            current = tok.trimStart();
        } else {
            current = test;
        }
    }
    if (current.trim().length > 0) lines.push(current.trim());
    return lines;
}

function drawHudChip(ctx, text) {
    if (!G1.hud.enabled || !text) return;
    ctx.save();
    ctx.font = '600 26px "Prompt", "Kanit", sans-serif';
    const tw = ctx.measureText(text).width;
    const x = 56, y = 76, boxW = tw + 80, boxH = 56;

    ctx.fillStyle = hexToRgba(PAL.black, 0.78);
    roundRectPath(ctx, x, y, boxW, boxH, 999);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(PAL.fluor_cyan, 0.42);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = PAL.warning_red;
    ctx.beginPath();
    ctx.arc(x + 28, y + boxH / 2, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.text_bright;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + 48, y + boxH / 2 + 1);
    ctx.restore();
}

function drawCard(ctx, card, t) {
    if (t < card.startTime) return;
    const age = t - card.startTime;
    const enter = easeOutCubic(clamp(age / 0.34, 0, 1));

    ctx.save();
    ctx.globalAlpha = enter;

    if (card.type === "title_card") {
        const x = 56, y = 166 + (1 - enter) * -22, w = W - 112, h = 198;
        ctx.fillStyle = hexToRgba("#0D151B", 0.94);
        roundRectPath(ctx, x, y, w, h, 20);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(PAL.fluor_cyan, 0.45);
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = PAL.fluor_cyan;
        roundRectPath(ctx, x, y, 14, h, [20, 0, 0, 20]);
        ctx.fill();

        ctx.fillStyle = PAL.text_bright;
        ctx.font = '800 48px "Prompt", sans-serif';
        ctx.fillText(card.title, x + 40, y + 78);

        ctx.fillStyle = PAL.warning_red;
        ctx.fillRect(x + 40, y + 100, (w - 92) * enter, 6);

        ctx.fillStyle = PAL.mist_blue;
        ctx.font = '600 28px "Prompt", sans-serif';
        ctx.fillText(card.subtitle, x + 40, y + 150);

    } else if (card.type === "notice_card") {
        const x = 64, y = 180 + (1 - enter) * -18, w = W - 128, h = 178;
        ctx.fillStyle = hexToRgba("#E6CE74", 0.96);
        roundRectPath(ctx, x, y, w, h, 18);
        ctx.fill();
        ctx.fillStyle = PAL.warning_red;
        roundRectPath(ctx, x, y, 16, h, [18, 0, 0, 18]);
        ctx.fill();

        ctx.fillStyle = PAL.warning_red;
        ctx.font = '800 28px "Prompt", sans-serif';
        ctx.fillText(card.badge, x + 38, y + 54);
        ctx.fillStyle = PAL.black;
        ctx.font = '800 40px "Prompt", sans-serif';
        ctx.fillText(card.headline, x + 38, y + 108);
        ctx.fillStyle = "#3E3828";
        ctx.font = '600 24px "Prompt", sans-serif';
        ctx.fillText(card.subline, x + 38, y + 150);

    } else if (card.type === "led_counter") {
        const x = 64, y = 170 + (1 - enter) * -18, w = W - 128, h = 152;
        ctx.fillStyle = hexToRgba("#080B0E", 0.95);
        roundRectPath(ctx, x, y, w, h, 18);
        ctx.fill();
        ctx.strokeStyle = PAL.warning_red;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = PAL.warning_red;
        ctx.font = '700 66px "Share Tech Mono", monospace';
        ctx.fillText(card.readout, x + 34, y + 84);
        ctx.fillStyle = PAL.fluor_cyan;
        ctx.font = '700 28px "Prompt", sans-serif';
        ctx.fillText(card.machine, x + 280, y + 56);
        ctx.fillStyle = PAL.mist_blue;
        ctx.font = '600 24px "Prompt", sans-serif';
        ctx.fillText(card.statusText, x + 280, y + 102);

    } else if (card.type === "warning_stamp") {
        const pop = easeOutBack(clamp(age / 0.28, 0, 1));
        ctx.translate(W * 0.5, 340);
        ctx.rotate(-0.09);
        ctx.scale(1.4 - 0.4 * pop, 1.4 - 0.4 * pop);

        ctx.font = '800 46px "Prompt", sans-serif';
        const bw = ctx.measureText(card.text).width + 68;
        const bh = 88;
        ctx.fillStyle = hexToRgba(PAL.black, 0.8);
        roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 14);
        ctx.fill();
        ctx.strokeStyle = PAL.warning_red;
        ctx.lineWidth = 7;
        ctx.stroke();

        ctx.fillStyle = PAL.warning_red;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(card.text, 0, 2);

    } else if (card.type === "cctv_badge") {
        const x = 64, y = 170, w = W - 128, h = 112;
        ctx.fillStyle = hexToRgba("#081111", 0.92);
        roundRectPath(ctx, x, y, w, h, 14);
        ctx.fill();
        ctx.strokeStyle = PAL.fluor_cyan;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = PAL.fluor_cyan;
        ctx.font = '700 30px "Share Tech Mono", monospace';
        ctx.fillText(card.camId, x + 30, y + 44);
        ctx.fillStyle = PAL.warning_red;
        ctx.font = '800 30px "Prompt", sans-serif';
        ctx.fillText(card.alertText, x + 30, y + 86);

    } else if (card.type === "evidence_checklist") {
        const x = 64, y = 175 + (1 - enter) * 20, w = W - 128, h = 290;
        ctx.fillStyle = hexToRgba("#0B141A", 0.94);
        roundRectPath(ctx, x, y, w, h, 18);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(PAL.fluor_cyan, 0.35);
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = PAL.fluor_cyan;
        ctx.font = '800 32px "Prompt", sans-serif';
        ctx.fillText(card.title, x + 34, y + 54);

        (card.rows || []).forEach((row, idx) => {
            const a = easeOutCubic(clamp((age - idx * 0.28) / 0.3, 0, 1));
            ctx.globalAlpha = enter * a;
            const ry = y + 114 + idx * 62;
            ctx.fillStyle = PAL.warning_red;
            ctx.beginPath();
            ctx.arc(x + 50, ry - 8, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#FFF";
            ctx.font = '800 22px "Prompt", sans-serif';
            ctx.textAlign = "center";
            ctx.fillText("!", x + 50, ry);
            ctx.textAlign = "left";
            ctx.fillStyle = PAL.text_bright;
            ctx.font = '600 28px "Prompt", sans-serif';
            ctx.fillText(row.text, x + 82, ry);
        });

    } else if (card.type === "phone_mockup") {
        const pw = 420, ph = 240, px = (W - pw) / 2, py = 200 + (1 - enter) * 22;
        ctx.fillStyle = "#080C10";
        roundRectPath(ctx, px, py, pw, ph, 26);
        ctx.fill();
        ctx.strokeStyle = PAL.fluor_cyan;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = PAL.warning_red;
        ctx.font = '800 32px "Prompt", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(card.titleText, W / 2, py + 76);

        ctx.fillStyle = PAL.text_bright;
        ctx.font = '600 26px "Prompt", sans-serif';
        (card.bodyLines || []).forEach((ln, idx) => {
            ctx.fillText(ln, W / 2, py + 132 + idx * 42);
        });
        ctx.textAlign = "left";

    } else if (card.type === "ending_card") {
        const cx = W / 2, cy = H * 0.56;
        ctx.textAlign = "center";

        const bA = easeOutCubic(clamp(age / 0.35, 0, 1));
        ctx.globalAlpha = bA;
        ctx.fillStyle = PAL.warning_red;
        roundRectPath(ctx, cx - 155, cy - 165, 310, 52, 999);
        ctx.fill();
        ctx.fillStyle = "#FFF";
        ctx.font = '700 26px "Prompt", sans-serif';
        ctx.fillText(card.badge, cx, cy - 130);

        const hA = easeOutCubic(clamp((age - 0.25) / 0.45, 0, 1));
        ctx.globalAlpha = hA;
        ctx.fillStyle = PAL.text_bright;
        ctx.font = '800 62px "Prompt", sans-serif';
        ctx.fillText(card.headline, cx, cy - 30);

        ctx.fillStyle = PAL.fluor_cyan;
        ctx.fillRect(cx - 220 * hA, cy + 12, 440 * hA, 6);

        const sA = easeOutCubic(clamp((age - 0.55) / 0.45, 0, 1));
        ctx.globalAlpha = sA;
        ctx.fillStyle = PAL.sodium_amber;
        ctx.font = '600 34px "Prompt", sans-serif';
        ctx.fillText(card.subline, cx, cy + 80);

        ctx.fillStyle = PAL.mist_blue;
        ctx.font = '600 28px "Prompt", sans-serif';
        ctx.fillText(card.cta, cx, cy + 145);
        ctx.textAlign = "left";
    }

    ctx.restore();
}

function drawSubtitles(ctx, scene, t) {
    if (!scene || !scene.chunks || !scene.chunks.length) return;
    let activeChunk = scene.chunks[scene.chunks.length - 1];
    for (const ch of scene.chunks) {
        if (t >= ch.start && t <= ch.end) {
            activeChunk = ch;
            break;
        }
    }
    const text = activeChunk.text;
    if (!text) return;

    ctx.save();
    ctx.font = '800 52px "Prompt", "Kanit", "Noto Sans Thai", sans-serif';
    ctx.textBaseline = "middle";

    let lines = wrapThaiLines(ctx, text, W - 120);
    if (lines.length > 2) lines = [lines[0], lines.slice(1).join(" ")];

    const lineHeight = 76;
    const baseY = H * 0.74 - ((lines.length - 1) * lineHeight) / 2;
    const highlights = scene.highlightWords || [];

    lines.forEach((line, lIdx) => {
        const y = baseY + lIdx * lineHeight;
        const drawX = (W - ctx.measureText(line).width) / 2;

        let segs = [{ str: line, hl: false }];
        for (const hw of highlights) {
            if (!hw) continue;
            const next = [];
            for (const s of segs) {
                if (s.hl || !s.str.includes(hw)) {
                    next.push(s);
                } else {
                    const parts = s.str.split(hw);
                    parts.forEach((p, pi) => {
                        if (p) next.push({ str: p, hl: false });
                        if (pi < parts.length - 1) next.push({ str: hw, hl: true });
                    });
                }
            }
            segs = next;
        }

        let scanX = drawX;
        for (const s of segs) {
            const sw = ctx.measureText(s.str).width;
            if (s.hl) {
                ctx.fillStyle = PAL.warning_red;
                roundRectPath(ctx, scanX - 12, y - 34, sw + 24, 68, 16);
                ctx.fill();
            }
            scanX += sw;
        }

        scanX = drawX;
        for (const s of segs) {
            const sw = ctx.measureText(s.str).width;
            ctx.lineJoin = "round";
            ctx.lineWidth = 10;
            ctx.strokeStyle = PAL.black;
            ctx.strokeText(s.str, scanX, y);
            ctx.fillStyle = "#FFFFFF";
            ctx.fillText(s.str, scanX, y);
            scanX += sw;
        }
    });

    ctx.restore();
}

/* ============================================================================
   7. MASTER DETERMINISTIC FRAME RENDERER
   ============================================================================ */
function renderAtTime(ctx, t, scale = 1) {
    ctx.save();
    ctx.scale(scale, scale);

    const scene = getSceneAtTime(t);
    const localT = Math.max(0, t - scene.start);
    const sceneDur = Math.max(0.1, scene.end - scene.start);
    const progress = clamp(localT / sceneDur, 0, 1);
    const env = getEnvelopeAt(t);

    const cam = scene.camera || { zoomFrom: 1, zoomTo: 1, panX: 0, panY: 0 };
    const zoom = lerp(cam.zoomFrom, cam.zoomTo, easeInOutCubic(progress));
    const panX = lerp(0, cam.panX || 0, easeInOutCubic(progress));
    const panY = lerp(0, cam.panY || 0, easeInOutCubic(progress));

    const bgCanvas = renderBackgroundVariant(scene.bg.variant);

    ctx.save();
    ctx.translate(W / 2 + panX, H / 2 + panY);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2, -H / 2);
    ctx.drawImage(bgCanvas, 0, 0);

    for (const prop of scene.resolvedProps || []) drawProp(ctx, prop, t);
    for (const ch of scene.characters || []) drawCharacter(ctx, ch, t, env);
    ctx.restore();

    if (scene.bg && scene.bg.rain) {
        drawRainOverlay(ctx, t, scene.bg.variant === "laundromat_exterior" ? 0.34 : 0.14);
    }

    // Deterministic fluorescent flicker dip
    const flicker = getFlickerFactor(t, scene.bg.flicker || 0);
    if (flicker < 0.99) {
        ctx.fillStyle = hexToRgba("#05090C", clamp((1 - flicker) * 0.85, 0, 0.72));
        ctx.fillRect(0, 0, W, H);
    }

    // Cold moody vignette
    const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.34, W / 2, H / 2, H * 0.68);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, hexToRgba(PAL.black, 0.68));
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Subtle animated film grain
    const grain = getGrainCanvas();
    const gRng = mulberry32(Math.floor(t * 30) + 19);
    ctx.drawImage(grain, -Math.floor(gRng() * 128), -Math.floor(gRng() * 128), W + 128, H + 128);

    // Scene transitions
    if (localT < 0.32 && scene.id !== "S1") {
        const tr = 1 - localT / 0.32;
        if (scene.transition === "flash_cyan") {
            ctx.fillStyle = hexToRgba(PAL.fluor_cyan, tr * 0.52);
            ctx.fillRect(0, 0, W, H);
        } else if (scene.transition === "flash_red") {
            ctx.fillStyle = hexToRgba(PAL.warning_red, tr * 0.62);
            ctx.fillRect(0, 0, W, H);
        } else if (scene.transition === "cut_static") {
            ctx.fillStyle = hexToRgba("#B8C8C4", tr * 0.25);
            ctx.fillRect(0, 0, W, H);
        } else {
            ctx.fillStyle = hexToRgba(PAL.black, tr * 0.86);
            ctx.fillRect(0, 0, W, H);
        }
    }

    drawHudChip(ctx, scene.hud && scene.hud.chip);
    for (const card of scene.resolvedCards || []) drawCard(ctx, card, t);
    drawSubtitles(ctx, scene, t);

    ctx.restore();
}

/* ============================================================================
   8. COMPLETELY NEW PROCEDURAL WEB AUDIO ENGINE (SFX + AMBIENCE + F LOCRIAN)
   ============================================================================ */
let sharedNoiseBuf = null;

function getNoiseBuffer(audioCtx) {
    if (sharedNoiseBuf && sharedNoiseBuf.sampleRate === audioCtx.sampleRate) {
        return sharedNoiseBuf;
    }
    const sr = audioCtx.sampleRate;
    const buf = audioCtx.createBuffer(1, sr * 3, sr);
    const d = buf.getChannelData(0);
    const rng = mulberry32(707099);
    for (let i = 0; i < d.length; i++) d[i] = rng() * 2 - 1;
    sharedNoiseBuf = buf;
    return buf;
}

function playSfxAt(audioCtx, dest, name, startTime, level = 0.42) {
    const t0 = Math.max(audioCtx.currentTime || 0, startTime);
    const noise = getNoiseBuffer(audioCtx);

    const makeGain = (v = level) => {
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(v, t0);
        g.connect(dest);
        return g;
    };

    if (name === "rain_thunder") {
        const src = audioCtx.createBufferSource();
        src.buffer = noise;
        const filt = audioCtx.createBiquadFilter();
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(160, t0);
        filt.frequency.exponentialRampToValueAtTime(42, t0 + 2.2);
        const g = makeGain(0.001);
        g.gain.linearRampToValueAtTime(level * 1.15, t0 + 0.18);
        g.gain.exponentialRampToValueAtTime(level * 0.4, t0 + 0.8);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 2.5);
        src.connect(filt); filt.connect(g);
        src.start(t0); src.stop(t0 + 2.6);

    } else if (name === "neon_buzz" || name === "fluor_flicker") {
        const pulses = name === "neon_buzz" ? [0, 0.09, 0.22, 0.31] : [0, 0.07, 0.19];
        pulses.forEach(off => {
            const osc = audioCtx.createOscillator();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(120, t0 + off);
            const filt = audioCtx.createBiquadFilter();
            filt.type = "bandpass";
            filt.frequency.value = name === "neon_buzz" ? 1100 : 2100;
            filt.Q.value = 3;
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.42, t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.065);
            g.connect(dest);
            osc.connect(filt); filt.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.08);
        });

    } else if (name === "footstep_wet") {
        const src = audioCtx.createBufferSource();
        src.buffer = noise;
        const filt = audioCtx.createBiquadFilter();
        filt.type = "bandpass";
        filt.frequency.setValueAtTime(920, t0);
        filt.frequency.exponentialRampToValueAtTime(340, t0 + 0.14);
        const g = makeGain(level * 0.72);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        src.connect(filt); filt.connect(g);
        src.start(t0); src.stop(t0 + 0.18);

    } else if (name === "tape_peel" || name === "steam_hiss") {
        const dur = name === "steam_hiss" ? 1.55 : 0.32;
        const src = audioCtx.createBufferSource();
        src.buffer = noise;
        const filt = audioCtx.createBiquadFilter();
        filt.type = name === "steam_hiss" ? "bandpass" : "highpass";
        filt.frequency.setValueAtTime(name === "steam_hiss" ? 2600 : 1900, t0);
        if (name === "steam_hiss") filt.frequency.exponentialRampToValueAtTime(860, t0 + dur);
        const g = makeGain(0.001);
        g.gain.linearRampToValueAtTime(level * 0.65, t0 + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        src.connect(filt); filt.connect(g);
        src.start(t0); src.stop(t0 + dur + 0.05);

    } else if (name === "low_drone_swell") {
        [58.27, 61.74].forEach(freq => {
            const osc = audioCtx.createOscillator();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, t0);
            const g = makeGain(0.001);
            g.gain.linearRampToValueAtTime(level * 0.6, t0 + 0.7);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.8);
            osc.connect(g);
            osc.start(t0); osc.stop(t0 + 1.85);
        });

    } else if (name === "power_zap") {
        const osc = audioCtx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(860, t0);
        osc.frequency.exponentialRampToValueAtTime(55, t0 + 0.24);
        const g = makeGain(level * 0.75);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.26);
        osc.connect(g);
        osc.start(t0); osc.stop(t0 + 0.28);

    } else if (name === "breaker_clunk" || name === "breaker_kill" || name === "door_deadbolt_lock") {
        const hits = name === "door_deadbolt_lock" ? [0, 0.14] : [0];
        hits.forEach((off, idx) => {
            const osc = audioCtx.createOscillator();
            osc.type = "square";
            osc.frequency.setValueAtTime(idx === 0 ? 190 : 320, t0 + off);
            osc.frequency.exponentialRampToValueAtTime(48, t0 + off + 0.1);
            const filt = audioCtx.createBiquadFilter();
            filt.type = "lowpass";
            filt.frequency.value = 650;
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.95, t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.12);
            g.connect(dest);
            osc.connect(filt); filt.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.14);
        });

    } else if (name === "coin_reject") {
        [2140, 3110].forEach((f, i) => {
            const osc = audioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, t0 + i * 0.08);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.4, t0 + i * 0.08);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + i * 0.08 + 0.22);
            g.connect(dest);
            osc.connect(g);
            osc.start(t0 + i * 0.08); osc.stop(t0 + i * 0.08 + 0.24);
        });

    } else if (name === "drum_spin_start") {
        for (let k = 0; k < 4; k++) {
            const kt = t0 + k * (0.34 - k * 0.035);
            const osc = audioCtx.createOscillator();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(86 + k * 6, kt);
            osc.frequency.exponentialRampToValueAtTime(34, kt + 0.19);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * (0.65 + k * 0.1), kt);
            g.gain.exponentialRampToValueAtTime(0.001, kt + 0.22);
            g.connect(dest);
            osc.connect(g);
            osc.start(kt); osc.stop(kt + 0.24);
        }

    } else if (name === "drum_thump_heavy" || name === "glass_knock_wet") {
        const knocks = name === "glass_knock_wet" ? [0, 0.34, 0.68] : [0, 0.55];
        knocks.forEach(off => {
            const kt = t0 + off;
            const osc = audioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(name === "glass_knock_wet" ? 132 : 98, kt);
            osc.frequency.exponentialRampToValueAtTime(38, kt + 0.16);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 1.15, kt);
            g.gain.exponentialRampToValueAtTime(0.001, kt + 0.22);
            g.connect(dest);
            osc.connect(g);
            osc.start(kt); osc.stop(kt + 0.25);
        });

    } else if (name === "heartbeat_fast") {
        [0, 0.21, 0.62, 0.83].forEach((off, i) => {
            const osc = audioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(i % 2 === 0 ? 74 : 58, t0 + off);
            osc.frequency.exponentialRampToValueAtTime(30, t0 + off + 0.14);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.95, t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.16);
            g.connect(dest);
            osc.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.18);
        });

    } else if (name === "vhs_static") {
        const src = audioCtx.createBufferSource();
        src.buffer = noise;
        const filt = audioCtx.createBiquadFilter();
        filt.type = "bandpass";
        filt.frequency.value = 1750;
        const g = makeGain(level * 0.55);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
        src.connect(filt); filt.connect(g);
        src.start(t0); src.stop(t0 + 0.36);

    } else if (name === "radar_blip" || name === "appliance_beep_long") {
        const dur = name === "appliance_beep_long" ? 0.85 : 0.16;
        const osc = audioCtx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(name === "appliance_beep_long" ? 1960 : 1480, t0);
        const g = makeGain(level * 0.48);
        g.gain.setValueAtTime(level * 0.48, t0 + dur * 0.8);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(g);
        osc.start(t0); osc.stop(t0 + dur + 0.03);

    } else if (name === "metal_screech") {
        [635, 672].forEach(f => {
            const osc = audioCtx.createOscillator();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(f, t0);
            osc.frequency.exponentialRampToValueAtTime(f * 1.38, t0 + 0.55);
            const filt = audioCtx.createBiquadFilter();
            filt.type = "bandpass";
            filt.frequency.value = 1500;
            filt.Q.value = 4;
            const g = makeGain(0.001);
            g.gain.linearRampToValueAtTime(level * 0.36, t0 + 0.06);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.65);
            osc.connect(filt); filt.connect(g);
            osc.start(t0); osc.stop(t0 + 0.68);
        });

    } else if (name === "sharp_inhale_whoosh") {
        const src = audioCtx.createBufferSource();
        src.buffer = noise;
        const filt = audioCtx.createBiquadFilter();
        filt.type = "bandpass";
        filt.frequency.setValueAtTime(340, t0);
        filt.frequency.exponentialRampToValueAtTime(1400, t0 + 0.28);
        const g = makeGain(0.001);
        g.gain.linearRampToValueAtTime(level * 0.85, t0 + 0.27);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.31);
        src.connect(filt); filt.connect(g);
        src.start(t0); src.stop(t0 + 0.34);

    } else if (name === "wet_drip_echo") {
        [0, 0.32, 0.64].forEach((off, i) => {
            const osc = audioCtx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(1180, t0 + off);
            osc.frequency.exponentialRampToValueAtTime(620, t0 + off + 0.09);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * (0.45 / (i + 1)), t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.14);
            g.connect(dest);
            osc.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.16);
        });

    } else if (name === "latch_click") {
        [0, 0.09].forEach(off => {
            const osc = audioCtx.createOscillator();
            osc.type = "square";
            osc.frequency.setValueAtTime(1020, t0 + off);
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.42, t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.04);
            g.connect(dest);
            osc.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.05);
        });

    } else if (name === "door_creak_metal") {
        const osc = audioCtx.createOscillator();
        const lfo = audioCtx.createOscillator();
        const lfoG = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(105, t0);
        osc.frequency.linearRampToValueAtTime(76, t0 + 0.9);
        lfo.frequency.value = 18;
        lfoG.gain.value = 24;
        lfo.connect(lfoG); lfoG.connect(osc.frequency);
        const filt = audioCtx.createBiquadFilter();
        filt.type = "bandpass"; filt.frequency.value = 520; filt.Q.value = 5;
        const g = makeGain(0.001);
        g.gain.linearRampToValueAtTime(level * 0.5, t0 + 0.15);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.95);
        osc.connect(filt); filt.connect(g);
        lfo.start(t0); osc.start(t0);
        lfo.stop(t0 + 1.0); osc.stop(t0 + 1.0);

    } else if (name === "phone_vibrate_buzz") {
        [0, 0.34].forEach(off => {
            const osc = audioCtx.createOscillator();
            osc.type = "square";
            osc.frequency.setValueAtTime(155, t0 + off);
            const filt = audioCtx.createBiquadFilter();
            filt.type = "lowpass"; filt.frequency.value = 380;
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.65, t0 + off);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + off + 0.24);
            g.connect(dest);
            osc.connect(filt); filt.connect(g);
            osc.start(t0 + off); osc.stop(t0 + off + 0.26);
        });

    } else if (name === "glass_crackle") {
        for (let c = 0; c < 4; c++) {
            const src = audioCtx.createBufferSource();
            src.buffer = noise;
            const filt = audioCtx.createBiquadFilter();
            filt.type = "highpass"; filt.frequency.value = 2800;
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(level * 0.35, t0 + c * 0.045);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + c * 0.045 + 0.03);
            g.connect(dest);
            src.connect(filt); filt.connect(g);
            src.start(t0 + c * 0.045); src.stop(t0 + c * 0.045 + 0.04);
        }

    } else {
        // sub_drop, bass_slam, sub_boom_ending
        const osc = audioCtx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(name === "bass_slam" ? 132 : 96, t0);
        osc.frequency.exponentialRampToValueAtTime(24, t0 + 0.9);
        const g = makeGain(level * 1.25);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.15);
        osc.connect(g);
        osc.start(t0); osc.stop(t0 + 1.2);
    }
}

function scheduleFullAudioMix(audioCtx, masterDest, startOffset = 0, duration = syncState.totalDuration) {
    const stopNodes = [];

    const limiter = audioCtx.createDynamicsCompressor();
    limiter.threshold.value = -5;
    limiter.knee.value = 10;
    limiter.ratio.value = 10;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.14;
    limiter.connect(masterDest);

    const now = audioCtx.currentTime || 0;
    const remTotal = Math.max(0.1, duration - startOffset);

    // 1. Voiceover track (if imported)
    if (syncState.isAudioLoaded && syncState.audioBuffer) {
        const voSrc = audioCtx.createBufferSource();
        voSrc.buffer = syncState.audioBuffer;
        const voGain = audioCtx.createGain();
        voGain.gain.value = 1.0;
        voSrc.connect(voGain);
        voGain.connect(limiter);
        const remVo = Math.max(0, syncState.audioBuffer.duration - startOffset);
        if (remVo > 0.02) {
            voSrc.start(now, startOffset, remVo);
            stopNodes.push(voSrc);
        }
    }

    // 2. Auto-ducked F Locrian industrial dread bed
    const musicGain = audioCtx.createGain();
    musicGain.gain.setValueAtTime(0.16, now);
    musicGain.connect(limiter);
    for (let t = startOffset; t < duration; t += 0.12) {
        const env = getEnvelopeAt(t);
        musicGain.gain.setTargetAtTime(env > 0.08 ? 0.068 : 0.16, now + (t - startOffset), 0.06);
    }

    // Hypnotic rotating sub-drone modulated by LFO
    const drone = audioCtx.createOscillator();
    const droneLfo = audioCtx.createOscillator();
    const droneLfoG = audioCtx.createGain();
    drone.type = "triangle";
    drone.frequency.value = 43.65; // Low F1
    droneLfo.frequency.value = 0.45;
    droneLfoG.gain.value = 1.8;
    droneLfo.connect(droneLfoG); droneLfoG.connect(drone.frequency);
    const droneLP = audioCtx.createBiquadFilter();
    droneLP.type = "lowpass"; droneLP.frequency.value = 150;
    drone.connect(droneLP); droneLP.connect(musicGain);
    drone.start(now); drone.stop(now + remTotal);
    droneLfo.start(now); droneLfo.stop(now + remTotal);
    stopNodes.push(drone, droneLfo);

    // Sparse dissonant bowed notes (F Locrian 58 BPM)
    const beatDur = 60 / G5.bpm;
    let idx = Math.floor(startOffset / (beatDur * 2));
    for (let bt = idx * beatDur * 2; bt < duration; bt += beatDur * 2) {
        if (bt < startOffset - 0.1) { idx++; continue; }
        const when = now + Math.max(0, bt - startOffset);
        const f = G5.scaleFreqs[idx % G5.scaleFreqs.length] * 2;
        const osc = audioCtx.createOscillator();
        const ng = audioCtx.createGain();
        osc.type = idx % 3 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f, when);
        osc.detune.setValueAtTime(idx % 2 === 0 ? -7 : 7, when);
        ng.gain.setValueAtTime(0.001, when);
        ng.gain.linearRampToValueAtTime(0.32, when + 0.35);
        ng.gain.exponentialRampToValueAtTime(0.001, when + beatDur * 1.9);
        osc.connect(ng); ng.connect(musicGain);
        osc.start(when); osc.stop(when + beatDur * 2.0);
        stopNodes.push(osc);
        idx++;
    }

    // 3. Ambient layer: continuous steady rain outside + 60Hz fluorescent hum
    const ambRainGain = audioCtx.createGain();
    ambRainGain.gain.setValueAtTime(0.06, now);
    ambRainGain.connect(limiter);
    const rainNoise = audioCtx.createBufferSource();
    rainNoise.buffer = getNoiseBuffer(audioCtx);
    rainNoise.loop = true;
    const rainBP = audioCtx.createBiquadFilter();
    rainBP.type = "bandpass"; rainBP.frequency.value = 1150; rainBP.Q.value = 0.6;
    rainNoise.connect(rainBP); rainBP.connect(ambRainGain);
    rainNoise.start(now); rainNoise.stop(now + remTotal);
    stopNodes.push(rainNoise);

    // 60Hz electrical ballast hum during interior scenes
    const humOsc = audioCtx.createOscillator();
    humOsc.type = "sine"; humOsc.frequency.value = 60;
    const humG = audioCtx.createGain();
    humG.gain.setValueAtTime(0.025, now);
    humG.connect(limiter);
    humOsc.connect(humG);
    humOsc.start(now); humOsc.stop(now + remTotal);
    stopNodes.push(humOsc);

    // 4. Scene-synced SFX triggers
    for (const sc of syncState.sceneTimings) {
        for (const fx of sc.resolvedSfx || []) {
            if (fx.triggerTime >= startOffset && fx.triggerTime <= duration) {
                playSfxAt(audioCtx, limiter, fx.name, now + (fx.triggerTime - startOffset), 0.44);
            }
        }
    }

    return () => {
        stopNodes.forEach(n => {
            try { n.stop(); } catch (_) { }
        });
    };
}

/* ============================================================================
   9. PLAYBACK, OPTIONAL LIVE TTS PREVIEW & UI BINDINGS
   ============================================================================ */
const canvas = document.getElementById("stageCanvas");
const ctx = canvas.getContext("2d");

const player = {
    isPlaying: false,
    isMuted: false,
    ttsEnabled: false,
    lastTtsSceneId: null,
    currentTime: 0,
    lastFramePerf: 0,
    audioCtx: null,
    masterGain: null,
    stopAudioFn: null,
    nudges: {}
};

function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function stopTTS() {
    if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) { }
    }
    player.lastTtsSceneId = null;
}

function maybeSpeakCurrentScene(scene) {
    if (!player.ttsEnabled || player.isMuted || syncState.isAudioLoaded) return;
    if (!("speechSynthesis" in window)) return;
    if (player.lastTtsSceneId === scene.id) return;
    player.lastTtsSceneId = scene.id;
    try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(scene.text);
        u.lang = "th-TH";
        u.rate = 0.94;
        u.pitch = 0.86;
        window.speechSynthesis.speak(u);
    } catch (_) { }
}

function ensureAudioContext() {
    if (!player.audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        player.audioCtx = new AC();
        player.masterGain = player.audioCtx.createGain();
        player.masterGain.gain.value = player.isMuted ? 0 : 1;
        player.masterGain.connect(player.audioCtx.destination);
    }
    if (player.audioCtx.state === "suspended") player.audioCtx.resume();
}

function stopLiveAudio() {
    if (player.stopAudioFn) {
        player.stopAudioFn();
        player.stopAudioFn = null;
    }
    stopTTS();
}

function startLiveAudioFrom(t) {
    stopLiveAudio();
    ensureAudioContext();
    player.masterGain.gain.value = player.isMuted ? 0 : 1;
    player.stopAudioFn = scheduleFullAudioMix(player.audioCtx, player.masterGain, t, syncState.totalDuration);
    maybeSpeakCurrentScene(getSceneAtTime(t));
}

function updateUIControls() {
    const slider = document.getElementById("timelineSlider");
    slider.max = syncState.totalDuration.toFixed(2);
    slider.value = player.currentTime.toFixed(2);
    document.getElementById("timeDisplay").textContent =
        `${formatTime(player.currentTime)} / ${formatTime(syncState.totalDuration)}`;
    document.getElementById("btnPlayPause").textContent = player.isPlaying ? "⏸ หยุด" : "▶ เล่น";
    document.getElementById("btnMute").textContent = player.isMuted ? "🔇 ปิด" : "🔊 เสียง";
    document.getElementById("btnTTS").classList.toggle("tts-on", player.ttsEnabled && !syncState.isAudioLoaded);

    const active = getSceneAtTime(player.currentTime);
    document.querySelectorAll(".scene-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.sceneId === active.id);
    });
}

function renderSyncDrawerAndPills() {
    const pills = document.getElementById("scenePills");
    const drawer = document.getElementById("syncRowsContainer");
    pills.innerHTML = "";
    drawer.innerHTML = "";

    syncState.sceneTimings.forEach((sc, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "scene-pill";
        pill.dataset.sceneId = sc.id;
        pill.textContent = `${idx + 1}. ${sc.label}`;
        pill.addEventListener("click", () => seekTo(sc.start + 0.02));
        pills.appendChild(pill);

        const row = document.createElement("div");
        row.className = "sync-row";

        const title = document.createElement("div");
        title.className = "sync-row-title";
        title.textContent = `${idx + 1}. ${sc.label}`;

        const timeSpan = document.createElement("div");
        timeSpan.className = "sync-row-time";
        const nTxt = sc.nudge ? ` (${sc.nudge > 0 ? "+" : ""}${sc.nudge.toFixed(1)}s)` : "";
        timeSpan.textContent = `${sc.start.toFixed(1)}s${nTxt}`;

        const grp = document.createElement("div");
        grp.className = "nudge-group";

        const mkNudge = (delta, label) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "nudge-btn";
            b.textContent = label;
            b.addEventListener("click", () => {
                player.nudges[sc.id] = Number(((player.nudges[sc.id] || 0) + delta).toFixed(1));
                buildSyncTimeline(player.nudges);
                renderSyncDrawerAndPills();
                const updated = syncState.sceneTimings.find(s => s.id === sc.id);
                if (updated) seekTo(updated.start + 0.02);
            });
            return b;
        };

        grp.appendChild(mkNudge(-0.1, "−0.1"));
        grp.appendChild(mkNudge(0.1, "+0.1"));
        row.appendChild(title);
        row.appendChild(timeSpan);
        row.appendChild(grp);
        drawer.appendChild(row);
    });
}

function seekTo(t) {
    player.currentTime = clamp(t, 0, syncState.totalDuration);
    renderAtTime(ctx, player.currentTime, 1);
    updateUIControls();
    if (player.isPlaying) startLiveAudioFrom(player.currentTime);
}

function togglePlay() {
    ensureAudioContext();
    if (player.isPlaying) {
        player.isPlaying = false;
        stopLiveAudio();
    } else {
        if (player.currentTime >= syncState.totalDuration - 0.05) player.currentTime = 0;
        player.isPlaying = true;
        player.lastFramePerf = performance.now();
        startLiveAudioFrom(player.currentTime);
        document.getElementById("btnStepPreview").classList.add("active");
    }
    updateUIControls();
}

function animationLoop(now) {
    if (player.isPlaying) {
        const dt = (now - player.lastFramePerf) / 1000;
        player.lastFramePerf = now;
        player.currentTime += dt;
        if (player.currentTime >= syncState.totalDuration) {
            player.currentTime = syncState.totalDuration;
            player.isPlaying = false;
            stopLiveAudio();
        } else {
            maybeSpeakCurrentScene(getSceneAtTime(player.currentTime));
        }
        renderAtTime(ctx, player.currentTime, 1);
        updateUIControls();
    }
    requestAnimationFrame(animationLoop);
}

// Button listeners
document.getElementById("btnImportAudio").addEventListener("click", () => {
    ensureAudioContext();
    document.getElementById("audioFileInput").click();
});

document.getElementById("audioFileInput").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
        ensureAudioContext();
        const decoded = await player.audioCtx.decodeAudioData(await file.arrayBuffer());
        syncState.isAudioLoaded = true;
        syncState.audioBuffer = decoded;
        syncState.audioDuration = decoded.duration;
        player.ttsEnabled = false;
        stopTTS();
        analyzeAudioRMS(decoded);
        buildSyncTimeline(player.nudges);
        renderSyncDrawerAndPills();

        const strip = document.getElementById("syncStatusStrip");
        strip.classList.add("synced");
        document.getElementById("syncStatusText").textContent =
            `ซิงก์เสียงจริงแล้ว (${decoded.duration.toFixed(2)}s • เว้นวรรค ${syncState.pauses.length} จุด)`;
        seekTo(0);
    } catch (err) {
        alert("ไม่สามารถอ่านไฟล์เสียงได้: " + err.message);
    }
});

document.getElementById("btnOpenScriptModal").addEventListener("click", () => {
    document.getElementById("fullScriptTextarea").value = G3.narration;
    document.getElementById("scriptModal").classList.add("open");
});

document.getElementById("btnCloseScriptModal").addEventListener("click", () => {
    document.getElementById("scriptModal").classList.remove("open");
});

document.getElementById("btnCopyScript").addEventListener("click", async () => {
    const ta = document.getElementById("fullScriptTextarea");
    const btn = document.getElementById("btnCopyScript");
    try {
        await navigator.clipboard.writeText(ta.value);
    } catch (_) {
        ta.select();
        document.execCommand("copy");
    }
    const prev = btn.textContent;
    btn.textContent = "✓ คัดลอกเรียบร้อย!";
    setTimeout(() => { btn.textContent = prev; }, 1600);
});

document.getElementById("btnToggleSyncDrawer").addEventListener("click", () => {
    document.getElementById("syncDrawer").classList.toggle("open");
});

document.getElementById("btnResetSync").addEventListener("click", () => {
    player.nudges = {};
    buildSyncTimeline({});
    renderSyncDrawerAndPills();
    seekTo(player.currentTime);
});

document.getElementById("btnPlayPause").addEventListener("click", togglePlay);
document.getElementById("btnStepPreview").addEventListener("click", togglePlay);

document.getElementById("btnTTS").addEventListener("click", () => {
    if (syncState.isAudioLoaded) {
        alert("คุณนำเข้าไฟล์เสียงจริงแล้ว ระบบจะใช้เสียงจริงแทน TTS");
        return;
    }
    player.ttsEnabled = !player.ttsEnabled;
    if (!player.ttsEnabled) stopTTS();
    else if (player.isPlaying) {
        player.lastTtsSceneId = null;
        maybeSpeakCurrentScene(getSceneAtTime(player.currentTime));
    }
    updateUIControls();
});

document.getElementById("btnMute").addEventListener("click", () => {
    player.isMuted = !player.isMuted;
    if (player.masterGain) player.masterGain.gain.value = player.isMuted ? 0 : 1;
    if (player.isMuted) stopTTS();
    updateUIControls();
});

document.getElementById("btnFullscreen").addEventListener("click", () => {
    const el = document.getElementById("canvasFrame");
    if (!document.fullscreenElement) {
        if (el.requestFullscreen) el.requestFullscreen();
    } else if (document.exitFullscreen) {
        document.exitFullscreen();
    }
});

document.getElementById("timelineSlider").addEventListener("input", (e) => {
    seekTo(parseFloat(e.target.value));
});

/* ============================================================================
   10. REAL VIDEO EXPORT (WEBCODECS MP4 + MEDIARECORDER FALLBACK)
   ============================================================================ */
const isMobileDevice = ("ontouchstart" in window) || window.innerWidth <= 820;
const chkHighRes = document.getElementById("chkHighRes");
chkHighRes.checked = !isMobileDevice;
document.getElementById("resHintText").textContent = isMobileDevice
    ? "ค่าเริ่มต้นมือถือ: 720×1280 (ประหยัดแรมและเร็วกว่า)"
    : "ค่าเริ่มต้นเดสก์ท็อป: 1080×1920 (Full HD)";

let exportCancelled = false;
let exportedBlobUrl = null;
let exportedFileObj = null;

function openExportModal() {
    if (player.isPlaying) togglePlay();
    stopTTS();
    document.getElementById("exportErrorBox").style.display = "none";
    document.getElementById("exportResultWrap").style.display = "none";
    document.getElementById("exportProgressBox").style.display = "none";
    document.getElementById("exportStartActions").style.display = "flex";
    document.getElementById("btnStartExport").style.display = "inline-flex";
    document.getElementById("btnCancelExport").style.display = "none";
    document.getElementById("exportModal").classList.add("open");
}

document.getElementById("btnOpenExport").addEventListener("click", openExportModal);
document.getElementById("btnStepExport").addEventListener("click", openExportModal);
document.getElementById("btnCloseExportModal").addEventListener("click", () => {
    exportCancelled = true;
    document.getElementById("exportModal").classList.remove("open");
});
document.getElementById("btnCancelExport").addEventListener("click", () => { exportCancelled = true; });

async function renderOfflineAudioBuffer(durationSec, sampleRate = 48000) {
    const offline = new OfflineAudioContext(2, Math.ceil(durationSec * sampleRate), sampleRate);
    scheduleFullAudioMix(offline, offline.destination, 0, durationSec);
    return await offline.startRendering();
}

async function tryMethodAWebCodecs(outW, outH, fps, durationSec, onProgress) {
    if (typeof VideoEncoder === "undefined" || typeof AudioEncoder === "undefined") {
        throw new Error("เบราว์เซอร์ไม่รองรับ WebCodecs");
    }

    const codecCandidates = ["avc1.640028", "avc1.4d0028", "avc1.42E01F"];
    let chosenCodec = null;
    for (const c of codecCandidates) {
        const sup = await VideoEncoder.isConfigSupported({
            codec: c, width: outW, height: outH,
            bitrate: outW >= 1080 ? 5_000_000 : 2_800_000, framerate: fps
        });
        if (sup.supported) { chosenCodec = c; break; }
    }
    if (!chosenCodec) throw new Error("ไม่รองรับ H.264 ที่ความละเอียดนี้");

    const audioSup = await AudioEncoder.isConfigSupported({
        codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 128000
    });
    if (!audioSup.supported) throw new Error("ไม่รองรับ AAC AudioEncoder");

    const mb = await import("https://cdn.jsdelivr.net/npm/mediabunny@1.14.1/+esm");
    const { Output, Mp4OutputFormat, BufferTarget, EncodedVideoPacketSource, EncodedAudioPacketSource, EncodedPacket } = mb;

    const target = new BufferTarget();
    const output = new Output({ format: new Mp4OutputFormat(), target });
    const videoSource = new EncodedVideoPacketSource("avc");
    const audioSource = new EncodedAudioPacketSource("aac");
    output.addVideoTrack(videoSource, { frameRate: fps });
    output.addAudioTrack(audioSource);
    await output.start();

    let codecErr = null;
    const audioBuf = await renderOfflineAudioBuffer(durationSec, 48000);
    const audioEncoder = new AudioEncoder({
        output: (chunk, meta) => audioSource.add(EncodedPacket.fromEncodedChunk(chunk), meta),
        error: (e) => { codecErr = e; }
    });
    audioEncoder.configure({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 128000 });

    const ch0 = audioBuf.getChannelData(0);
    const ch1 = audioBuf.getChannelData(1);
    const chunkSamples = 4800;
    for (let off = 0; off < audioBuf.length; off += chunkSamples) {
        if (codecErr) throw codecErr;
        const count = Math.min(chunkSamples, audioBuf.length - off);
        const planar = new Float32Array(count * 2);
        planar.set(ch0.subarray(off, off + count), 0);
        planar.set(ch1.subarray(off, off + count), count);
        const ad = new AudioData({
            format: "f32-planar", sampleRate: 48000, numberOfFrames: count, numberOfChannels: 2,
            timestamp: Math.round((off / 48000) * 1_000_000), data: planar
        });
        audioEncoder.encode(ad);
        ad.close();
    }
    await audioEncoder.flush();
    audioEncoder.close();
    if (codecErr) throw codecErr;

    const offCanvas = document.createElement("canvas");
    offCanvas.width = outW;
    offCanvas.height = outH;
    const offCtx = offCanvas.getContext("2d");
    const scaleFactor = outW / W;

    const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => videoSource.add(EncodedPacket.fromEncodedChunk(chunk), meta),
        error: (e) => { codecErr = e; }
    });
    videoEncoder.configure({
        codec: chosenCodec, width: outW, height: outH,
        bitrate: outW >= 1080 ? 5_000_000 : 2_800_000, framerate: fps
    });

    const totalFrames = Math.ceil(durationSec * fps);
    for (let i = 0; i < totalFrames; i++) {
        if (codecErr) { videoEncoder.close(); throw codecErr; }
        if (exportCancelled) { videoEncoder.close(); throw new Error("ยกเลิกการสร้างวิดีโอแล้ว"); }
        renderAtTime(offCtx, i / fps, scaleFactor);
        const frame = new VideoFrame(offCanvas, {
            timestamp: Math.round((i / fps) * 1_000_000),
            duration: Math.round((1 / fps) * 1_000_000)
        });
        videoEncoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
        frame.close();
        if (videoEncoder.encodeQueueSize > 8 || i % 6 === 0) {
            onProgress(i + 1, totalFrames);
            await new Promise(r => setTimeout(r, 0));
        }
    }

    await videoEncoder.flush();
    videoEncoder.close();
    if (codecErr) throw codecErr;
    await output.finalize();

    return { blob: new Blob([target.buffer], { type: "video/mp4" }), ext: "mp4", mime: "video/mp4" };
}

async function runMethodBMediaRecorder(outW, outH, fps, durationSec, onProgress) {
    if (typeof MediaRecorder === "undefined") {
        throw new Error("เบราว์เซอร์ไม่รองรับ MediaRecorder");
    }
    const mimeList = [
        "video/mp4;codecs=avc1,mp4a.40.2",
        "video/mp4",
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm"
    ];
    const chosenMime = mimeList.find(m => MediaRecorder.isTypeSupported(m)) || "";
    if (!chosenMime) throw new Error("ไม่พบรูปแบบไฟล์วิดีโอที่เบราว์เซอร์รองรับ");

    const offCanvas = document.createElement("canvas");
    offCanvas.width = outW;
    offCanvas.height = outH;
    const offCtx = offCanvas.getContext("2d");
    const scaleFactor = outW / W;

    const stream = offCanvas.captureStream(fps);
    const AC = window.AudioContext || window.webkitAudioContext;
    const recAudioCtx = new AC();
    const dest = recAudioCtx.createMediaStreamDestination();
    dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));

    const recorder = new MediaRecorder(stream, {
        mimeType: chosenMime,
        videoBitsPerSecond: outW >= 1080 ? 4_500_000 : 2_500_000
    });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    const donePromise = new Promise((resolve, reject) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: chosenMime }));
        recorder.onerror = (e) => reject(e.error || new Error("MediaRecorder error"));
    });

    const stopMix = scheduleFullAudioMix(recAudioCtx, dest, 0, durationSec);
    recorder.start(250);

    const totalFrames = Math.ceil(durationSec * fps);
    const startPerf = performance.now();

    await new Promise((resolve, reject) => {
        function step() {
            if (exportCancelled) {
                stopMix();
                try { recorder.stop(); } catch (_) { }
                recAudioCtx.close();
                reject(new Error("ยกเลิกการสร้างวิดีโอแล้ว"));
                return;
            }
            const elapsed = (performance.now() - startPerf) / 1000;
            renderAtTime(offCtx, Math.min(durationSec, elapsed), scaleFactor);
            onProgress(Math.min(totalFrames, Math.floor(elapsed * fps)), totalFrames);
            if (elapsed >= durationSec) {
                stopMix();
                recorder.stop();
                recAudioCtx.close();
                resolve();
            } else {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    });

    const blob = await donePromise;
    return { blob, ext: chosenMime.includes("mp4") ? "mp4" : "webm", mime: chosenMime };
}

document.getElementById("btnStartExport").addEventListener("click", async () => {
    exportCancelled = false;
    const highRes = chkHighRes.checked;
    const outW = highRes ? 1080 : 720;
    const outH = highRes ? 1920 : 1280;
    const fps = 30;
    const durationSec = syncState.totalDuration;

    const errBox = document.getElementById("exportErrorBox");
    const progBox = document.getElementById("exportProgressBox");
    const resWrap = document.getElementById("exportResultWrap");
    const infoBox = document.getElementById("exportMethodInfo");

    errBox.style.display = "none";
    resWrap.style.display = "none";
    progBox.style.display = "flex";
    document.getElementById("btnStartExport").style.display = "none";
    document.getElementById("btnCancelExport").style.display = "inline-flex";

    let wakeLock = null;
    try {
        if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen");
    } catch (_) { }

    const tStart = performance.now();
    const updateProgress = (done, total) => {
        const pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100));
        document.getElementById("exportProgressFill").style.width = `${pct}%`;
        document.getElementById("exportProgressPct").textContent = `${pct}%`;
        document.getElementById("exportProgressFrames").textContent = `${done} / ${total} เฟรม`;
        document.getElementById("exportProgressElapsed").textContent = `${((performance.now() - tStart) / 1000).toFixed(1)}s`;
    };

    try {
        let result;
        try {
            infoBox.textContent = `กำลังใช้วิธี A: WebCodecs MP4 (${outW}×${outH})...`;
            result = await tryMethodAWebCodecs(outW, outH, fps, durationSec, updateProgress);
        } catch (errA) {
            if (exportCancelled) throw errA;
            infoBox.textContent = `กำลังใช้วิธี B: MediaRecorder เรียลไทม์ (${outW}×${outH}) — เปิดหน้านี้ค้างไว้ ~${Math.ceil(durationSec)} วินาที`;
            result = await runMethodBMediaRecorder(outW, outH, fps, durationSec, updateProgress);
        }

        if (exportedBlobUrl) URL.revokeObjectURL(exportedBlobUrl);
        exportedBlobUrl = URL.createObjectURL(result.blob);
        const fileName = `dryer_no7_${outW}x${outH}.${result.ext}`;
        exportedFileObj = new File([result.blob], fileName, { type: result.mime });

        document.getElementById("exportedVideoPlayer").src = exportedBlobUrl;
        const dlLink = document.getElementById("btnDownloadVideo");
        dlLink.href = exportedBlobUrl;
        dlLink.download = fileName;

        infoBox.textContent = `สร้างไฟล์สำเร็จ (${fileName} • ${(result.blob.size / (1024 * 1024)).toFixed(2)} MB)`;
        resWrap.style.display = "flex";
        document.getElementById("exportStartActions").style.display = "none";
    } catch (err) {
        errBox.textContent = err.message || "เกิดข้อผิดพลาดในการสร้างวิดีโอ";
        errBox.style.display = "block";
        document.getElementById("btnStartExport").style.display = "inline-flex";
        document.getElementById("btnCancelExport").style.display = "none";
    } finally {
        if (wakeLock) {
            try { await wakeLock.release(); } catch (_) { }
        }
    }
});

document.getElementById("btnShareVideo").addEventListener("click", async () => {
    if (!exportedFileObj) return;
    try {
        if (navigator.canShare && navigator.canShare({ files: [exportedFileObj] })) {
            await navigator.share({ files: [exportedFileObj], title: G1.project });
        } else {
            document.getElementById("btnDownloadVideo").click();
        }
    } catch (_) { }
});

/* ============================================================================
   11. INIT
   ============================================================================ */
async function initApp() {
    if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (_) { }
    }
    buildSyncTimeline({});
    renderSyncDrawerAndPills();
    renderAtTime(ctx, 0, 1);
    updateUIControls();
    requestAnimationFrame(animationLoop);
}

initApp();
