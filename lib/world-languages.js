
export const LANGUAGE_TIERS = [
  { id: "A", name: "Native production", promise: "Native script, voice route, captions, dubbing route, metadata and QA", review: "Automated QA plus human approval" },
  { id: "B", name: "Assisted production", promise: "Native script where available, provider voice or subtitle-first route, translation check", review: "Native or fluent reviewer for commercial release" },
  { id: "C", name: "Long-tail registry", promise: "Any ISO 639 or BCP 47 language can be registered, subtitled, transliterated and queued", review: "Community or native reviewer required before premium claim" },
  { id: "S", name: "Sign and accessibility", promise: "Sign language video plan, captions, transcript, audio description route", review: "Deaf reviewer and consent based signer or avatar approval" }
];

const ROWS = `
aa|Afar|Qafar af|Latn|ltr|East Africa|C|aa-ET
ab|Abkhaz|Аҧсуа|Cyrl|ltr|Caucasus|C|ab-GE
ae|Avestan|Avesta|Avst|ltr|Historical|C|ae
af|Afrikaans|Afrikaans|Latn|ltr|Southern Africa|B|af-ZA
ak|Akan|Akan|Latn|ltr|West Africa|B|ak-GH
am|Amharic|አማርኛ|Ethi|ltr|East Africa|A|am-ET
an|Aragonese|Aragonés|Latn|ltr|Europe|C|an-ES
ar|Arabic|العربية|Arab|rtl|Middle East and North Africa|A|ar-SA
as|Assamese|অসমীয়া|Beng|ltr|India|A|as-IN
av|Avaric|Авар|Cyrl|ltr|Caucasus|C|av-RU
ay|Aymara|Aymar aru|Latn|ltr|Andes|C|ay-BO
az|Azerbaijani|Azərbaycan|Latn|ltr|Caucasus|A|az-Latn-AZ
ba|Bashkir|Башҡорт|Cyrl|ltr|Russia|C|ba-RU
be|Belarusian|Беларуская|Cyrl|ltr|Europe|B|be-BY
bg|Bulgarian|Български|Cyrl|ltr|Europe|A|bg-BG
bi|Bislama|Bislama|Latn|ltr|Pacific|C|bi-VU
bm|Bambara|Bamanankan|Latn|ltr|West Africa|C|bm-ML
bn|Bengali|বাংলা|Beng|ltr|South Asia|A|bn-IN
bo|Tibetan|བོད་སྐད|Tibt|ltr|Himalaya|B|bo-CN
br|Breton|Brezhoneg|Latn|ltr|Europe|C|br-FR
bs|Bosnian|Bosanski|Latn|ltr|Europe|B|bs-BA
ca|Catalan|Català|Latn|ltr|Europe|B|ca-ES
ce|Chechen|Нохчийн|Cyrl|ltr|Caucasus|C|ce-RU
ch|Chamorro|Chamoru|Latn|ltr|Pacific|C|ch-GU
co|Corsican|Corsu|Latn|ltr|Europe|C|co-FR
cr|Cree|ᓀᐦᐃᔭᐍᐏᐣ|Cans|ltr|North America|C|cr-CA
cs|Czech|Čeština|Latn|ltr|Europe|A|cs-CZ
cu|Church Slavic|Словѣньскъ|Cyrl|ltr|Historical|C|cu
cv|Chuvash|Чӑвашла|Cyrl|ltr|Russia|C|cv-RU
cy|Welsh|Cymraeg|Latn|ltr|Europe|B|cy-GB
da|Danish|Dansk|Latn|ltr|Europe|A|da-DK
de|German|Deutsch|Latn|ltr|Europe|A|de-DE
dv|Divehi|ދިވެހި|Thaa|rtl|Maldives|C|dv-MV
dz|Dzongkha|རྫོང་ཁ|Tibt|ltr|Bhutan|C|dz-BT
ee|Ewe|Eʋegbe|Latn|ltr|West Africa|C|ee-GH
el|Greek|Ελληνικά|Grek|ltr|Europe|A|el-GR
en|English|English|Latn|ltr|Global|A|en-US
eo|Esperanto|Esperanto|Latn|ltr|Global|C|eo
es|Spanish|Español|Latn|ltr|Europe and Americas|A|es-ES
et|Estonian|Eesti|Latn|ltr|Europe|B|et-EE
eu|Basque|Euskara|Latn|ltr|Europe|B|eu-ES
fa|Persian|فارسی|Arab|rtl|Iran and Afghanistan|A|fa-IR
ff|Fulah|Fulfulde|Latn|ltr|West Africa|C|ff-SN
fi|Finnish|Suomi|Latn|ltr|Europe|A|fi-FI
fj|Fijian|Vosa Vakaviti|Latn|ltr|Pacific|C|fj-FJ
fo|Faroese|Føroyskt|Latn|ltr|Europe|C|fo-FO
fr|French|Français|Latn|ltr|Europe and Africa|A|fr-FR
fy|Western Frisian|Frysk|Latn|ltr|Europe|C|fy-NL
ga|Irish|Gaeilge|Latn|ltr|Europe|B|ga-IE
gd|Scottish Gaelic|Gàidhlig|Latn|ltr|Europe|C|gd-GB
gl|Galician|Galego|Latn|ltr|Europe|B|gl-ES
gn|Guarani|Avañe'ẽ|Latn|ltr|South America|C|gn-PY
gu|Gujarati|ગુજરાતી|Gujr|ltr|India|A|gu-IN
gv|Manx|Gaelg|Latn|ltr|Europe|C|gv-IM
ha|Hausa|Hausa|Latn|ltr|West Africa|A|ha-NG
he|Hebrew|עברית|Hebr|rtl|Middle East|A|he-IL
hi|Hindi|हिन्दी|Deva|ltr|India|A|hi-IN
ho|Hiri Motu|Hiri Motu|Latn|ltr|Pacific|C|ho-PG
hr|Croatian|Hrvatski|Latn|ltr|Europe|A|hr-HR
ht|Haitian Creole|Kreyòl ayisyen|Latn|ltr|Caribbean|B|ht-HT
hu|Hungarian|Magyar|Latn|ltr|Europe|A|hu-HU
hy|Armenian|Հայերեն|Armn|ltr|Caucasus|A|hy-AM
ia|Interlingua|Interlingua|Latn|ltr|Global|C|ia
id|Indonesian|Bahasa Indonesia|Latn|ltr|Southeast Asia|A|id-ID
ie|Interlingue|Interlingue|Latn|ltr|Global|C|ie
ig|Igbo|Igbo|Latn|ltr|West Africa|A|ig-NG
ii|Yi|ꆈꌠ꒿|Yiii|ltr|China|C|ii-CN
ik|Inupiaq|Iñupiaq|Latn|ltr|North America|C|ik-US
io|Ido|Ido|Latn|ltr|Global|C|io
is|Icelandic|Íslenska|Latn|ltr|Europe|B|is-IS
it|Italian|Italiano|Latn|ltr|Europe|A|it-IT
iu|Inuktitut|ᐃᓄᒃᑎᑐᑦ|Cans|ltr|Canada|C|iu-CA
ja|Japanese|日本語|Jpan|ltr|East Asia|A|ja-JP
jv|Javanese|Basa Jawa|Latn|ltr|Indonesia|A|jv-ID
ka|Georgian|ქართული|Geor|ltr|Caucasus|A|ka-GE
kg|Kongo|Kikongo|Latn|ltr|Central Africa|C|kg-CD
ki|Kikuyu|Gĩkũyũ|Latn|ltr|East Africa|C|ki-KE
kj|Kuanyama|Kwanyama|Latn|ltr|Southern Africa|C|kj-NA
kk|Kazakh|Қазақша|Cyrl|ltr|Central Asia|A|kk-KZ
kl|Greenlandic|Kalaallisut|Latn|ltr|Greenland|C|kl-GL
km|Khmer|ខ្មែរ|Khmr|ltr|Southeast Asia|A|km-KH
kn|Kannada|ಕನ್ನಡ|Knda|ltr|India|A|kn-IN
ko|Korean|한국어|Kore|ltr|East Asia|A|ko-KR
kr|Kanuri|Kanuri|Latn|ltr|West Africa|C|kr-NG
ks|Kashmiri|कॉशुर|Deva|ltr|India|B|ks-Deva-IN
ku|Kurdish|Kurdî|Latn|ltr|Middle East|A|ku-Latn-IQ
kv|Komi|Коми|Cyrl|ltr|Russia|C|kv-RU
kw|Cornish|Kernewek|Latn|ltr|Europe|C|kw-GB
ky|Kyrgyz|Кыргызча|Cyrl|ltr|Central Asia|A|ky-KG
la|Latin|Latina|Latn|ltr|Historical|B|la
lb|Luxembourgish|Lëtzebuergesch|Latn|ltr|Europe|C|lb-LU
lg|Ganda|Luganda|Latn|ltr|East Africa|B|lg-UG
li|Limburgish|Limburgs|Latn|ltr|Europe|C|li-NL
ln|Lingala|Lingála|Latn|ltr|Central Africa|B|ln-CD
lo|Lao|ລາວ|Laoo|ltr|Southeast Asia|A|lo-LA
lt|Lithuanian|Lietuvių|Latn|ltr|Europe|B|lt-LT
lu|Luba-Katanga|Kiluba|Latn|ltr|Central Africa|C|lu-CD
lv|Latvian|Latviešu|Latn|ltr|Europe|B|lv-LV
mg|Malagasy|Malagasy|Latn|ltr|Madagascar|B|mg-MG
mh|Marshallese|Kajin M̧ajeļ|Latn|ltr|Pacific|C|mh-MH
mi|Maori|Te reo Māori|Latn|ltr|New Zealand|B|mi-NZ
mk|Macedonian|Македонски|Cyrl|ltr|Europe|B|mk-MK
ml|Malayalam|മലയാളം|Mlym|ltr|India|A|ml-IN
mn|Mongolian|Монгол|Cyrl|ltr|East Asia|A|mn-MN
mr|Marathi|मराठी|Deva|ltr|India|A|mr-IN
ms|Malay|Bahasa Melayu|Latn|ltr|Southeast Asia|A|ms-MY
mt|Maltese|Malti|Latn|ltr|Europe|B|mt-MT
my|Burmese|မြန်မာ|Mymr|ltr|Southeast Asia|A|my-MM
na|Nauru|Ekakairũ Naoero|Latn|ltr|Pacific|C|na-NR
nb|Norwegian Bokmal|Norsk bokmål|Latn|ltr|Europe|A|nb-NO
nd|North Ndebele|isiNdebele|Latn|ltr|Southern Africa|C|nd-ZW
ne|Nepali|नेपाली|Deva|ltr|Himalaya|A|ne-NP
ng|Ndonga|Owambo|Latn|ltr|Southern Africa|C|ng-NA
nl|Dutch|Nederlands|Latn|ltr|Europe|A|nl-NL
nn|Norwegian Nynorsk|Norsk nynorsk|Latn|ltr|Europe|B|nn-NO
no|Norwegian|Norsk|Latn|ltr|Europe|A|no-NO
nr|South Ndebele|isiNdebele|Latn|ltr|Southern Africa|C|nr-ZA
nv|Navajo|Diné bizaad|Latn|ltr|North America|C|nv-US
ny|Chichewa|Chichewa|Latn|ltr|Southern Africa|B|ny-MW
oc|Occitan|Occitan|Latn|ltr|Europe|C|oc-FR
oj|Ojibwe|Anishinaabemowin|Latn|ltr|North America|C|oj-CA
om|Oromo|Afaan Oromoo|Latn|ltr|East Africa|B|om-ET
or|Odia|ଓଡ଼ିଆ|Orya|ltr|India|A|or-IN
os|Ossetian|Ирон|Cyrl|ltr|Caucasus|C|os-GE
pa|Punjabi|ਪੰਜਾਬੀ|Guru|ltr|India and Pakistan|A|pa-IN
pi|Pali|Pāli|Latn|ltr|Historical|C|pi
pl|Polish|Polski|Latn|ltr|Europe|A|pl-PL
ps|Pashto|پښتو|Arab|rtl|Afghanistan and Pakistan|A|ps-AF
pt|Portuguese|Português|Latn|ltr|Europe Americas Africa|A|pt-PT
qu|Quechua|Runasimi|Latn|ltr|Andes|B|qu-PE
rm|Romansh|Rumantsch|Latn|ltr|Europe|C|rm-CH
rn|Rundi|Kirundi|Latn|ltr|East Africa|C|rn-BI
ro|Romanian|Română|Latn|ltr|Europe|A|ro-RO
ru|Russian|Русский|Cyrl|ltr|Europe and Asia|A|ru-RU
rw|Kinyarwanda|Kinyarwanda|Latn|ltr|East Africa|B|rw-RW
sa|Sanskrit|संस्कृतम्|Deva|ltr|India|B|sa-IN
sc|Sardinian|Sardu|Latn|ltr|Europe|C|sc-IT
sd|Sindhi|سنڌي|Arab|rtl|Pakistan and India|B|sd-Arab-PK
se|Northern Sami|Sámegiella|Latn|ltr|Europe|C|se-NO
sg|Sango|Sängö|Latn|ltr|Central Africa|C|sg-CF
si|Sinhala|සිංහල|Sinh|ltr|Sri Lanka|A|si-LK
sk|Slovak|Slovenčina|Latn|ltr|Europe|A|sk-SK
sl|Slovenian|Slovenščina|Latn|ltr|Europe|A|sl-SI
sm|Samoan|Gagana Samoa|Latn|ltr|Pacific|C|sm-WS
sn|Shona|chiShona|Latn|ltr|Southern Africa|B|sn-ZW
so|Somali|Soomaali|Latn|ltr|East Africa|B|so-SO
sq|Albanian|Shqip|Latn|ltr|Europe|B|sq-AL
sr|Serbian|Српски|Cyrl|ltr|Europe|A|sr-Cyrl-RS
ss|Swati|SiSwati|Latn|ltr|Southern Africa|C|ss-SZ
st|Southern Sotho|Sesotho|Latn|ltr|Southern Africa|C|st-LS
su|Sundanese|Basa Sunda|Latn|ltr|Indonesia|A|su-ID
sv|Swedish|Svenska|Latn|ltr|Europe|A|sv-SE
sw|Swahili|Kiswahili|Latn|ltr|East Africa|A|sw-KE
ta|Tamil|தமிழ்|Taml|ltr|India and Sri Lanka|A|ta-IN
te|Telugu|తెలుగు|Telu|ltr|India|A|te-IN
tg|Tajik|Тоҷикӣ|Cyrl|ltr|Central Asia|A|tg-TJ
th|Thai|ไทย|Thai|ltr|Southeast Asia|A|th-TH
ti|Tigrinya|ትግርኛ|Ethi|ltr|East Africa|B|ti-ET
tk|Turkmen|Türkmençe|Latn|ltr|Central Asia|B|tk-TM
tl|Tagalog|Tagalog|Latn|ltr|Philippines|A|tl-PH
tn|Tswana|Setswana|Latn|ltr|Southern Africa|C|tn-BW
to|Tonga|Lea faka-Tonga|Latn|ltr|Pacific|C|to-TO
tr|Turkish|Türkçe|Latn|ltr|Europe and Asia|A|tr-TR
ts|Tsonga|Xitsonga|Latn|ltr|Southern Africa|C|ts-ZA
tt|Tatar|Татарча|Cyrl|ltr|Russia|B|tt-RU
ty|Tahitian|Reo Tahiti|Latn|ltr|Pacific|C|ty-PF
ug|Uyghur|ئۇيغۇرچە|Arab|rtl|Central Asia|B|ug-CN
uk|Ukrainian|Українська|Cyrl|ltr|Europe|A|uk-UA
ur|Urdu|اردو|Arab|rtl|Pakistan and India|A|ur-PK
uz|Uzbek|O'zbek|Latn|ltr|Central Asia|A|uz-Latn-UZ
ve|Venda|Tshivenḓa|Latn|ltr|Southern Africa|C|ve-ZA
vi|Vietnamese|Tiếng Việt|Latn|ltr|Southeast Asia|A|vi-VN
vo|Volapuk|Volapük|Latn|ltr|Global|C|vo
wa|Walloon|Walon|Latn|ltr|Europe|C|wa-BE
wo|Wolof|Wolof|Latn|ltr|West Africa|B|wo-SN
xh|Xhosa|isiXhosa|Latn|ltr|Southern Africa|B|xh-ZA
yi|Yiddish|ייִדיש|Hebr|rtl|Global|C|yi
yo|Yoruba|Yorùbá|Latn|ltr|West Africa|A|yo-NG
za|Zhuang|Saɯ cueŋƅ|Latn|ltr|China|C|za-CN
zh|Chinese|中文|Hans|ltr|East Asia|A|zh-Hans-CN
zu|Zulu|isiZulu|Latn|ltr|Southern Africa|B|zu-ZA
fil|Filipino|Filipino|Latn|ltr|Philippines|A|fil-PH
ceb|Cebuano|Bisaya|Latn|ltr|Philippines|A|ceb-PH
ilo|Ilocano|Ilokano|Latn|ltr|Philippines|B|ilo-PH
hil|Hiligaynon|Hiligaynon|Latn|ltr|Philippines|B|hil-PH
war|Waray|Winaray|Latn|ltr|Philippines|C|war-PH
pam|Pampanga|Kapampangan|Latn|ltr|Philippines|C|pam-PH
pag|Pangasinan|Pangasinan|Latn|ltr|Philippines|C|pag-PH
bik|Bikol|Bikol|Latn|ltr|Philippines|C|bik-PH
hmn|Hmong|Hmoob|Latn|ltr|Southeast Asia and diaspora|B|hmn-US
haw|Hawaiian|ʻŌlelo Hawaiʻi|Latn|ltr|Hawaii|C|haw-US
yue|Cantonese|廣東話|Hant|ltr|Hong Kong and Guangdong|A|yue-Hant-HK
cmn|Mandarin Chinese|普通话|Hans|ltr|China|A|cmn-Hans-CN
nan|Min Nan|閩南語|Hant|ltr|Taiwan and Fujian|B|nan-Hant-TW
wuu|Wu Chinese|吴语|Hans|ltr|China|B|wuu-Hans-CN
hak|Hakka Chinese|客家話|Hant|ltr|Taiwan and Guangdong|B|hak-Hant-TW
mai|Maithili|मैथिली|Deva|ltr|India and Nepal|A|mai-IN
doi|Dogri|डोगरी|Deva|ltr|India|B|doi-IN
kok|Konkani|कोंकणी|Deva|ltr|India|B|kok-IN
sat|Santali|ᱥᱟᱱᱛᱟᱲᱤ|Olck|ltr|India|B|sat-IN
brx|Bodo|बर' |Deva|ltr|India|B|brx-IN
mni|Manipuri|মৈতৈলোন্|Mtei|ltr|India|B|mni-IN
raj|Rajasthani|राजस्थानी|Deva|ltr|India|B|raj-IN
bho|Bhojpuri|भोजपुरी|Deva|ltr|India and Nepal|A|bho-IN
mag|Magahi|मगही|Deva|ltr|India|B|mag-IN
awa|Awadhi|अवधी|Deva|ltr|India|B|awa-IN
hne|Chhattisgarhi|छत्तीसगढ़ी|Deva|ltr|India|B|hne-IN
tcy|Tulu|ತುಳು|Knda|ltr|India|B|tcy-IN
gom|Goan Konkani|गोंयची कोंकणी|Deva|ltr|India|B|gom-IN
prs|Dari|دری|Arab|rtl|Afghanistan|A|prs-AF
pes|Iranian Persian|فارسی|Arab|rtl|Iran|A|pes-IR
azb|South Azerbaijani|Azərbaycan|Arab|rtl|Iran|B|azb-Arab-IR
ckb|Central Kurdish Sorani|کوردیی ناوەندی|Arab|rtl|Iraq and Iran|A|ckb-Arab-IQ
kmr|Northern Kurdish|Kurmancî|Latn|ltr|Turkey Syria Iraq|B|kmr-TR
arz|Egyptian Arabic|مصري|Arab|rtl|Egypt|A|arz-EG
apc|Levantine Arabic|شامي|Arab|rtl|Levant|A|apc-LB
ary|Moroccan Arabic|الدارجة|Arab|rtl|Morocco|A|ary-MA
acm|Iraqi Arabic|عراقي|Arab|rtl|Iraq|A|acm-IQ
afb|Gulf Arabic|خليجي|Arab|rtl|Gulf|A|afb-AE
ajp|South Levantine Arabic|فلسطيني|Arab|rtl|Palestine and Jordan|B|ajp-PS
shu|Chadian Arabic|عربي تشادي|Arab|rtl|Chad|C|shu-TD
mad|Madurese|Madhura|Latn|ltr|Indonesia|B|mad-ID
ban|Balinese|Basa Bali|Latn|ltr|Indonesia|B|ban-ID
ace|Acehnese|Bahsa Acèh|Latn|ltr|Indonesia|C|ace-ID
min|Minangkabau|Baso Minangkabau|Latn|ltr|Indonesia|B|min-ID
bjn|Banjar|Bahasa Banjar|Latn|ltr|Indonesia|C|bjn-ID
bug|Buginese|Basa Ugi|Bugi|ltr|Indonesia|C|bug-ID
shn|Shan|ၽႃႇသႃႇတႆး|Mymr|ltr|Myanmar|C|shn-MM
ksw|S'gaw Karen|ကညီ|Mymr|ltr|Myanmar|C|ksw-MM
blk|Pa'O Karen|ပအိုဝ်ႏ|Mymr|ltr|Myanmar|C|blk-MM
pwo|Western Pwo Karen|ဖၠုံ|Mymr|ltr|Myanmar|C|pwo-MM
lus|Mizo|Mizo ṭawng|Latn|ltr|India|B|lus-IN
kha|Khasi|Khasi|Latn|ltr|India|C|kha-IN
grt|Garo|Garo|Latn|ltr|India|C|grt-IN
njo|Ao Naga|Ao|Latn|ltr|India|C|njo-IN
sck|Sadri|सादरी|Deva|ltr|India|C|sck-IN
kru|Kurukh|कुड़ुख़|Deva|ltr|India|C|kru-IN
gon|Gondi|गोंडी|Deva|ltr|India|C|gon-IN
kfy|Kumaoni|कुमाऊँनी|Deva|ltr|India|C|kfy-IN
gbm|Garhwali|गढ़वाली|Deva|ltr|India|C|gbm-IN
mwr|Marwari|मारवाड़ी|Deva|ltr|India|B|mwr-IN
bgc|Haryanvi|हरियाणवी|Deva|ltr|India|B|bgc-IN
bra|Braj|ब्रज|Deva|ltr|India|C|bra-IN
unr|Mundari|मुण्डारी|Deva|ltr|India|C|unr-IN
hoj|Hadothi|हाड़ौती|Deva|ltr|India|C|hoj-IN
swh|Swahili Coastal|Kiswahili|Latn|ltr|East Africa|B|swh-KE
bem|Bemba|Ichibemba|Latn|ltr|Zambia|C|bem-ZM
nya|Nyanja|Chinyanja|Latn|ltr|Malawi and Zambia|B|nya-ZM
tum|Tumbuka|Chitumbuka|Latn|ltr|Malawi|C|tum-MW
kmb|Kimbundu|Kimbundu|Latn|ltr|Angola|C|kmb-AO
umb|Umbundu|Umbundu|Latn|ltr|Angola|C|umb-AO
mos|Mossi|Mooré|Latn|ltr|Burkina Faso|C|mos-BF
ewe|Ewe Ghana|Eʋegbe|Latn|ltr|Ghana|C|ewe-GH
fon|Fon|Fɔngbe|Latn|ltr|Benin|C|fon-BJ
aka|Akan Twi|Twi|Latn|ltr|Ghana|B|aka-GH
gaa|Ga|Ga|Latn|ltr|Ghana|C|gaa-GH
dag|Dagbani|Dagbanli|Latn|ltr|Ghana|C|dag-GH
msh|Masikoro Malagasy|Malagasy|Latn|ltr|Madagascar|C|msh-MG
plt|Plateau Malagasy|Malagasy|Latn|ltr|Madagascar|B|plt-MG
quy|Ayacucho Quechua|Runasimi|Latn|ltr|Peru|C|quy-PE
qwh|Huaylas Quechua|Runasimi|Latn|ltr|Peru|C|qwh-PE
ayr|Central Aymara|Aymara|Latn|ltr|Bolivia|C|ayr-BO
grn|Guarani Paraguay|Avañe'ẽ|Latn|ltr|Paraguay|B|grn-PY
mhr|Eastern Mari|Марий|Cyrl|ltr|Russia|C|mhr-RU
udm|Udmurt|Удмурт|Cyrl|ltr|Russia|C|udm-RU
sah|Yakut Sakha|Саха тыла|Cyrl|ltr|Siberia|C|sah-RU
bxr|Buryat|Буряад|Cyrl|ltr|Siberia|C|bxr-RU
xal|Kalmyk|Хальмг|Cyrl|ltr|Russia|C|xal-RU
alt|Southern Altai|Алтай тили|Cyrl|ltr|Siberia|C|alt-RU
tyv|Tuvan|Тыва дыл|Cyrl|ltr|Siberia|C|tyv-RU
krc|Karachay-Balkar|Къарачай-малкъар|Cyrl|ltr|Caucasus|C|krc-RU
kbd|Kabardian|Адыгэбзэ|Cyrl|ltr|Caucasus|C|kbd-RU
ady|Adyghe|Адыгабзэ|Cyrl|ltr|Caucasus|C|ady-RU
inh|Ingush|ГӀалгӀай|Cyrl|ltr|Caucasus|C|inh-RU
ava|Avar|Авар|Cyrl|ltr|Caucasus|C|ava-RU
lez|Lezghian|Лезги|Cyrl|ltr|Caucasus|C|lez-RU
dar|Dargwa|Дарган|Cyrl|ltr|Caucasus|C|dar-RU
lbe|Lak|Лакку|Cyrl|ltr|Caucasus|C|lbe-RU
tab|Tabasaran|Табасаран|Cyrl|ltr|Caucasus|C|tab-RU
nog|Nogai|Ногай|Cyrl|ltr|Caucasus|C|nog-RU
crh|Crimean Tatar|Qırımtatarca|Latn|ltr|Black Sea|C|crh-UA
gag|Gagauz|Gagauzça|Latn|ltr|Moldova|C|gag-MD
kac|Kachin|Jinghpaw|Latn|ltr|Myanmar|C|kac-MM
ase|American Sign Language|ASL|Sign|ltr|United States|S|ase-US
bfi|British Sign Language|BSL|Sign|ltr|United Kingdom|S|bfi-GB
ins|Indian Sign Language|ISL|Sign|ltr|India|S|ins-IN
fsl|French Sign Language|LSF|Sign|ltr|France|S|fsl-FR
gsg|German Sign Language|DGS|Sign|ltr|Germany|S|gsg-DE
jsl|Japanese Sign Language|JSL|Sign|ltr|Japan|S|jsl-JP
kvk|Korean Sign Language|KSL|Sign|ltr|Korea|S|kvk-KR
csl|Chinese Sign Language|CSL|Sign|ltr|China|S|csl-CN
rsl|Russian Sign Language|RSL|Sign|ltr|Russia|S|rsl-RU
bzs|Brazilian Sign Language|Libras|Sign|ltr|Brazil|S|bzs-BR
mfs|Mexican Sign Language|LSM|Sign|ltr|Mexico|S|mfs-MX
asf|Auslan|Auslan|Sign|ltr|Australia|S|asf-AU
nzs|New Zealand Sign Language|NZSL|Sign|ltr|New Zealand|S|nzs-NZ
sfs|South African Sign Language|SASL|Sign|ltr|South Africa|S|sfs-ZA
`;

export const WORLD_LANGUAGES = ROWS.trim().split("\n").map((line) => {
  const [code, name, nativeName, script, direction, region, tier, locale] = line.split("|");
  return { code, name, nativeName, script, direction, region, tier, locale, bcp47: locale || code };
});

export const LANGUAGE_ALIASES = {
  hinglish: "hi-Latn-IN", hindiroman: "hi-Latn-IN", romanurdu: "ur-Latn-PK", mandarin: "cmn-Hans-CN", cantonese: "yue-Hant-HK",
  filipino: "fil-PH", tagalog: "tl-PH", persian: "fa-IR", farsi: "fa-IR", dari: "prs-AF", sorani: "ckb-Arab-IQ", kurmanji: "kmr-TR",
  egyptianarabic: "arz-EG", gulfarabic: "afb-AE", levantine: "apc-LB", moroccan: "ary-MA", brazilian: "pt-BR", portuguesebrazil: "pt-BR",
  spanishmexico: "es-MX", englishindia: "en-IN", indianenglish: "en-IN", punjabipakistan: "pa-Arab-PK", shahmukhi: "pa-Arab-PK",
  gurmukhi: "pa-IN", simplifiedchinese: "zh-Hans-CN", traditionalchinese: "zh-Hant-TW", asl: "ase-US", isl: "ins-IN", bsl: "bfi-GB"
};

export const LOCALE_VARIANTS = [
  "en-IN","en-US","en-GB","en-AE","en-SG","hi-IN","hi-Latn-IN","ur-PK","ur-IN","ur-Latn-PK","ar-AE","ar-SA","ar-EG","ar-MA","ar-LB","ar-IQ",
  "es-MX","es-ES","es-AR","es-CO","pt-BR","pt-PT","fr-FR","fr-CA","fr-MA","de-DE","de-AT","de-CH","zh-Hans-CN","zh-Hant-TW","zh-Hant-HK",
  "pa-IN","pa-Arab-PK","ks-Arab-IN","ks-Deva-IN","sd-Arab-PK","sd-Deva-IN","sr-Latn-RS","sr-Cyrl-RS","az-Latn-AZ","az-Cyrl-AZ",
  "uz-Latn-UZ","uz-Cyrl-UZ","kk-Cyrl-KZ","kk-Latn-KZ","mn-Cyrl-MN","mn-Mong-MN","ku-Latn-IQ","ckb-Arab-IQ","ms-MY","ms-SG","id-ID",
  "ta-IN","ta-LK","ta-SG","bn-IN","bn-BD","ne-NP","ne-IN","si-LK","my-MM","km-KH","lo-LA","th-TH","vi-VN","ja-JP","ko-KR"
].map((tag) => ({ tag, base: tag.split("-")[0] }));

const WHISPER_CODES = new Set("af am ar as az ba be bg bn bo br bs ca cs cy da de el en es et eu fa fi fo fr gl gu ha haw he hi hr ht hu hy id is it ja jv ka kk km kn ko la lb ln lo lt lv mg mi mk ml mn mr ms mt my ne nl nn no oc pa pl ps pt qu ro ru sa sd si sk sl sn so sq sr su sv sw ta te tg th tk tl tr tt uk ur uz vi yi yo zh yue".split(" "));
const RTL_SCRIPTS = new Set(["Arab","Hebr","Thaa","Nkoo","Syrc","Mand","Samr"]);
const SCRIPT_FONTS = {
  Latn: "Inter, Noto Sans, Arial", Deva: "Noto Sans Devanagari, Inter", Beng: "Noto Sans Bengali, Inter", Guru: "Noto Sans Gurmukhi, Inter",
  Gujr: "Noto Sans Gujarati, Inter", Orya: "Noto Sans Oriya, Inter", Taml: "Noto Sans Tamil, Inter", Telu: "Noto Sans Telugu, Inter",
  Knda: "Noto Sans Kannada, Inter", Mlym: "Noto Sans Malayalam, Inter", Arab: "Noto Naskh Arabic, Noto Nastaliq Urdu, Inter",
  Hebr: "Noto Sans Hebrew, Inter", Cyrl: "Noto Sans, Inter", Grek: "Noto Sans, Inter", Armn: "Noto Sans Armenian, Inter",
  Geor: "Noto Sans Georgian, Inter", Hans: "Noto Sans SC, Inter", Hant: "Noto Sans TC, Inter", Jpan: "Noto Sans JP, Inter",
  Kore: "Noto Sans KR, Inter", Thai: "Noto Sans Thai, Inter", Laoo: "Noto Sans Lao, Inter", Khmr: "Noto Sans Khmer, Inter",
  Mymr: "Noto Sans Myanmar, Inter", Ethi: "Noto Sans Ethiopic, Inter", Sinh: "Noto Sans Sinhala, Inter", Tibt: "Noto Serif Tibetan, Inter",
  Sign: "Caption first, signer video, transcript"
};

export function normalizeLanguageTag(input) {
  const raw = String(input || "").trim();
  if (!raw) return "hi-IN";
  const compact = raw.replace(/[\s_-]+/g, "").toLowerCase();
  if (LANGUAGE_ALIASES[compact]) return LANGUAGE_ALIASES[compact];
  const byName = WORLD_LANGUAGES.find((l) => l.name.toLowerCase() === raw.toLowerCase() || l.nativeName.toLowerCase() === raw.toLowerCase());
  if (byName) return byName.bcp47;
  const parts = raw.replace(/_/g, "-").split("-").filter(Boolean);
  if (!parts.length) return "hi-IN";
  parts[0] = parts[0].toLowerCase();
  for (let i = 1; i < parts.length; i++) {
    if (parts[i].length === 4) parts[i] = parts[i][0].toUpperCase() + parts[i].slice(1).toLowerCase();
    else if (parts[i].length === 2 || /^[0-9]{3}$/.test(parts[i])) parts[i] = parts[i].toUpperCase();
    else parts[i] = parts[i].toLowerCase();
  }
  return parts.join("-");
}

export function getLanguage(input) {
  const tag = normalizeLanguageTag(input);
  const base = tag.split("-")[0];
  const exact = WORLD_LANGUAGES.find((l) => l.bcp47.toLowerCase() === tag.toLowerCase());
  const byCode = WORLD_LANGUAGES.find((l) => l.code === base);
  if (exact || byCode) return { ...(exact || byCode), requestedTag: tag, bcp47: tag, registered: true };
  const scriptPart = tag.split("-").find((p) => p.length === 4);
  const script = scriptPart || "Latn";
  return {
    code: base, name: "Custom ISO language " + base, nativeName: base, script,
    direction: RTL_SCRIPTS.has(script) ? "rtl" : "ltr", region: "Long-tail registry", tier: "C",
    locale: tag, bcp47: tag, requestedTag: tag, registered: false,
    registryRule: "Accepted as ISO 639 or BCP 47 tag. Add native name, script, voice and reviewer before premium production."
  };
}

export function searchLanguages(query, limit) {
  const q = String(query || "").trim().toLowerCase();
  const rawLimit = limit === undefined ? 50 : Number(limit); const max = Number.isFinite(rawLimit) ? Math.max(0, Math.min(100, Math.floor(rawLimit))) : 50;
  if (!q) return WORLD_LANGUAGES.slice(0, max);
  return WORLD_LANGUAGES.filter((l) => [l.code, l.name, l.nativeName, l.region, l.script, l.bcp47].join(" ").toLowerCase().includes(q)).slice(0, max);
}

export function languageStats() {
  const byTier = {};
  const byDirection = {};
  const byScript = {};
  for (const l of WORLD_LANGUAGES) {
    byTier[l.tier] = (byTier[l.tier] || 0) + 1;
    byDirection[l.direction] = (byDirection[l.direction] || 0) + 1;
    byScript[l.script] = (byScript[l.script] || 0) + 1;
  }
  return { registeredLanguages: WORLD_LANGUAGES.length, localeVariants: LOCALE_VARIANTS.length, byTier, byDirection, scripts: Object.keys(byScript).length, byScript, rule: "Registry accepts any additional ISO 639-3 or BCP 47 tag as Tier C until native voice and reviewer are added." };
}

function textExpansion(lang) {
  if (["de","nl","fi","ru","uk","pl","cs","hu"].includes(lang.code)) return 1.25;
  if (["ar","fa","ur","he","ps","ckb"].includes(lang.code) || lang.direction === "rtl") return 1.15;
  if (["zh","ja","ko","yue","cmn"].includes(lang.code)) return 0.72;
  if (["hi","mr","bn","ta","te","kn","ml","gu","pa","or","as"].includes(lang.code)) return 1.12;
  return 1.08;
}

export function languageSupportProfile(input) {
  const lang = getLanguage(input);
  const tier = LANGUAGE_TIERS.find((t) => t.id === lang.tier) || LANGUAGE_TIERS[2];
  const isSign = lang.tier === "S" || lang.script === "Sign";
  const cjk = ["Hans","Hant","Jpan","Kore"].includes(lang.script);
  return {
    ...lang,
    tierName: tier.name,
    promise: tier.promise,
    review: tier.review,
    fontStack: SCRIPT_FONTS[lang.script] || "Noto Sans, Inter, Arial",
    html: { lang: lang.bcp47, dir: lang.direction, unicodeBidi: lang.direction === "rtl" ? "isolate" : "normal" },
    scriptPlan: {
      nativeScript: lang.script,
      transliteration: lang.direction === "rtl" || lang.tier !== "A" ? "Optional transliteration track for review and search" : "Only when user asks Roman script",
      lineBreaking: cjk ? "CJK line break, no spaces required, shorter caption lines" : lang.script === "Thai" || lang.script === "Laoo" || lang.script === "Khmr" ? "Dictionary based line breaking, no word space assumption" : "Word based line breaking",
      textExpansionFactor: textExpansion(lang)
    },
    speech: {
      stt: WHISPER_CODES.has(lang.code) ? "Whisper route available, verify dialect and names" : "Provider STT or human transcript route",
      tts: isSign ? "No TTS. Signer video plus captions and transcript" : lang.tier === "A" ? "ElevenLabs, Azure Speech, Google TTS provider chain" : lang.tier === "B" ? "Azure Speech, Google TTS, regional voice provider chain" : "Subtitle first, regional lingua franca voice only with approval, native voice onboarding queue",
      voiceClone: "Consent required. Clone only creator or licensed voice. Keep pronunciation lexicon locked.",
      pronunciation: "Brand terms, names, numbers, currency and CTA pronunciation checked before render"
    },
    translation: {
      method: "Native rewrite first, not word to word translation",
      checks: ["back translation", "idiom check", "brand term lock", "number and currency localization", "date and time localization", "cultural compliance"],
      fallback: lang.tier === "C" ? "Pivot through regional major language plus native reviewer" : "Second model or provider comparison"
    },
    captions: {
      formats: ["WebVTT", "SRT", "ASS for styled burn-in"],
      maxCharsPerLine: cjk ? 16 : lang.direction === "rtl" ? 36 : 42,
      maxLines: 2,
      direction: lang.direction,
      rtlRule: lang.direction === "rtl" ? "RTL layout, joined characters, punctuation and numeral direction audit" : "LTR layout",
      wordHighlight: lang.direction === "rtl" ? "Right to left word highlight" : "Left to right word highlight"
    },
    dubbing: {
      route: isSign ? "Sign language interpretation track" : lang.tier === "A" ? "Dubbing plus optional lip sync" : lang.tier === "B" ? "Dubbing or voiceover, lip sync only after QA" : "Subtitles first, dubbing after native voice approval",
      timing: "Script length adjusted by text expansion factor " + textExpansion(lang),
      music: "Preserve music and effects stem, duck under new voice"
    },
    website: {
      route: "/{locale}/ pages, hreflang, localized metadata, RTL layout flip when needed",
      seo: ["title", "description", "OpenGraph", "hreflang", "sitemap locale", "structured data inLanguage"]
    },
    qa: {
      threshold: lang.tier === "A" ? 95 : lang.tier === "B" ? 92 : 90,
      checks: ["native meaning", "script correctness", "pronunciation", "caption timing", "RTL or line break", "brand lock", "CTA clarity", "cultural safety", "metadata"],
      blocker: lang.tier === "C" || isSign ? "Native or community reviewer required for premium publish" : "Human approval required"
    }
  };
}

export const LANGUAGE_WAVES = [
  { wave: 1, name: "Revenue markets", targets: ["hi-IN","hi-Latn-IN","en-IN","en-US","ar-AE","ur-PK","es-MX","pt-BR","id-ID","bn-IN","ta-IN","te-IN","mr-IN","gu-IN","pa-IN","kn-IN","ml-IN"] },
  { wave: 2, name: "Global scale", targets: ["fr-FR","de-DE","it-IT","nl-NL","ru-RU","tr-TR","fa-IR","vi-VN","th-TH","ja-JP","ko-KR","zh-Hans-CN","zh-Hant-TW","yue-Hant-HK","fil-PH","ms-MY","sw-KE","ha-NG","yo-NG","am-ET"] },
  { wave: 3, name: "Regional depth", targets: ["or-IN","as-IN","ne-NP","si-LK","my-MM","km-KH","lo-LA","ps-AF","ckb-Arab-IQ","arz-EG","ary-MA","apc-LB","uk-UA","pl-PL","ro-RO","el-GR","he-IL","az-Latn-AZ","kk-KZ","uz-Latn-UZ"] },
  { wave: 4, name: "Long-tail registry", targets: ["all_remaining_registered", "custom_iso6393_bcp47_on_demand", "sign_languages_by_market"] }
];

export function detectLanguagesFromBrief(brief) {
  const text = String(brief || "").toLowerCase();
  if (text.includes("all world language") || text.includes("all languages") || text.includes("har language") || text.includes("sab language") || text.includes("world language")) return { all: true, targets: ["all"] };
  const hits = [];
  for (const alias of Object.keys(LANGUAGE_ALIASES)) if (text.includes(alias.toLowerCase())) hits.push(LANGUAGE_ALIASES[alias]);
  for (const lang of WORLD_LANGUAGES) {
    if (lang.name.length > 3 && text.includes(lang.name.toLowerCase())) hits.push(lang.bcp47);
  }
  return { all: false, targets: Array.from(new Set(hits)).slice(0, 30) };
}

export function planLanguagePack(input) {
  const source = languageSupportProfile(input.sourceLanguage || input.source || "hi-IN");
  let requested = input.targetLanguages || input.languages || input.targets || null;
  if (typeof requested === "string") requested = requested.split(",").map((x) => x.trim()).filter(Boolean);
  const detected = detectLanguagesFromBrief(input.brief || "");
  if (!requested && detected.targets.length) requested = detected.targets;
  if (!requested && input.language) requested = [input.language];
  if (!requested || !requested.length) requested = LANGUAGE_WAVES[0].targets.slice(0, 6);
  const allWorld = requested.includes("all") || requested.includes("all_world_languages") || detected.all;
  const requestedBatch = Number(input.batchSize || 24); const batchCap = input.internalOverride ? WORLD_LANGUAGES.length : 24; const batchSize = Number.isFinite(requestedBatch) ? Math.max(1, Math.min(batchCap, Math.floor(requestedBatch))) : 24;
  const targetTags = allWorld ? WORLD_LANGUAGES.map((l) => l.bcp47) : Array.from(new Set(requested.map(normalizeLanguageTag)));
  const firstBatchTags = targetTags.slice(0, batchSize);
  const mode = input.languageMode || input.mode || (String(input.brief || "").toLowerCase().includes("dub") ? "dubbing" : String(input.brief || "").toLowerCase().includes("subtitle") ? "subtitles" : String(input.brief || "").toLowerCase().includes("website") ? "website_i18n" : "native_first");
  const packs = firstBatchTags.map((tag) => {
    const profile = languageSupportProfile(tag);
    return {
      tag: profile.bcp47,
      language: profile.name,
      nativeName: profile.nativeName,
      tier: profile.tier,
      script: profile.script,
      direction: profile.direction,
      mode,
      outputs: mode === "website_i18n"
        ? ["localized website route", "hero video captions", "metadata", "hreflang", "CTA"]
        : mode === "subtitles"
          ? ["WebVTT", "SRT", "burned captions", "cover text", "metadata"]
          : ["native script", "voice track", "WebVTT", "SRT", "cover text", "caption post", "metadata", "publish variant"],
      profile,
      files: ["languages/" + profile.bcp47 + "/script.md", "languages/" + profile.bcp47 + "/voice.wav", "languages/" + profile.bcp47 + "/captions.vtt", "languages/" + profile.bcp47 + "/captions.srt", "languages/" + profile.bcp47 + "/metadata.json", "languages/" + profile.bcp47 + "/qa.json"],
      status: profile.tier === "C" || profile.tier === "S" ? "queued_native_review" : "ready_for_generation"
    };
  });
  return {
    source: { tag: source.bcp47, language: source.name, script: source.script, direction: source.direction },
    mode,
    allWorld,
    totalRequested: targetTags.length,
    firstBatch: packs.length,
    remainingQueued: Math.max(targetTags.length - packs.length, 0),
    batchSize,
    waves: LANGUAGE_WAVES,
    packs,
    brainLocks: {
      doNotTranslate: input.doNotTranslate || ["LUXOR9", "Luxor9.ai", "Luxor9.com"],
      pronunciationLexicon: input.pronunciationLexicon || { LUXOR9: "Luxor Nine", Takat: "Takat" },
      brandKit: "Same logo, colors, face, wardrobe, offer and CTA meaning in every language",
      flow: "Same daily flow. Language is a variant dimension, not a brand restart."
    },
    workerPlan: [
      { step: "detect_source", detail: "Whisper or provider STT with language identification" },
      { step: "native_rewrite", detail: "Rewrite hook, proof and CTA natively for each target" },
      { step: "voice", detail: "Provider chain by tier, consent based voice clone" },
      { step: "captions", detail: "WebVTT, SRT, ASS with script and RTL rules" },
      { step: "render_variants", detail: "HTML, Remotion, HyperFrames or video model variant per language" },
      { step: "qa", detail: "Meaning, script, pronunciation, timing, brand, cultural safety" },
      { step: "approval", detail: "Human approval per market before publish" },
      { step: "publish_metadata", detail: "Localized title, caption, hashtags, alt text, hreflang for website" }
    ],
    honestLimit: "All world languages means every language can enter the registry and workflow. Native voice quality depends on tier, provider coverage and reviewer availability. Tier C and sign languages are not promised as instant premium dubbing."
  };
}

export function languageQaAudit(input = {}) {
  const profile = languageSupportProfile(input.language || input.tag || "hi-IN");
  const checks = input.checks || {};
  const weights = { nativeMeaning: 22, script: 16, pronunciation: 16, captionTiming: 14, layoutDirection: 10, brandLock: 10, cta: 6, culturalSafety: 6 };
  let score = 0;
  const detail = {};
  const missing = [];
  for (const key of Object.keys(weights)) {
    if (checks[key] === undefined || checks[key] === null || checks[key] === "") { missing.push(key); detail[key] = null; continue; }
    const value = Number(checks[key]);
    if (!Number.isFinite(value)) { missing.push(key); detail[key] = null; continue; }
    const normalized = Math.max(0, Math.min(1, value > 1 ? value / 100 : value));
    detail[key] = Math.round(normalized * weights[key]);
    score += detail[key];
  }
  const incomplete = missing.length > 0;
  const finalScore = incomplete ? null : Math.max(0, Math.min(100, score));
  return { language: profile.bcp47, tier: profile.tier, score: finalScore, threshold: profile.qa.threshold, pass: !incomplete && finalScore >= profile.qa.threshold, incomplete, missing, detail, blockers: incomplete ? ["Missing QA checks: " + missing.join(", ")] : finalScore >= profile.qa.threshold ? [] : profile.qa.checks, review: profile.review };
}
