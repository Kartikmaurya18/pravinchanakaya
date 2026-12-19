// Districts in the calculator's list, grouped by state. [English, Hindi].
// States in order of where most visitors come from: UP, Bihar, Jharkhand, MP.
// Listing a district does not mean we deliver there: the price page says to ask first.
type Name = readonly [string, string];

/** Districts next to Varanasi, where the yard is. Shown first in the list; the same names stay in the UP list too. */
export const NEARBY_DISTRICTS = ['Varanasi', 'Chandauli', 'Mirzapur', 'Bhadohi', 'Jaunpur', 'Ghazipur'] as const;

export const districts: readonly { state: Name; names: readonly Name[] }[] = [
  {
    state: ['Uttar Pradesh', 'उत्तर प्रदेश'],
    names: [
      ['Agra', 'आगरा'], ['Aligarh', 'अलीगढ़'], ['Ambedkar Nagar', 'अंबेडकर नगर'], ['Amethi', 'अमेठी'],
      ['Amroha', 'अमरोहा'], ['Auraiya', 'औरैया'], ['Ayodhya', 'अयोध्या'], ['Azamgarh', 'आज़मगढ़'],
      ['Baghpat', 'बागपत'], ['Bahraich', 'बहराइच'], ['Ballia', 'बलिया'], ['Balrampur', 'बलरामपुर'],
      ['Banda', 'बाँदा'], ['Barabanki', 'बाराबंकी'], ['Bareilly', 'बरेली'], ['Basti', 'बस्ती'],
      ['Bhadohi', 'भदोही'], ['Bijnor', 'बिजनौर'], ['Budaun', 'बदायूँ'], ['Bulandshahr', 'बुलंदशहर'],
      ['Chandauli', 'चंदौली'], ['Chitrakoot', 'चित्रकूट'], ['Deoria', 'देवरिया'], ['Etah', 'एटा'],
      ['Etawah', 'इटावा'], ['Farrukhabad', 'फ़र्रुख़ाबाद'], ['Fatehpur', 'फ़तेहपुर'], ['Firozabad', 'फ़िरोज़ाबाद'],
      ['Gautam Buddh Nagar', 'गौतम बुद्ध नगर'], ['Ghaziabad', 'ग़ाज़ियाबाद'], ['Ghazipur', 'ग़ाज़ीपुर'], ['Gonda', 'गोंडा'],
      ['Gorakhpur', 'गोरखपुर'], ['Hamirpur', 'हमीरपुर'], ['Hapur', 'हापुड़'], ['Hardoi', 'हरदोई'],
      ['Hathras', 'हाथरस'], ['Jalaun', 'जालौन'], ['Jaunpur', 'जौनपुर'], ['Jhansi', 'झाँसी'],
      ['Kannauj', 'कन्नौज'], ['Kanpur Dehat', 'कानपुर देहात'], ['Kanpur Nagar', 'कानपुर नगर'], ['Kasganj', 'कासगंज'],
      ['Kaushambi', 'कौशांबी'], ['Kushinagar', 'कुशीनगर'], ['Lakhimpur Kheri', 'लखीमपुर खीरी'], ['Lalitpur', 'ललितपुर'],
      ['Lucknow', 'लखनऊ'], ['Maharajganj', 'महराजगंज'], ['Mahoba', 'महोबा'], ['Mainpuri', 'मैनपुरी'],
      ['Mathura', 'मथुरा'], ['Mau', 'मऊ'], ['Meerut', 'मेरठ'], ['Mirzapur', 'मिर्ज़ापुर'],
      ['Moradabad', 'मुरादाबाद'], ['Muzaffarnagar', 'मुज़फ़्फ़रनगर'], ['Pilibhit', 'पीलीभीत'], ['Pratapgarh', 'प्रतापगढ़'],
      ['Prayagraj', 'प्रयागराज'], ['Raebareli', 'रायबरेली'], ['Rampur', 'रामपुर'], ['Saharanpur', 'सहारनपुर'],
      ['Sambhal', 'संभल'], ['Sant Kabir Nagar', 'संत कबीर नगर'], ['Shahjahanpur', 'शाहजहाँपुर'], ['Shamli', 'शामली'],
      ['Shravasti', 'श्रावस्ती'], ['Siddharthnagar', 'सिद्धार्थनगर'], ['Sitapur', 'सीतापुर'], ['Sonbhadra', 'सोनभद्र'],
      ['Sultanpur', 'सुल्तानपुर'], ['Unnao', 'उन्नाव'], ['Varanasi', 'वाराणसी']
    ]
  },
  {
    state: ['Bihar', 'बिहार'],
    names: [
      ['Araria', 'अररिया'], ['Arwal', 'अरवल'], ['Aurangabad', 'औरंगाबाद'], ['Banka', 'बाँका'],
      ['Begusarai', 'बेगूसराय'], ['Bhagalpur', 'भागलपुर'], ['Bhojpur', 'भोजपुर'], ['Buxar', 'बक्सर'],
      ['Darbhanga', 'दरभंगा'], ['East Champaran', 'पूर्वी चंपारण'], ['Gaya', 'गया'], ['Gopalganj', 'गोपालगंज'],
      ['Jamui', 'जमुई'], ['Jehanabad', 'जहानाबाद'], ['Kaimur', 'कैमूर'], ['Katihar', 'कटिहार'],
      ['Khagaria', 'खगड़िया'], ['Kishanganj', 'किशनगंज'], ['Lakhisarai', 'लखीसराय'], ['Madhepura', 'मधेपुरा'],
      ['Madhubani', 'मधुबनी'], ['Munger', 'मुंगेर'], ['Muzaffarpur', 'मुज़फ़्फ़रपुर'], ['Nalanda', 'नालंदा'],
      ['Nawada', 'नवादा'], ['Patna', 'पटना'], ['Purnia', 'पूर्णिया'], ['Rohtas', 'रोहतास'],
      ['Saharsa', 'सहरसा'], ['Samastipur', 'समस्तीपुर'], ['Saran', 'सारण'], ['Sheikhpura', 'शेखपुरा'],
      ['Sheohar', 'शिवहर'], ['Sitamarhi', 'सीतामढ़ी'], ['Siwan', 'सीवान'], ['Supaul', 'सुपौल'],
      ['Vaishali', 'वैशाली'], ['West Champaran', 'पश्चिमी चंपारण']
    ]
  },
  {
    state: ['Jharkhand', 'झारखंड'],
    names: [
      ['Bokaro', 'बोकारो'], ['Chatra', 'चतरा'], ['Deoghar', 'देवघर'], ['Dhanbad', 'धनबाद'],
      ['Dumka', 'दुमका'], ['East Singhbhum', 'पूर्वी सिंहभूम'], ['Garhwa', 'गढ़वा'], ['Giridih', 'गिरिडीह'],
      ['Godda', 'गोड्डा'], ['Gumla', 'गुमला'], ['Hazaribagh', 'हज़ारीबाग़'], ['Jamtara', 'जामताड़ा'],
      ['Khunti', 'खूँटी'], ['Koderma', 'कोडरमा'], ['Latehar', 'लातेहार'], ['Lohardaga', 'लोहरदगा'],
      ['Pakur', 'पाकुड़'], ['Palamu', 'पलामू'], ['Ramgarh', 'रामगढ़'], ['Ranchi', 'राँची'],
      ['Sahebganj', 'साहेबगंज'], ['Seraikela Kharsawan', 'सरायकेला खरसावाँ'], ['Simdega', 'सिमडेगा'],
      ['West Singhbhum', 'पश्चिमी सिंहभूम']
    ]
  },
  {
    state: ['Madhya Pradesh', 'मध्य प्रदेश'],
    names: [
      ['Agar Malwa', 'आगर मालवा'], ['Alirajpur', 'अलीराजपुर'], ['Anuppur', 'अनूपपुर'], ['Ashoknagar', 'अशोकनगर'],
      ['Balaghat', 'बालाघाट'], ['Barwani', 'बड़वानी'], ['Betul', 'बैतूल'], ['Bhind', 'भिंड'],
      ['Bhopal', 'भोपाल'], ['Burhanpur', 'बुरहानपुर'], ['Chhatarpur', 'छतरपुर'], ['Chhindwara', 'छिंदवाड़ा'],
      ['Damoh', 'दमोह'], ['Datia', 'दतिया'], ['Dewas', 'देवास'], ['Dhar', 'धार'],
      ['Dindori', 'डिंडोरी'], ['Guna', 'गुना'], ['Gwalior', 'ग्वालियर'], ['Harda', 'हरदा'],
      ['Indore', 'इंदौर'], ['Jabalpur', 'जबलपुर'], ['Jhabua', 'झाबुआ'], ['Katni', 'कटनी'],
      ['Khandwa', 'खंडवा'], ['Khargone', 'खरगोन'], ['Maihar', 'मैहर'], ['Mandla', 'मंडला'],
      ['Mandsaur', 'मंदसौर'], ['Mauganj', 'मऊगंज'], ['Morena', 'मुरैना'], ['Narmadapuram', 'नर्मदापुरम'],
      ['Narsinghpur', 'नरसिंहपुर'], ['Neemuch', 'नीमच'], ['Niwari', 'निवाड़ी'], ['Pandhurna', 'पांढुर्णा'],
      ['Panna', 'पन्ना'], ['Raisen', 'रायसेन'], ['Rajgarh', 'राजगढ़'], ['Ratlam', 'रतलाम'],
      ['Rewa', 'रीवा'], ['Sagar', 'सागर'], ['Satna', 'सतना'], ['Sehore', 'सीहोर'],
      ['Seoni', 'सिवनी'], ['Shahdol', 'शहडोल'], ['Shajapur', 'शाजापुर'], ['Sheopur', 'श्योपुर'],
      ['Shivpuri', 'शिवपुरी'], ['Sidhi', 'सीधी'], ['Singrauli', 'सिंगरौली'], ['Tikamgarh', 'टीकमगढ़'],
      ['Ujjain', 'उज्जैन'], ['Umaria', 'उमरिया'], ['Vidisha', 'विदिशा']
    ]
  }
];
