/* Winterdeko fuer alle Seiten: Schneefall, Schlitten mit Katze, Geschenke.
   Einbinden per script-Tag mit src auf diese Datei und defer.
   Bilder werden relativ zu dieser Datei geladen.
   Der Schlitten fliegt von Rand zu Rand und kommt nach dem Verschwinden
   gespiegelt zurueck. Geschenke fallen und bleiben unten gestapelt liegen. */
(function () {
  if (window.__winterdeko) return;
  window.__winterdeko = true;

  var basis = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css =
    '.schnee{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.24;' +
    'background-image:' +
    'radial-gradient(1.6px 1.6px at 23px 41px,#fff 60%,transparent 70%),' +
    'radial-gradient(1.2px 1.2px at 151px 97px,#fff 60%,transparent 70%),' +
    'radial-gradient(2px 2px at 89px 173px,#fff 60%,transparent 70%),' +
    'radial-gradient(1.4px 1.4px at 211px 19px,#dfe8ff 60%,transparent 70%),' +
    'radial-gradient(2.4px 2.4px at 61px 263px,#fff 60%,transparent 70%),' +
    'radial-gradient(1.8px 1.8px at 307px 151px,#dfe8ff 60%,transparent 70%),' +
    'radial-gradient(1.2px 1.2px at 263px 331px,#fff 60%,transparent 70%),' +
    'radial-gradient(2.8px 2.8px at 131px 389px,#fff 60%,transparent 70%),' +
    'radial-gradient(1.6px 1.6px at 401px 233px,#dfe8ff 60%,transparent 70%);' +
    'background-size:233px 233px,311px 311px,257px 257px,389px 389px,431px 431px,479px 479px,353px 353px,521px 521px,467px 467px;' +
    'animation:schnee 60s linear infinite}' +
    '@keyframes schnee{from{background-position:0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0,0 0}' +
    'to{background-position:40px 699px,-30px 933px,60px 1028px,-50px 778px,30px 1724px,-40px 1437px,20px 1059px,-60px 2084px,50px 1401px}}' +
    'header,main,footer{position:relative;z-index:1}' +
    '.schlitten{position:fixed;left:0;top:16vh;width:360px;pointer-events:none;z-index:0;color:#e8c46a;opacity:0;will-change:transform}' +
    '.schlitten.rueck .kehr{transform:scaleX(-1)}' +
    '.schlitten svg{display:block;width:100%;height:auto;animation:schlitten-wippen 2.4s ease-in-out infinite;' +
    'filter:drop-shadow(0 0 6px rgba(255,200,90,.35))}' +
    '.schlitten .lf{opacity:0;animation:lauf .6s steps(1) infinite}' +
    '@keyframes lauf{0%{opacity:1}16.66%,100%{opacity:0}}' +
    '@keyframes schlitten-wippen{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}' +
    '.geschenk{position:fixed;left:0;top:0;width:18px;height:18px;pointer-events:none;z-index:0;opacity:.6}' +
    '.elf{position:fixed;left:0;top:0;width:28px;height:36px;pointer-events:none;z-index:0;opacity:.85}' +
    '.winter-aus .schnee,.winter-aus .schlitten,.winter-aus .geschenk,.winter-aus .elf{display:none}' +
    'body{padding-top:36px}#winterknopf{position:fixed;top:10px;left:10px;z-index:60;font:12px/1.2 ui-monospace,Consolas,monospace;' +
    'color:#cfcfcf;background:#141414;border:1px solid #3a3a3a;border-radius:4px;padding:4px 6px;cursor:pointer;opacity:.85}' +
    '#winterknopf:hover,#winterknopf:focus{opacity:1;border-color:#777;outline:none}' +
    '.elf svg{display:block;width:28px;height:36px;shape-rendering:crispEdges}' +
    '.elf .s1{animation:elfschritt .36s steps(1) infinite}' +
    '.elf .s2{opacity:0;animation:elfschritt .36s steps(1) infinite reverse}' +
    '.elf.steht .s1{animation:none;opacity:1}.elf.steht .s2{animation:none;opacity:0}' +
    '@keyframes elfschritt{0%{opacity:1}50%{opacity:0}}' +
    '.elf .ao{display:none}.elf.traegt .ao{display:inline}.elf.traegt .au{display:none}';

  var lauf = '';
  for (var i = 0; i < 6; i++)
    lauf += '<image class="lf" style="animation-delay:-0.' + (6 - i) + 's" href="' + basis + 'img/lauf' + i +
            '.png" x="180" y="2" width="62" height="54"/>';

  var svg =
    '<div class="kehr"><svg viewBox="-64 -2 330 66" fill="currentColor" stroke="currentColor" stroke-linecap="round">' +
    '<g transform="translate(176 0) scale(-1 1)">' +
    '<path d="M104 30 Q132 40 158 31" fill="none" stroke-width="1.2"/>' +
    '<path d="M158 30 L212 30 Q219 30 221 19 L224 19 L221 40 L168 40 Q158 40 158 30 Z" stroke="none"/>' +
    '<path d="M154 49 L218 49 Q227 49 227 42 M168 40 L168 49 M210 40 L210 49" fill="none" stroke-width="2.4"/>' +
    '<ellipse cx="190" cy="23" rx="9" ry="8" stroke="none"/><circle cx="192" cy="12" r="5" stroke="none"/>' +
    '<path d="M187 9 L198 7 L204 1 L202 10 Z" stroke="none"/><circle cx="205" cy="1.5" r="2" stroke="none"/>' +
    '<circle cx="207" cy="23" r="8" stroke="none"/></g>' +
    '<path d="M70 32 L196 36" fill="none" stroke-width="1.2"/>' +
    '<g transform="translate(58 0)"><g id="winter-rentier" stroke-width="2.4"><ellipse cx="30" cy="32" rx="16" ry="6" stroke="none"/>' +
    '<path d="M42 29 L50 21" stroke-width="4"/><circle cx="52" cy="20" r="4" stroke="none"/>' +
    '<path d="M51 16 l-3 -8 M53 16 l4 -8 M49 11 l-4 -2 M55 11 l4 -2" fill="none"/>' +
    '<path d="M20 36 L12 44 M24 37 L22 47 M37 37 L44 45 M41 35 L50 41 M14 30 L8 27" fill="none"/></g></g>' +
    '<use href="#winter-rentier" x="124"/>' + lauf + '</svg></div>';

  var FARBEN = [['#e23b3b', '#ffd75e'], ['#2fb85a', '#ff4a4a'], ['#ffc020', '#e23b3b'], ['#4aa3ff', '#ffffff']];
  function geschenkSvg(f) {
    return '<svg viewBox="0 0 18 18" width="18" height="18"><rect x="1" y="5" width="16" height="12" fill="' + f[0] + '"/>' +
      '<rect x="0" y="4" width="18" height="4" fill="' + f[0] + '"/><rect x="7.5" y="4" width="3" height="13" fill="' + f[1] + '"/>' +
      '<path d="M9 4 C5 0 3 3 9 4 C15 3 13 0 9 4Z" fill="' + f[1] + '"/></svg>';
  }

  // Elf als Pixelbild, 14 x 18 Punkte; s1/s2 = Schrittbilder, au/ao = Arme unten/oben
  var ELF_SVG =
    '<svg viewBox="0 0 14 18">' +
    '<polygon points="3,6 8,0 11,6" fill="#2fb85a"/><rect x="7" y="0" width="2" height="1" fill="#ffd75e"/>' +
    '<rect x="3" y="5" width="8" height="1" fill="#fff"/>' +
    '<rect x="4" y="6" width="6" height="4" fill="#f2c29b"/>' +
    '<polygon points="4,7 2,6 4,9" fill="#f2c29b"/><polygon points="10,7 12,6 10,9" fill="#f2c29b"/>' +
    '<rect x="5" y="7" width="1" height="1" fill="#222"/><rect x="8" y="7" width="1" height="1" fill="#222"/>' +
    '<rect x="3" y="10" width="8" height="4" fill="#e23b3b"/>' +
    '<rect x="3" y="12" width="8" height="1" fill="#2a1a12"/><rect x="6" y="12" width="2" height="1" fill="#ffd75e"/>' +
    '<g class="au"><rect x="2" y="10" width="1" height="3" fill="#e23b3b"/><rect x="11" y="10" width="1" height="3" fill="#e23b3b"/></g>' +
    '<g class="ao"><rect x="2" y="6" width="1" height="5" fill="#e23b3b"/><rect x="11" y="6" width="1" height="5" fill="#e23b3b"/></g>' +
    '<g class="s1"><rect x="4" y="14" width="2" height="3" fill="#2fb85a"/><rect x="8" y="14" width="2" height="3" fill="#2fb85a"/>' +
    '<rect x="3" y="17" width="3" height="1" fill="#6b3b1b"/><rect x="8" y="17" width="3" height="1" fill="#6b3b1b"/></g>' +
    '<g class="s2"><rect x="3" y="14" width="2" height="3" fill="#2fb85a"/><rect x="9" y="14" width="2" height="3" fill="#2fb85a"/>' +
    '<rect x="2" y="17" width="3" height="1" fill="#6b3b1b"/><rect x="9" y="17" width="3" height="1" fill="#6b3b1b"/></g>' +
    '</svg>';

  // Stand fuer die ganze Sitzung: beim Seitenwechsel laeuft alles weiter
  var SITZUNG = 'winterdeko';
  var stand = null;
  try { stand = JSON.parse(sessionStorage.getItem(SITZUNG) || 'null'); } catch (e) {}
  if (!stand || typeof stand.start !== 'number') stand = { start: Date.now() };
  function merken(daten) {
    try { sessionStorage.setItem(SITZUNG, JSON.stringify(daten)); } catch (e) {}
  }
  merken(stand);

  // --- Schalter zum Anhalten (bleibt fuer alle Seiten und spaetere Besuche gespeichert) ---
  var AUS_KEY = 'winterdeko_aus', aus = false;
  try { aus = localStorage.getItem(AUS_KEY) === '1'; } catch (e) {}
  var TEXTE = {
    de: ['Animation anhalten', 'Animation fortsetzen'],
    en: ['Pause animation', 'Resume animation'],
    es: ['Pausar animación', 'Reanudar animación'],
    fr: ["Mettre l'animation en pause", "Reprendre l'animation"],
    it: ['Metti in pausa l’animazione', 'Riprendi l’animazione'],
    pl: ['Zatrzymaj animację', 'Wznów animację'],
    pt: ['Pausar animação', 'Retomar animação']
  };
  function knopfBauen() {
    var k = document.createElement('button');
    k.id = 'winterknopf';
    k.type = 'button';
    document.body.appendChild(k);
    function beschriften() {
      var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
      var tx = (TEXTE[l] || TEXTE.en)[aus ? 1 : 0];
      k.textContent = (aus ? '\u25B6 ' : '\u275A\u275A ') + tx;
      k.setAttribute('aria-pressed', aus ? 'true' : 'false');
    }
    function setzen() {
      document.documentElement.classList.toggle('winter-aus', aus);
      beschriften();
    }
    k.addEventListener('click', function () {
      aus = !aus;
      try { localStorage.setItem(AUS_KEY, aus ? '1' : '0'); } catch (e) {}
      setzen();
    });
    // neben der Sprachwahl in derselben Zeile
    function platz() {
      var w = document.getElementById('sprachwahl');
      if (w) k.style.left = Math.round(w.getBoundingClientRect().right + 8) + 'px';
    }
    document.addEventListener('sprache', function () { beschriften(); platz(); });
    window.addEventListener('load', platz);
    setTimeout(platz, 0);
    setzen();
  }

  function los() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var schnee = document.createElement('div');
    schnee.className = 'schnee';
    schnee.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(schnee, document.body.firstChild);
    schnee.style.animationDelay = -((Date.now() - stand.start) % 60000) + 'ms';
    knopfBauen();
    if (ruhig) return;

    var s = document.createElement('div');
    s.className = 'schlitten';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = svg;
    document.body.insertBefore(s, schnee.nextSibling);

    // --- Flug: Rand zu Rand, kurze Pause, dann gespiegelt zurueck -------------
    var BREITE_S = 360, FLUG = 23000, PAUSE = 3000, START = 4000, DECKKRAFT = 0.75;
    // drei Flughoehen (Versatz zur Grundhoehe 16vh, Anteil der Fensterhoehe), jede Runde eine andere
    var HOEHEN = [-0.10, 0, 0.14], FOLGE = [1, 2, 0, 2, 1, 0];
    var richtung = 1, hoehe = 1;
    var flug = { sichtbar: false, x: 0, y: 0, vx: 0 };

    // Lage des Schlittens folgt der Uhr seit Sitzungsbeginn, nicht dem Laden der Seite
    function flugSchritt() {
      var ges = Date.now() - stand.start - START;
      if (ges < 0) { s.style.opacity = 0; flug.sichtbar = false; return; }
      var n = Math.floor(ges / (FLUG + PAUSE)), t = ges - n * (FLUG + PAUSE);
      richtung = n % 2 ? -1 : 1;
      hoehe = FOLGE[n % FOLGE.length];
      s.classList.toggle('rueck', richtung < 0);
      if (t >= FLUG) { s.style.opacity = 0; flug.sichtbar = false; return; }
      var a = t / FLUG;                    // 0..1 entlang der Bahn
      var p = richtung > 0 ? a : 1 - a;     // Lage auf der Bahn links -> rechts
      var x = -BREITE_S - 20 + p * (innerWidth + BREITE_S + 20);
      var y = (1 - p) * innerHeight * 0.09 + HOEHEN[hoehe] * innerHeight;   // links etwas tiefer
      s.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      s.style.opacity = Math.min(1, a / 0.02) * DECKKRAFT;
      flug.sichtbar = true; flug.x = x; flug.y = y;
      flug.vx = richtung * (innerWidth + BREITE_S + 20) / FLUG * 1000;   // px/s, den Schwung nimmt ein Paket mit
    }

    // --- Geschenke: Haufen wie bei Tetris -------------------------------------
    // Ein Paket fliegt mit dem Schwung des Schlittens auf einer Wurfbahn und dreht
    // sich dabei. Der Schlitten wirft ab, wenn das Paket auf einem Stapel mit
    // passender Farbe landen wird. Beim Aufprall entscheidet der Auftreffpunkt:
    // ueber dem Paket darunter bleibt es (etwas versetzt) liegen, ueber der Kante
    // kippt es herunter. Die Endlage ergibt sich aus der Drehung beim Aufprall.
    // Liegen 3 gleiche uebereinander, traegt ein Elf sie hinaus; was darueber lag,
    // sackt nach, dabei koennen neue Dreier entstehen.
    var SP = 18, STUFE = 15, MAX_STAPEL = 5, SCHWERE = 900;
    var ABPRALL = 0.25;          // Anteil der Fallgeschwindigkeit, der beim Aufprall nach oben geht
    var HALT = 8;                // so weit (px) darf ein Paket neben dem darunter liegen, ohne zu kippen
    var spalten = {};            // Spalte -> liegende Pakete, unten zuerst
    var fliegen = [];            // Pakete in der Luft
    var elfen = [], ELF_V = 150, ELF_B = 28, ELF_H = 36;   // px/s, Groesse

    function liste(c) { return spalten[c] || (spalten[c] = []); }
    function zielY(i) { return innerHeight - 18 - i * STUFE; }
    function letzteSpalte() { return Math.floor((innerWidth - SP) / SP); }
    function oberkante(c) { return zielY(liste(c).length); }
    function winkelNah(w, bezug) { return bezug + ((((w - bezug) % 360) + 540) % 360 - 180); }

    function leeren() {
      for (var c in spalten) spalten[c].forEach(function (g) { g.el.remove(); });
      fliegen.forEach(function (g) { g.el.remove(); });
      elfen.forEach(function (e) { e.el.remove(); e.last.forEach(function (g) { g.el.remove(); }); });
      spalten = {}; fliegen = []; elfen = [];
    }
    var letzteBreite = innerWidth;
    window.addEventListener('resize', function () {
      if (innerWidth !== letzteBreite) { letzteBreite = innerWidth; leeren(); }
    });

    // Farbe oben und wie viele gleiche oben aufeinanderliegen
    function oben(c) {
      var l = liste(c), farbe = -1, n = 0;
      for (var i = l.length - 1; i >= 0; i--) {
        if (l[i].weg) break;
        if (farbe < 0) farbe = l[i].farbe;
        if (l[i].farbe !== farbe) break;
        n++;
      }
      return { farbe: farbe, n: n };
    }

    function zeichnen(g) {
      g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px) rotate(' + g.winkel.toFixed(1) + 'deg)';
    }

    function wackeln(g, staerke) {
      g.wackel = { t: 0, a: (Math.random() < 0.5 ? -1 : 1) * staerke * (0.6 + Math.random() * 0.4) };
    }

    // --- Abwurf: der Schlitten wartet auf den passenden Moment ----------------
    var seitAbwurf = 0;

    function unterwegs(c) {
      var n = 0;
      fliegen.forEach(function (g) { if (g.ziel === c) n++; });
      return n;
    }

    // Fallzeit fuer die Hoehe h mit dem kleinen Anfangsschwung nach unten (vy = 20 px/s)
    function fallzeit(h) {
      var v0 = 20;
      return (-v0 + Math.sqrt(v0 * v0 + 2 * SCHWERE * Math.max(1, h))) / SCHWERE;
    }

    // Wo landet ein jetzt losgelassenes Paket? (Wurfbahn bis zur Oberkante der Spalte)
    function vorhersage(x0, y0, vx) {
      var c = 0, x = x0;
      for (var k = 0; k < 3; k++) {
        var h = (k === 0 ? innerHeight - 18 : oberkante(c) - (unterwegs(c) * STUFE)) - y0;
        var T = fallzeit(h);
        x = x0 + vx * T;
        c = Math.round(x / SP);
      }
      return { c: c, abw: x - c * SP };
    }

    function abwerfen(farbe, x0, y0, vx, ziel) {
      var el = document.createElement('div');
      el.className = 'geschenk';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = geschenkSvg(FARBEN[farbe]);
      document.body.appendChild(el);
      var g = { el: el, farbe: farbe, x: x0, y: y0, vx: vx, vy: 20, ziel: ziel,
                winkel: Math.random() * 360,
                dreh: (Math.random() < 0.5 ? -1 : 1) * (150 + Math.random() * 270) };   // Grad pro Sekunde
      fliegen.push(g);
      zeichnen(g);
      seitAbwurf = 0;
    }

    // Erster Besuch: gleich zu Beginn einen Dreier in der Bildmitte bauen, damit man
    // den Elf frueh sieht. Der Schlitten wirft dafuer gezielt etwas vor oder zurueck.
    var start = null;
    function startDreier(x0, y0) {
      if (!start) {
        // links oder rechts am Rand, neben dem Inhalt, damit man das Abholen sieht
        var wahl = [], seiten = [[0.04, 0.14], [0.86, 0.96]];
        for (var si = 0; si < 2; si++) {
          var lo = Math.round(innerWidth * seiten[si][0] / SP), hi = Math.round(innerWidth * seiten[si][1] / SP);
          for (var c = lo; c <= hi; c++) if (!liste(c).length && !unterwegs(c)) wahl.push(c);
        }
        if (!wahl.length) { stand.dreierGezeigt = true; merken(stand); return; }
        start = { c: wahl[Math.floor(Math.random() * wahl.length)], farbe: Math.floor(Math.random() * FARBEN.length) };
      }
      // wirft, bis 3 dort liegen oder fliegen; geht einer daneben, kommt einer nach
      var hoehe = liste(start.c).length + unterwegs(start.c);
      if (hoehe >= 3 || seitAbwurf < 0.4) return false;
      var h = oberkante(start.c) - unterwegs(start.c) * STUFE - y0;
      var vx = (start.c * SP - x0) / fallzeit(h);
      if (Math.abs(vx - flug.vx) > 160) return false;
      abwerfen(start.farbe, x0, y0, vx, start.c);
      fliegen[fliegen.length - 1].genau = true;
      return true;
    }

    function zielen(dt) {
      seitAbwurf += dt;
      if (document.hidden || !flug.sichtbar || seitAbwurf < 0.4) return;
      var r = s.getBoundingClientRect();
      var x0 = r.left + r.width * (richtung > 0 ? 0.2 : 0.8) - 9;
      var y0 = r.top + r.height * 0.6;
      if (x0 < -20 || x0 > innerWidth) return;
      // spaetestens 40 s nach Sitzungsbeginn normal weiter, auch wenn der Startdreier nicht geklappt hat
      if (!stand.dreierGezeigt && Date.now() - stand.start > 40000) { stand.dreierGezeigt = true; merken(stand); }
      if (!stand.dreierGezeigt && startDreier(x0, y0)) return;
      if (seitAbwurf < 0.6) return;
      var vx = flug.vx;
      var p = vorhersage(x0, y0, vx);
      if (p.c < 0 || p.c > letzteSpalte()) return;
      if (start && !stand.dreierGezeigt && Math.abs(p.c - start.c) <= 1) return;   // Startdreier nicht stoeren
      var hoehe = liste(p.c).length + unterwegs(p.c), o = oben(p.c);
      var mittig = Math.abs(p.abw) < 2.5;
      if (mittig && o.farbe >= 0 && o.n >= 2 && hoehe <= MAX_STAPEL) {
        abwerfen(o.farbe, x0, y0, vx, p.c);                  // das dritte gleiche: raeumt ab
      } else if (mittig && o.farbe >= 0 && hoehe < MAX_STAPEL && Math.random() < 0.12) {
        abwerfen(o.farbe, x0, y0, vx, p.c);                  // gleiche Farbe obendrauf
      } else if (seitAbwurf > 2.2 && hoehe <= 2) {
        abwerfen(Math.floor(Math.random() * FARBEN.length), x0, y0, vx, p.c);   // neue Farbe nur auf niedrige Stellen
      }
    }

    // --- In der Luft -----------------------------------------------------------
    function luftSchritt(dt) {
      var letzte = letzteSpalte();
      for (var n = fliegen.length - 1; n >= 0; n--) {
        var g = fliegen[n], yAlt = g.y, xAlt = g.x;
        g.alter = (g.alter || 0) + dt;
        g.vy += SCHWERE * dt;
        if (g.kipp) {
          // ueber die Kante gleiten, bis es genau ueber der Nachbarspalte ist, dann gerade fallen
          var dx = g.kipp.x - g.x, sch = 110 * dt;
          if (Math.abs(dx) <= sch) { g.x = g.kipp.x; g.kipp = null; g.vx = 0; }
          else g.x += dx > 0 ? sch : -sch;
        } else {
          g.x += g.vx * dt;
        }
        g.y += g.vy * dt;
        g.winkel += g.dreh * dt;

        // Spalten, ueber denen das Paket gerade haengt
        var links = Math.floor(g.x / SP), treffer = null;
        for (var k = links; k <= links + 1; k++) {
          if (k < 0 || k > letzte || (g.kipp && k === g.kipp.von)) continue;
          var ueberlapp = SP - Math.abs(g.x - k * SP);
          if (ueberlapp <= 3) continue;
          var top = oberkante(k);
          if (g.y < top) continue;
          if (yAlt > top + 6) {
            // seitlich gegen einen hoeheren Stapel: zurueckprallen
            g.x = xAlt; g.vx = -g.vx * 0.3; g.dreh = -g.dreh * 0.5;
            continue;
          }
          if (!treffer || top < treffer.top) treffer = { k: k, top: top };
        }
        if (treffer) {
          g.y = treffer.top;
          if (aufprall(g, treffer.k)) { fliegen.splice(n, 1); continue; }
        }
        if (g.y > innerHeight + 40 || g.x < -80 || g.x > innerWidth + 80 || g.alter > 8) {
          g.el.remove(); fliegen.splice(n, 1); continue;
        }
        zeichnen(g);
      }
    }

    // Beruehrung mit Spalte k. Rueckgabe true: liegt jetzt dort; false: fliegt weiter.
    function aufprall(g, k) {
      var l = liste(k), abw = g.x - k * SP;
      // ganz oben bleibt nur liegen, was einen Dreier vollmacht
      var macht3 = l.length >= 2 && l[l.length - 1].farbe === g.farbe && l[l.length - 2].farbe === g.farbe;
      if (l.length && (Math.abs(abw) > HALT || (l.length >= MAX_STAPEL && !macht3))) {
        // Schwerpunkt ueber der Kante: kippt zur niedrigeren Seite herunter, wenn dort Platz ist
        var d = abw > 0 ? 1 : abw < 0 ? -1 : (liste(k - 1).length < liste(k + 1).length ? -1 : 1);
        var frei = function (kk) { return kk >= 0 && kk <= letzteSpalte() && liste(kk).length < l.length; };
        if (!frei(k + d)) d = -d;
        if (frei(k + d)) {
          g.kipp = { x: (k + d) * SP, von: k };
          g.vx = 0;
          g.vy = -Math.min(120, g.vy * 0.12);
          g.dreh = d * (220 + Math.random() * 160);
          g.y -= 1;
          g.ziel = undefined;
          wackeln(l[l.length - 1], 5);
          return false;
        }
        // auf beiden Seiten kein Platz: bleibt (versetzt) liegen
      }
      // Endlage: die Seite, auf die es sich durch Winkel und Drehung neigt
      var neigung = (g.dreh > 0 ? 1 : -1) * Math.min(35, Math.abs(g.dreh) * 0.06);
      var ruhe = Math.round((g.winkel + neigung) / 90) * 90;
      ruhe = ((ruhe % 360) + 540) % 360 - 180 + (Math.random() * 6 - 3);
      var vAuf = g.vy * ABPRALL, T = Math.max(0.12, 2 * vAuf / SCHWERE);
      var kf = k, rest;
      if (!l.length) {
        // am Boden: mit dem Restschwung ein Stueck weiter, ueber eine Kante in die Nachbarspalte
        var xs = g.x + g.vx * 0.6 * T, kn = Math.round(xs / SP);
        if (!g.genau && kn !== k && kn >= 0 && kn <= letzteSpalte() && !liste(kn).length) {
          kf = kn; ruhe += (kn > k ? 90 : -90);
          ruhe = ((ruhe % 360) + 540) % 360 - 180;
        }
        if (g.genau) xs = g.x;                                // gezielter Wurf bleibt, wo er trifft
        rest = Math.max(-3, Math.min(3, xs - kf * SP));
      } else {
        rest = Math.max(-6, Math.min(6, abw * 0.7));
        wackeln(l[l.length - 1], 4);                          // das Paket darunter bekommt einen Stoss
      }
      // nicht in ein Paket der Nachbarspalte auf gleicher Hoehe hineinschieben
      var hoehe = liste(kf).length, nl = liste(kf - 1)[hoehe], nr = liste(kf + 1)[hoehe];
      function ziel0(n) { return n.lande ? n.lande.off1 : n.off; }
      if (nl) rest = Math.max(rest, ziel0(nl));
      if (nr) rest = Math.min(rest, ziel0(nr));
      g.off = g.x - kf * SP;
      if (kf === k) {                                         // schon beim Aufprall nicht im Nachbarn
        if (nl) g.off = Math.max(g.off, ziel0(nl));
        if (nr) g.off = Math.min(g.off, ziel0(nr));
      }
      g.lande = { t: 0, T: T, h: vAuf * vAuf / (2 * SCHWERE), w0: winkelNah(g.winkel, ruhe), off0: g.off, off1: rest };
      g.ruhe = ruhe; g.liegt = false; g.weg = false; g.vs = 0;
      liste(kf).push(g);
      return true;
    }

    // --- Liegende Pakete ---------------------------------------------------------
    // Nachbarn auf gleicher Hoehe, die sich ueberlappen, druecken sich auseinander
    function auseinander(dt) {
      for (var key in spalten) {
        var c = +key, l = spalten[key], r = spalten[c + 1];
        if (!r) continue;
        for (var i = 0; i < l.length && i < r.length; i++) {
          var a = l[i], b = r[i];
          if (a.lande || b.lande || a.weg || b.weg) continue;
          var ov = a.off - b.off;
          if (ov > 0.2) {
            var s1 = Math.min(ov / 2, 40 * dt);
            a.off = Math.max(-6, a.off - s1);
            b.off = Math.min(6, b.off + s1);
          }
        }
      }
    }

    function ruheSchritt(dt) {
      auseinander(dt);
      for (var key in spalten) {
        var c = +key, l = spalten[key];
        for (var i = 0; i < l.length; i++) {
          var g = l[i], ziel = zielY(i);
          if (g.lande) {
            // ein Hupfer nach dem Aufprall, dabei auf die Endlage kippen
            var a = g.lande, q = Math.min(1, (a.t += dt) / a.T), e = q * q * (3 - 2 * q);
            g.y = ziel - a.h * 4 * q * (1 - q);
            g.off = a.off0 + (a.off1 - a.off0) * e;
            g.winkel = a.w0 + (g.ruhe - a.w0) * e;
            if (q >= 1) {
              g.lande = null; g.y = ziel; g.winkel = g.ruhe; g.liegt = true;
              wackeln(g, 7);
              pruefen(c);
            }
          } else if (g.y < ziel - 0.5) {
            // sackt nach, wenn darunter Pakete weggetragen wurden
            g.liegt = false;
            g.vs += SCHWERE * dt;
            g.y = Math.min(ziel, g.y + g.vs * dt);
            if (g.y >= ziel) { g.vs = 0; g.liegt = true; wackeln(g, 5); pruefen(c); }
          } else {
            g.y = ziel;
          }
          g.x = c * SP + g.off;
          if (g.wackel && !g.lande) {
            var w = (g.wackel.t += dt);
            g.winkel = g.ruhe + g.wackel.a * Math.exp(-w * 5) * Math.cos(w * 16);
            if (w > 1) { g.wackel = null; g.winkel = g.ruhe; }
          }
          zeichnen(g);
        }
      }
    }

    function pruefen(c) {
      var l = liste(c), lauf = 1;
      for (var i = 1; i <= l.length; i++) {
        var p = l[i - 1], q = l[i];
        if (q && p.liegt && q.liegt && !p.weg && !q.weg && p.farbe === q.farbe) { lauf++; continue; }
        if (lauf >= 3) verschwinden(c, l.slice(i - lauf, i));
        lauf = 1;
      }
    }

    // Elf laeuft vom naeheren Rand zur Spalte, hebt die drei auf und geht zurueck
    function verschwinden(c, teil) {
      teil.forEach(function (g) { g.weg = true; });
      if (!stand.dreierGezeigt) { stand.dreierGezeigt = true; merken(stand); }
      var mitte = c * SP + SP / 2, links = mitte < innerWidth / 2;
      var el = document.createElement('div');
      el.className = 'elf';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = ELF_SVG;
      document.body.appendChild(el);
      var e = { el: el, c: c, teil: teil, last: [], phase: 'hin', t: 0, links: links,
                rand: links ? -ELF_B - 10 : innerWidth + 10,
                stand: links ? c * SP - ELF_B + 4 : c * SP + SP - 4 };
      e.x = e.rand;
      elfen.push(e);
      elfZeichnen(e);
    }

    function elfZeichnen(e) {
      e.el.style.transform = 'translate(' + e.x.toFixed(1) + 'px,' + (innerHeight - ELF_H).toFixed(1) + 'px)';
    }

    // Platz der getragenen Pakete: uebereinander auf den erhobenen Armen
    function tragePlatz(e, k) {
      return { x: e.x + (ELF_B - 18) / 2, y: innerHeight - ELF_H - 14 - k * STUFE };
    }

    function elfSchritt(dt) {
      for (var i = elfen.length - 1; i >= 0; i--) {
        var e = elfen[i];
        if (e.phase === 'hin') {
          var d = e.stand - e.x, w = ELF_V * dt;
          if (Math.abs(d) <= w) {
            e.x = e.stand; e.phase = 'heben'; e.t = 0;
            e.el.classList.add('steht', 'traegt');
            // aus dem Stapel nehmen: was darueber liegt, rutscht nach
            var l = liste(e.c);
            e.teil.forEach(function (g) {
              var j = l.indexOf(g);
              if (j >= 0) l.splice(j, 1);
              g.von = { x: g.x, y: g.y, w: g.winkel };
              g.el.classList.add('getragen');
              e.last.push(g);
            });
          } else e.x += d > 0 ? w : -w;
        } else if (e.phase === 'heben') {
          e.t = Math.min(1, e.t + dt / 0.5);
          var a = e.t * e.t * (3 - 2 * e.t);
          e.last.forEach(function (g, k) {
            var z = tragePlatz(e, k);
            g.x = g.von.x + (z.x - g.von.x) * a;
            g.y = g.von.y + (z.y - g.von.y) * a;
            g.winkel = g.von.w * (1 - a);
            zeichnen(g);
          });
          if (e.t >= 1) { e.phase = 'weg'; e.el.classList.remove('steht'); }
        } else {
          var w2 = ELF_V * dt;
          e.x += e.links ? -w2 : w2;            // zurueck zum Rand, von dem er kam
          e.last.forEach(function (g, k) { var z = tragePlatz(e, k); g.x = z.x; g.y = z.y; g.winkel = 0; zeichnen(g); });
          if (e.x < -ELF_B - 40 || e.x > innerWidth + 40) {
            e.el.remove();
            e.last.forEach(function (g) { g.el.remove(); });
            elfen.splice(i, 1);
            continue;
          }
        }
        elfZeichnen(e);
      }
    }

    // liegende Pakete fuer die naechste Seite merken und hier wieder hinlegen
    function sichern() {
      var aus = {};
      for (var c in spalten) {
        var reihe = [];
        for (var i = 0; i < spalten[c].length; i++) {
          var g = spalten[c][i];
          if (g.weg) continue;          // traegt gerade ein Elf weg
          reihe.push([g.farbe, Math.round(g.ruhe * 10) / 10, Math.round((g.lande ? g.lande.off1 : g.off) * 10) / 10]);
        }
        if (reihe.length) aus[c] = reihe;
      }
      stand.breite = innerWidth; stand.spalten = aus;
      merken(stand);
    }
    if (stand.spalten && stand.breite === innerWidth) {
      for (var c0 in stand.spalten) {
        stand.spalten[c0].forEach(function (d, i) {
          var el = document.createElement('div');
          el.className = 'geschenk';
          el.setAttribute('aria-hidden', 'true');
          el.innerHTML = geschenkSvg(FARBEN[d[0]] || FARBEN[0]);
          document.body.appendChild(el);
          var g = { el: el, farbe: d[0], off: d[2] || 0, x: +c0 * SP + (d[2] || 0), y: zielY(i), vs: 0,
                    winkel: d[1], ruhe: d[1], liegt: true, weg: false };
          liste(+c0).push(g);
          zeichnen(g);
        });
      }
    }
    window.addEventListener('pagehide', sichern);
    document.addEventListener('visibilitychange', function () { if (document.hidden) sichern(); });
    setInterval(sichern, 2000);

    var vorher = 0;
    function bild(jetzt) {
      if (aus) { vorher = 0; requestAnimationFrame(bild); return; }   // angehalten: nichts bewegt sich
      var dt = vorher ? Math.min(0.05, (jetzt - vorher) / 1000) : 0;
      vorher = jetzt;
      flugSchritt(jetzt);
      zielen(dt);
      luftSchritt(dt);
      ruheSchritt(dt);
      elfSchritt(dt);
      requestAnimationFrame(bild);
    }
    requestAnimationFrame(bild);

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los);
  else los();
})();
