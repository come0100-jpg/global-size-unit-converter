/* ==========================================================================
   Global Size & Unit Converter — app.js
   Everything runs in the browser. No network requests are made by the
   converters; page views are counted with Google Analytics (gtag.js in
   index.html).

   Tools:
   - Shoe size: KR (mm), JP (cm), US (Men/Women/Kids), UK, EU + foot length
   - Clothing & ring: tops/outerwear KR 85–115, pants waist inch↔cm,
     ring size KR 1–30 ↔ US ↔ EU / circumference
   - Cooking & oven: US/metric/Korean cup, tbsp, tsp, fl oz, oz, lb ↔ g/ml
     with ingredient density + oven °C ↔ °F ↔ Gas Mark
   - Everyday units: length, weight, temperature, volume, screen size, pyeong
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* -------------------------------------------------------------- i18n   */

  var I18N = {
    en: {
      brand: 'Global Size & Unit Converter',
      brandTag: 'by Everyday Smart Living',
      skipLink: 'Skip to converters',
      heroEyebrow: 'Free · No sign-up · 100% in your browser',
      heroTitle: 'Global sizes &amp; units, <em>converted instantly.</em>',
      heroLede: 'Shoe sizes from KR mm to US, UK and EU — plus clothing and ring sizes, US/metric/Korean cooking cups, oven temperatures and everyday units. Type a number and the answer appears at once; nothing you enter is uploaded.',
      chip1: '100% in your browser',
      chip2: '4 converters · 14 tools',
      chip3: 'EN / 한국어',
      chip4: 'Works offline',
      tabShoe: 'Shoe Size',
      tabClothing: 'Clothing & Ring',
      tabCooking: 'Cooking & Oven',
      tabUnits: 'Everyday Units',
      themeLight: 'Light',
      themeDark: 'Dark',

      /* Shoe */
      shoeHeading: 'Shoe size converter',
      shoeSub: 'Convert between KR (mm), JP (cm), US (Men · Women · Kids), UK and EU — or type your foot length to highlight the recommended size.',
      lblGroup: 'Group',
      grpMen: 'Men',
      grpWomen: 'Women',
      grpKids: 'Kids',
      lblFromSystem: 'Size system',
      lblSizeValue: 'Size',
      footLabel: 'Foot length (optional)',
      footUnit: 'Unit',
      shoeHint: 'Charts are typical values — brands differ by up to half a size, so check the brand’s own chart before ordering. KR (mm) and JP (cm) are the same measurement: KR 265 = JP 26.5. For foot length, stand on paper, mark your longest toe and measure heel to toe.',
      tileKr: 'KR',
      tileUk: 'UK',
      tileEu: 'EU',
      tileJp: 'JP',
      shoeChartTitle: 'Size chart',
      thKr: 'KR (mm)',
      thJp: 'JP (cm)',
      thEu: 'EU',
      thUk: 'UK',
      shoeRowHint: 'Tap a row to use that size.',
      usMen: 'US Men',
      usWomen: 'US Women',
      usKids: 'US Kids',
      shoeClosest: 'Closest chart match: KR {kr} mm',
      footReco: 'Foot length {cm} cm ({inch} in) → Recommended: KR {kr} · US {us} · UK {uk} · EU {eu} · JP {jp}. Next size up: KR {next}.',
      footOutOfRange: ' This foot length is outside the chart range — showing the nearest size.',

      /* Clothing */
      clothingHeading: 'Clothing & ring sizes',
      clothingSub: 'Tops and outerwear (KR 85–115 ↔ US ↔ EU), pants waist (inch ↔ cm) and ring sizes (KR 1–30 ↔ US ↔ EU).',
      ctSubTops: 'Tops & Outerwear',
      ctSubWaist: 'Pants Waist',
      ctSubRing: 'Ring Size',
      topsHeading: 'Tops & outerwear sizes',
      topsSub: 'Korean nominal sizes (85–115) to US and EU — choose a gender and a size you already know.',
      lblGender: 'Gender',
      topsSystem: 'Known size in',
      sysLetter: 'US letter (XS–XXL)',
      sysKr: 'KR (chest cm)',
      sysEu: 'EU',
      topsValueLbl: 'Size',
      topsHint: 'Korean tops and outerwear are numbered by chest circumference: 95 = 95 cm. Korean women’s sizes are also often written 44 (=85), 55 (=90), 66 (=95), 77 (=100), 88 (=105) and 99 (=110). Jackets and outerwear add room on top of the same nominal size.',
      topsKrTile: 'KR size',
      topsUsTile: 'US',
      topsEuTile: 'EU',
      topsChestSub: 'Chest {n} cm',
      topsUsSub: 'US {n}',
      topsTableTitle: 'Tops & outerwear chart',
      thKrSize: 'KR size',
      thUs: 'US',
      thUsNumber: 'US number',
      thEu: 'EU',
      waistHeading: 'Pants waist — inch ↔ cm',
      waistSub: 'Convert a waist measurement between inches and centimetres and see the approximate letter size.',
      waistValueLbl: 'Waist',
      waistUnitLbl: 'Unit',
      waistUnitIn: 'inch (in)',
      unitCm: 'cm',
      waistNote: '1 inch = 2.54 cm · 1 cm = 0.3937 inch. Waist sizes are body measurements — check each brand’s chart.',
      tileInch: 'Inch',
      tileCenti: 'Centimeter',
      tileLetter: 'US letter (approx.)',
      waistOut: 'Outside the standard letter range',
      waistTableTitle: 'Waist size chart',
      thWaistIn: 'Waist (in)',
      thWaistCm: 'Waist (cm)',
      thLetter: 'Letter',
      ringHeading: 'Ring size converter (KR 1–30 ↔ US ↔ EU)',
      ringSub: 'Korean ring sizes (호수) to US, UK and EU — plus the inner diameter and circumference in millimetres.',
      ringSystemLbl: 'Known size in',
      ringSysKr: 'KR / JP ring size (1–30)',
      ringSysUs: 'US ring size',
      ringSysEu: 'EU (ISO, circumference mm)',
      ringSysCirc: 'Finger circumference (mm)',
      ringValueLbl: 'Ring size / measurement',
      ringHint: 'Korean sizes use the inner diameter: 1호 = 13.0 mm, and each size adds ⅓ mm (about 1 mm of circumference). Some Korean shops use a different table, so always compare the inner diameter (mm) with the seller’s chart. To measure a finger, wrap a thin strip of paper around it, mark the join and measure the length in mm.',
      tileRingKr: 'KR ring size',
      tileDiameter: 'Inner diameter',
      tileCirc: 'Circumference',
      tileUs: 'US',
      tileRingEu: 'EU / ISO',
      tileRingUk: 'UK (approx.)',
      ringTableTitle: 'Ring size chart (KR 1–30)',
      thRingKr: 'KR (호)',
      thInnerDia: 'Inner Ø (mm)',
      thCircum: 'Circumference (mm)',
      thUk: 'UK',

      /* Cooking */
      cookHeading: 'Cooking & oven converter',
      cookSub: 'US cups, metric cups, Korean cups, tablespoons, teaspoons, ounces and pounds — converted to grams and millilitres with the ingredient’s density, plus oven temperatures.',
      ckSubVolume: 'Cups, Spoons & Weight',
      ckSubOven: 'Oven Temperature',
      cookAmountLbl: 'Amount',
      cookUnitLbl: 'Unit',
      cookIngLbl: 'Ingredient',
      uUscup: 'US cup (240 ml)',
      uMetriccup: 'Metric cup (250 ml)',
      uKrcup: 'Korean cup (200 ml)',
      uTbsp: 'Tablespoon (15 ml)',
      uTsp: 'Teaspoon (5 ml)',
      uFloz: 'Fl oz (US, 29.57 ml)',
      uMl: 'Millilitre (ml)',
      uL: 'Litre (L)',
      uG: 'Gram (g)',
      uOz: 'Ounce (oz, 28.35 g)',
      uLb: 'Pound (lb, 453.6 g)',
      ingWater: 'Water (1.00 g/ml)',
      ingFlour: 'All-purpose flour (0.52 g/ml)',
      ingSugar: 'Granulated sugar (0.83 g/ml)',
      ingButter: 'Butter (0.95 g/ml)',
      ingMilk: 'Milk (1.02 g/ml)',
      ingRice: 'White rice, uncooked (0.77 g/ml)',
      cookDensityNote: 'Density {d} g/ml · 1 US cup (240 ml) = {cup} g',
      cookHint: 'US recipes use a 240 ml cup, most metric recipes a 250 ml cup, and Korean recipes often a 200 ml paper cup. A tablespoon here is 15 ml and a teaspoon 5 ml. Weight follows the selected ingredient’s density (1 ml of water = 1 g); fl oz is the US fluid ounce.',
      tMl: 'Millilitre',
      tG: 'Gram',
      tUsCup: 'US cup',
      tMetricCup: 'Metric cup',
      tKrCup: 'Korean cup',
      tTbsp: 'Tablespoon',
      tTsp: 'Teaspoon',
      tFloz: 'Fl oz (US)',
      tL: 'Litre',
      tOz: 'Ounce (wt)',
      tLb: 'Pound',
      ovenValueLbl: 'Temperature',
      ovenUnitLbl: 'Unit',
      ovenUnitC: '°C (Celsius)',
      ovenUnitF: '°F (Fahrenheit)',
      ovenUnitGas: 'Gas Mark (¼–10)',
      ovenHint: 'Gas Mark conversions follow the standard UK oven chart (rounded °C). Fan ovens usually run about 20 °C lower than the conventional temperature a recipe gives. For Gas Mark, type 0.25 for ¼, 0.5 for ½, or 1–10.',
      tileC: '°C (conventional)',
      tileF: '°F',
      tileGas: 'Gas Mark',
      tileFan: 'Fan °C (approx.)',
      ovenLvlVeryCool: 'very cool',
      ovenLvlCool: 'cool',
      ovenLvlModerate: 'moderate',
      ovenLvlHot: 'hot',
      ovenLvlVeryHot: 'very hot',
      ovenNote: '{c} °C · {f} °F · Gas {g} — {level}',
      ovenTableTitle: 'Gas mark chart',
      thGas: 'Gas Mark',
      thDegC: '°C',
      thDegF: '°F',
      thFan: 'Fan °C',

      /* Everyday units */
      unitsHeading: 'Everyday & shopping unit converter',
      unitsSub: 'Length, weight, temperature, volume, monitor size and Korean pyeong — converted as you type.',
      unSubLength: 'Length',
      unSubWeight: 'Weight',
      unSubTemp: 'Temperature',
      unSubVolume: 'Volume',
      unSubScreen: 'Screen Size',
      unSubPyeong: 'Pyeong ↔ ㎡',
      uValueLbl: 'Value',
      uFromUnitLbl: 'From unit',
      uLengthHeading: 'Length converter',
      uLengthSub: 'Inch, foot, yard, centimetre and metre.',
      uIn: 'in (inch)',
      uFt: 'ft (foot)',
      uYd: 'yd (yard)',
      uCm: 'cm',
      uM: 'm',
      tIn: 'Inch',
      tFt: 'Foot',
      tYd: 'Yard',
      tCm: 'Centimetre',
      tM: 'Metre',
      uWeightHeading: 'Weight converter',
      uWeightSub: 'Ounce, pound, gram and kilogram.',
      uOz: 'oz (ounce)',
      uLb: 'lb (pound)',
      uGm: 'g (gram)',
      uKg: 'kg (kilogram)',
      tOzW: 'Ounce',
      tLbW: 'Pound',
      tGm: 'Gram',
      tKg: 'Kilogram',
      uTempHeading: 'Temperature converter',
      uTempSub: 'Celsius, Fahrenheit and Kelvin.',
      tDegC: 'Celsius',
      tDegF: 'Fahrenheit',
      tKelvin: 'Kelvin',
      uVolumeHeading: 'US / UK volume converter',
      uVolumeSub: 'Fluid ounces and gallons in US liquid or UK imperial measure — plus millilitres and litres.',
      uVolSystemLbl: 'Measure',
      uVolUs: 'US liquid',
      uVolUk: 'UK imperial',
      uMlShort: 'ml',
      uLShort: 'L',
      volHint: 'US: 1 fl oz = 29.57 ml, 1 gallon = 3.785 L. UK imperial: 1 fl oz = 28.41 ml, 1 gallon = 4.546 L.',
      uFlozUs: 'fl oz (US)',
      uFlozUk: 'fl oz (UK)',
      uGalUs: 'gal (US)',
      uGalUk: 'gal (UK)',
      volFlozLabelUs: 'Fl oz (US)',
      volFlozLabelUk: 'Fl oz (UK)',
      volGalLabelUs: 'Gallon (US)',
      volGalLabelUk: 'Gallon (UK)',
      uScreenHeading: 'Screen / monitor size calculator',
      uScreenSub: 'A screen diagonal in inches → actual width and height in cm for the chosen aspect ratio.',
      uScreenDiagLbl: 'Diagonal (inch)',
      uScreenRatioLbl: 'Aspect ratio',
      uScreenHint: 'Width and height are the visible panel area, calculated from the diagonal and aspect ratio: width = diagonal × a ÷ √(a² + b²). Bezels are not included.',
      tWidthCm: 'Width',
      tHeightCm: 'Height',
      tWidthIn: 'Width',
      tHeightIn: 'Height',
      tDiagCm: 'Diagonal',
      uPyeongHeading: 'Pyeong ↔ square metre converter',
      uPyeongSub: 'Korean apartment and land sizes — 1 pyeong = 3.3058 m² (400/121 m²).',
      uPyeongPyeong: 'Pyeong (평)',
      uPyeongSqm: 'Square metre (㎡)',
      uPyeongHint: '1 pyeong (평) = 3.305785 m² ≈ 35.58 ft² · 1 m² = 0.3025 pyeong. A 34-pyeong apartment is about 112.4 m².',
      tPyeong: 'Pyeong (평)',
      tSqm: 'Square metre',

      /* Features, FAQ, gear, footer */
      featTitle: 'Built for overseas orders, foreign recipes and everyday conversions',
      featSub: 'Four converters in one page — no app, no sign-up, and nothing sent to a server.',
      feat1Title: 'Sizes from 6 systems',
      feat1Text: 'Shoe sizes in KR (mm), JP (cm), US (Men/Women/Kids), UK and EU, plus clothing 85–115 and ring sizes 1–30호. Enter a foot length to highlight the recommended row.',
      feat2Title: 'Recipes that fit your cup',
      feat2Text: 'US (240 ml), metric (250 ml) and Korean (200 ml) cups are all different. Pick your cup and ingredient to get millilitres and grams — then check the oven in °C, °F and Gas Mark.',
      feat3Title: 'Private and instant',
      feat3Text: 'Every calculation runs in your browser as you type. Nothing you enter is uploaded or stored; only page visits are counted with Google Analytics.',
      faqTitle: 'Quick answers',
      faq1Q: 'Are these size conversions exact?',
      faq1A: 'No single worldwide standard exists for shoe or clothing sizes, so these charts use typical values and landmarks: Korean shoe sizes follow foot length in mm (KR 265 = JP 26.5), and rings follow inner diameter (1호 = 13.0 mm). Brands can differ by half a size — check the brand’s own chart before ordering.',
      faq2Q: 'Why do US, metric and Korean cups give different grams?',
      faq2A: 'A US cup is 240 ml, a metric cup 250 ml and a Korean paper cup 200 ml. Volume also becomes weight differently for each ingredient: 1 US cup of water is 240 g, but the same cup of all-purpose flour is about 125 g, because flour is lighter per millilitre.',
      faq3Q: 'How do I measure my foot or ring size at home?',
      faq3A: 'For feet: stand on a sheet of paper with your heel against a wall, mark your longest toe and measure the distance in cm — type it into the foot-length box. For rings: wrap a thin strip of paper around the base of your finger, mark where it meets, measure the length in mm and enter it as the finger circumference.',
      faq4Q: 'Is anything I type sent to a server?',
      faq4A: 'No. All converters are plain JavaScript running in your browser; nothing you enter leaves your device. Only anonymous page-view counts are collected through Google Analytics (G-DNGVSZ3SN9).',
      gearTitle: 'Measuring gear worth having at home',
      gearSub: 'Practical, low-cost tools that make sizing and cooking conversions easy — a kitchen scale, a foot and body measurer, measuring cups and spoons, a ring gauge and an oven thermometer, shipped from AliExpress.',
      gear1Cat: 'Kitchen scale',
      gear1Name: 'Digital Kitchen Scale (0.1 g, stainless steel)',
      gear1Desc: 'A 3/5/10 kg LCD kitchen scale that weighs flour, sugar and butter to 0.1 g in grams or ounces — the exact numbers the cooking converter above gives you.',
      gear2Cat: 'Foot & shoe measure',
      gear2Name: 'Foot Measuring Device (US / EU shoe sizes)',
      gear2Desc: 'A foot ruler sizer for infants to adults that reads US / EU shoe sizes straight off your foot length — pair it with the shoe chart above.',
      gear3Cat: 'Measuring cups',
      gear3Name: '8-Piece Measuring Cups & Spoons Set',
      gear3Desc: 'Stackable nesting cups and spoons with a stainless handle and millilitre marks, so a Korean, US or metric recipe is easy to follow.',
      gear4Cat: 'Ring gauge',
      gear4Name: 'Adjustable Ring Sizer with Magnifier (US / UK / EU chart)',
      gear4Desc: 'A reusable finger gauge with magnifier and a US / UK / EU / HK size chart — order overseas rings at the right size the first time.',
      gear5Cat: 'Oven thermometer',
      gear5Name: 'Stainless Steel Oven Thermometer (0–400 °C, large dial)',
      gear5Desc: 'A large-dial oven thermometer that hangs or stands inside the oven — check what your oven really reaches in °C before baking.',
      gearCta: 'View on AliExpress ↗',
      disclosure: 'Disclosure: As an AliExpress Affiliate, we earn from qualifying purchases at no extra cost to you.',
      footerText1: 'Size & unit converters from the',
      footerShop: 'Digital downloads & templates',
      footerShopNote: 'Printable planners, 4K wallpapers and video loops made by the same studio.',
      browseStore: 'Browse the whole store',
      footerAlso: 'Also from Everyday Smart Living',
      footerNote: 'All conversions are calculated entirely in your browser — nothing you enter is uploaded or saved. Shop links open Gumroad and gear links open AliExpress; nothing you type is shared with them.',
      footerTagline: 'Convert once, shop anywhere.'
    },

    ko: {
      brand: '글로벌 사이즈·단위 변환기',
      brandTag: 'Everyday Smart Living 제공',
      skipLink: '변환기로 건너뛰기',
      heroEyebrow: '무료 · 가입 없음 · 브라우저에서 100% 처리',
      heroTitle: '해외 사이즈와 단위, <em>즉시 변환.</em>',
      heroLede: 'KR mm부터 US·UK·EU까지 신발 사이즈를 비롯해 의류·반지 사이즈, 미국·미터법·한국 컵 요리 계량, 오븐 온도, 생활 단위까지 한 번에 변환합니다. 숫자를 입력하면 바로 결과가 나오고, 입력한 값은 어디에도 전송되지 않습니다.',
      chip1: '브라우저에서 100% 처리',
      chip2: '변환기 4종 · 도구 14개',
      chip3: 'EN / 한국어',
      chip4: '오프라인에서도 동작',
      tabShoe: '신발 사이즈',
      tabClothing: '의류·반지',
      tabCooking: '요리 계량·오븐',
      tabUnits: '생활 단위',
      themeLight: '라이트',
      themeDark: '다크',

      shoeHeading: '신발 사이즈 변환기',
      shoeSub: 'KR(mm)·JP(cm)·US(남성·여성·아동)·UK·EU 사이즈를 서로 변환합니다. 발 길이를 입력하면 추천 사이즈 행이 강조 표시됩니다.',
      lblGroup: '구분',
      grpMen: '남성',
      grpWomen: '여성',
      grpKids: '아동',
      lblFromSystem: '사이즈 기준',
      lblSizeValue: '사이즈 값',
      footLabel: '발 길이 (선택)',
      footUnit: '단위',
      shoeHint: '표는 일반적인 기준값이며 브랜드에 따라 반 사이즈까지 차이가 납니다. 주문 전 브랜드 자체 사이즈표를 꼭 확인하세요. KR(mm)과 JP(cm)는 같은 길이입니다(KR 265 = JP 26.5). 발 길이는 종이 위에 서서 가장 긴 발가락 끝을 표시한 뒤 뒤꿈치까지의 길이를 재세요.',
      tileKr: '한국(KR)',
      tileUk: '영국(UK)',
      tileEu: '유럽(EU)',
      tileJp: '일본(JP)',
      shoeChartTitle: '사이즈 표',
      thKr: 'KR (mm)',
      thJp: 'JP (cm)',
      thEu: 'EU',
      thUk: 'UK',
      shoeRowHint: '행을 누르면 그 사이즈로 변환합니다.',
      usMen: 'US 남성',
      usWomen: 'US 여성',
      usKids: 'US 아동',
      shoeClosest: '표에서 가장 가까운 값: KR {kr} mm',
      footReco: '발 길이 {cm} cm({inch} in) → 추천: KR {kr} · US {us} · UK {uk} · EU {eu} · JP {jp}. 한 사이즈 위: KR {next}.',
      footOutOfRange: ' 이 발 길이는 표 범위를 벗어나 가장 가까운 사이즈로 표시했습니다.',

      clothingHeading: '의류·반지 사이즈',
      clothingSub: '상의·아우터(KR 85~115 ↔ US ↔ EU), 바지 허리(inch ↔ cm), 반지 호수(KR 1~30호 ↔ US ↔ EU)를 변환합니다.',
      ctSubTops: '상의·아우터',
      ctSubWaist: '바지 허리',
      ctSubRing: '반지 호수',
      topsHeading: '상의·아우터 사이즈',
      topsSub: '한국 호칭(85~115)을 US·EU 사이즈로 변환합니다. 성별과 이미 알고 있는 사이즈를 고르세요.',
      lblGender: '성별',
      topsSystem: '아는 사이즈 기준',
      sysLetter: 'US 레터 (XS~XXL)',
      sysKr: '한국 (가슴둘레 cm)',
      sysEu: '유럽(EU)',
      topsValueLbl: '사이즈',
      topsHint: '한국 상의·아우터 호칭은 가슴둘레(cm)입니다: 95 = 가슴둘레 95 cm. 여성복은 44(=85), 55(=90), 66(=95), 77(=100), 88(=105), 99(=110)으로 표기하기도 합니다. 재킷·아우터는 같은 호칭에 여유분이 더해집니다.',
      topsKrTile: '한국 사이즈',
      topsUsTile: '미국(US)',
      topsEuTile: '유럽(EU)',
      topsChestSub: '가슴둘레 {n} cm',
      topsUsSub: 'US {n}',
      topsTableTitle: '상의·아우터 사이즈표',
      thKrSize: '한국 호칭',
      thUs: 'US',
      thUsNumber: 'US 숫자',
      thEu: 'EU',
      waistHeading: '바지 허리 — inch ↔ cm',
      waistSub: '허리 둘레를 인치와 센티미터로 서로 변환하고 대략적인 레터 사이즈를 확인합니다.',
      waistValueLbl: '허리 둘레',
      waistUnitLbl: '단위',
      waistUnitIn: 'inch (인치)',
      unitCm: 'cm',
      waistNote: '1 inch = 2.54 cm · 1 cm = 0.3937 inch. 허리 사이즈는 신체 치수 기준이므로 브랜드별 표를 확인하세요.',
      tileInch: '인치',
      tileCenti: '센티미터',
      tileLetter: 'US 레터(참고)',
      waistOut: '일반적인 레터 사이즈 범위를 벗어납니다.',
      waistTableTitle: '허리 사이즈표',
      thWaistIn: '허리 (in)',
      thWaistCm: '허리 (cm)',
      thLetter: '레터',
      ringHeading: '반지 호수 변환 (KR 1~30호 ↔ US ↔ EU)',
      ringSub: '한국 반지 호수(호)를 US·UK·EU 사이즈로 변환하고 안지름과 둘레(mm)를 함께 보여줍니다.',
      ringSystemLbl: '아는 사이즈 기준',
      ringSysKr: '한국/일본 호수 (1~30호)',
      ringSysUs: 'US 반지 사이즈',
      ringSysEu: 'EU (ISO, 둘레 mm)',
      ringSysCirc: '손가락 둘레 (mm)',
      ringValueLbl: '호수 / 측정값',
      ringHint: '한국 호수는 안지름 기준입니다: 1호 = 13.0 mm, 한 호수마다 안지름 ⅓ mm(둘레 약 1 mm)씩 커집니다. 일부 국내 판매처는 다른 표를 쓰므로 판매처 사이즈표의 안지름(mm)과 꼭 비교하세요. 손가락 둘레는 얇은 종이를 손가락에 감아 겹치는 곳을 표시한 뒤 mm로 재면 됩니다.',
      tileRingKr: '한국 호수',
      tileDiameter: '안지름',
      tileCirc: '둘레',
      tileUs: 'US',
      tileRingEu: '유럽(EU/ISO)',
      tileRingUk: '영국(UK, 참고)',
      ringTableTitle: '반지 호수표 (1~30호)',
      thRingKr: 'KR (호)',
      thInnerDia: '안지름 (mm)',
      thCircum: '둘레 (mm)',
      thUk: 'UK',

      cookHeading: '요리 계량·오븐 변환기',
      cookSub: 'US 컵·미터법 컵·한국 컵·큰술·작은술·온스·파운드를 재료 밀도에 따라 그램과 밀리리터로 변환하고, 오븐 온도까지 바꿔 줍니다.',
      ckSubVolume: '컵·스푼·무게',
      ckSubOven: '오븐 온도',
      cookAmountLbl: '양',
      cookUnitLbl: '단위',
      cookIngLbl: '재료',
      uUscup: 'US 컵 (240 ml)',
      uMetriccup: '미터법 컵 (250 ml)',
      uKrcup: '한국 컵 (200 ml)',
      uTbsp: '큰술 (15 ml)',
      uTsp: '작은술 (5 ml)',
      uFloz: '온스(액량, US 29.57 ml)',
      uMl: '밀리리터 (ml)',
      uL: '리터 (L)',
      uG: '그램 (g)',
      uOz: '온스(무게, 28.35 g)',
      uLb: '파운드 (lb, 453.6 g)',
      ingWater: '물 (1.00 g/ml)',
      ingFlour: '중력분 밀가루 (0.52 g/ml)',
      ingSugar: '그래뉴당 설탕 (0.83 g/ml)',
      ingButter: '버터 (0.95 g/ml)',
      ingMilk: '우유 (1.02 g/ml)',
      ingRice: '쌀(생쌀) (0.77 g/ml)',
      cookDensityNote: '밀도 {d} g/ml · US 1컵(240 ml) = {cup} g',
      cookHint: '미국 요리는 240 ml 컵, 미터법은 250 ml 컵, 한국 요리는 200 ml 종이컵을 많이 씁니다. 여기서 큰술은 15 ml, 작은술은 5 ml입니다. 무게는 선택한 재료의 밀도로 계산합니다(물 1 ml = 1 g). 온스(fl oz)는 미국 액량 온스입니다.',
      tMl: '밀리리터',
      tG: '그램',
      tUsCup: 'US 컵',
      tMetricCup: '미터법 컵',
      tKrCup: '한국 컵',
      tTbsp: '큰술',
      tTsp: '작은술',
      tFloz: '액량 온스(US)',
      tL: '리터',
      tOz: '온스(무게)',
      tLb: '파운드',
      ovenValueLbl: '온도',
      ovenUnitLbl: '단위',
      ovenUnitC: '°C (섭씨)',
      ovenUnitF: '°F (화씨)',
      ovenUnitGas: '가스 마크 (¼~10)',
      ovenHint: '가스 마크 변환은 영국 표준 오븐 표(°C 반올림)를 따릅니다. 팬 오븐은 보통 레시피의 일반 오븐 온도보다 약 20 °C 낮게 설정합니다. 가스 마크는 ¼ = 0.25, ½ = 0.5, 그 밖에는 1~10을 입력하세요.',
      tileC: '°C (일반 오븐)',
      tileF: '°F',
      tileGas: '가스 마크',
      tileFan: '팬 오븐 °C (약)',
      ovenLvlVeryCool: '매우 약불',
      ovenLvlCool: '약불',
      ovenLvlModerate: '중불',
      ovenLvlHot: '강불',
      ovenLvlVeryHot: '매우 강불',
      ovenNote: '{c} °C · {f} °F · 가스 마크 {g} — {level}',
      ovenTableTitle: '가스 마크 표',
      thGas: '가스 마크',
      thDegC: '°C',
      thDegF: '°F',
      thFan: '팬 °C',

      unitsHeading: '생활·직구 단위 변환기',
      unitsSub: '길이·무게·온도·부피·모니터 크기·평수를 입력하는 즉시 변환합니다.',
      unSubLength: '길이',
      unSubWeight: '무게',
      unSubTemp: '온도',
      unSubVolume: '부피',
      unSubScreen: '화면 크기',
      unSubPyeong: '평 ↔ ㎡',
      uValueLbl: '값',
      uFromUnitLbl: '기준 단위',
      uLengthHeading: '길이 변환기',
      uLengthSub: '인치(inch)·피트(ft)·야드(yd)·센티미터(cm)·미터(m).',
      uIn: 'in (인치)',
      uFt: 'ft (피트)',
      uYd: 'yd (야드)',
      uCm: 'cm',
      uM: 'm',
      tIn: '인치',
      tFt: '피트',
      tYd: '야드',
      tCm: '센티미터',
      tM: '미터',
      uWeightHeading: '무게 변환기',
      uWeightSub: '온스(oz)·파운드(lb)·그램(g)·킬로그램(kg).',
      uOz: 'oz (온스)',
      uLb: 'lb (파운드)',
      uGm: 'g (그램)',
      uKg: 'kg (킬로그램)',
      tOzW: '온스',
      tLbW: '파운드',
      tGm: '그램',
      tKg: '킬로그램',
      uTempHeading: '온도 변환기',
      uTempSub: '섭씨(°C)·화씨(°F)·켈빈(K).',
      tDegC: '섭씨',
      tDegF: '화씨',
      tKelvin: '켈빈',
      uVolumeHeading: '부피 변환기 (US·UK)',
      uVolumeSub: '미국 액량 또는 영국 임페리얼 기준의 액량 온스·갤런과 밀리리터·리터.',
      uVolSystemLbl: '단위 체계',
      uVolUs: '미국 액량',
      uVolUk: '영국 임페리얼',
      uMlShort: 'ml',
      uLShort: 'L',
      volHint: '미국: 1 fl oz = 29.57 ml, 1갤런 = 3.785 L. 영국 임페리얼: 1 fl oz = 28.41 ml, 1갤런 = 4.546 L.',
      uFlozUs: 'fl oz (US)',
      uFlozUk: 'fl oz (UK)',
      uGalUs: 'gal (US)',
      uGalUk: 'gal (UK)',
      volFlozLabelUs: '액량 온스(US)',
      volFlozLabelUk: '액량 온스(UK)',
      volGalLabelUs: '갤런(US)',
      volGalLabelUk: '갤런(UK)',
      uScreenHeading: '화면·모니터 크기 계산기',
      uScreenSub: '화면 대각선(inch)을 선택한 비율에 맞춰 실제 가로·세로 크기(cm)로 계산합니다.',
      uScreenDiagLbl: '대각선 (inch)',
      uScreenRatioLbl: '화면 비율',
      uScreenHint: '가로·세로는 대각선과 화면 비율로 계산한 실제 패널 크기입니다: 가로 = 대각선 × a ÷ √(a² + b²). 베젤은 포함하지 않습니다.',
      tWidthCm: '가로',
      tHeightCm: '세로',
      tWidthIn: '가로',
      tHeightIn: '세로',
      tDiagCm: '대각선',
      uPyeongHeading: '평 ↔ 제곱미터 변환기',
      uPyeongSub: '아파트·토지 면적 단위 — 1평 = 3.3058 ㎡(400/121 ㎡).',
      uPyeongPyeong: '평',
      uPyeongSqm: '제곱미터 (㎡)',
      uPyeongHint: '1평 = 3.305785 ㎡ ≈ 35.58 ft² · 1㎡ = 0.3025평. 34평 아파트는 약 112.4 ㎡입니다.',
      tPyeong: '평',
      tSqm: '제곱미터 (㎡)',

      featTitle: '해외 직구, 외국 레시피, 생활 단위를 한 페이지에서',
      featSub: '변환기 4종을 한 페이지에 — 앱 설치도, 가입도 필요 없고 어떤 값도 서버로 보내지 않습니다.',
      feat1Title: '6개 국가 사이즈를 한 번에',
      feat1Text: 'KR(mm)·JP(cm)·US(남성/여성/아동)·UK·EU 신발 사이즈와 의류 85~115, 반지 1~30호까지. 발 길이를 넣으면 추천 사이즈 행이 강조됩니다.',
      feat2Title: '내 컵에 맞는 레시피',
      feat2Text: 'US(240 ml)·미터법(250 ml)·한국(200 ml) 컵은 모두 다릅니다. 컵과 재료를 고르면 밀리리터와 그램이 정확하게 나오고, 오븐 온도는 °C·°F·가스 마크로 함께 보여줍니다.',
      feat3Title: '입력한 값은 나만의 것',
      feat3Text: '모든 계산은 입력하는 즉시 브라우저 안에서 처리됩니다. 입력한 값은 업로드되거나 저장되지 않으며, 페이지 방문 수만 Google Analytics로 집계합니다.',
      faqTitle: '자주 묻는 질문',
      faq1Q: '사이즈 변환은 정확한가요?',
      faq1A: '신발·의류 사이즈는 전 세계 공통 표준이 하나로 정해져 있지 않아 일반적인 기준값으로 표를 만들었습니다. 한국 신발 사이즈는 발 길이(mm) 기준(KR 265 = JP 26.5), 반지는 안지름 기준(1호 = 13.0 mm)입니다. 브랜드에 따라 반 사이즈까지 다를 수 있으니 주문 전 브랜드 자체 사이즈표를 확인하세요.',
      faq2Q: 'US·미터법·한국 컵의 그램이 왜 다른가요?',
      faq2A: 'US 컵은 240 ml, 미터법 컵은 250 ml, 한국 종이컵은 200 ml입니다. 같은 부피라도 재료마다 무게가 달라서 물 1 US 컵은 240 g이지만, 중력분 밀가루 1 US 컵은 약 125 g입니다. 밀가루가 밀리리터당 더 가볍기 때문입니다.',
      faq3Q: '발 사이즈나 반지 호수는 집에서 어떻게 재나요?',
      faq3A: '발은 종이 위에 서서 뒤꿈치를 벽에 붙이고 가장 긴 발가락 끝을 표시한 뒤 길이(cm)를 재어 발 길이 칸에 넣으면 됩니다. 반지는 얇은 종이를 손가락 밑동에 감아 겹치는 곳을 표시하고 길이(mm)를 재어 손가락 둘레로 입력하세요.',
      faq4Q: '입력한 값이 서버로 전송되나요?',
      faq4A: '아니요. 모든 변환기는 브라우저에서 실행되는 순수 자바스크립트이며 입력한 값은 기기를 떠나지 않습니다. 익명 페이지 방문 수만 Google Analytics(G-DNGVSZ3SN9)로 집계합니다.',
      gearTitle: '집에 두면 유용한 계량 도구',
      gearSub: '사이즈와 요리 단위를 확인하기 좋은 가성비 실용 도구 — 디지털 주방 저울, 발·신체 줄자, 계량컵·스푼 세트, 반지 호수 게이지, 오븐 온도계를 알리익스프레스에서 만나보세요.',
      gear1Cat: '주방 저울',
      gear1Name: '디지털 주방 저울 (0.1 g, 스테인리스)',
      gear1Desc: '3/5/10 kg LCD 주방 저울로 밀가루·설탕·버터를 0.1 g 단위로 그램·온스까지 계량합니다. 위 요리 변환기에서 나온 숫자를 그대로 넣으면 됩니다.',
      gear2Cat: '발·신발 측정',
      gear2Name: '발 사이즈 측정기 (US·EU 신발 사이즈)',
      gear2Desc: '유아부터 성인까지 발 길이로 US·EU 신발 사이즈를 바로 읽는 발 측정기입니다. 위 신발 사이즈표와 함께 쓰면 편리합니다.',
      gear3Cat: '계량컵·스푼',
      gear3Name: '계량컵·계량스푼 8종 세트',
      gear3Desc: '밀리리터 눈금과 스테인리스 손잡이가 들어간 8종 계량컵·스푼 세트. 한국·US·미터법 레시피를 모두 따르기 쉽습니다.',
      gear4Cat: '반지 게이지',
      gear4Name: '조절식 반지 호수 측정기 (돋보기·US/UK/EU 표기)',
      gear4Desc: '돋보기와 US·UK·EU·홍콩 사이즈표가 들어간 조절식 반지 호수 측정기입니다. 해외 반지를 처음부터 맞는 호수로 주문하세요.',
      gear5Cat: '오븐 온도계',
      gear5Name: '스테인리스 오븐 온도계 (0~400 °C, 대형 다이얼)',
      gear5Desc: '오븐 안에 걸거나 세워 두는 대형 다이얼 오븐 온도계. 베이킹 전에 실제 오븐 온도를 °C로 확인하세요.',
      gearCta: '알리익스프레스에서 보기 ↗',
      disclosure: '제휴 고지: 저희는 알리익스프레스 어필리에이트로서, 구매가 이루어지면 추가 비용 없이 일정 수수료를 받습니다.',
      footerText1: '사이즈·단위 변환기 ·',
      footerShop: '디지털 상품·템플릿',
      footerShopNote: '같은 스튜디오에서 만든 인쇄용 플래너, 4K 배경화면, 영상 루프 팩.',
      browseStore: '스토어 전체 보기',
      footerAlso: 'Everyday Smart Living의 다른 사이트',
      footerNote: '모든 변환은 브라우저에서만 계산하며 입력한 값은 업로드되거나 저장되지 않습니다. 상점 링크는 Gumroad, 장비 링크는 알리익스프레스로 연결되며 입력한 값은 어디에도 공유되지 않습니다.',
      footerTagline: '한 번 변환하고, 어디서든 주문하세요.'
    }
  };

  /* ------------------------------------------------------------ data     */

  /* Shoe charts: [KR mm, US, UK, EU] (men/women) or [KR mm, US label, US sort, UK, EU] (kids) */
  var SHOE_RAW = {
    men: [
      [220, 4, 3, 36], [225, 4.5, 3.5, 36.5], [230, 5, 4, 37.5], [235, 5.5, 4.5, 38],
      [240, 6, 5, 38.5], [245, 6.5, 5.5, 39], [250, 7, 6, 40], [255, 7.5, 6.5, 40.5],
      [260, 8, 7, 41], [265, 8.5, 7.5, 42], [270, 9, 8, 42.5], [275, 9.5, 8.5, 43],
      [280, 10, 9, 44], [285, 10.5, 9.5, 44.5], [290, 11, 10, 45], [295, 11.5, 10.5, 45.5],
      [300, 12, 11, 46], [305, 12.5, 11.5, 47], [310, 13, 12, 47.5], [315, 13.5, 12.5, 48],
      [320, 14, 13, 48.5]
    ],
    women: [
      [215, 4.5, 2.5, 35], [220, 5, 3, 35.5], [225, 5.5, 3.5, 36], [230, 6, 4, 36.5],
      [235, 6.5, 4.5, 37.5], [240, 7, 5, 38], [245, 7.5, 5.5, 38.5], [250, 8, 6, 39],
      [255, 8.5, 6.5, 40], [260, 9, 7, 40.5], [265, 9.5, 7.5, 41], [270, 10, 8, 42],
      [275, 10.5, 8.5, 42.5], [280, 11, 9, 43], [285, 11.5, 9.5, 44], [290, 12, 10, 44.5],
      [295, 12.5, 10.5, 45], [300, 13, 11, 45.5]
    ],
    kids: [
      [100, '4C', 4, 3.5, 17.5], [105, '4.5C', 4.5, 4, 18], [110, '5C', 5, 4.5, 19],
      [115, '5.5C', 5.5, 5, 19.5], [120, '6C', 6, 5.5, 20.5], [125, '6.5C', 6.5, 6, 21],
      [130, '7C', 7, 6.5, 22], [135, '7.5C', 7.5, 7, 22.5], [140, '8C', 8, 7.5, 23.5],
      [145, '8.5C', 8.5, 8, 24], [150, '9C', 9, 8.5, 25], [155, '9.5C', 9.5, 9, 25.5],
      [160, '10C', 10, 9.5, 26.5], [165, '10.5C', 10.5, 10, 27], [170, '11C', 11, 10.5, 28],
      [175, '11.5C', 11.5, 11, 28.5], [180, '12C', 12, 11.5, 29.5], [185, '12.5C', 12.5, 12, 30],
      [190, '13C', 13, 12.5, 31], [195, '13.5C', 13.5, 13, 31.5], [200, '1Y', 14, 13.5, 32.5],
      [205, '1.5Y', 14.5, 1, 33], [210, '2Y', 15, 1.5, 34], [215, '2.5Y', 15.5, 2, 34.5],
      [220, '3Y', 16, 2.5, 35.5], [225, '3.5Y', 16.5, 3, 36], [230, '4Y', 17, 3.5, 37],
      [235, '4.5Y', 17.5, 4, 37.5], [240, '5.5Y', 18, 5, 38.5], [245, '6.5Y', 19, 5.5, 39],
      [250, '7Y', 20, 6, 40]
    ]
  };

  var SHOE = { men: shoeRows('men'), women: shoeRows('women'), kids: shoeRows('kids') };

  function shoeRows(group) {
    var raw = SHOE_RAW[group], out = [], i;
    for (i = 0; i < raw.length; i++) {
      if (group === 'kids') {
        out.push({ kr: raw[i][0], us: raw[i][1], usNum: raw[i][2], uk: raw[i][3], eu: raw[i][4], jp: raw[i][0] / 10 });
      } else {
        out.push({ kr: raw[i][0], us: raw[i][1], usNum: raw[i][1], uk: raw[i][2], eu: raw[i][3], jp: raw[i][0] / 10 });
      }
    }
    return out;
  }

  var TOPS = {
    women: [
      { kr: 85, us: 'XS', usNum: '0–2', eu: '34–36' },
      { kr: 90, us: 'S', usNum: '4–6', eu: '38' },
      { kr: 95, us: 'M', usNum: '8–10', eu: '40' },
      { kr: 100, us: 'L', usNum: '12–14', eu: '42' },
      { kr: 105, us: 'XL', usNum: '16', eu: '44' },
      { kr: 110, us: 'XXL', usNum: '18', eu: '46' },
      { kr: 115, us: '3XL', usNum: '20', eu: '48' }
    ],
    men: [
      { kr: 90, us: 'XS', usNum: '34', eu: '44' },
      { kr: 95, us: 'S', usNum: '36', eu: '46' },
      { kr: 100, us: 'M', usNum: '38–40', eu: '48' },
      { kr: 105, us: 'L', usNum: '42', eu: '50' },
      { kr: 110, us: 'XL', usNum: '44', eu: '52' },
      { kr: 115, us: 'XXL', usNum: '46', eu: '54' }
    ]
  };

  var WAIST = {
    men: [
      { min: 28, max: 29.999, inD: '28–29', cmD: '71–74', letter: 'S' },
      { min: 30, max: 31.999, inD: '30–31', cmD: '76–79', letter: 'M' },
      { min: 32, max: 33.999, inD: '32–33', cmD: '81–84', letter: 'L' },
      { min: 34, max: 35.999, inD: '34–35', cmD: '86–89', letter: 'XL' },
      { min: 36, max: 38.999, inD: '36–38', cmD: '91–97', letter: 'XXL' }
    ],
    women: [
      { min: 24, max: 25.999, inD: '24–25', cmD: '61–64', letter: 'XS' },
      { min: 26, max: 27.999, inD: '26–27', cmD: '66–69', letter: 'S' },
      { min: 28, max: 29.999, inD: '28–29', cmD: '71–74', letter: 'M' },
      { min: 30, max: 31.999, inD: '30–31', cmD: '76–79', letter: 'L' },
      { min: 32, max: 33.999, inD: '32–33', cmD: '81–84', letter: 'XL' },
      { min: 34, max: 36.999, inD: '34–36', cmD: '86–91', letter: 'XXL' }
    ]
  };

  var RING_UK = ['C½', 'D½', 'E½', 'F', 'G', 'H', 'H½', 'I½', 'J½', 'K', 'L', 'M', 'M½', 'N½', 'O½',
    'P', 'Q', 'R', 'S', 'S½', 'T½', 'U½', 'V', 'W', 'X', 'X½', 'Y½', 'Z½', 'Z+1', 'Z+2'];
  var RING = (function () {
    var arr = [], n, d, c, usRaw;
    for (n = 1; n <= 30; n++) {
      d = 13 + (n - 1) / 3;
      c = Math.PI * d;
      usRaw = (c - 36.537) / 2.5535;
      arr.push({ n: n, dia: d, circ: c, usRaw: usRaw, us: Math.round(usRaw * 4) / 4, eu: Math.round(c), uk: RING_UK[n - 1] });
    }
    return arr;
  })();

  var INGREDIENTS = { water: 1.00, flour: 0.52, sugar: 0.83, butter: 0.95, milk: 1.02, rice: 0.77 };
  var COOK_UNITS = {
    uscup: { ml: 240 }, metriccup: { ml: 250 }, krcup: { ml: 200 }, tbsp: { ml: 15 }, tsp: { ml: 5 },
    floz: { ml: 29.5735 }, ml: { ml: 1 }, l: { ml: 1000 },
    g: { g: 1 }, oz: { g: 28.3495 }, lb: { g: 453.592 }
  };
  var GAS = [
    { gm: '¼', num: 0.25, c: 110, f: 225 }, { gm: '½', num: 0.5, c: 130, f: 250 },
    { gm: '1', num: 1, c: 140, f: 275 }, { gm: '2', num: 2, c: 150, f: 300 },
    { gm: '3', num: 3, c: 170, f: 325 }, { gm: '4', num: 4, c: 180, f: 350 },
    { gm: '5', num: 5, c: 190, f: 375 }, { gm: '6', num: 6, c: 200, f: 400 },
    { gm: '7', num: 7, c: 220, f: 425 }, { gm: '8', num: 8, c: 230, f: 450 },
    { gm: '9', num: 9, c: 240, f: 475 }, { gm: '10', num: 10, c: 260, f: 500 }
  ];

  var LEN_F = { 'in': 0.0254, ft: 0.3048, yd: 0.9144, cm: 0.01, m: 1 };
  var WT_F = { oz: 0.028349523125, lb: 0.45359237, g: 0.001, kg: 1 };
  var VOL_F = { us: { floz: 29.5735295625, gal: 3785.411784 }, uk: { floz: 28.4130625, gal: 4546.09 } };
  var PYEONG_M2 = 400 / 121;

  /* ----------------------------------------------------------- helpers   */

  var state = { lang: 'en', tab: 'shoe' };

  function t(key) {
    var v = I18N[state.lang][key];
    return v === undefined ? I18N.en[key] : v;
  }

  function tf(key, vars) {
    var s = t(key);
    if (!vars) return s;
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] === undefined ? m : vars[k];
    });
  }

  function trimZ(s) {
    return s.indexOf('.') >= 0 ? s.replace(/0+$/, '').replace(/\.$/, '') : s;
  }

  function fmt(v) {
    if (v === null || v === undefined || !isFinite(v)) return '—';
    var a = Math.abs(v);
    if (a === 0) return '0';
    if (a >= 100000) return String(Math.round(v));
    if (a >= 1000) return String(Math.round(v));
    if (a >= 100) return trimZ(v.toFixed(1));
    if (a >= 10) return trimZ(v.toFixed(2));
    if (a >= 1) return trimZ(v.toFixed(3));
    if (a >= 0.001) return trimZ(v.toFixed(4));
    return v.toPrecision(3);
  }

  function fmtShort(v) {
    return trimZ((Math.round(v * 100) / 100).toFixed(2));
  }

  function fmt1(v) {
    return (Math.round(v * 10) / 10).toFixed(1);
  }

  function fmt2(v) {
    return trimZ(v.toFixed(2));
  }

  function numVal(id) {
    var el = $(id);
    if (!el) return NaN;
    var raw = el.value;
    if (raw === '' || raw === null) return NaN;
    var v = parseFloat(raw);
    return isFinite(v) ? v : NaN;
  }

  function nearest(rows, keyFn, target) {
    var best = null, bestDiff = Infinity, i, d;
    for (i = 0; i < rows.length; i++) {
      d = Math.abs(keyFn(rows[i]) - target);
      if (d < bestDiff - 1e-9) { best = rows[i]; bestDiff = d; }
    }
    return { row: best, diff: bestDiff };
  }

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  var htmlCache = {};
  function setHtml(id, html) {
    if (htmlCache[id] === html) return;
    htmlCache[id] = html;
    var el = $(id);
    if (el) el.innerHTML = html;
  }

  var shoeListKey = '';

  function usFrac(v) {
    var whole = Math.floor(v + 1e-9);
    var frac = Math.round((v - whole) * 4);
    var glyph = ['', '¼', '½', '¾'][frac];
    if (frac === 0) return String(whole);
    return (whole > 0 ? String(whole) : '') + glyph;
  }

  /* -------------------------------------------------------------- shoe   */

  function shoeUsText(group, row) {
    return group === 'kids' ? row.us : fmtShort(row.us);
  }

  function shoeMatch(group, system, raw, val) {
    var rows = SHOE[group], res, s, ex, i;
    if (raw === '' || !isFinite(val)) return null;
    if (system === 'kr' || system === 'jp') {
      res = nearest(rows, function (r) { return r.kr; }, system === 'jp' ? val * 10 : val);
      return { row: res.row, exact: res.diff < 0.001 };
    }
    if (system === 'us') {
      if (group === 'kids') {
        s = String(raw).trim().toUpperCase();
        ex = null;
        for (i = 0; i < rows.length; i++) {
          if (String(rows[i].us).toUpperCase() === s) { ex = rows[i]; break; }
        }
        if (ex) return { row: ex, exact: true };
        res = nearest(rows, function (r) { return r.usNum; }, val);
        return { row: res.row, exact: res.diff < 0.001 };
      }
      res = nearest(rows, function (r) { return r.us; }, val);
      return { row: res.row, exact: res.diff < 0.001 };
    }
    if (system === 'uk') {
      res = nearest(rows, function (r) { return r.uk; }, val);
      return { row: res.row, exact: res.diff < 0.001 };
    }
    res = nearest(rows, function (r) { return r.eu; }, val);
    return { row: res.row, exact: res.diff < 0.001 };
  }

  function renderShoe() {
    var group = $('shoe-group').value;
    var system = $('shoe-system').value;
    var raw = $('shoe-value').value;
    var val = parseFloat(raw);
    var rows = SHOE[group];
    var m = shoeMatch(group, system, raw, val);
    var match = m ? m.row : null;

    if (match) {
      setText('shoe-out-kr', String(match.kr));
      setText('shoe-out-us', shoeUsText(group, match));
      setText('shoe-out-uk', fmtShort(match.uk));
      setText('shoe-out-eu', fmtShort(match.eu));
      setText('shoe-out-jp', fmtShort(match.jp));
      setText('shoe-note', m.exact ? '' : tf('shoeClosest', { kr: match.kr }));
    } else {
      setText('shoe-out-kr', '—');
      setText('shoe-out-us', '—');
      setText('shoe-out-uk', '—');
      setText('shoe-out-eu', '—');
      setText('shoe-out-jp', '—');
      setText('shoe-note', '');
    }

    var usKey = group === 'men' ? 'usMen' : (group === 'women' ? 'usWomen' : 'usKids');
    var grpKey = group === 'men' ? 'grpMen' : (group === 'women' ? 'grpWomen' : 'grpKids');
    setText('shoe-out-us-label', t(usKey));
    setText('shoe-th-us', t(usKey));
    setText('shoe-chart-title', t(grpKey));

    /* Input hint + kids US label suggestions */
    var ph = system === 'kr' ? '265' : (system === 'jp' ? '26.5' : (system === 'us' ? '8.5' : (system === 'uk' ? '7.5' : '42')));
    if (group === 'kids' && system === 'us') ph = '4C, 1Y';
    var valEl = $('shoe-value');
    if (valEl && valEl.placeholder !== ph) valEl.placeholder = ph;
    var listKey = group + ':' + system;
    if (listKey !== shoeListKey) {
      shoeListKey = listKey;
      if (valEl) {
        if (group === 'kids' && system === 'us') {
          var dl = '', di;
          for (di = 0; di < rows.length; di++) dl += '<option value="' + rows[di].us + '"></option>';
          $('shoe-us-list').innerHTML = dl;
          valEl.setAttribute('list', 'shoe-us-list');
        } else {
          valEl.removeAttribute('list');
        }
      }
    }

    /* Foot length recommendation */
    var recoRow = null, nextRow = null, outOfRange = false;
    var footRaw = $('foot-value').value;
    var footVal = parseFloat(footRaw);
    if (footRaw !== '' && isFinite(footVal) && footVal > 0) {
      var footCm = $('foot-unit').value === 'in' ? footVal * 2.54 : footVal;
      var target = Math.round(footCm * 10 / 5) * 5;
      var minKr = rows[0].kr, maxKr = rows[rows.length - 1].kr;
      if (target < minKr) { target = minKr; outOfRange = true; }
      if (target > maxKr) { target = maxKr; outOfRange = true; }
      var idx = 0, k;
      for (k = 0; k < rows.length; k++) {
        if (rows[k].kr === target) { idx = k; break; }
        if (Math.abs(rows[k].kr - target) < Math.abs(rows[idx].kr - target)) idx = k;
      }
      recoRow = rows[idx];
      nextRow = idx + 1 < rows.length ? rows[idx + 1] : null;
      var txt = tf('footReco', {
        cm: fmt1(footCm), inch: fmt1(footCm / 2.54),
        kr: recoRow.kr, us: shoeUsText(group, recoRow), uk: fmtShort(recoRow.uk),
        eu: fmtShort(recoRow.eu), jp: fmtShort(recoRow.jp),
        next: nextRow ? String(nextRow.kr) : '—'
      });
      if (outOfRange) txt += t('footOutOfRange');
      setText('foot-reco', txt);
    } else {
      setText('foot-reco', '');
    }

    /* Chart table */
    var html = '', i, r, cls;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      cls = [];
      if (r === match) cls.push('is-match');
      if (r === recoRow) cls.push('is-reco');
      else if (r === nextRow) cls.push('is-next');
      html += '<tr data-kr="' + r.kr + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' +
        '<td>' + r.kr + '</td><td>' + fmtShort(r.jp) + '</td><td>' + fmtShort(r.eu) + '</td><td>' +
        fmtShort(r.uk) + '</td><td>' + shoeUsText(group, r) + '</td></tr>';
    }
    setHtml('shoe-tbody', html);
  }

  /* ------------------------------------------------------------ clothing */

  function fillTopsValues() {
    var gender = $('tops-gender').value;
    var system = $('tops-system').value;
    var rows = TOPS[gender];
    var sel = $('tops-value');
    var keepIdx = sel.options.length && sel.value !== '' ? parseInt(sel.value, 10) : -1;
    sel.innerHTML = '';
    var i, o;
    for (i = 0; i < rows.length; i++) {
      o = document.createElement('option');
      o.value = String(i);
      o.textContent = system === 'letter' ? rows[i].us : (system === 'kr' ? String(rows[i].kr) : rows[i].eu);
      sel.appendChild(o);
    }
    if (keepIdx >= 0 && keepIdx < rows.length) sel.value = String(keepIdx);
    else sel.value = '2';
  }

  function renderTops() {
    var gender = $('tops-gender').value;
    var rows = TOPS[gender];
    var idx = parseInt($('tops-value').value, 10);
    if (isNaN(idx) || idx < 0 || idx >= rows.length) idx = 0;
    var r = rows[idx];
    setText('tops-out-kr', String(r.kr));
    setText('tops-out-kr-sub', tf('topsChestSub', { n: r.kr }));
    setText('tops-out-us', r.us);
    setText('tops-out-us-sub', tf('topsUsSub', { n: r.usNum }));
    setText('tops-out-eu', r.eu);
    var html = '', i, x;
    for (i = 0; i < rows.length; i++) {
      x = rows[i];
      html += '<tr data-idx="' + i + '"' + (i === idx ? ' class="is-match"' : '') + '><td>' + x.kr +
        '</td><td>' + x.us + '</td><td>' + x.usNum + '</td><td>' + x.eu + '</td></tr>';
    }
    setHtml('tops-tbody', html);
  }

  function renderWaist() {
    var gender = $('waist-gender').value;
    var unit = $('waist-unit').value;
    var raw = $('waist-value').value;
    var val = parseFloat(raw);
    var rows = WAIST[gender];
    var valid = raw !== '' && isFinite(val) && val >= 0;
    var inVal = NaN, cmVal = NaN, matchIdx = -1, i;
    if (valid) {
      inVal = unit === 'cm' ? val / 2.54 : val;
      cmVal = unit === 'cm' ? val : val * 2.54;
      for (i = 0; i < rows.length; i++) {
        if (inVal >= rows[i].min && inVal <= rows[i].max) { matchIdx = i; break; }
      }
      setText('waist-out-in', fmt1(inVal));
      setText('waist-out-cm', fmt1(cmVal));
      setText('waist-out-letter', matchIdx >= 0 ? rows[matchIdx].letter : '—');
      setText('waist-note', matchIdx >= 0 ? '' : t('waistOut'));
    } else {
      setText('waist-out-in', '—');
      setText('waist-out-cm', '—');
      setText('waist-out-letter', '—');
      setText('waist-note', '');
    }
    var html = '';
    for (i = 0; i < rows.length; i++) {
      html += '<tr data-idx="' + i + '"' + (i === matchIdx ? ' class="is-match"' : '') + '><td>' +
        rows[i].inD + '</td><td>' + rows[i].cmD + '</td><td>' + rows[i].letter + '</td></tr>';
    }
    setHtml('waist-tbody', html);
  }

  function ringMatch(system, val) {
    if (!isFinite(val) || val <= 0) return null;
    var res;
    if (system === 'kr') { res = nearest(RING, function (x) { return x.n; }, val); return { row: res.row, exact: res.diff < 0.001 }; }
    if (system === 'us') { res = nearest(RING, function (x) { return x.usRaw; }, val); return { row: res.row, exact: res.diff < 0.001 }; }
    if (system === 'eu') { res = nearest(RING, function (x) { return x.eu; }, val); return { row: res.row, exact: res.diff < 0.001 }; }
    res = nearest(RING, function (x) { return x.circ; }, val);
    return { row: res.row, exact: res.diff < 0.5 };
  }

  function renderRing() {
    var system = $('ring-system').value;
    var raw = $('ring-value').value;
    var val = parseFloat(raw);
    var valid = raw !== '' && isFinite(val) && val > 0;
    var m = valid ? ringMatch(system, val) : null;
    var match = m ? m.row : null;

    if (match) {
      setText('ring-out-kr', String(match.n));
      setText('ring-out-dia', fmt1(match.dia));
      setText('ring-out-circ', fmt1(match.circ));
      setText('ring-out-us', usFrac(match.us));
      setText('ring-out-eu', String(match.eu));
      setText('ring-out-uk', match.uk);
    } else {
      setText('ring-out-kr', '—');
      setText('ring-out-dia', '—');
      setText('ring-out-circ', '—');
      setText('ring-out-us', '—');
      setText('ring-out-eu', '—');
      setText('ring-out-uk', '—');
    }

    var html = '', i, x;
    for (i = 0; i < RING.length; i++) {
      x = RING[i];
      html += '<tr data-n="' + x.n + '"' + (x === match ? ' class="is-match"' : '') + '><td>' + x.n +
        '</td><td>' + fmt1(x.dia) + '</td><td>' + fmt1(x.circ) + '</td><td>' + usFrac(x.us) +
        '</td><td>' + x.uk + '</td><td>' + x.eu + '</td></tr>';
    }
    setHtml('ring-tbody', html);
  }

  /* ------------------------------------------------------------- cooking */

  function renderCook() {
    var ing = $('cook-ingredient').value;
    var dens = INGREDIENTS[ing];
    setText('cook-density', tf('cookDensityNote', { d: dens.toFixed(2), cup: fmt(240 * dens) }));

    var raw = $('cook-amount').value;
    var val = parseFloat(raw);
    var ids = ['ml', 'g', 'uscup', 'metriccup', 'krcup', 'tbsp', 'tsp', 'floz', 'l', 'oz', 'lb'];
    if (raw === '' || !isFinite(val) || val < 0) {
      for (var j = 0; j < ids.length; j++) setText('cook-out-' + ids[j], '—');
      return;
    }
    var unit = COOK_UNITS[$('cook-unit').value];
    var ml, g;
    if (unit.ml) { ml = val * unit.ml; g = ml * dens; }
    else { g = val * unit.g; ml = g / dens; }

    setText('cook-out-ml', fmt(ml));
    setText('cook-out-g', fmt(g));
    setText('cook-out-uscup', fmt(ml / 240));
    setText('cook-out-metriccup', fmt(ml / 250));
    setText('cook-out-krcup', fmt(ml / 200));
    setText('cook-out-tbsp', fmt(ml / 15));
    setText('cook-out-tsp', fmt(ml / 5));
    setText('cook-out-floz', fmt(ml / 29.5735));
    setText('cook-out-l', fmt(ml / 1000));
    setText('cook-out-oz', fmt(g / 28.3495));
    setText('cook-out-lb', fmt(g / 453.592));
  }

  function ovenLevelKey(c) {
    if (c < 120) return 'ovenLvlVeryCool';
    if (c < 160) return 'ovenLvlCool';
    if (c < 200) return 'ovenLvlModerate';
    if (c < 240) return 'ovenLvlHot';
    return 'ovenLvlVeryHot';
  }

  function renderOven() {
    var raw = $('oven-value').value;
    var val = parseFloat(raw);
    var unit = $('oven-unit').value;
    var valid = raw !== '' && isFinite(val) && val >= 0;
    var gRow = null, c = NaN, f = NaN, exactGas = false;

    if (valid) {
      var res;
      if (unit === 'c') {
        c = val; f = c * 9 / 5 + 32;
        res = nearest(GAS, function (x) { return x.c; }, c);
        gRow = res.row; exactGas = res.diff <= 3;
      } else if (unit === 'f') {
        f = val; c = (f - 32) * 5 / 9;
        res = nearest(GAS, function (x) { return x.f; }, f);
        gRow = res.row; exactGas = res.diff <= 6;
      } else {
        res = nearest(GAS, function (x) { return x.num; }, val);
        gRow = res.row; exactGas = res.diff < 0.001;
        c = gRow.c; f = gRow.f;
      }
    }

    if (valid && gRow) {
      var cDisp = Math.round(c), fDisp = Math.round(f);
      var fanDisp = Math.round((c - 20) / 10) * 10;
      setText('oven-out-c', String(cDisp));
      setText('oven-out-f', String(fDisp));
      setText('oven-out-gas', exactGas ? gRow.gm : '≈ ' + gRow.gm);
      setText('oven-out-fan', String(fanDisp));
      var levelKey = ovenLevelKey(c);
      setText('oven-note', tf('ovenNote', { c: cDisp, f: fDisp, g: gRow.gm, level: t(levelKey) }));
    } else {
      setText('oven-out-c', '—');
      setText('oven-out-f', '—');
      setText('oven-out-gas', '—');
      setText('oven-out-fan', '—');
      setText('oven-note', '');
    }

    var html = '', i, x;
    for (i = 0; i < GAS.length; i++) {
      x = GAS[i];
      html += '<tr data-num="' + x.num + '"' + (x === gRow ? ' class="is-match"' : '') + '><td>' + x.gm +
        '</td><td>' + x.c + '</td><td>' + x.f + '</td><td>' + (x.c - 20) + '</td></tr>';
    }
    setHtml('oven-tbody', html);
  }

  /* ------------------------------------------------------ everyday units */

  function renderLen() {
    var v = numVal('len-value');
    if (!isFinite(v) || v < 0) {
      ['in', 'ft', 'yd', 'cm', 'm'].forEach(function (u) { setText('len-out-' + u, '—'); });
      return;
    }
    var m = v * LEN_F[$('len-unit').value];
    setText('len-out-in', fmt(m / 0.0254));
    setText('len-out-ft', fmt(m / 0.3048));
    setText('len-out-yd', fmt(m / 0.9144));
    setText('len-out-cm', fmt(m / 0.01));
    setText('len-out-m', fmt(m));
  }

  function renderWt() {
    var v = numVal('wt-value');
    if (!isFinite(v) || v < 0) {
      ['oz', 'lb', 'g', 'kg'].forEach(function (u) { setText('wt-out-' + u, '—'); });
      return;
    }
    var kg = v * WT_F[$('wt-unit').value];
    setText('wt-out-oz', fmt(kg / 0.028349523125));
    setText('wt-out-lb', fmt(kg / 0.45359237));
    setText('wt-out-g', fmt(kg * 1000));
    setText('wt-out-kg', fmt(kg));
  }

  function renderTemp() {
    var v = numVal('temp-value');
    if (!isFinite(v)) {
      setText('temp-out-c', '—');
      setText('temp-out-f', '—');
      setText('temp-out-k', '—');
      return;
    }
    var c = $('temp-unit').value === 'f' ? (v - 32) * 5 / 9 : v;
    setText('temp-out-c', fmt2(c));
    setText('temp-out-f', fmt2(c * 9 / 5 + 32));
    setText('temp-out-k', fmt2(c + 273.15));
  }

  function renderVol() {
    var sys = $('vol-system').value;
    var flozLabel = sys === 'us' ? t('volFlozLabelUs') : t('volFlozLabelUk');
    var galLabel = sys === 'us' ? t('volGalLabelUs') : t('volGalLabelUk');
    setText('vol-floz-label', flozLabel);
    setText('vol-gal-label', galLabel);
    setText('vol-opt-floz', sys === 'us' ? t('uFlozUs') : t('uFlozUk'));
    setText('vol-opt-gal', sys === 'us' ? t('uGalUs') : t('uGalUk'));

    var v = numVal('vol-value');
    if (!isFinite(v) || v < 0) {
      ['floz', 'gal', 'ml', 'l'].forEach(function (u) { setText('vol-out-' + u, '—'); });
      return;
    }
    var unit = $('vol-unit').value;
    var ml;
    if (unit === 'ml') ml = v;
    else if (unit === 'l') ml = v * 1000;
    else ml = v * VOL_F[sys][unit];
    setText('vol-out-floz', fmt(ml / VOL_F[sys].floz));
    setText('vol-out-gal', fmt(ml / VOL_F[sys].gal));
    setText('vol-out-ml', fmt(ml));
    setText('vol-out-l', fmt(ml / 1000));
  }

  function renderScreen() {
    var d = numVal('screen-inch');
    var parts = $('screen-ratio').value.split(':');
    var a = parseFloat(parts[0]), b = parseFloat(parts[1]);
    if (!isFinite(d) || d <= 0) {
      ['wcm', 'hcm', 'win', 'hin', 'diagcm'].forEach(function (u) { setText('screen-out-' + u, '—'); });
      return;
    }
    var k = d / Math.sqrt(a * a + b * b);
    var wIn = a * k, hIn = b * k;
    setText('screen-out-wcm', fmt1(wIn * 2.54));
    setText('screen-out-hcm', fmt1(hIn * 2.54));
    setText('screen-out-win', fmt1(wIn));
    setText('screen-out-hin', fmt1(hIn));
    setText('screen-out-diagcm', fmt1(d * 2.54));
  }

  function renderPyeong() {
    var v = numVal('pyeong-value');
    if (!isFinite(v) || v < 0) {
      setText('pyeong-out-p', '—');
      setText('pyeong-out-m2', '—');
      return;
    }
    var unit = $('pyeong-unit').value;
    var p = unit === 'sqm' ? v / PYEONG_M2 : v;
    var m2 = unit === 'sqm' ? v : v * PYEONG_M2;
    setText('pyeong-out-p', fmt(p));
    setText('pyeong-out-m2', fmt(m2));
  }

  function renderAll() {
    renderShoe();
    renderTops();
    renderWaist();
    renderRing();
    renderCook();
    renderOven();
    renderLen();
    renderWt();
    renderTemp();
    renderVol();
    renderScreen();
    renderPyeong();
  }

  /* --------------------------------------------------------- lang/theme  */

  function updateThemeLabel() {
    var th = document.documentElement.getAttribute('data-theme');
    var lbl = $('theme-label');
    if (lbl) lbl.textContent = th === 'dark' ? t('themeLight') : t('themeDark');
    var tg = $('theme-toggle');
    if (tg) tg.setAttribute('aria-label', th === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function applyLang() {
    document.documentElement.lang = state.lang === 'ko' ? 'ko' : 'en';
    var nodes = document.querySelectorAll('[data-i18n]');
    var i, key;
    for (i = 0; i < nodes.length; i++) {
      key = nodes[i].getAttribute('data-i18n');
      if (I18N[state.lang][key] !== undefined) nodes[i].textContent = I18N[state.lang][key];
    }
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < htmlNodes.length; i++) {
      key = htmlNodes[i].getAttribute('data-i18n-html');
      if (I18N[state.lang][key] !== undefined) htmlNodes[i].innerHTML = I18N[state.lang][key];
    }
    $('lang-label').textContent = state.lang === 'en' ? '한국어' : 'English';
    updateThemeLabel();
    fillTopsValues();
    renderAll();
  }

  function initTheme() {
    var toggle = $('theme-toggle');
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('gsuc-theme'); } catch (e) { /* storage blocked */ }
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'light' || stored === 'dark') ? stored : (prefersDark ? 'dark' : 'light');
    function apply(th) {
      root.setAttribute('data-theme', th);
      updateThemeLabel();
    }
    apply(theme);
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('gsuc-theme', next); } catch (e) { /* ignore */ }
    });
  }

  function initLang() {
    var stored = null;
    try { stored = localStorage.getItem('gsuc-lang'); } catch (e) { /* ignore */ }
    if (stored === 'ko') state.lang = 'ko';
    $('lang-toggle').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'ko' : 'en';
      try { localStorage.setItem('gsuc-lang', state.lang); } catch (e) { /* ignore */ }
      applyLang();
    });
  }

  /* --------------------------------------------------------------- tabs  */

  var TAB_NAMES = ['shoe', 'clothing', 'cooking', 'units'];

  function setTab(name, skipHash) {
    if (TAB_NAMES.indexOf(name) < 0) name = 'shoe';
    state.tab = name;
    var btns = document.querySelectorAll('.tab');
    var i, active;
    for (i = 0; i < btns.length; i++) {
      active = btns[i].getAttribute('data-tab') === name;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      btns[i].tabIndex = active ? 0 : -1;
    }
    var panels = document.querySelectorAll('.tab-panel');
    for (i = 0; i < panels.length; i++) panels[i].hidden = panels[i].id !== 'panel-' + name;
    if (!skipHash && window.history && history.replaceState) {
      history.replaceState(null, '', '#' + name);
    }
  }

  function initTabs() {
    var btns = document.querySelectorAll('.tab');
    var i;
    for (i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setTab(this.getAttribute('data-tab'));
      });
      btns[i].addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        var list = Array.prototype.slice.call(document.querySelectorAll('.tab'));
        var idx = list.indexOf(this);
        var next = idx;
        if (e.key === 'ArrowRight') next = (idx + 1) % list.length;
        if (e.key === 'ArrowLeft') next = (idx - 1 + list.length) % list.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = list.length - 1;
        list[next].focus();
        setTab(list[next].getAttribute('data-tab'));
      });
    }
    var hash = (location.hash || '').replace('#', '');
    setTab(TAB_NAMES.indexOf(hash) >= 0 ? hash : 'shoe', true);
  }

  function setSubTab(group, name) {
    var btns = document.querySelectorAll('.sub-tab[data-group="' + group + '"]');
    var panels = document.querySelectorAll('.subpanel[data-group="' + group + '"]');
    var i, active, target = null;
    for (i = 0; i < btns.length; i++) {
      active = btns[i].getAttribute('data-subtab') === name;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      btns[i].tabIndex = active ? 0 : -1;
      if (active) target = panels[i];
    }
    for (i = 0; i < panels.length; i++) {
      var on = btns[i].getAttribute('data-subtab') === name;
      panels[i].hidden = !on;
    }
  }

  function initSubTabs() {
    var groups = ['clothing', 'cooking', 'units'];
    groups.forEach(function (g) {
      var btns = document.querySelectorAll('.sub-tab[data-group="' + g + '"]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          setSubTab(this.getAttribute('data-group'), this.getAttribute('data-subtab'));
        });
        btns[i].addEventListener('keydown', function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
          e.preventDefault();
          var group = this.getAttribute('data-group');
          var list = Array.prototype.slice.call(document.querySelectorAll('.sub-tab[data-group="' + group + '"]'));
          var idx = list.indexOf(this);
          var next = idx;
          if (e.key === 'ArrowRight') next = (idx + 1) % list.length;
          if (e.key === 'ArrowLeft') next = (idx - 1 + list.length) % list.length;
          if (e.key === 'Home') next = 0;
          if (e.key === 'End') next = list.length - 1;
          list[next].focus();
          setSubTab(group, list[next].getAttribute('data-subtab'));
        });
      }
    });
  }

  /* --------------------------------------------------------------- init  */

  function on(id, ev, fn) {
    var el = $(id);
    if (el) el.addEventListener(ev, fn);
  }

  function onBoth(id, fn) {
    on(id, 'input', fn);
    on(id, 'change', fn);
  }

  function init() {
    initTheme();
    initLang();
    initTabs();
    initSubTabs();

    /* Shoe */
    onBoth('shoe-group', renderShoe);
    onBoth('shoe-system', renderShoe);
    onBoth('shoe-value', renderShoe);
    onBoth('foot-value', renderShoe);
    onBoth('foot-unit', renderShoe);
    on('shoe-tbody', 'click', function (e) {
      var tr = e.target && e.target.closest ? e.target.closest('tr') : null;
      if (!tr || !tr.getAttribute('data-kr')) return;
      $('shoe-system').value = 'kr';
      $('shoe-value').value = tr.getAttribute('data-kr');
      renderShoe();
    });

    /* Clothing */
    onBoth('tops-gender', function () { fillTopsValues(); renderTops(); });
    onBoth('tops-system', function () { fillTopsValues(); renderTops(); });
    onBoth('tops-value', renderTops);
    on('tops-tbody', 'click', function (e) {
      var tr = e.target && e.target.closest ? e.target.closest('tr') : null;
      if (!tr || tr.getAttribute('data-idx') === null) return;
      $('tops-value').value = tr.getAttribute('data-idx');
      renderTops();
    });
    onBoth('waist-gender', renderWaist);
    onBoth('waist-value', renderWaist);
    onBoth('waist-unit', renderWaist);
    onBoth('ring-system', renderRing);
    onBoth('ring-value', renderRing);
    on('ring-tbody', 'click', function (e) {
      var tr = e.target && e.target.closest ? e.target.closest('tr') : null;
      if (!tr || !tr.getAttribute('data-n')) return;
      $('ring-system').value = 'kr';
      $('ring-value').value = tr.getAttribute('data-n');
      renderRing();
    });

    /* Cooking */
    onBoth('cook-amount', renderCook);
    onBoth('cook-unit', renderCook);
    onBoth('cook-ingredient', renderCook);
    onBoth('oven-value', renderOven);
    onBoth('oven-unit', renderOven);
    on('oven-tbody', 'click', function (e) {
      var tr = e.target && e.target.closest ? e.target.closest('tr') : null;
      if (!tr || !tr.getAttribute('data-num')) return;
      $('oven-unit').value = 'gas';
      $('oven-value').value = tr.getAttribute('data-num');
      renderOven();
    });

    /* Everyday units */
    onBoth('len-value', renderLen);
    onBoth('len-unit', renderLen);
    onBoth('wt-value', renderWt);
    onBoth('wt-unit', renderWt);
    onBoth('temp-value', renderTemp);
    onBoth('temp-unit', renderTemp);
    onBoth('vol-value', renderVol);
    onBoth('vol-unit', renderVol);
    onBoth('vol-system', renderVol);
    onBoth('screen-inch', renderScreen);
    onBoth('screen-ratio', renderScreen);
    onBoth('pyeong-value', renderPyeong);
    onBoth('pyeong-unit', renderPyeong);

    applyLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
