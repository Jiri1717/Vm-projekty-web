# VM Projekty & Stavby - Product Requirements Document

## Původní požadavek
Vytvoření moderního webového prezentace pro stavební firmu VM Projekty & Stavby v Brně. Firma nabízí kompletní stavební služby - rekonstrukce, výstavba, zednické práce, exteriérové práce a demoliční práce.

## Uživatelské persony
- **Majitel nemovitosti**: Hledá spolehlivou stavební firmu pro rekonstrukci domu/bytu
- **Investor**: Potřebuje kompletní stavební služby pro nový projekt
- **Správce nemovitostí**: Hledá partnera pro údržbu a renovace

## Základní požadavky (splněno)
- ✅ Moderní tmavý design s výraznými akcenty (lime-green #d9fb06)
- ✅ One-page layout: Hero → Služby → Proč my → Kontakt
- ✅ Profesionální fotografie stavebních projektů
- ✅ Prezentační web s kontaktním formulářem
- ✅ Responsivní design (desktop, tablet, mobil)
- ✅ Pixel Pushers design guidelines dodrženy

## Implementováno (29. prosince 2024)

### Frontend (Mock verzí)
1. **Header komponenta**
   - Sticky navigace s smooth scroll
   - Logo VM Projekty & Stavby
   - Mobilní hamburger menu
   - Navigační odkazy: Domů, Služby, Proč my, Kontakt

2. **Hero sekce**
   - Full-screen background image (staveniště)
   - Výrazný headline s lime-green barvou
   - 2 CTA buttons (primární a sekundární)
   - Tmavý overlay pro čitelnost

3. **Služby sekce**
   - 4 kategorie služeb v 2x2 gridu
   - Karty s ikony (lucide-react)
   - Hover effects s lime-green akcenty
   - Kategorie: Rekonstrukce, Zednické práce, Exteriér, Demolice

4. **Proč my sekce**
   - 4 důvody v responzivním gridu
   - Ikony s popisky
   - Hover animace

5. **Kontaktní sekce**
   - Kontaktní informace (telefon, email, lokace)
   - Kontaktní formulář (mock - zatím frontend only)
   - Toast notifikace pro potvrzení odeslání
   - Call-to-action design

6. **Footer**
   - Firemní informace
   - Navigační odkazy
   - Copyright

### Design systém
- **Barvy**: Tmavé pozadí (#1a1c1b, #302f2c), lime-green akcent (#d9fb06)
- **Typography**: Inter font, bold nadpisy, vysoký kontrast
- **Buttons**: Pill/capsule style (border-radius: 10rem)
- **Komponenty**: Shadcn UI (Button, Card, Input, Textarea)

### Mock data
- `/app/frontend/src/data/mockData.js` - všechna statická data
- Kontaktní formulář - frontend simulace (console.log + toast)

## Prioritizovaný backlog

### P0 - Backend implementace (další fáze)
- [ ] Backend API pro kontaktní formulář
- [ ] Email notifikace při obdržení poptávky
- [ ] MongoDB schema pro ukládání poptávek
- [ ] Integrace formuláře s backendem

### P1 - Vylepšení (volitelné)
- [ ] Galerie realizovaných projektů
- [ ] Reference od zákazníků
- [ ] Blog/aktuality
- [ ] SEO optimalizace
- [ ] Google Analytics

### P2 - Pokročilé funkce (budoucnost)
- [ ] Online kalkulačka ceny
- [ ] Administrační rozhraní pro správu poptávek
- [ ] Multi-language support (čeština + angličtina)

## Technický stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI, Lucide React
- **Backend**: FastAPI, Python (připraveno pro implementaci)
- **Database**: MongoDB (připraveno)
- **Deployment**: Emergent Agent platform

## Kontaktní informace
- Email: vmprojektyastavby@gmail.com
- Telefon: 608 598 104
- Působnost: Brno a okolí

## Další kroky
1. ✅ Frontend s mock daty (hotovo)
2. Backend implementace kontaktního formuláře
3. Email notifikace
4. Testování end-to-end
