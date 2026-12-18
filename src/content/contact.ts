// Text of the contact, privacy and "page not found" pages.
const en = {
  contact: {
    heading: 'Contact Chanakya Cement Products',
    intro: 'WhatsApp or a call is quickest. Tell us the length, height and place of your wall.',
    formHeading: 'Send a message',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    hours: 'Hours'
  },
  privacy: {
    heading: 'Privacy',
    intro: 'What this website collects, why, and how to have it removed.',
    updated: 'Last updated: 17 December 2026',
    formHeading: 'When you send the contact form',
    form: 'We receive the name, phone number and message you type, and your email address if you give one. We use them to answer your enquiry and prepare your price.',
    emailjs: 'The message reaches our inbox through EmailJS, a service that sends emails for websites.',
    sheet: 'We also keep a copy in a Google Sheet, so that no enquiry is lost.',
    calcHeading: 'When you use the price calculator',
    calc: 'What you type stays on your own phone or computer. It reaches us only if you press the WhatsApp button and send the message.',
    callHeading: 'When you call or use WhatsApp',
    call: 'We see your number and whatever you tell us. WhatsApp also handles your messages under its own privacy policy.',
    visitHeading: 'When you only visit',
    visit: 'Our hosting company, Vercel, handles technical details such as your IP address in order to show you the pages.',
    analytics:
      'We use Google Analytics to count visits, and taps on the call and WhatsApp buttons. It stores cookies on your device. We do not send it your name, phone number or message.',
    rightsHeading: 'To see, correct or delete your details',
    /** Wrapped around the phone number and the email address */
    rights: ['Call Chanakya Cement Products on ', ' or write to ', '.']
  },
  notFound: {
    heading: 'This page does not exist',
    text: ['The link may be old. Go to the ', 'homepage', ', see the ', 'price page', ', or ask us directly.']
  }
};

// HINDI COPY: needs review by a native speaker before launch (see OWNER-TODO.md).
const hi: typeof en = {
  contact: {
    heading: 'Chanakya Cement Products से संपर्क करें',
    intro: 'WhatsApp या कॉल सबसे जल्दी है। अपनी दीवार की लंबाई, ऊँचाई और जगह बताइए।',
    formHeading: 'मैसेज भेजिए',
    phone: 'फ़ोन',
    email: 'ईमेल',
    address: 'पता',
    hours: 'समय'
  },
  privacy: {
    heading: 'प्राइवेसी',
    intro: 'यह वेबसाइट क्या जानकारी लेती है, क्यों लेती है, और उसे कैसे हटवाएँ।',
    updated: 'आख़िरी बदलाव: 17 दिसंबर 2026',
    formHeading: 'जब आप संपर्क फ़ॉर्म भेजते हैं',
    form: 'हमें आपका लिखा नाम, फ़ोन नंबर और मैसेज मिलता है, और अगर आप दें तो आपका ईमेल भी। इनसे हम आपकी पूछताछ का जवाब देते हैं और आपका रेट तैयार करते हैं।',
    emailjs: 'मैसेज EmailJS के ज़रिए हमारे इनबॉक्स तक पहुँचता है। यह वेबसाइटों से ईमेल भेजने वाली एक सर्विस है।',
    sheet: 'हम उसकी एक कॉपी Google Sheet में भी रखते हैं, ताकि कोई पूछताछ छूट न जाए।',
    calcHeading: 'जब आप रेट कैलकुलेटर इस्तेमाल करते हैं',
    calc: 'आप जो भरते हैं वह आपके अपने फ़ोन या कंप्यूटर पर ही रहता है। वह हम तक तभी पहुँचता है जब आप WhatsApp बटन दबाकर मैसेज भेजते हैं।',
    callHeading: 'जब आप कॉल या WhatsApp करते हैं',
    call: 'हमें आपका नंबर और आपकी बताई बातें दिखती हैं। WhatsApp आपके मैसेज अपनी प्राइवेसी पॉलिसी के हिसाब से संभालता है।',
    visitHeading: 'जब आप सिर्फ़ वेबसाइट देखते हैं',
    visit: 'पेज दिखाने के लिए हमारी होस्टिंग कंपनी Vercel आपके IP पते जैसी तकनीकी जानकारी इस्तेमाल करती है।',
    analytics:
      'वेबसाइट पर आने वालों को, और कॉल व WhatsApp बटन दबाने को गिनने के लिए हम Google Analytics इस्तेमाल करते हैं। यह आपके डिवाइस में कुकीज़ रखता है। हम उसे आपका नाम, फ़ोन नंबर या मैसेज नहीं भेजते।',
    rightsHeading: 'अपनी जानकारी देखने, ठीक कराने या हटवाने के लिए',
    rights: ['Chanakya Cement Products को ', ' पर कॉल कीजिए या ', ' पर लिखिए।']
  },
  notFound: {
    heading: 'यह पेज नहीं मिला',
    text: ['हो सकता है लिंक पुराना हो। ', 'मुख्य पेज', ' पर जाइए, ', 'रेट का पेज', ' देखिए, या हमें सीधे कॉल या WhatsApp कीजिए।']
  }
};

export const contactText = { en, hi };
