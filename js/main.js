/* ==========================================================================
   RIVER VALLEY COUNTRYFESTIVAL – JAVASCRIPT
   1. Mobilmenyn
   2. Nedräkningen till biljettsläppet, nyhetsbandet och biljettbutiken
      (Kwikk), som öppnar av sig själv vid släppet
   3. Förstora bilder (galleriet)
   4. Kartan (laddas först vid klick)
   Sajten sätter inga egna cookies och har ingen spårning. Biljettbutiken
   (Kwikk, med Stripe för kort) sätter de cookies som behövs för köpet,
   och bara på biljetter.html. Google-kartan laddas
   bara om besökaren själv klickar på den.
   ========================================================================== */

(function () {
    'use strict';

    /* ---------- Inställningar ----------
       RV-SLAPP: när biljetterna släpps. Tiden står i
       _build/partials/head.html (window.RV_SLAPP), så att sidan redan innan
       den här filen laddas vet om den ska visa nedräkningen. Ändra där och
       kör python3 _build/sync.py. Värdet nedan används bara om det saknas.
       RV-DATUM: när festivalen öppnar och stänger (styr nyhetsbandet).
       Skriv tiden med svensk tidszon på slutet: +01:00 på vintern,
       +02:00 på sommaren. */
    var BILJETTSLAPP = window.RV_SLAPP || '2026-12-04T12:00:00+01:00';    // RV-SLAPP
    // Öppettiderna är inte klara. Byt till rätt klockslag när tiderna släpps
    // (t.ex. T18:00:00+02:00).
    var FESTIVAL_START = '2027-07-01T00:00:00+02:00';  // RV-DATUM: torsdag
    var FESTIVAL_SLUT = '2027-07-04T03:00:00+02:00';   // RV-DATUM: natten mot söndag

    /* ---------- 1. Mobilmenyn ---------- */
    var menyKnapp = document.querySelector('.meny-knapp');
    var meny = document.getElementById('huvudmeny');

    function stangMeny() {
        if (!menyKnapp || !meny) return;
        meny.classList.remove('oppen');
        menyKnapp.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('meny-oppen');
    }

    if (menyKnapp && meny) {
        menyKnapp.addEventListener('click', function () {
            if (menyKnapp.getAttribute('aria-expanded') === 'true') {
                stangMeny();
            } else {
                // Menyn börjar precis under sidhuvudet (utkastbandet kan ligga ovanför)
                var sidhuvud = document.querySelector('.sidhuvud');
                if (sidhuvud) meny.style.setProperty('--meny-topp', Math.round(sidhuvud.getBoundingClientRect().bottom) + 'px');
                meny.classList.add('oppen');
                menyKnapp.setAttribute('aria-expanded', 'true');
                document.body.classList.add('meny-oppen');
            }
        });
        meny.addEventListener('click', function (e) {
            if (e.target.closest('a')) stangMeny();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') stangMeny();
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 1080) stangMeny();
        });
    }

    /* ---------- Heron: en skärmhöjd ----------
       Mäter var heron börjar (under nyhetsbandet och sidhuvudet) och sätter
       --hero-topp, så att heron blir exakt resten av skärmen. Mäts från
       heron själv och bara när bredden ändras: i mobilen ändras höjden hela
       tiden när adressfältet visas och döljs, och sidhuvudet sitter fast när
       man skrollar, så en ny mätning mitt i skrollen fick bilden att hoppa.
       (I stående mobil har heron ingen fast höjd, se style.css.) */
    var hero = document.querySelector('.hero');
    var heroBredd = 0;
    function matHero() {
        if (!hero || window.innerWidth === heroBredd) return;
        heroBredd = window.innerWidth;
        var topp = hero.getBoundingClientRect().top + window.pageYOffset;
        hero.style.setProperty('--hero-topp', Math.round(topp) + 'px');
    }
    matHero();
    window.addEventListener('resize', matHero);
    window.addEventListener('load', function () { heroBredd = 0; matHero(); });

    /* ---------- 2. Tider ---------- */
    var slapp = Date.parse(BILJETTSLAPP);
    var start = Date.parse(FESTIVAL_START);
    var slut = Date.parse(FESTIVAL_SLUT);

    // Går besökarens klocka fel (mer än en halv minut) rättar vi efter
    // serverns klocka, så att nedräkningen och butiken öppnar rätt ändå.
    var klockfel = 0;
    function nu() { return Date.now() + klockfel; }
    var foreSlapp = function () { return nu() < slapp; };

    /* ---------- Nedräkningen (RV-NEDRAKNING) ----------
       Före biljettsläppet har <html> klassen fore-slapp (sätts redan i
       <head>). Då syns allt med .bara-fore-slapp (nedräkningen, "Släpps kl.
       12.00", platshållarna i butiken) och allt med .bara-efter-slapp döljs.
       Vid släppet tas klassen bort, nedräkningen försvinner, köpknapparna
       kommer fram och Kwikk-butikerna laddas – utan att någon behöver ladda
       om sidan. Utan JavaScript syns sidan som efter släppet. */
    var nedrakningar = Array.prototype.slice.call(document.querySelectorAll('[data-nedrakning]'));
    function tvaSiffror(n) { return (n < 10 ? '0' : '') + n; }
    function uppdateraNedrakning() {
        var kvar = Math.max(0, Math.floor((slapp - nu()) / 1000));
        var d = Math.floor(kvar / 86400);
        var t = Math.floor((kvar % 86400) / 3600);
        var m = Math.floor((kvar % 3600) / 60);
        var sek = kvar % 60;
        nedrakningar.forEach(function (el) {
            var dagar = el.querySelector('[data-enhet="dagar"]');
            if (dagar) {
                dagar.textContent = d;
                dagar.parentNode.hidden = d === 0;   // mindre än ett dygn kvar: bara tim, min, sek
            }
            el.querySelector('[data-enhet="timmar"]').textContent = tvaSiffror(t);
            el.querySelector('[data-enhet="minuter"]').textContent = tvaSiffror(m);
            el.querySelector('[data-enhet="sekunder"]').textContent = tvaSiffror(sek);
        });
    }
    if (nedrakningar.length && !isNaN(slapp)) {
        nedrakningar.forEach(function (el) { el.classList.add('igang'); });
        uppdateraNedrakning();
        setInterval(function () { if (foreSlapp()) uppdateraNedrakning(); }, 1000);
    }

    /* ---------- Nyhetsbandet högst upp (RV-NYHET) ----------
       Snurrar mellan några korta budskap var femte sekund och stannar när
       man håller musen över det eller tabbar in i det. Vilka budskap som
       visas beror på tiden: före biljettsläppet, när biljetterna är ute,
       under festivalen och efteråt. Ändra eller lägg till texter här.
       lang = dator, kort = mobil, lank = länktexten i fetstil. */
    var BUDSKAP = {
        biljettslapp: { sida: 'biljetter.html', lank: 'Mer info →',
            lang: 'Biljetter & camping släpps fredag 4 december kl. 12.00. Förra året tog campingen slut, så var snabb!',
            kort: 'Biljettsläpp 4 dec kl. 12.00', kortLank: '→' },
        biljetterUte: { sida: 'biljetter.html', lank: 'Köp nu →',
            lang: 'Biljetterna är ute! Festivalpass och camping till 1–3 juli 2027 på Boggberget.',
            kort: 'Biljetterna är ute!' },
        forstaArtist: { sida: 'program.html#artister-2027', lank: 'Läs mer →',
            lang: 'Första artisten är klar! Erika Jonsson kommer till Boggberget 2027.',
            kort: 'Erika Jonsson klar för 2027!', kortLank: '→' },
        draaag: { sida: 'biljetter.html', lank: 'Biljetter →',
            lang: 'Nu blir det draaaaag! Tre dagar country på Boggberget, 1–3 juli 2027.',
            kort: 'Nu blir det draaaaag!', kortLank: '→' },
        howdy: { sida: 'praktisk-info.html', lank: 'Hitta hit →',
            lang: 'Howdy partner! Sätt på dig hatten, vi ses i Evertsberg.',
            kort: 'Howdy partner!', kortLank: '→' },
        valkommen: { sida: 'festivalen.html', lank: 'Om festivalen →',
            lang: 'Välkommen till Sveriges härligaste countryfestival!',
            kort: 'Sveriges härligaste countryfestival!', kortLank: '→' },
        nuKorVi: { sida: 'praktisk-info.html', lank: 'Hitta hit →',
            lang: 'Nu kör vi på Boggberget! Allt om parkering, camping och tider hittar du här.',
            kort: 'Nu kör vi på Boggberget!' },
        tack: { sida: 'galleri.html', lank: 'Se bilderna →',
            lang: 'Tack för i år, alla cowboys och cowgirls! Se bilderna från festivalen.',
            kort: 'Tack för i år!' }
    };
    var NYHETER = {
        fore:     ['biljettslapp', 'draaag', 'howdy', 'valkommen'],
        ute:      ['forstaArtist', 'biljetterUte', 'draaag', 'howdy', 'valkommen'],
        festival: ['nuKorVi', 'valkommen', 'draaag'],
        efter:    ['tack', 'howdy']
    };

    var band = document.querySelector('[data-nyhet]');
    var scen = band ? band.querySelector('.nyhet-scen') : null;
    var bas = band ? (band.getAttribute('data-bas') || '') : '';
    var lugn = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SNURR_MS = lugn ? 8000 : 5000;
    var nyhetLage = null, nyheter = [], aktivNyhet = 0, pausad = false;

    function lageNu() {
        var t = nu();
        return t < slapp ? 'fore' : t < start ? 'ute' : t < slut ? 'festival' : 'efter';
    }
    function skapaNyhet(b) {
        var a = document.createElement('a');
        a.className = 'nyhet';
        a.href = bas + b.sida;
        [['nyhet-lang', b.lang, b.lank], ['nyhet-kort', b.kort, b.kortLank || b.lank]].forEach(function (d) {
            var span = document.createElement('span');
            span.className = d[0];
            span.appendChild(document.createTextNode(d[1] + ' '));
            var st = document.createElement('strong');
            st.textContent = d[2];
            span.appendChild(st);
            a.appendChild(span);
        });
        return a;
    }
    function visaNyhet(i) {
        nyheter.forEach(function (a, j) {
            var aktiv = j === i;
            a.classList.toggle('ut', j === aktivNyhet && !aktiv);
            a.classList.toggle('aktiv', aktiv);
            if (aktiv) { a.removeAttribute('aria-hidden'); a.removeAttribute('tabindex'); }
            else { a.setAttribute('aria-hidden', 'true'); a.setAttribute('tabindex', '-1'); }
        });
        aktivNyhet = i;
    }
    function byggNyheter(lage) {
        nyhetLage = lage;
        scen.innerHTML = '';
        nyheter = NYHETER[lage].map(function (namn) {
            var a = skapaNyhet(BUDSKAP[namn]);
            scen.appendChild(a);
            return a;
        });
        aktivNyhet = 0;
        visaNyhet(0);
    }
    if (band && scen && !isNaN(slapp)) {
        byggNyheter(lageNu());
        band.addEventListener('mouseenter', function () { pausad = true; });
        band.addEventListener('mouseleave', function () { pausad = false; });
        band.addEventListener('focusin', function () { pausad = true; });
        band.addEventListener('focusout', function (e) {
            if (!band.contains(e.relatedTarget)) pausad = false;
        });
        setInterval(function () {
            var lage = lageNu();
            if (lage !== nyhetLage) { byggNyheter(lage); return; }
            if (pausad || document.hidden || nyheter.length < 2) return;
            visaNyhet((aktivNyhet + 1) % nyheter.length);
        }, SNURR_MS);
    }

    /* ---------- Biljettbutiken (RV-BUTIK) ----------
       Kwikk-butikerna på biljetter.html ([data-butik]) laddas när
       biljetterna är släppta (RV-SLAPP). Före släppet syns platshållaren
       (.butik-vantar), och står sidan öppen när klockan slår öppnar butiken
       av sig själv. Knapparna i Kwikk är öppna redan nu (inget "Visas från"),
       så det är bara sajten som väntar. Texter med data-efter-slapp byts
       samtidigt. */
    var KWIKK_KONTO = '10535';   // Vildbyn AB
    var butiker = Array.prototype.slice.call(document.querySelectorAll('[data-butik]'));
    var efterSlapp = Array.prototype.slice.call(document.querySelectorAll('[data-efter-slapp]'));

    // "River Valley 2027 – 3-dagarspass" → "3-dagarspass". Hela namnet står
    // kvar i varukorgen och på kvittot, så festivalerna går att skilja åt där.
    function kortaNamn(rot) {
        Array.prototype.forEach.call(rot.querySelectorAll('p.heading'), function (p) {
            var kort = p.textContent.replace(/^\s*River Valley \d{4}\s*[–-]\s*/, '');
            if (kort !== p.textContent) p.textContent = kort;
        });
        // "1000 kr" → "1 000 kr", som på resten av sidan
        Array.prototype.forEach.call(rot.querySelectorAll('.price-tag'), function (el) {
            var snygg = el.textContent.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1\u00a0');
            if (snygg !== el.textContent) el.textContent = snygg;
        });
    }

    function oppnaButik(el) {
        if (el.getAttribute('data-oppnad')) return;
        el.setAttribute('data-oppnad', '');
        var tagg = el.getAttribute('data-butik');
        var vantar = el.querySelector('.butik-vantar');
        var hylla = el.querySelector('.butik-hylla');
        var tom = el.querySelector('.butik-tom');
        if (!hylla) return;

        var rot = document.createElement('div');
        rot.id = 'kwikk_mws_' + KWIKK_KONTO + '_' + tagg;
        var skript = document.createElement('script');
        skript.src = 'https://butik.kwikk.se/' + KWIKK_KONTO + '/' + tagg + '/kwikk.inline_mws.js';
        hylla.appendChild(skript);
        hylla.appendChild(rot);
        if (vantar) vantar.hidden = true;
        hylla.hidden = false;

        if (window.MutationObserver) {
            new MutationObserver(function () { kortaNamn(rot); })
                .observe(rot, { childList: true, subtree: true });
        }
        // Tom butik efter en stund? Då går datorns klocka troligen före
        // Kwikks, eller så laddades butiken inte. Be besökaren ladda om.
        setTimeout(function () {
            if (tom && !rot.querySelector('[id^="product_container_"]')) tom.hidden = false;
        }, 10000);
    }

    var slappt = false;
    function biljetternaSlapps() {
        if (slappt) return;
        slappt = true;
        document.documentElement.classList.remove('fore-slapp');
        efterSlapp.forEach(function (el) { el.textContent = el.getAttribute('data-efter-slapp'); });
        butiker.forEach(oppnaButik);
    }
    function kollaSlapp() {
        if (isNaN(slapp)) return;
        if (foreSlapp()) {
            document.documentElement.classList.add('fore-slapp');
            if (nedrakningar.length) uppdateraNedrakning();
        } else {
            biljetternaSlapps();
        }
    }
    kollaSlapp();
    if (!slappt) {
        var vantaPaSlapp = setInterval(function () {
            if (!foreSlapp()) { clearInterval(vantaPaSlapp); biljetternaSlapps(); }
        }, 500);
        // Serverns klocka: hämta sidan en gång till (förbi cachen) och läs
        // tiden i svaret. Bara före släppet och bara om felet är stort.
        if (window.fetch) {
            var fore = Date.now();
            fetch(window.location.pathname + '?klocka=' + fore, { method: 'HEAD', cache: 'no-store' })
                .then(function (svar) {
                    var server = Date.parse(svar.headers.get('Date'));
                    if (isNaN(server)) return;
                    var fel = server - Math.round((fore + Date.now()) / 2);
                    if (Math.abs(fel) > 30000) { klockfel = fel; kollaSlapp(); }
                })
                .catch(function () {});
        }
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-ladda-om]'), function (knapp) {
        knapp.addEventListener('click', function () { window.location.reload(); });
    });

    /* ---------- Köp direkt från stubbarna (RV-KOP) ----------
       Länkar med data-kop="artikelnummer" (biljettstubbarna, campingstubbarna
       och 65+-raden på biljetter.html) lägger biljetten i Kwikks varukorg och
       öppnar kassan direkt, så att den som klickar på en biljett kommer rakt
       in i köpet. Har Kwikk-butiken inte laddats än följer länken med ner
       till butiken (#biljettbutik / #campingbutik) och kortet blinkar till. */
    function kwikkKnapp(artnr) {
        var k = document.querySelector('kwikk[data-artnr="' + artnr + '"]');
        return k ? (k.querySelector('.comet__btn') || null) : null;
    }
    function antalIVarukorgen() {
        var n = document.querySelector('.kwikk__cart-number');
        return n ? (parseInt(n.textContent, 10) || 0) : 0;
    }
    function markeraKort(artnr) {
        var k = document.querySelector('kwikk[data-artnr="' + artnr + '"]');
        var kort = k && k.closest('.product-container');
        if (!kort) return;
        kort.scrollIntoView({ behavior: 'smooth', block: 'center' });
        kort.classList.remove('kop-markerad');
        void kort.offsetWidth;
        kort.classList.add('kop-markerad');
        setTimeout(function () { kort.classList.remove('kop-markerad'); }, 3500);
    }
    function oppnaKassan(fore, lank, artnr) {
        var forsok = 0;
        var vanta = setInterval(function () {
            forsok++;
            var korg = document.getElementById('kwikk__cart-btn');
            var klar = korg && antalIVarukorgen() > fore;
            if (klar || forsok > 40) {   // högst 4 sekunder
                clearInterval(vanta);
                lank.removeAttribute('aria-busy');
                if (korg) korg.click(); else markeraKort(artnr);
            }
        }, 100);
    }
    /* Slutsålt: när Kwikk visar en knapp som slutsåld (comet__btn--outofstock)
       blir motsvarande stubbknapp på sajten också "Slutsåld!" och går inte
       att klicka. Kollas varje gång Kwikk-butikerna ändras, så det stämmer
       även om något tar slut medan sidan är öppen. Styrs helt från Kwikk. */
    function markeraSlutsalda() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-kop]'), function (lank) {
            var k = document.querySelector('kwikk[data-artnr="' + lank.getAttribute('data-kop') + '"] .comet__btn');
            var slut = !!(k && k.classList.contains('comet__btn--outofstock'));
            if (slut === lank.classList.contains('slutsald')) return;
            lank.classList.toggle('slutsald', slut);
            if (slut) {
                lank.setAttribute('aria-disabled', 'true');
                if (!lank.hasAttribute('data-text')) lank.setAttribute('data-text', lank.innerHTML);
                lank.innerHTML = lank.classList.contains('stubb-knapp') ? 'Slutsåld!' : lank.textContent + ' (slutsåld)';
            } else {
                lank.removeAttribute('aria-disabled');
                if (lank.hasAttribute('data-text')) lank.innerHTML = lank.getAttribute('data-text');
            }
            var stubb = lank.closest('.stubb');
            if (stubb) stubb.classList.toggle('stubb--slutsald', !stubb.querySelector('[data-kop]:not(.slutsald)'));
        });
    }
    if (window.MutationObserver) {
        Array.prototype.forEach.call(document.querySelectorAll('[data-butik]'), function (b) {
            new MutationObserver(markeraSlutsalda).observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        });
    }

    document.addEventListener('click', function (e) {
        var lank = e.target && e.target.closest ? e.target.closest('[data-kop]') : null;
        if (!lank) return;
        if (lank.classList.contains('slutsald')) { e.preventDefault(); return; }
        var artnr = lank.getAttribute('data-kop');
        var knapp = kwikkKnapp(artnr);
        if (!knapp) {
            // Butiken laddas fortfarande: låt länken hoppa ner till den.
            setTimeout(function () { markeraKort(artnr); }, 1500);
            return;
        }
        e.preventDefault();
        if (lank.getAttribute('aria-busy')) return;
        lank.setAttribute('aria-busy', 'true');
        var fore = antalIVarukorgen();
        knapp.click();
        oppnaKassan(fore, lank, artnr);
    });

    /* ---------- 3. Förstora bilder ----------
       Alla länkar med data-forstora öppnas i en ruta i stället för att
       lämna sidan. Knappar, svep och piltangenter bläddrar, Esc stänger.
       Bläddringen håller sig inom samma album (data-album). */
    var forstoraLankar = Array.prototype.slice.call(document.querySelectorAll('a[data-forstora]'));
    if (forstoraLankar.length && typeof HTMLDialogElement === 'function') {
        var ruta = document.createElement('dialog');
        ruta.className = 'ljuslada';
        ruta.setAttribute('aria-label', 'Förstorad bild');
        ruta.innerHTML =
            '<div class="ljuslada-topp">' +
                '<span class="ljuslada-raknare" aria-live="polite"></span>' +
                '<button type="button" data-stang>Stäng ✕</button>' +
            '</div>' +
            '<figure><img alt=""><figcaption></figcaption></figure>' +
            '<div class="ljuslada-nav">' +
                '<button type="button" data-steg="-1">‹ Föregående</button>' +
                '<button type="button" data-steg="1">Nästa ›</button>' +
            '</div>';
        document.body.appendChild(ruta);

        var storBild = ruta.querySelector('img');
        var bildtext = ruta.querySelector('figcaption');
        var raknare = ruta.querySelector('.ljuslada-raknare');
        var lista = forstoraLankar;
        var aktuell = 0;
        var oppnadFran = null;

        function visa(index) {
            aktuell = (index + lista.length) % lista.length;
            var lank = lista[aktuell];
            var liten = lank.querySelector('img');
            var text = liten ? liten.getAttribute('alt') : '';
            storBild.src = lank.getAttribute('href');
            storBild.alt = text;
            bildtext.textContent = text;
            raknare.textContent = 'Bild ' + (aktuell + 1) + ' av ' + lista.length;
        }

        forstoraLankar.forEach(function (lank) {
            lank.addEventListener('click', function (e) {
                e.preventDefault();
                var album = lank.closest('[data-album]');
                lista = album
                    ? Array.prototype.slice.call(album.querySelectorAll('a[data-forstora]'))
                    : forstoraLankar;
                oppnadFran = lank;
                visa(lista.indexOf(lank));
                document.documentElement.classList.add('ljuslada-oppen');
                ruta.showModal();
            });
        });

        ruta.addEventListener('close', function () {
            document.documentElement.classList.remove('ljuslada-oppen');
            storBild.removeAttribute('src');
            if (oppnadFran) oppnadFran.focus();
        });

        ruta.addEventListener('click', function (e) {
            var steg = e.target.closest('[data-steg]');
            if (steg) { visa(aktuell + parseInt(steg.getAttribute('data-steg'), 10)); return; }
            if (e.target.closest('[data-stang]') || e.target === ruta) ruta.close();
        });

        ruta.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { e.preventDefault(); visa(aktuell + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); visa(aktuell - 1); }
        });

        var startX = null;
        ruta.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
        ruta.addEventListener('touchend', function (e) {
            if (startX === null) return;
            var dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 50) visa(aktuell + (dx < 0 ? 1 : -1));
            startX = null;
        });
    }

    /* ---------- 4. Kartan ---------- */
    document.querySelectorAll('[data-karta]').forEach(function (knapp) {
        knapp.addEventListener('click', function () {
            var behallare = knapp.closest('.karta');
            var iframe = document.createElement('iframe');
            iframe.src = knapp.getAttribute('data-karta');
            iframe.title = 'Karta över Boggbergets festplats i Evertsberg, Älvdalen';
            iframe.loading = 'lazy';
            iframe.referrerPolicy = 'no-referrer-when-downgrade';
            behallare.innerHTML = '';
            behallare.appendChild(iframe);
        });
    });
})();
