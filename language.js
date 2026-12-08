(function () {
    const translations = {
        "Work": "Práce", "About": "O mne", "Contact": "Kontakt",
        "Main": "Hlavná navigácia", "emma — home": "emma — domov", "emma — home": "emma — domov",
        "a little about me": "niečo o mne", "who": "kto", "i am": "som",
        " hey! i'm emma.": " ahoj! som emma.",
        "i am a student and designer exploring the intersection of technology and visual design. i enjoy turning ideas into functional, thoughtful and visually appealing experiences. i love to create graphically pleasing designs and user-friendly interfaces that leave a lasting impression.": "som študentka a dizajnérka, ktorá skúma prienik technológií a vizuálneho dizajnu. baví ma premieňať nápady na funkčné, premyslené a vizuálne príťažlivé zážitky. rada tvorím graficky pôsobivé návrhy a používateľsky prívetivé rozhrania, ktoré zanechajú dojem.",
        "my interest include graphic design, visualizing ideas, and digital creativity. i am always looking for new opportunities to learn, grow and create meaningful work.": "Zaujíma ma grafický dizajn, vizualizácia nápadov a digitálna tvorba. Vždy hľadám nové príležitosti učiť sa, rásť a vytvárať zmysluplné projekty.",
        "get in touch": "ozvi sa mi", "designer & IT student": "dizajnérka a študentka IT", "emma": "emma", "say hello": "napíš mi",
        "i make": "tvorím", "i use": "používam", "i speak": "hovorím",
        "web design": "webový dizajn", "graphic design": "grafický dizajn", "front-end": "front-end",
        "figma": "figma", "canva": "canva", "visual studio code": "visual studio code",
        "slovak": "slovenčina", "english": "angličtina", "czech": "čeština", "russian": "ruština",
        "when i'm not designing, i'm probably playing valorant or grabbing a coffee. or both.": "Keď práve nenavrhujem, asi hrám Valorant alebo si dávam kávu. Alebo oboje.",
        "Back to top ↑": "Späť na začiatok ↑", "back to top ↑": "späť na začiatok ↑",
        "graphic design · logo · flyers": "grafický dizajn · logá · plagáty",
        "through design.": "pomocou dizajnu.", "explore my work": "pozri si moju tvorbu", "explore my work ": "pozri si moju tvorbu ", "WEB DESIGN": "WEBOVÝ DIZAJN",
        "a japanese-inspired coffee shop e-commerce experience": "fiktívny e-shop kaviarne inšpirovaný japonskom",
        "visit website ↗": "navštíviť web ↗", "source code ↗": "zdrojový kód ↗",
        "portfolio": "portfólio", "everything i've": "všetko, čo som", "made so far": "zatiaľ vytvorila",
        "logos, flyers, web projects and more. <br> click through to explore each piece.": "logá, plagáty, webové projekty a ďalšie. <br> kliknutím si prezri jednotlivé práce.",
        "about me": "o mne", "visualizing & designing": "vizualizujem a tvorím", "i'm emma, an IT student and designer.": "som Emma, študentka IT a dizajnérka.",
        "i design ": "navrhujem ", "logos, flyers and websites.": "logá, plagáty a weby.", "more about me": "viac o mne",
        "have a project in mind?": "máš nápad na projekt?", "let's create": "vytvorme", "something meaningful.": "niečo zmysluplné.", "something meaningful": "niečo zmysluplné",
        "selected": "vybrané", "work": "práce", "Filter work by type": "filtrovať práce podľa typu", "Close": "zavrieť",
        "visit project": "navštíviť projekt", "live preview ↗": "živý náhľad ↗", "← prev": "← predchádzajúci", "next →": "ďalší →", "All": "všetko", "all": "všetko", "web": "web", "logo": "logo", "flyer": "plagát",
        "logos, flyers, web projects and more. filter by type, and click anything to see more.": "logá, plagáty, webové projekty a ďalšie. Filtruj podľa typu a kliknutím zobraz viac.",
        "a web app featuring a rule-based SMS scam detector, developed as a student research project for AMAVET. it analyzes slovak SMS messages using keyword detection and a scoring system, without relying on AI or machine learning.": "webová aplikácia s detektorom SMS podvodov založeným na pravidlách, vytvorená ako študentský výskumný projekt pre AMAVET. analyzuje slovenské SMS správy pomocou kľúčových slov a bodovacieho systému, bez umelej inteligencie či strojového učenia.",
        "a japanese-inspired coffee shop e-commerce experience. this is the live site, so you can scroll and click around.": "fiktívny e-shop kaviarne inšpirovaný japonskom. toto je funkčný web, môžeš si ho prezrieť a vyskúšať.",
        "personal project": "osobný projekt", "personal project for a competition": "osobný súťažný projekt",
        "school parliament": "školský parlament",
        "valentine’s drop of blood": "valentínska kvapka krvi",
        "turn the world blue": "zafarbime svet namodro",
        "may festival": "májový festival",
        "girl in it": "dievča v IT",
        "logo for the school parliament of SPŠE Prešov. a classical building as a symbol of the institution, with the students as its foundation.": "logo školského parlamentu SPŠE Prešov. klasická budova symbolizuje školu a študenti tvoria jej základy.",
        "logo for a fictional flying company called Lumière. The design is inspired by the concept of light and flight, combining sleek lines and a modern aesthetic.": "Logo fiktívnej leteckej spoločnosti Lumière. Dizajn čerpá z motívov svetla a letu a spája čisté línie s modernou estetikou.",
        "a flyer for a school event called 'Valentine’s Drop of Blood', promoting a blood donation drive organized by NTS SR. some details have been modified for privacy reasons.": "plagát na školské podujatie Valentine’s Drop of Blood, ktoré propaguje darovanie krvi organizované NTS SR. niektoré údaje boli z dôvodu ochrany súkromia upravené.",
        "a flyer for a school event called 'Turn The World Blue', raising awareness about children's rights and the importance of protecting them. event challenges people to wear blue and support world children's day.": "plagát na školské podujatie Turn The World Blue, ktoré upozorňuje na práva detí a ich ochranu. výzva pozýva ľudí obliecť si modrú a podporiť svetový deň detí.",
        "a flyer for a school event called 'May Festival', collaborating with another school Stredná zdravotnícka škola in Prešov. some details have been modified for privacy reasons.": "plagát na školský majáles v spolupráci so Strednou zdravotníckou školou v Prešove. niektoré údaje boli z dôvodu ochrany súkromia upravené.",
        "a flyer for a school event called 'Girl in IT', promoting the participation of girls in the field of information technology. the event aims to inspire and encourage young women to pursue careers in tech.": "plagát na školské podujatie Girl in IT, ktoré podporuje zapojenie dievčat do informačných technológií a povzbudzuje mladé ženy ku kariére v technológiách.",
        "have a project in mind?": "máš nápad na projekt?", "let's create<br><em>something meaningful.</em>": "vytvorme<br><em>niečo zmysluplné.</em>",
        "email me": "napíš mi", "linkedin": "linkedin", "instagram": "instagram", "github": "github",
        "view all work": "zobraziť všetky práce", "Back to top ↑": "Späť na začiatok ↑", "back to top ↑": "späť na začiatok ↑",
        "get in touch": "ozvi sa mi", "Email": "E-mail", "LinkedIn": "LinkedIn", "Instagram": "Instagram", "GitHub": "GitHub",
        "web · 2026": "web · 2026", "logo · 2026": "logo · 2026", "logo · 2024": "logo · 2024", "flyer · 2026": "plagát · 2026",
        "client": "klient", "category": "kategória", "year": "rok", "Year": "Rok", "For": "Pre",
        "Filter work by type": "filtrovať práce podľa typu", "Previous": "Predchádzajúci", "Next": "Ďalší",
        "Please ask for my permission before copying or using my work.": "moje práce kopíruj a používaj iba s mojím súhlasom.",
        "a flyer for a school event called 'Girl in IT', promoting the participation of girls in the field of information technology. the event aims to inspire and encourage young women to pursue careers in tech. some details have been modified for privacy reasons.": "plagát na školské podujatie Girl in IT, ktoré podporuje zapojenie dievčat do informačných technológií a povzbudzuje mladé ženy ku kariére v technológiách. niektoré údaje boli upravené z dôvodu ochrany súkromia."
    };

    const normalize = value => value.replace(/\s+/g, ' ').trim();
    const originalText = new WeakMap();
    let current = localStorage.getItem('portfolio-language') === 'sk' ? 'sk' : 'en';

    function translateNode(node, language) {
        const original = originalText.get(node) || node.nodeValue;
        originalText.set(node, original);
        const clean = normalize(original);
        const translationKey = Object.keys(translations).find(key => normalize(key).toLowerCase() === clean.toLowerCase());
        let next = language === 'sk' && translationKey ? translations[translationKey] : original;
        next = next.toLowerCase()
            .replace(/spše prešov/gi, 'SPŠE Prešov')
            .replace(/amavet/gi, 'AMAVET')
            .replace(/nts sr/gi, 'NTS SR')
            .replace(/dizajnérka a študentka it/gi, 'dizajnérka a študentka IT')
            .replace(/študentka it/gi, 'študentka IT')
            .replace(/\bit student\b/gi, 'IT student')
            .replace(/girl in it/gi, 'girl in IT')
            .replace(/dievča v it/gi, 'dievča v IT');
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + next + trailing;
    }

    function applyLanguage(language) {
        current = language;
        localStorage.setItem('portfolio-language', language);
        document.documentElement.lang = language;
        const page = location.pathname.split('/').pop() || 'index.html';
        const titles = {
            'index.html': ['emma · portfolio', 'emma · portfólio'],
            'work.html': ['work · emma', 'práce · emma'],
            'about.html': ['about · emma', 'o mne · emma'],
            'contact.html': ['contact · emma', 'kontakt · emma']
        };
        if (titles[page]) document.title = titles[page][language === 'sk' ? 1 : 0].toLowerCase();
        document.querySelectorAll('.logo').forEach(logo => logo.setAttribute('aria-label', language === 'sk' ? 'emma — domov' : 'emma — home'));
        const nav = document.querySelector('.navbar nav');
        if (nav) nav.setAttribute('aria-label', language === 'sk' ? 'hlavná navigácia' : 'main');
        const filterGroup = document.getElementById('filters');
        if (filterGroup) filterGroup.setAttribute('aria-label', language === 'sk' ? 'filtrovať práce podľa typu' : 'filter work by type');
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) translateNode(node, language);
        document.querySelectorAll('[data-language-toggle] button').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.language === language));
        });
        document.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { language } }));
    }

    document.addEventListener('DOMContentLoaded', function () {
        const nav = document.querySelector('.navbar nav');
        if (nav) {
            const toggle = document.createElement('div');
            toggle.className = 'language-toggle';
            toggle.dataset.languageToggle = '';
            toggle.setAttribute('aria-label', 'language');
            toggle.innerHTML = '<button type="button" data-language="en" aria-label="english">en</button><span>/</span><button type="button" data-language="sk" aria-label="slovenčina">sk</button>';
            nav.appendChild(toggle);
            toggle.addEventListener('click', event => {
                const button = event.target.closest('button[data-language]');
                if (button) applyLanguage(button.dataset.language);
            });
        }
        applyLanguage(current);
        new MutationObserver(records => {
            for (const record of records) for (const node of record.addedNodes) {
                if (node.nodeType === Node.TEXT_NODE) translateNode(node, current);
                else if (node.nodeType === Node.ELEMENT_NODE) {
                    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
                    let textNode;
                    while ((textNode = walker.nextNode())) translateNode(textNode, current);
                }
            }
        }).observe(document.body, { childList: true, subtree: true });
    });
})();
