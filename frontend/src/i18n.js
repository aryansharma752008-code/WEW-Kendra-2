import i18n from "i18next";
import { initReactI18next } from "react-i18next";
export const langs = {
  en: "English",
  hi: "हिन्दी",
  bn: "বাংলা",
  ta: "தமிழ்",
  te: "తెలుగు",
  mr: "मराठी",
  gu: "ગુજરાતી",
  pa: "ਪੰਜਾਬੀ",
  ml: "മലയാളം",
  kn: "ಕನ್ನಡ",
  or: "ଓଡ଼ିଆ",
  as: "অসমীয়া",
  ur: "اردو",
};
const regional = [
  "সারাংশ|ঝুঁকির মানচিত্র|বিজ্ঞপ্তি|জরুরি সাহায্য",
  "கண்ணோட்டம்|ஆபத்து வரைபடம்|அறிவிப்புகள்|அவசர உதவி",
  "అవలోకనం|ప్రమాద పటం|ప్రకటనలు|అత్యవసర సహాయం",
  "आढावा|जोखीम नकाशा|सूचना|आपत्कालीन मदत",
  "ઝાંખી|જોખમ નકશો|સૂચનાઓ|કટોકટી મદદ",
  "ਸੰਖੇਪ|ਜੋਖਮ ਨਕਸ਼ਾ|ਸੂਚਨਾਵਾਂ|ਐਮਰਜੈਂਸੀ ਮਦਦ",
  "അവലോകനം|അപകട ഭൂപടം|അറിയിപ്പുകൾ|അടിയന്തര സഹായം",
  "ಅವಲೋಕನ|ಅಪಾಯ ನಕ್ಷೆ|ಸೂಚನೆಗಳು|ತುರ್ತು ಸಹಾಯ",
  "ସାରାଂଶ|ବିପଦ ମାନଚିତ୍ର|ସୂଚନା|ଜରୁରୀ ସହାୟତା",
  "সাৰাংশ|বিপদৰ মানচিত্ৰ|জাননী|জৰুৰী সহায়",
  "جائزہ|خطرے کا نقشہ|اطلاعات|ہنگامی مدد",
];
const hi = {};
for (const pair of `Overview|अवलोकन
City risk map|जोखिम मानचित्र
Notifications|सूचनाएँ
Report an issue|समस्या दर्ज करें
AI assistant|एआई सहायक
My profile|मेरी प्रोफ़ाइल
Flood simulator|बाढ़ सिम्युलेटर
Personal guidance|व्यक्तिगत मार्गदर्शन
Emergency help|आपातकालीन सहायता
Resources|संसाधन
AI agents|एआई एजेंट
Command center|कमांड सेंटर
Analytics|विश्लेषण
Administration|प्रशासन
Settings & help|सेटिंग और सहायता
Monitoring|निगरानी
Citizen services|नागरिक सेवाएँ
Intelligence|विश्लेषण
Demo data|डेमो डेटा
Demo alert|डेमो चेतावनी
Flood risk|बाढ़ जोखिम
Waterlogging|जलभराव
Rainfall|वर्षा
River level|नदी का स्तर
High|उच्च
Critical|गंभीर
Low|कम
Moderate|मध्यम
Open map|मानचित्र खोलें
Rainfall forecast|वर्षा पूर्वानुमान
Temperature|तापमान
Humidity|नमी
Wind|हवा
Sign in|साइन इन
Sign out|साइन आउट
Create account|खाता बनाएँ
Save|सहेजें
Cancel|रद्द करें
Location|स्थान
Search city or town|शहर या कस्बा खोजें
All states|सभी राज्य
All districts|सभी ज़िले
Save location|स्थान सहेजें
Saved locations|सहेजे गए स्थान
Choose location|स्थान चुनें
Email|ईमेल
Password|पासवर्ड
Name|नाम
Household size|परिवार के सदस्य
Floor|मंज़िल
Accessibility needs|विशेष ज़रूरतें
Alert threshold|चेतावनी सीमा
Change password|पासवर्ड बदलें
Run simulation|सिमुलेशन चलाएँ
Reset|रीसेट
Compare|तुलना करें
Download|डाउनलोड
History|इतिहास
Plan route|मार्ग खोजें
Start|आरंभ
Destination|गंतव्य
Risk zones|जोखिम क्षेत्र
Closed|बंद
New report|नई रिपोर्ट
Title|शीर्षक
Description|विवरण
Category|श्रेणी
Severity|गंभीरता
Submit|जमा करें
Withdraw|वापस लें
Delete|हटाएँ
Edit|संपादित करें
Mark all read|सभी पढ़े गए
Add reminder|अनुस्मारक जोड़ें
Run agent|एजेंट चलाएँ
Run workflow|कार्यप्रवाह चलाएँ
No records yet|अभी कोई रिकॉर्ड नहीं
Dark mode|डार्क मोड
Language|भाषा
Loading|लोड हो रहा है
No results|कोई परिणाम नहीं
Send|भेजें
Training only. No emergency dispatch.|केवल अभ्यास। कोई सहायता दल नहीं भेजा जाएगा।
Call 112|112 पर कॉल करें
Normal weather|सामान्य मौसम
Light rainfall|हल्की बारिश
Moderate rainfall|मध्यम बारिश
Heavy rainfall|भारी बारिश
Extreme rainfall|अत्यधिक बारिश
Urban waterlogging|शहरी जलभराव
Drainage blockage|नाली में रुकावट
River overflow|नदी में उफान
Flash flood|अचानक बाढ़
Widespread flooding|व्यापक बाढ़
Road closure|सड़क बंद
Emergency evacuation|आपातकालीन निकासी
Post-flood recovery|बाढ़ के बाद पुनर्वास
Monitor official updates.|आधिकारिक अपडेट देखें।
Prepare essentials and check drains from a safe distance.|ज़रूरी सामान तैयार रखें और सुरक्षित दूरी से नालियाँ देखें।
Avoid low roads. Prepare to move if advised.|नीची सड़कों से बचें। निर्देश मिलने पर निकलने के लिए तैयार रहें।
Follow official evacuation instructions. Never enter floodwater.|निकासी के आधिकारिक निर्देश मानें। बाढ़ के पानी में कभी न जाएँ।
Next 24 hours|अगले 24 घंटे
Next 7 days|अगले 7 दिन
Situation summary|स्थिति का सारांश
Affected areas|प्रभावित क्षेत्र
View all|सभी देखें
Available|उपलब्ध
Scenario|परिदृश्य
Open|खुला
Welcome|स्वागत है
Risk score|जोखिम स्कोर
Flood outlook|बाढ़ का पूर्वानुमान
Run|चलाएँ
Training scenario|अभ्यास परिदृश्य`.split("\n")) {
  let [a, b] = pair.split("|");
  hi[a] = b;
}
const resources = { en: { translation: {} }, hi: { translation: hi } };
regional.forEach(
  (r, i) =>
    (resources[Object.keys(langs)[i + 2]] = {
      translation: Object.fromEntries(
        ["Overview", "City risk map", "Notifications", "Emergency help"].map(
          (k, j) => [k, r.split("|")[j]],
        ),
      ),
    }),
);
i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.lang || "en",
  fallbackLng: "en",
  keySeparator: false,
  interpolation: { escapeValue: false },
});
export default i18n;
i18n.addResourceBundle("hi", "translation", {
  "Below threshold": "सीमा से नीचे",
  Pause: "रोकें",
  Monitor: "निगरानी करें",
  "Rainfall · mm/h": "वर्षा · मिमी/घंटा",
  "Duration · h": "अवधि · घंटे",
  "River level · m": "नदी का स्तर · मीटर",
  "Blockage %": "रुकावट %",
  "Drain capacity · mm/h": "निकासी क्षमता · मिमी/घंटा",
  "Soil saturation %": "मिट्टी की संतृप्ति %",
  "Elevation · m": "ऊँचाई · मीटर",
  "Runoff %": "जल बहाव %",
  "Population exposure %": "प्रभावित जनसंख्या %",
  "Infrastructure vulnerability %": "बुनियादी ढाँचे की संवेदनशीलता %",
  "Citizen profile": "नागरिक प्रोफ़ाइल",
  "User guide": "उपयोग गाइड",
  Assistant: "सहायक",
  Weather: "मौसम",
  "Flood prediction": "बाढ़ पूर्वानुमान",
  "Analytics & recovery": "विश्लेषण और पुनर्वास",
  "Medical help": "चिकित्सा सहायता",
  "Report verification": "रिपोर्ट सत्यापन",
  "Safe route planning": "सुरक्षित मार्ग योजना",
  "Risk assessment": "जोखिम आकलन",
  Notification: "सूचना",
  Vision: "चित्र विश्लेषण",
  "Citizen chatbot": "नागरिक चैटबॉट",
  "Emergency rescue": "आपात बचाव",
  North: "उत्तर",
  Northwest: "उत्तर पश्चिम",
  Northeast: "उत्तर पूर्व",
  West: "पश्चिम",
  Central: "मध्य",
  East: "पूर्व",
  South: "दक्षिण",
  Southwest: "दक्षिण पश्चिम",
  Southeast: "दक्षिण पूर्व",
  School: "विद्यालय",
  Clinic: "क्लिनिक",
  Bridge: "पुल",
  Hospital: "अस्पताल",
  "Medical centre": "चिकित्सा केंद्र",
  "Rescue post": "बचाव चौकी",
  "Community shelter": "सामुदायिक आश्रय",
  "Relief shelter": "राहत शिविर",
  Forecast: "पूर्वानुमान",
  Incident: "घटना",
  Emergency: "आपातकाल",
  Recovery: "पुनर्वास",
  Preparedness: "तैयारी",
  Chat: "बातचीत",
  Auto: "स्वचालित",
  All: "सभी",
  Unread: "अपठित",
  Reminders: "अनुस्मारक",
  "New password": "नया पासवर्ड",
  Verified: "सत्यापित",
  Completed: "पूरा हुआ",
  "Pending review": "समीक्षा लंबित",
  "Pending human verification": "मानव सत्यापन लंबित",
  Rejected: "अस्वीकृत",
  Assigned: "सौंपा गया",
  "In progress": "जारी",
  Resolved: "समाधान हुआ",
  Withdrawn: "वापस लिया",
  Error: "त्रुटि",
  Time: "समय",
  "Local tools only · GPT-6.3 Astra key missing":
    "स्थानीय टूल सक्रिय · GPT-6.3 Astra की कुंजी उपलब्ध नहीं है",
  "Plan household supplies and accessibility": "घर की ज़रूरतों और पहुँच की योजना",
  "Find the right service": "सही सेवा खोजें",
  "Prepare a situation briefing": "स्थिति का सारांश तैयार करें",
  "Inspect precipitation and wind": "वर्षा और हवा जाँचें",
  "Estimate flood and drainage impact": "बाढ़ और जलभराव का आकलन",
  "Review recovery and closures": "पुनर्वास और बंद रास्तों की समीक्षा",
  "Find medical safety references": "चिकित्सा सुरक्षा जानकारी",
  "Flag reports for human review": "मानव समीक्षा हेतु रिपोर्ट जाँचें",
  "Calculate a risk-weighted route": "जोखिम के अनुसार मार्ग चुनें",
  "Explain drivers and uncertainty": "कारण और अनिश्चितता समझें",
  "Evaluate your alert threshold": "चेतावनी सीमा जाँचें",
  "Check facility availability": "सुविधा की उपलब्धता जाँचें",
  "Inspect an uploaded image": "अपलोड किए गए चित्र को जाँचें",
  "Search the safety library": "सुरक्षा जानकारी खोजें",
  "Locate emergency instructions": "आपातकालीन निर्देश खोजें",
});
