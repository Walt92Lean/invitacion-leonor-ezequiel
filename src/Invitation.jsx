import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";

// Flores
import floralTop from "./assets/floral_top.png";
import floralRight from "./assets/floral_right.png";
import floralBottomLeft from "./assets/floral_bottom_left.png";

// Íconos
import iconChurch from "./assets/icon_church.png";
import iconCheers from "./assets/icon_cheers.png";
import iconDress from "./assets/icon_dress.png";
import iconEnvelope from "./assets/icon_envelope.png";
import iconRings from "./assets/icon_rings.png";

const DATA = {
  couple: "Leonor & Ezequiel",
  verse: "“Todo lo hizo hermoso a su tiempo.”",
  verseRef: "Eclesiastés 3:11",
  dateDot: "09 • 05 • 2026",
  gateTop: "Tenemos una noticia...",
  gateStrong: "¡PULSA AQUÍ Y DESLIZA!",

  misa: {
    title: "Ceremonia Religiosa",
    timePlace: "20.30 hs • Parroquia María Madre",
    mapUrl: "https://maps.app.goo.gl/1FUidGPoHmmihDgN7",
  },
  fiesta: {
    title: "Ceremonia civil y Fiesta",
    timePlace: "21.30 hs • Salón Medina Eventos - B° San Francisco",
    mapUrl: "https://maps.app.goo.gl/nh8CcpvvrLw8r4oK8",
  },

  dress: "Elegante, el blanco está reservado para la novia.",
  gift: {
    title: "Regalos",
    text:
      "Nuestro mejor regalo es que compartan con nosotros en este día, pero si quieren hacernos un presente.\nAquí está nuestro número de cuenta:",
    cbu: "1430001713003624770012",
  },

  whatsapp: {
    phone: "5493704555648",
    yesText:
      "Hola! Soy [TU NOMBRE]. Confirmo que ASISTO al casamiento de Leonor y Ezequiel. 🎉",
    noText:
      "Hola! Soy [TU NOMBRE]. Lamentablemente NO PUEDO ASISTIR al casamiento de Leonor y Ezequiel. Gracias!",
  },
};

function waLink(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function LeafDivider({ color = "rgba(255,255,255,.85)" }) {
  return (
    <svg width="220" height="20" viewBox="0 0 220 20" fill="none" aria-hidden="true">
      <path
        d="M20 10c25 0 35-6 50-6s25 6 40 6 25-6 40-6 25 6 50 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M104 7c-2 2-2 4 0 6m12-6c2 2 2 4 0 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Diagonales correctas: solo desde esquinas inferiores hacia el sello (centro)
function BottomDiagonals() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={S.bottomDiag} aria-hidden="true">
      <line x1="0" y1="100" x2="50" y2="52" stroke="rgba(0,0,0,.14)" strokeWidth="0.8" />
      <line x1="100" y1="100" x2="50" y2="52" stroke="rgba(0,0,0,.14)" strokeWidth="0.8" />
    </svg>
  );
}

export default function Invitation() {
  const [gateOpen, setGateOpen] = useState(true);
  const [opening, setOpening] = useState(false); // anima flap
  const y = useMotionValue(0); // drag carta

  const [copied, setCopied] = useState(false);
  const waYes = useMemo(() => waLink(DATA.whatsapp.phone, DATA.whatsapp.yesText), []);
  const waNo = useMemo(() => waLink(DATA.whatsapp.phone, DATA.whatsapp.noText), []);

  async function copyCbu() {
    try {
      await navigator.clipboard.writeText(DATA.gift.cbu);
      setCopied(true);
      setTimeout(() => setCopied(false), 1300);
    } catch {}
  }

  function doOpen() {
    if (opening) return;
    setOpening(true);
    setTimeout(() => setGateOpen(false), 1150);
  }

  return (
    <div style={S.page}>
      <div style={S.phone}>
        {/* HERO */}
        <section style={S.hero}>
          <img src={floralTop} alt="" style={S.heroFloralTop} />
          <div style={S.contentLayer}>
            <div style={S.verse}>{DATA.verse}</div>
            <div style={S.verseRef}>{DATA.verseRef}</div>
            <div style={S.names}>{DATA.couple.replace(" & ", " \n&\n ")}</div>
            <div style={S.dividerRow}>
              <LeafDivider color="rgba(85,115,95,.45)" />
            </div>
            <div style={S.upper}>NOS CASAMOS</div>
            <div style={S.dateDot}>{DATA.dateDot}</div>
          </div>
        </section>

        {/* GATE con DRAG + TAP fallback */}
        <AnimatePresence>
          {gateOpen && (
            <motion.div
              style={S.gate}
              initial={{ opacity: 1 }}
              animate={{ opacity: opening ? 0.9 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div style={S.envStage}>
                {/* CARTA draggable */}
                <motion.div
                  style={{ ...S.letter, y }}
                  drag="y"
                  dragConstraints={{ top: -240, bottom: 0 }}
                  dragElastic={0.08}
                  onDragEnd={(_, info) => {
                    if (info.offset.y < -110 || info.velocity.y < -600) doOpen();
                  }}
                  whileTap={{ cursor: "grabbing" }}
                >
                  <div style={S.letterNames}>
                    {DATA.couple.replace(" & ", "\n&\n")}
                  </div>
                  <div style={S.dragHandle} />
                </motion.div>

                {/* SOBRE */}
                <div style={S.env}>
                  <motion.div
                    style={S.flap}
                    initial={false}
                    animate={{
                      rotateX: opening ? 180 : 0,
                      y: opening ? -8 : 0,
                    }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  />

                  <div style={S.vTriangle} />

                  <div style={S.bottomBase}>
                    <BottomDiagonals />
                  </div>

                  {/* SELLO: TAP para abrir */}
                  <motion.button
                    type="button"
                    style={S.sealBtn}
                    onClick={doOpen}
                    initial={false}
                    animate={{ scale: opening ? 1.02 : 1 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    aria-label="Abrir invitación (tap)"
                  >
                    <div style={S.sealText}>L&E</div>
                  </motion.button>

                  <motion.div
                    style={S.openTopShade}
                    initial={false}
                    animate={{ opacity: opening ? 0.12 : 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  />
                </div>
              </div>

              {/* Texto inferior: TAP para abrir */}
              <button type="button" style={S.gateFooterBtn} onClick={doOpen}>
                <div style={S.gateFooterNormal}>{DATA.gateTop}</div>
                <div style={S.gateFooterStrong}>{DATA.gateStrong}</div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CONTENIDO */}
        <AnimatePresence>
          {!gateOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <PanelSage>
                <img src={floralRight} alt="" style={S.floralRightOnSage} />
                <div style={S.contentLayer}>
                  <div style={S.scriptBig}>Todos los días pueden ser</div>
                  <div style={S.scriptBig}>el comienzo de algo nuevo...</div>
                  <div style={S.dividerRowSage}>
                    <LeafDivider />
                  </div>
                </div>
              </PanelSage>

              <PanelCream>
                <img src={floralBottomLeft} alt="" style={S.floralBottomLeftOnCream} />
                <div style={S.contentLayer}>
                  <div style={S.scriptMid}>Queremos que sean</div>
                  <div style={S.scriptMid}>testigos de nuestro amor</div>
                  <div style={S.serifText}>acompañándonos en este día tan especial...</div>
                </div>
              </PanelCream>

              <PanelCream>
                <img src={iconChurch} alt="" style={S.iconPng} />
                <div style={S.titleScript}>{DATA.misa.title}</div>
                <div style={S.detailSerif}>{DATA.misa.timePlace}</div>
                <a style={S.btn} href={DATA.misa.mapUrl} target="_blank" rel="noreferrer">
                  VER UBICACIÓN
                </a>
              </PanelCream>

              <PanelCream>
                <img src={iconCheers} alt="" style={S.iconPng} />
                <div style={S.titleScript}>{DATA.fiesta.title}</div>
                <div style={S.detailSerif}>{DATA.fiesta.timePlace}</div>
                <a style={S.btn} href={DATA.fiesta.mapUrl} target="_blank" rel="noreferrer">
                  VER UBICACIÓN
                </a>
              </PanelCream>

              <PanelSage>
                <img src={iconDress} alt="" style={S.iconPngWhite} />
                <div style={S.titleScriptWhite}>Dress Code</div>
                <div style={S.textWhite}>{DATA.dress}</div>
              </PanelSage>

              <PanelCream>
                <img src={iconEnvelope} alt="" style={S.iconPng} />
                <div style={S.titleScript}>{DATA.gift.title}</div>
                <div
                  style={S.serifText}
                  dangerouslySetInnerHTML={{ __html: DATA.gift.text.replace("\n", "<br/>") }}
                />
                <div style={S.cbu}>{DATA.gift.cbu}</div>
                <button style={S.btnOutline} onClick={copyCbu}>
                  {copied ? "COPIADO ✓" : "COPIAR CBU"}
                </button>
              </PanelCream>

              <PanelSage>
                <img src={iconRings} alt="" style={S.iconPngWhite} />
                <div style={S.titleScriptWhite}>Confirmar Asistencia</div>
                <div style={S.textWhite}>¿Nos acompañás?</div>
                <div style={S.rowBtns}>
                  <a style={S.smallBtn} href={waYes} target="_blank" rel="noreferrer">
                    CONFIRMAR
                  </a>
                  <a style={S.smallBtn} href={waNo} target="_blank" rel="noreferrer">
                    NO PUEDO
                  </a>
                </div>
              </PanelSage>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PanelCream({ children }) {
  return <section style={S.panelCream}>{children}</section>;
}
function PanelSage({ children }) {
  return <section style={S.panelSage}>{children}</section>;
}

const S = {
  page: { minHeight: "100vh", display: "flex", justifyContent: "center", padding: "0 12px 30px", background: "var(--cream)" },
  phone: { width: "100%", maxWidth: 430, background: "var(--cream)" },
  contentLayer: { position: "relative", zIndex: 2 },

  hero: { padding: "26px 18px 10px", textAlign: "center", position: "relative", overflow: "hidden" },
  heroFloralTop: { position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)", width: "120%", maxWidth: 560, opacity: 0.95, pointerEvents: "none", zIndex: 1 },

  verse: { fontFamily: "var(--serif)", fontSize: 20, color: "var(--ink)" },
  verseRef: { marginTop: 6, fontFamily: "var(--serif)", fontSize: 16, color: "var(--muted)" },
  names: { marginTop: 120, whiteSpace: "pre-line", fontFamily: "var(--script)", fontSize: 72, lineHeight: 0.9, color: "var(--sage-dark)" },
  dividerRow: { margin: "14px 0 10px 0", display: "flex", justifyContent: "center" },
  dividerRowSage: { marginTop: 14, display: "flex", justifyContent: "center" },
  upper: { marginTop: 18, fontFamily: "var(--sans)", letterSpacing: 4, fontWeight: 600, color: "var(--ink)" },
  dateDot: { marginTop: 10, fontFamily: "var(--serif)", fontSize: 20, letterSpacing: 2, color: "var(--ink)" },

  gate: { position: "fixed", inset: 0, background: "var(--cream)", zIndex: 9999, display: "grid", placeItems: "center", padding: "14px" },
  envStage: { width: "100%", maxWidth: 430, display: "grid", placeItems: "center" },

  letter: {
    width: "100%",
    height: "58vh",
    minHeight: 420,
    background: "#fff",
    borderRadius: 22,
    boxShadow: "0 18px 40px rgba(0,0,0,.14)",
    border: "1px solid rgba(0,0,0,.08)",
    display: "grid",
    placeItems: "center",
    padding: "22px 18px",
    position: "relative",
    zIndex: 3,
    cursor: "grab",
    touchAction: "none",
  },
  letterNames: { whiteSpace: "pre-line", fontFamily: "var(--script)", fontSize: 52, lineHeight: 0.95, color: "rgba(85,115,95,.55)", textAlign: "center" },
  dragHandle: { position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", width: 46, height: 5, borderRadius: 999, background: "rgba(0,0,0,.12)" },

  env: {
    width: "100%",
    height: "42vh",
    minHeight: 300,
    marginTop: "-12vh",
    position: "relative",
    borderRadius: 26,
    overflow: "hidden",
    background: "transparent",
  },

  flap: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "70%",
    background: "linear-gradient(180deg, rgba(247,242,234,1), rgba(239,230,218,1))",
    clipPath: "polygon(0% 0%, 50% 55%, 100% 0%, 100% 100%, 0% 100%)",
    transformOrigin: "50% 0%",
    zIndex: 4,
    boxShadow: "0 16px 30px rgba(0,0,0,.10)",
  },

  vTriangle: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "32%",
    height: "42%",
    background: "rgba(247,242,234,.65)",
    clipPath: "polygon(0% 0%, 50% 100%, 100% 0%, 100% 2%, 50% 98%, 0% 2%)",
    zIndex: 2,
  },

  bottomBase: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "70%",
    background: "linear-gradient(180deg, rgba(247,242,234,1), rgba(239,230,218,1))",
    zIndex: 1,
  },

  bottomDiag: { position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.75 },

  sealBtn: {
    position: "absolute",
    left: "50%",
    top: "52%",
    transform: "translate(-50%,-50%)",
    width: 86,
    height: 86,
    borderRadius: 999,
    background: "linear-gradient(180deg, rgba(85,115,95,.32), rgba(85,115,95,.10))",
    border: "1px solid rgba(85,115,95,.40)",
    boxShadow: "0 20px 38px rgba(0,0,0,.20)",
    display: "grid",
    placeItems: "center",
    zIndex: 10,
    cursor: "pointer",
  },
  sealText: { fontFamily: "var(--script)", fontSize: 34, color: "rgba(85,115,95,.95)" },

  openTopShade: { position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 40%, rgba(0,0,0,.22), transparent 60%)", zIndex: 0, pointerEvents: "none" },

  gateFooterBtn: {
    marginTop: 14,
    textAlign: "center",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontFamily: "var(--serif)",
    color: "rgba(42,38,34,.65)",
  },
  gateFooterNormal: { fontSize: 15 },
  gateFooterStrong: { fontSize: 14, letterSpacing: 1, fontFamily: "var(--sans)", fontWeight: 600, color: "rgba(42,38,34,.70)" },

  // contenido
  panelCream: { background: "var(--cream)", padding: "34px 18px", textAlign: "center", position: "relative", overflow: "hidden" },
  panelSage: { background: "var(--sage)", padding: "34px 18px", textAlign: "center", color: "white", position: "relative", overflow: "hidden" },
  floralRightOnSage: { position: "absolute", right: -30, top: -24, width: 240, opacity: 0.95, pointerEvents: "none", zIndex: 1 },
  floralBottomLeftOnCream: { position: "absolute", left: -26, bottom: -30, width: 230, opacity: 0.95, pointerEvents: "none", zIndex: 1 },

  scriptBig: { fontFamily: "var(--script)", fontSize: 40, lineHeight: 1.0 },
  scriptMid: { fontFamily: "var(--script)", fontSize: 44, lineHeight: 1.0, color: "var(--ink)" },
  titleScript: { marginTop: 10, fontFamily: "var(--script)", fontSize: 56, color: "var(--sage-dark)", lineHeight: 1.0 },
  titleScriptWhite: { fontFamily: "var(--script)", fontSize: 56, lineHeight: 1.0 },
  detailSerif: { marginTop: 12, fontFamily: "var(--serif)", fontSize: 20, color: "var(--sage-dark)" },
  serifText: { marginTop: 10, fontFamily: "var(--serif)", fontSize: 18, color: "var(--muted)", lineHeight: 1.35 },
  iconPng: { width: 56, height: 56, margin: "0 auto 6px auto", opacity: 0.95 },
  iconPngWhite: { width: 56, height: 56, margin: "0 auto 6px auto", opacity: 0.95, filter: "brightness(100) saturate(0)" },
  btn: { marginTop: 18, display: "inline-block", padding: "12px 18px", background: "var(--sage-dark)", color: "white", textDecoration: "none", fontFamily: "var(--sans)", fontWeight: 600, letterSpacing: 1, fontSize: 13 },
  btnOutline: { marginTop: 14, padding: "12px 18px", background: "transparent", border: "2px solid var(--sage-dark)", color: "var(--sage-dark)", fontFamily: "var(--sans)", fontWeight: 600, letterSpacing: 1, cursor: "pointer" },
  textWhite: { marginTop: 12, fontFamily: "var(--serif)", fontSize: 20, lineHeight: 1.3 },
  cbu: { marginTop: 12, fontFamily: "var(--sans)", fontWeight: 600, letterSpacing: 1, fontSize: 16, color: "var(--ink)" },
  rowBtns: { marginTop: 18, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  smallBtn: { minWidth: 140, textAlign: "center", padding: "10px 12px", background: "var(--sage-dark)", color: "white", textDecoration: "none", fontFamily: "var(--sans)", fontWeight: 600, letterSpacing: 1, fontSize: 12 },
};