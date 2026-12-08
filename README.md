# Dr. XYZ, Farrukhabad: campaign website

React + Tailwind CSS + Firebase (Auth, Firestore, Hosting). Runs on the free Spark plan.

## Setup (एक बार)

1. https://console.firebase.google.com पर नया project बनाएँ।
2. **Authentication > Sign-in method**: `Anonymous` और `Email/Password` दोनों Enable करें।
3. **Firestore Database > Create database** (Production mode, region `asia-south1`)।
4. **Project settings > Your apps > Web (`</>`)**: config values कॉपी करें।
5. `.env.example` को `.env` नाम से कॉपी करके values भरें।
6. Rules और index publish करें, फिर website चलाएँ:

```bash
npm install
npm install -g firebase-tools
firebase login
firebase use --add                      # अपना project चुनें
firebase deploy --only firestore        # rules + index (ज़रूरी)
npm run dev                             # local test
```

## Admin बनाना (सिर्फ़ एक व्यक्ति, हाथ से)

1. **Authentication > Users > Add user**: email और मज़बूत password डालें। User UID कॉपी करें।
2. **Firestore > Start collection**: collection ID `admins`, document ID = वही UID, एक field जैसे `role` = `admin`।
3. Website पर `/#/admin` खोलकर login करें।

`admins` में website से कोई कुछ नहीं लिख सकता, इसलिए नया admin सिर्फ़ Firebase console से ही बनेगा।

## Live करना

```bash
npm run build
firebase deploy
```

## क्या कहाँ बदलें

| काम | File |
| --- | --- |
| नाम, फ़ोन, social links, सारा text | `src/data/content.js` |
| Portrait photo | `public/` में रखें, `site.portrait` भरें |
| रंग | `src/index.css` |
| कोई section | `src/sections/<Name>.jsx` |
| Admin panel | `src/admin/` |
| Database code | `src/firebase/` |
| Poll options | `content.js` **और** `firestore.rules` के `choices()` दोनों में |

## Data क्या save होता है

| Path | क्या है | कौन लिख सकता है |
| --- | --- | --- |
| `votes/{anonymousId}` | चुना हुआ option, समय | visitor, सिर्फ़ एक बार |
| `stats/poll` | कुल गिनती | vote के साथ सिर्फ़ +1 |
| `posts` | news, video, photo | सिर्फ़ admin |
| `settings/site` | poll open / results visible | सिर्फ़ admin |

## सीमाएँ (ज़रूर पढ़ें)

- **एक browser = एक vote**, एक व्यक्ति = एक vote नहीं। Incognito या browser data साफ़ करके दोबारा vote हो सकता है।
  Bots रोकने के लिए App Check (reCAPTCHA v3) लगाएँ: `.env` में `VITE_RECAPTCHA_SITE_KEY`, फिर console में enforce करें।
- Free plan की रोज़ाना read/write limit है। बड़े प्रचार से पहले console में Usage देखें।
- सारी गिनती एक ही document में है। एक साथ बहुत सारे votes आने पर कुछ fail हो सकते हैं;
  तब counter को कई हिस्सों (shards) में बाँटना होगा।
- Photo compress होकर Firestore में जाती है; video YouTube link से।
- **चुनाव नियम:** ऑनलाइन राजनीतिक विज्ञापन के लिए ECI/MCMC pre-certification और मतदान से पहले 48 घंटे की
  पाबंदी (RP Act धारा 126) लागू हो सकती है। Poll और results admin panel से बंद किए जा सकते हैं।
  Launch से पहले किसी election-law जानकार से पूछ लें।
