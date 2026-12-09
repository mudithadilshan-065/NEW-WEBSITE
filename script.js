// Add the SMD business WhatsApp number in international format (digits only), e.g. 94771234567.
const SMD_WHATSAPP_NUMBER = "";

const translations = {
  si: {
    "nav.label": "ප්‍රධාන මෙනුව",
    "nav.brand": "SMD CAR Store මුල් පිටුව",
    "nav.menu": "මෙනුව",
    "nav.home": "මුල් පිටුව",
    "nav.cars": "වාහන",
    "nav.guide": "මිලදී ගැනීමේ මඟපෙන්වීම",
    "nav.gallery": "ඡායාරූප / වීඩියෝ",
    "nav.about": "අප ගැන",
    "nav.contact": "සම්බන්ධ වන්න",
    "nav.order": "වාහනයක් විමසන්න",
    "theme.group": "පෙනුම තෝරන්න",
    "theme.dark": "අඳුරු",
    "theme.light": "ආලෝක",
    "language.label": "භාෂාව",
    "brand.caption": "CAR STORE · DRIVE WITH CONFIDENCE",
    "footer.tagline": "ඔබේ ගමනට විශ්වාසය.",
    "footer.rights": "සියලු හිමිකම් ඇවිරිණි.",
    "meta.home": "SMD CAR Store — ඔබේ ඊළඟ ගමනට ගැළපෙන වාහනය සොයාගන්න.",
    "meta.cars": "SMD CAR Store — ඔබට ගැළපෙන වාහන වර්ග සොයාගන්න.",
    "meta.about": "SMD CAR Store — ඔබේ ගමනට ගැළපෙන වාහනයක් තෝරාගන්න අපි සහාය වෙමු.",
    "meta.contact": "SMD CAR Store — ඔබ සොයන වාහනය ගැන අපෙන් විමසන්න.",
    "meta.guide": "ශ්‍රී ලංකාවේ පාවිච්චි කළ වාහනයක් මිලදී ගැනීමට පෙර පරීක්ෂා කළ යුතු කරුණු.",
    "meta.gallery": "SMD CAR Store — වාහන ඡායාරූප සහ නිල මාදිලි වීඩියෝ.",
    "title.home": "SMD CAR Store | ඔබේ ඊළඟ වාහනය",
    "title.cars": "වාහන | SMD CAR Store",
    "title.about": "අප ගැන | SMD CAR Store",
    "title.contact": "සම්බන්ධ වන්න | SMD CAR Store",
    "title.guide": "මිලදී ගැනීමේ මඟපෙන්වීම | SMD CAR Store",
    "title.gallery": "ඡායාරූප සහ වීඩියෝ | SMD CAR Store",
    "home.kicker": "SMD CAR STORE · ඔබේ ගමනට",
    "home.title": "ඔබේ ඊළඟ ගමනට,<br><em>ගැළපෙන වාහනය.</em>",
    "home.lede": "ඔබ සොයන වාහනය තෝරාගැනීමේ සිට මිලදී ගැනීම දක්වා විශ්වාසයෙන් ඉදිරියට යන්න. ඔබේ අවශ්‍යතාවයට ගැළපෙන තේරීමක් සොයාගැනීමට SMD CAR Store සමඟ කතා කරන්න.",
    "home.viewCars": "වාහන මාදිලි බලන්න",
    "home.contactLink": "අපෙන් විමසන්න",
    "home.availability": "දැනට ඇති වාහන සහ මිල ගණන් සඳහා අප හා සම්බන්ධ වන්න.",
    "home.heroAlt": "නවීන මෝටර් රථයක්",
    "home.imageTag": "ඔබේ ඊළඟ ගමන මෙතැනින්",
    "home.imageCaption": "ඔබේ මීළඟ ගමනට සූදානම්",
    "home.trust1Title": "ඔබට ගැළපෙන තේරීම",
    "home.trust1Text": "ඔබේ ගමන් රටාවට සහ අවශ්‍යතාවයට ගැළපෙන වාහන වර්ග සොයාගන්න.",
    "home.trust2Title": "පැහැදිලි තොරතුරු",
    "home.trust2Text": "වාහන විස්තර, මිල සහ ලබාගත හැකි බව ගැන සෘජුව විමසන්න.",
    "home.trust3Title": "සැලකිලිමත් සහාය",
    "home.trust3Text": "ඔබේ විමසීමේ සිට ඉදිරි පියවර දක්වා අපෙන් සහාය ලබාගන්න.",
    "home.categoriesEyebrow": "ඔබ සොයන වාහන වර්ගය",
    "home.categoriesTitle": "ඔබේ ගමනට ගැළපෙන <em>වාහනය තෝරන්න.</em>",
    "home.allVehicles": "සියලු මාදිලි බලන්න",
    "home.featuredEyebrow": "ශ්‍රී ලංකාවේ ජනප්‍රිය මාදිලි",
    "home.featuredTitle": "ඔබට ගැළපෙන <em>මාදිලිය සොයාගන්න.</em>",
    "home.stockNote": "මෙහි දැක්වෙන්නේ මාදිලි උදාහරණ පමණි; මේවා SMD හි තහවුරු කළ stock listings නොවේ. මිල සහ ලබාගත හැකි බව විමසන්න.",
    "home.quote": "හොඳ ගමනක් ආරම්භ වෙන්නේ හොඳ තේරීමකින්.",
    "home.ctaEyebrow": "ඔබේ ඊළඟ වාහනය ගැන කතා කරමු",
    "home.ctaTitle": "ඔබ සොයන වාහනය අපට කියන්න.",
    "home.ctaText": "ඔබේ අවශ්‍යතාවය සහ අයවැය ගැන පණිවිඩයක් එවන්න. අපි ඔබට ගැළපෙන විකල්ප ගැන කතා කරමු.",
    "home.ctaButton": "වාහනයක් විමසන්න",
    "cars.kicker": "ඔබේ ඊළඟ වාහනය",
    "cars.title": "ඔබේ ජීවන රටාවට<br><em>ගැළපෙන තේරීම.</em>",
    "cars.lede": "සෙඩාන්, SUV හෝ හයිබ්‍රිඩ්—ඔබ සොයන වාහන වර්ගය ගැන අපට කියන්න. වත්මන් stock එක, මිල සහ විස්තර සෘජුව විමසන්න.",
    "cars.heroAlt": "නවීන මෝටර් රථයක්",
    "cars.typesEyebrow": "සොයාගන්න",
    "cars.typesTitle": "ඔබේ ගමනට ගැළපෙන <em>වර්ගය.</em>",
    "cars.typesNote": "වාහන ලබාගත හැකි බව සහ මිල ගණන් සඳහා අපෙන් අලුත්ම විස්තර විමසන්න.",
    "cars.daily": "දෛනික ගමන්",
    "cars.sedan": "සෙඩාන්",
    "cars.sedanText": "සුවපහසු සහ ප්‍රායෝගික ගමන් සඳහා.",
    "cars.sedanAlt": "සෙඩාන් වර්ගයේ මෝටර් රථයක්",
    "cars.moreSpace": "වැඩි ඉඩකඩ",
    "cars.suv": "SUV",
    "cars.suvText": "පවුලේ ගමන් සහ විවිධ මාර්ග සඳහා.",
    "cars.suvAlt": "SUV වර්ගයේ මෝටර් රථයක්",
    "cars.efficient": "කාර්යක්ෂම ගමන්",
    "cars.hybrid": "හයිබ්‍රිඩ්",
    "cars.hybridText": "නගර ගමන් සඳහා ජනප්‍රිය තේරීමක්.",
    "cars.hybridAlt": "නවීන හයිබ්‍රිඩ් වර්ගයේ මෝටර් රථයක්",
    "cars.askStock": "දැනට ඇති වාහන විමසන්න",
    "cars.processEyebrow": "සරල පියවර තුනක්",
    "cars.processTitle": "ඔබේ වාහනය සොයාගැනීම <em>පහසුයි.</em>",
    "cars.step1Title": "අවශ්‍යතාවය කියන්න",
    "cars.step1Text": "ඔබ කැමති වාහන වර්ගය, අයවැය සහ භාවිතය අපට දන්වන්න.",
    "cars.step2Title": "විකල්ප විමසන්න",
    "cars.step2Text": "වත්මන් stock එක, මිල සහ වාහන විස්තර ගැන අපෙන් විමසන්න.",
    "cars.step3Title": "තීරණය ගන්න",
    "cars.step3Text": "විස්තර හොඳින් සලකා බලා ඔබට ගැළපෙන ඊළඟ පියවර තෝරන්න.",
    "cars.ctaEyebrow": "අපිට ඔබේ තේරීමට සහාය විය හැක",
    "cars.ctaTitle": "අදම ඔබේ අවශ්‍යතාවය කියන්න.",
    "cars.ctaText": "දැනට ඇති වාහන සහ මිල පිළිබඳ විස්තර සඳහා අප හා සම්බන්ධ වන්න.",
    "cars.ctaButton": "වාහන විමසන්න",
    "about.kicker": "SMD CAR STORE ගැන",
    "about.title": "විශ්වාසයෙන් තෝරන්න.<br><em>සතුටින් ගමන් කරන්න.</em>",
    "about.lede": "වාහනයක් තෝරාගැනීම වැදගත් තීරණයක්. ඔබේ අවශ්‍යතාවය තේරුම්ගෙන, විකල්ප ගැන පැහැදිලිව කතා කිරීමට SMD CAR Store සූදානම්.",
    "about.imageAlt": "පාරක ගමන් කරන මෝටර් රථයක්",
    "about.storyTitle": "ඔබේ ගමනට ගැළපෙන<br><em>හොඳ තේරීමක්.</em>",
    "about.storyText": "SMD CAR Store හි අපේ අරමුණ වන්නේ ඔබට අවශ්‍ය වාහනය සොයාගැනීමේදී තොරතුරු සහ සහාය ලබාදීමයි. දෛනික ගමන්, පවුලේ අවශ්‍යතා හෝ දිගු ගමන්—ඔබේ භාවිතය අනුව විකල්ප ගැන කතා කරමු.",
    "about.storyText2": "වාහන stock, මිල සහ තත්ත්වය කාලය අනුව වෙනස් විය හැකි නිසා, තීරණයක් ගැනීමට පෙර වත්මන් විස්තර අපෙන් තහවුරු කරගන්න.",
    "about.valuesEyebrow": "අපේ ක්‍රමය",
    "about.valuesTitle": "සෘජුව. සැලකිල්ලෙන්. <em>ඔබ වෙනුවෙන්.</em>",
    "about.value1Title": "ඔබට සවන් දෙමු",
    "about.value1Text": "ඔබේ අවශ්‍යතාවය, භාවිතය සහ අයවැය තේරුම්ගෙන සුදුසු වාහන වර්ග ගැන කතා කරමු.",
    "about.value2Title": "තොරතුරු පැහැදිලිව",
    "about.value2Text": "Stock, මිල සහ වාහන විස්තර ගැන තීරණයට පෙර අපෙන් විමසා තහවුරු කරගන්න.",
    "about.value3Title": "සහාය අඛණ්ඩව",
    "about.value3Text": "ඔබේ පළමු විමසීමේ සිට ඊළඟ පියවර දක්වා ප්‍රශ්න අසන්න—අපි සහාය දෙන්න සූදානම්.",
    "about.ctaEyebrow": "ඔබේ ගමන මෙතැනින් පටන් ගන්න",
    "about.ctaTitle": "ඔබ සොයන වාහනය ගැන කතා කරමු.",
    "about.ctaText": "ඔබේ අවශ්‍යතාවය අපට කියන්න. දැනට ඇති විකල්ප ගැන අපෙන් විමසන්න.",
    "about.ctaButton": "සම්බන්ධ වන්න",
    "contact.kicker": "SMD CAR STORE · අප හා කතා කරන්න",
    "contact.title": "ඔබ සොයන වාහනය<br><em>අපට කියන්න.</em>",
    "contact.lede": "වාහන වර්ගය, අයවැය හෝ දැනට ඇති stock එක ගැන දැනගන්න පහත පණිවිඩය යොමු කරන්න.",
    "contact.formEyebrow": "ඔබේ විමසීම",
    "contact.formTitle": "අපි ඔබට සහාය වෙන්නම්.",
    "contact.nameLabel": "ඔබේ නම",
    "contact.namePlaceholder": "නම ඇතුළත් කරන්න",
    "contact.phoneLabel": "දුරකථන අංකය",
    "contact.phonePlaceholder": "07X XXX XXXX",
    "contact.messageLabel": "ඔබ සොයන වාහනය ගැන",
    "contact.messagePlaceholder": "වාහන වර්ගය, අයවැය හෝ ඔබේ ප්‍රශ්නය ලියන්න...",
    "contact.submit": "විමසීම සකස් කරන්න",
    "contact.imageAlt": "SMD CAR Store වෙතින් වාහන විමසීමක්",
    "contact.asideTitle": "විමසීමක් තිබේද?",
    "contact.asideText": "ඔබ සොයන වාහන වර්ගය, අයවැය සහ අවශ්‍යතා ගැන අපට දන්වන්න. අපි ඔබට ගැළපෙන විකල්ප ගැන කතා කරමු.",
    "contact.smallprint": "මිල සහ ලබාගත හැකි බව තහවුරු කරගැනීමට පෙර අප හා සම්බන්ධ වන්න.",
    "form.missingNumber": "WhatsApp සම්බන්ධතාවය තවම සකස් කර නැත. ඔබේ විස්තර යවා නැහැ; SMD ව්‍යාපාරික WhatsApp අංකය එක් කළ පසු නැවත උත්සාහ කරන්න.",
    "form.ready": "ඔබේ පණිවිඩය WhatsApp තුළ සකස් කළා. යැවීමට පෙර එය පරීක්ෂා කරන්න.",
    "models.kicker": "ශ්‍රී ලංකාවේ ජනප්‍රිය මාදිලි",
    "models.title": "ඔබේ ඊළඟ ගමනට<br><em>ගැළපෙන මාදිලිය.</em>",
    "models.lede": "Aqua, Vezel, Prius සහ Wagon R වැනි ජනප්‍රිය මාදිලි ගැන මූලික තොරතුරු බලන්න. විස්තර වසර, grade සහ වෙළඳපොළ අනුව වෙනස් වන නිසා නිශ්චිත වාහනය තහවුරු කරන්න.",
    "models.sectionEyebrow": "මාදිලි මාර්ගෝපදේශය",
    "models.sectionTitle": "දැනගත යුතු <em>මූලික කරුණු.</em>",
    "models.disclaimer": "මෙම මාදිලි තොරතුරු සාමාන්‍ය මාර්ගෝපදේශයක් පමණි; මේවා SMD හි තහවුරු කළ stock listings නොවේ. වත්මන් stock, මිල සහ නිශ්චිත වාහන තොරතුරු අපෙන් විමසන්න.",
    "models.body": "වාහන වර්ගය",
    "models.powertrain": "එන්ජිම / ධාවන පද්ධතිය",
    "models.seats": "ආසන",
    "models.focus": "මිලදී ගැනීමට පෙර පරීක්ෂාව",
    "models.aqua.kicker": "කොම්පැක්ට් හයිබ්‍රිඩ්",
    "models.aqua.body": "දොර 5ක හැච්බැක්",
    "models.aqua.powertrain": "1.5L පෙට්‍රල්-හයිබ්‍රිඩ් (මාදිලිය අනුව වෙනස් වේ)",
    "models.aqua.seats": "ආසන 5 (නිශ්චිත grade එක තහවුරු කරන්න)",
    "models.aqua.focus": "පාවිච්චි කළ වාහනයකදී හයිබ්‍රිඩ් බැටරිය සහ පද්ධතිය පරීක්ෂා කරවන්න.",
    "models.aqua.alt": "Toyota Aqua හයිබ්‍රිඩ් හැච්බැක් රථය",
    "models.aqua.tagline": "නගර ගමන් සඳහා ප්‍රායෝගික කොම්පැක්ට් හයිබ්‍රිඩ් තේරීමක්.",
    "models.vezel.kicker": "කොම්පැක්ට් ක්‍රොස්ඕවර්",
    "models.vezel.body": "දොර 5ක SUV / ක්‍රොස්ඕවර්",
    "models.vezel.powertrain": "1.5L පෙට්‍රල් හෝ e:HEV හයිබ්‍රිඩ් (grade / වසර අනුව)",
    "models.vezel.seats": "ආසන 5 (ජපාන මාදිලියේ පිරිවිතර)",
    "models.vezel.focus": "පෙට්‍රල් හෝ e:HEV grade එක, drive type සහ safety features තහවුරු කරන්න.",
    "models.vezel.alt": "Honda Vezel e:HEV කොම්පැක්ට් SUV රථය",
    "models.vezel.tagline": "වැඩි ඉඩකඩක් සහ උසින් රිය පැදවීමක් කැමති අයට.",
    "models.prius.kicker": "හයිබ්‍රිඩ් ලිෆ්ට්බැක්",
    "models.prius.body": "දොර 5ක හැච්බැක් / ලිෆ්ට්බැක්",
    "models.prius.powertrain": "පෙට්‍රල්-හයිබ්‍රිඩ් හෝ plug-in hybrid (පරම්පරාව අනුව)",
    "models.prius.seats": "බොහෝ මාදිලිවල ආසන 5; නිශ්චිත grade එක තහවුරු කරන්න",
    "models.prius.focus": "බැටරි පරීක්ෂාව, service records සහ සාමාන්‍ය hybrid ද charging කළ හැකි plug-in hybrid ද යන්න බලන්න.",
    "models.prius.alt": "Toyota Prius plug-in hybrid රථය",
    "models.prius.tagline": "හයිබ්‍රිඩ් තාක්ෂණය සහ හැච්බැක් පහසුව එකට.",
    "models.wagon.kicker": "උස කොම්පැක්ට් හැච්බැක්",
    "models.wagon.body": "උස හැච්බැක් / කී-කාර් හැඩය",
    "models.wagon.powertrain": "පෙට්‍රල් හෝ mild-hybrid (වෙළඳපොළ සහ grade අනුව)",
    "models.wagon.seats": "ආසන සහ පිරිවිතර වෙළඳපොළ අනුව වෙනස් වේ",
    "models.wagon.focus": "නිශ්චිත model code, grade, ආසන ගණන සහ ආරක්ෂක උපකරණ පරීක්ෂා කරන්න.",
    "models.wagon.alt": "Suzuki Wagon R FX කොම්පැක්ට් හැච්බැක් රථය",
    "models.wagon.tagline": "දෛනික නගර ගමන් සඳහා ඉඩකඩ උපරිම කරන හැඩයක්.",
    "models.source": "නිෂ්පාදක තොරතුරු",
    "models.inquire": "මෙම මාදිලිය ගැන විමසන්න",
    "models.guideLink": "මිලදී ගැනීමේ පරීක්ෂා ලැයිස්තුව බලන්න",
    "guide.kicker": "වාහනයක් මිලදී ගැනීමට පෙර",
    "guide.title": "හොඳින් පරීක්ෂා කර<br><em>විශ්වාසයෙන් තීරණය කරන්න.</em>",
    "guide.lede": "පාවිච්චි කළ වාහනයක් තෝරාගැනීමේදී ලේඛන, තත්ත්වය සහ ඔබට ගැළපීම එකට සලකා බලන්න. පහත ලැයිස්තුව සාමාන්‍ය මඟපෙන්වීමක් පමණි.",
    "guide.eyebrow": "පරීක්ෂා ලැයිස්තුව",
    "guide.title2": "තීරණයට පෙර මේ කරුණු <em>බලන්න.</em>",
    "guide.docsTitle": "ලේඛන සහ හිමිකම",
    "guide.docsText": "ලියාපදිංචි සහතිකයේ තොරතුරු, chassis / engine අංක සහ හිමිකරුගේ විස්තර වාහනය සමඟ ගැළපේද බලන්න. හිමිකම් පැවරීමේ නවතම අවශ්‍යතා නිල DMT වෙතින් තහවුරු කරන්න.",
    "guide.conditionTitle": "ස්වාධීන තාක්ෂණික පරීක්ෂාව",
    "guide.conditionText": "සුදුසුකම් ලත්, ස්වාධීන කාර්මිකයෙකු ලවා එන්ජිම, ගියර් පද්ධතිය, තිරිංග, ටයර්, යටිබඳ සහ අනතුරු / අලුත්වැඩියා සලකුණු පරීක්ෂා කරවන්න.",
    "guide.hybridTitle": "හයිබ්‍රිඩ් බැටරි පරීක්ෂාව",
    "guide.hybridText": "හයිබ්‍රිඩ් වාහනයක් නම් බැටරියේ තත්ත්වය සහ දෝෂ කේත සුදුසු diagnostic උපකරණයකින් පරීක්ෂා කරවන්න. උපකරණ පුවරුවේ අනතුරු ඇඟවීම් ගැනත් විමසන්න.",
    "guide.historyTitle": "සේවා ඉතිහාසය සහ භාවිතය",
    "guide.historyText": "සේවා වාර්තා, ධාවනය, පෙර අලුත්වැඩියා සහ භාවිත ඉතිහාසය ගැන ලේඛන සහිත සාක්ෂි ඉල්ලන්න. Test drive එකක් කර වාහනයේ හැසිරීම නිරීක්ෂණය කරන්න.",
    "guide.variantTitle": "නිශ්චිත grade එක තහවුරු කරන්න",
    "guide.variantText": "එකම නම යටතේ grade, වසර සහ ආනයන වෙළඳපොළ අනුව එන්ජිම, safety features සහ උපකරණ වෙනස් විය හැක. Chassis code සහ නිෂ්පාදක පිරිවිතර සසඳන්න.",
    "guide.budgetTitle": "මුළු වියදම සලකා බලන්න",
    "guide.budgetText": "මිලට අමතරව රක්ෂණය, ලියාපදිංචි / පැවරීමේ කටයුතු, අලුත්වැඩියා සහ නඩත්තු වියදම් ගැනත් පෙර විමසන්න.",
    "guide.dmtLink": "වාහන හිමිකම් පැවරීම ගැන DMT තොරතුරු",
    "guide.note": "අවසාන තීරණයට පෙර සියලු ලේඛන සහ වාහන තත්ත්වය ඔබම හෝ ස්වාධීන වෘත්තිකයෙකු සමඟ තහවුරු කරන්න. මෙය නීතිමය හෝ යාන්ත්‍රික උපදෙස් වෙනුවට නොවේ.",
    "gallery.kicker": "මාදිලි සහ මාධ්‍ය",
    "gallery.title": "රූපයෙන් බලන්න.<br><em>වීඩියෝවෙන් දැනගන්න.</em>",
    "gallery.lede": "ශ්‍රී ලංකාවේ ජනප්‍රිය වාහන මාදිලිවල උදාහරණ ඡායාරූප සහ නිල මාදිලි වීඩියෝ. මේවා SMD හි තහවුරු කළ stock වාහන නොවේ.",
    "gallery.photosEyebrow": "ඡායාරූප",
    "gallery.photosTitle": "ජනප්‍රිය මාදිලි <em>එක බැල්මකින්.</em>",
    "gallery.videosEyebrow": "නිල මාදිලි වීඩියෝ",
    "gallery.videosTitle": "වාහන ගැන <em>තව දැනගන්න.</em>",
    "gallery.videoNote": "වීඩියෝ YouTube වෙතින් සපයන අතර ඒවායේ භාෂාව සහ අන්තර්ගතය මුල් ප්‍රකාශකයා විසින් තීරණය කරයි.",
    "gallery.stockNote": "මෙහි ඡායාරූප මාදිලි පෙන්වීම සඳහා පමණි. සැබෑ වාහන, වර්ණ සහ SMD stock ලබාගත හැකි බව වෙනස් විය හැක.",
    "gallery.aquaVideo": "Toyota Aqua නිල මාදිලි වීඩියෝව",
    "gallery.vezelVideo": "Honda Vezel නිල මාදිලි වීඩියෝව",
    "gallery.priusVideo": "Toyota Prius මාදිලි වීඩියෝව",
    "gallery.watchYoutube": "YouTube හි වීඩියෝව බලන්න"
  },
  en: {
    "nav.label": "Main navigation",
    "nav.brand": "SMD CAR Store home",
    "nav.menu": "Menu",
    "nav.home": "Home",
    "nav.cars": "Cars",
    "nav.guide": "Buying guide",
    "nav.gallery": "Photos / videos",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.order": "Enquire about a car",
    "theme.group": "Choose appearance",
    "theme.dark": "Dark",
    "theme.light": "Light",
    "language.label": "Language",
    "brand.caption": "CAR STORE · DRIVE WITH CONFIDENCE",
    "footer.tagline": "Confidence for your journey.",
    "footer.rights": "All rights reserved.",
    "meta.home": "SMD CAR Store — find a vehicle for your next journey.",
    "meta.cars": "SMD CAR Store — explore vehicle types that fit your needs.",
    "meta.about": "SMD CAR Store — support to help you choose your next vehicle.",
    "meta.contact": "Contact SMD CAR Store about the vehicle you are looking for.",
    "meta.guide": "What to check before buying a used vehicle in Sri Lanka.",
    "meta.gallery": "SMD CAR Store — vehicle photos and official model videos.",
    "title.home": "SMD CAR Store | Find your next car",
    "title.cars": "Cars | SMD CAR Store",
    "title.about": "About | SMD CAR Store",
    "title.contact": "Contact | SMD CAR Store",
    "title.guide": "Buying guide | SMD CAR Store",
    "title.gallery": "Photos and videos | SMD CAR Store",
    "home.kicker": "SMD CAR STORE · YOUR JOURNEY",
    "home.title": "The right car<br><em>for your next journey.</em>",
    "home.lede": "Move forward with confidence, from choosing a vehicle to your next steps. Talk with SMD CAR Store and find an option that fits your needs.",
    "home.viewCars": "Explore car models",
    "home.contactLink": "Talk to our team",
    "home.availability": "Contact us for current vehicle availability and pricing.",
    "home.heroAlt": "A modern motor vehicle",
    "home.imageTag": "Your next journey starts here",
    "home.imageCaption": "Ready for your next journey",
    "home.trust1Title": "A choice that fits",
    "home.trust1Text": "Explore vehicle types suited to your travel and everyday needs.",
    "home.trust2Title": "Clear information",
    "home.trust2Text": "Ask us directly about vehicle details, prices and availability.",
    "home.trust3Title": "Considerate support",
    "home.trust3Text": "Get support from your first enquiry through the next steps.",
    "home.categoriesEyebrow": "Find your vehicle type",
    "home.categoriesTitle": "Choose a car for <em>your journey.</em>",
    "home.allVehicles": "Explore all models",
    "home.featuredEyebrow": "POPULAR MODELS IN SRI LANKA",
    "home.featuredTitle": "Find a model for <em>your journey.</em>",
    "home.stockNote": "These are model examples, not confirmed SMD stock listings. Ask us about current availability and pricing.",
    "home.quote": "A great journey begins with the right choice.",
    "home.ctaEyebrow": "Let's talk about your next car",
    "home.ctaTitle": "Tell us what you are looking for.",
    "home.ctaText": "Send us your needs and budget. We can discuss options that may suit you.",
    "home.ctaButton": "Enquire about a car",
    "cars.kicker": "YOUR NEXT VEHICLE",
    "cars.title": "A vehicle to fit<br><em>your lifestyle.</em>",
    "cars.lede": "Sedan, SUV or hybrid—tell us what type of vehicle you are looking for. Ask us directly about current stock, prices and details.",
    "cars.heroAlt": "A modern motor vehicle",
    "cars.typesEyebrow": "EXPLORE",
    "cars.typesTitle": "Find the right <em>vehicle type.</em>",
    "cars.typesNote": "Contact us for the latest availability and pricing information.",
    "cars.daily": "EVERYDAY DRIVES",
    "cars.sedan": "Sedan",
    "cars.sedanText": "For comfortable and practical journeys.",
    "cars.sedanAlt": "A sedan-style motor vehicle",
    "cars.moreSpace": "MORE ROOM",
    "cars.suv": "SUV",
    "cars.suvText": "For family trips and a variety of roads.",
    "cars.suvAlt": "An SUV-style motor vehicle",
    "cars.efficient": "EFFICIENT DRIVING",
    "cars.hybrid": "Hybrid",
    "cars.hybridText": "A popular option for city journeys.",
    "cars.hybridAlt": "A modern hybrid-style motor vehicle",
    "cars.askStock": "Ask about current stock",
    "cars.processEyebrow": "THREE SIMPLE STEPS",
    "cars.processTitle": "Finding your car can be <em>simple.</em>",
    "cars.step1Title": "Tell us what you need",
    "cars.step1Text": "Share your preferred vehicle type, budget and intended use.",
    "cars.step2Title": "Ask about options",
    "cars.step2Text": "Contact us for current stock, prices and vehicle details.",
    "cars.step3Title": "Make your choice",
    "cars.step3Text": "Review the information and choose the next step that suits you.",
    "cars.ctaEyebrow": "WE'RE HERE TO HELP",
    "cars.ctaTitle": "Tell us what you need today.",
    "cars.ctaText": "Contact us for details about current vehicles and pricing.",
    "cars.ctaButton": "Ask about vehicles",
    "about.kicker": "ABOUT SMD CAR STORE",
    "about.title": "Choose with confidence.<br><em>Enjoy the journey.</em>",
    "about.lede": "Choosing a car is an important decision. SMD CAR Store is here to understand your needs and discuss your options clearly.",
    "about.imageAlt": "A car driving along a road",
    "about.storyTitle": "A better choice<br><em>for your journey.</em>",
    "about.storyText": "At SMD CAR Store, our goal is to provide information and support as you look for a vehicle. Whether it is for daily drives, family needs or longer journeys, let's discuss options based on how you plan to use it.",
    "about.storyText2": "Stock, prices and vehicle condition can change. Please confirm the latest details with us before making a decision.",
    "about.valuesEyebrow": "OUR APPROACH",
    "about.valuesTitle": "Straightforward. Considerate. <em>For you.</em>",
    "about.value1Title": "We listen",
    "about.value1Text": "We learn about your needs, usage and budget before discussing suitable vehicle types.",
    "about.value2Title": "Clear information",
    "about.value2Text": "Ask us to confirm stock, pricing and vehicle details before making a decision.",
    "about.value3Title": "Ongoing support",
    "about.value3Text": "Ask questions from your first enquiry through the next steps—we're here to help.",
    "about.ctaEyebrow": "START YOUR JOURNEY HERE",
    "about.ctaTitle": "Let's talk about the car you need.",
    "about.ctaText": "Tell us what you are looking for and ask about current options.",
    "about.ctaButton": "Contact us",
    "contact.kicker": "SMD CAR STORE · LET'S TALK",
    "contact.title": "Tell us about<br><em>your next car.</em>",
    "contact.lede": "Send us a message to ask about vehicle types, budgets or current stock.",
    "contact.formEyebrow": "YOUR ENQUIRY",
    "contact.formTitle": "We'd be glad to help.",
    "contact.nameLabel": "Your name",
    "contact.namePlaceholder": "Enter your name",
    "contact.phoneLabel": "Phone number",
    "contact.phonePlaceholder": "07X XXX XXXX",
    "contact.messageLabel": "What kind of vehicle are you looking for?",
    "contact.messagePlaceholder": "Tell us the vehicle type, budget or question...",
    "contact.submit": "Prepare enquiry",
    "contact.imageAlt": "Ask SMD CAR Store about a vehicle",
    "contact.asideTitle": "Have a question?",
    "contact.asideText": "Tell us the vehicle type, budget and features you need. We can discuss options that may suit you.",
    "contact.smallprint": "Contact us to confirm pricing and availability.",
    "form.missingNumber": "WhatsApp contact is not configured yet. Your details have not been sent; add the SMD business WhatsApp number and try again.",
    "form.ready": "Your message is ready in WhatsApp. Review it before sending.",
    "models.kicker": "POPULAR MODELS IN SRI LANKA",
    "models.title": "Find a model<br><em>for your next journey.</em>",
    "models.lede": "Explore basic information about popular models such as the Aqua, Vezel, Prius and Wagon R. Specifications vary by year, grade and market, so confirm the exact vehicle.",
    "models.sectionEyebrow": "MODEL GUIDE",
    "models.sectionTitle": "The details <em>to know.</em>",
    "models.disclaimer": "These model profiles are general guides, not confirmed SMD stock listings. Contact us for current stock, pricing and details of a specific vehicle.",
    "models.body": "Body style",
    "models.powertrain": "Engine / powertrain",
    "models.seats": "Seating",
    "models.focus": "What to check",
    "models.aqua.kicker": "COMPACT HYBRID",
    "models.aqua.body": "5-door hatchback",
    "models.aqua.powertrain": "1.5L petrol-hybrid (varies by model)",
    "models.aqua.seats": "5 seats (confirm the exact grade)",
    "models.aqua.focus": "For a used vehicle, have the hybrid battery and system inspected.",
    "models.aqua.alt": "Toyota Aqua hybrid hatchback",
    "models.aqua.tagline": "A practical compact hybrid choice for city journeys.",
    "models.vezel.kicker": "COMPACT CROSSOVER",
    "models.vezel.body": "5-door SUV / crossover",
    "models.vezel.powertrain": "1.5L petrol or e:HEV hybrid (by grade / year)",
    "models.vezel.seats": "5 seats (Japanese-market specification)",
    "models.vezel.focus": "Confirm the petrol or e:HEV grade, drive type and safety features.",
    "models.vezel.alt": "Honda Vezel e:HEV compact SUV",
    "models.vezel.tagline": "For drivers who prefer extra room and a higher seating position.",
    "models.prius.kicker": "HYBRID LIFTBACK",
    "models.prius.body": "5-door hatchback / liftback",
    "models.prius.powertrain": "Petrol-hybrid or plug-in hybrid (by generation)",
    "models.prius.seats": "5 seats on many models; confirm the exact grade",
    "models.prius.focus": "Check the battery, service records and whether it is a standard or plug-in hybrid.",
    "models.prius.alt": "Toyota Prius plug-in hybrid",
    "models.prius.tagline": "Hybrid technology with hatchback practicality.",
    "models.wagon.kicker": "TALL COMPACT HATCHBACK",
    "models.wagon.body": "Tall hatchback / kei-car style",
    "models.wagon.powertrain": "Petrol or mild hybrid (by market and grade)",
    "models.wagon.seats": "Seating and specifications vary by market",
    "models.wagon.focus": "Check the exact model code, grade, seating and safety equipment.",
    "models.wagon.alt": "Suzuki Wagon R FX compact hatchback",
    "models.wagon.tagline": "A space-efficient shape for everyday city driving.",
    "models.source": "Manufacturer information",
    "models.inquire": "Ask about this model",
    "models.guideLink": "View the pre-purchase checklist",
    "guide.kicker": "BEFORE YOU BUY",
    "guide.title": "Inspect carefully.<br><em>Choose with confidence.</em>",
    "guide.lede": "When choosing a used vehicle, consider its documents, condition and suitability together. This checklist is general guidance only.",
    "guide.eyebrow": "PRE-PURCHASE CHECKLIST",
    "guide.title2": "What to check <em>before deciding.</em>",
    "guide.docsTitle": "Documents and ownership",
    "guide.docsText": "Check that the registration certificate, chassis / engine numbers and ownership details match the vehicle. Confirm current transfer requirements with the official DMT.",
    "guide.conditionTitle": "Independent mechanical inspection",
    "guide.conditionText": "Ask a qualified, independent mechanic to inspect the engine, transmission, brakes, tyres, underbody and signs of accident damage or repairs.",
    "guide.hybridTitle": "Hybrid battery inspection",
    "guide.hybridText": "For a hybrid, have the battery health and fault codes checked with suitable diagnostic equipment. Ask about any dashboard warning lights.",
    "guide.historyTitle": "Service history and usage",
    "guide.historyText": "Request evidence of service records, mileage, previous repairs and usage history. Take a test drive and observe how the vehicle behaves.",
    "guide.variantTitle": "Confirm the exact grade",
    "guide.variantText": "Engine, safety features and equipment can vary by grade, year and import market even for the same model name. Compare the chassis code with manufacturer specifications.",
    "guide.budgetTitle": "Consider the full cost",
    "guide.budgetText": "In addition to the purchase price, ask about insurance, registration / transfer, repairs and ongoing maintenance costs.",
    "guide.dmtLink": "DMT information on vehicle ownership transfer",
    "guide.note": "Before deciding, verify all documents and the vehicle's condition yourself or with an independent professional. This is not legal or mechanical advice.",
    "gallery.kicker": "MODELS AND MEDIA",
    "gallery.title": "See the photos.<br><em>Explore the videos.</em>",
    "gallery.lede": "Example photos and official model videos for popular vehicles in Sri Lanka. These are not confirmed SMD stock vehicles.",
    "gallery.photosEyebrow": "PHOTOS",
    "gallery.photosTitle": "Popular models <em>at a glance.</em>",
    "gallery.videosEyebrow": "OFFICIAL MODEL VIDEOS",
    "gallery.videosTitle": "Learn more <em>about the cars.</em>",
    "gallery.videoNote": "Videos are provided by YouTube; their language and content are determined by the original publisher.",
    "gallery.stockNote": "Photos are illustrative model examples only. Actual vehicles, colours and SMD stock availability may differ.",
    "gallery.aquaVideo": "Official Toyota Aqua model video",
    "gallery.vezelVideo": "Official Honda Vezel model video",
    "gallery.priusVideo": "Toyota Prius model video",
    "gallery.watchYoutube": "Watch this video on YouTube"
  }
};

const pageKey = document.querySelector("title")?.dataset.i18nTitle;
const pageLanguageKey = "smd-car-store-language";
const themeStorageKey = "smd-car-store-theme";
let currentLanguage = localStorage.getItem(pageLanguageKey) === "en" ? "en" : "si";

function applyLanguage(language) {
  currentLanguage = language;
  const dictionary = translations[language];
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation !== undefined) element.innerHTML = translation;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nAria];
    if (translation !== undefined) element.setAttribute("aria-label", translation);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    if (element.tagName === "TITLE") return;
    const translation = dictionary[element.dataset.i18nTitle];
    if (translation !== undefined) element.setAttribute("title", translation);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nAlt];
    if (translation !== undefined) element.setAttribute("alt", translation);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nPlaceholder];
    if (translation !== undefined) element.setAttribute("placeholder", translation);
  });
  document.querySelectorAll("[data-i18n-meta]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nMeta];
    if (translation !== undefined) element.setAttribute("content", translation);
  });

  const title = pageKey && dictionary[pageKey];
  if (title) document.title = title;
  localStorage.setItem(pageLanguageKey, language);
}

function applyTheme(theme) {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selectedTheme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = selectedTheme === "dark" ? "#111820" : "#f3f5f7";
  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === selectedTheme));
  });
  localStorage.setItem(themeStorageKey, selectedTheme);
}

document.querySelectorAll("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => applyTheme(button.dataset.themeChoice));
});
applyTheme(localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light");

const languageToggle = document.querySelector("#language-toggle");
const languageOptions = document.querySelector("#language-options");

if (languageToggle && languageOptions) {
  languageToggle.addEventListener("click", () => {
    const isExpanded = languageToggle.getAttribute("aria-expanded") === "true";
    languageToggle.setAttribute("aria-expanded", String(!isExpanded));
    languageOptions.hidden = isExpanded;
  });

  languageOptions.querySelectorAll("[data-language]").forEach((option) => {
    option.addEventListener("click", () => {
      applyLanguage(option.dataset.language);
      languageToggle.setAttribute("aria-expanded", "false");
      languageOptions.hidden = true;
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-picker")) {
      languageToggle.setAttribute("aria-expanded", "false");
      languageOptions.hidden = true;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !languageOptions.hidden) {
      languageToggle.setAttribute("aria-expanded", "false");
      languageOptions.hidden = true;
      languageToggle.focus();
    }
  });
}

applyLanguage(currentLanguage);

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
    if (isOpen && languageToggle && languageOptions) {
      languageToggle.setAttribute("aria-expanded", "false");
      languageOptions.hidden = true;
    }
  });
}

const orderForm = document.querySelector("#order-form");

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.querySelector("#form-feedback");
    const formData = new FormData(orderForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!SMD_WHATSAPP_NUMBER) {
      feedback.dataset.i18n = "form.missingNumber";
      feedback.textContent = translations[currentLanguage][feedback.dataset.i18n];
      return;
    }

    const text = currentLanguage === "si"
      ? `SMD CAR Store විමසීම\nනම: ${name}\nදුරකථන: ${phone}\nවිමසීම: ${message}`
      : `SMD CAR Store enquiry\nName: ${name}\nPhone: ${phone}\nEnquiry: ${message}`;
    const whatsappUrl = `https://wa.me/${SMD_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    feedback.dataset.i18n = "form.ready";
    feedback.textContent = translations[currentLanguage][feedback.dataset.i18n];
  });
}
