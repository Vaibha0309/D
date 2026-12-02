// All content lives here. Each text is [Marathi, English]. Edit freely.
const P={
phone:"9971735429",dob:"2003-06-09",showPhones:true,
ui:{
nav1:["परिचय","Profile"],nav2:["कुंडली","Horoscope"],nav3:["कुटुंब","Family"],nav4:["नातेसंबंध","Relatives"],nav6:["छायाचित्रे","Photos"],h6:["छायाचित्रे","Gallery"],nav5:["संपर्क","Contact"],
inv:["|| श्री गणेशाय नमः ||","|| Shri Ganeshaya Namah ||"],
kumari:["कुमारी","Miss"],name:["अनुष्का","Anushka"],sur:["सतीश दहातोंडे","Satish Dahatonde"],
sub:["संस्कार, शिक्षण आणि कौटुंबिक मूल्ये जपणारी — एका सुंदर नात्याच्या प्रतीक्षेत.","A thoughtful introduction, rooted in family, education and values."],
age:["वय","Age"],yrs:["वर्षे","years"],ht:["उंची","Height"],edu:["शिक्षण","Education"],rashi:["राशी","Rashi"],blood:["रक्तगट","Blood"],
h1:["माझी ओळख","About me"],h2:["जन्म व कुंडली","Birth & horoscope"],h3:["माझे कुटुंब","My family"],h4:["आमचे आप्तेष्ट","Our people"],h5:["संपर्क साधा","Get in touch"],
born:["जन्म","Born"],jp:["जन्मपत्रिका","Janma Patrika"],copy:["कुंडली तपशील कॉपी करा","Copy horoscope details"],copied:["कॉपी झाले","Copied"],
parents:["आई-वडील","Parents"],sibs:["भाऊ","Brothers"],
all:["सर्व","All"],pat:["दहातोंडे (वडिलांकडील)","Dahatonde side"],mat:["कडू (आईकडील)","Kadu side"],oth:["इतर","Other"],
sn:["नातेसंबंधातील आडनावे","Families we are related to"],snLead:["आपले आडनाव आमच्या नातेसंबंधांच्या यादीत आहे का, ते तपासा.","Check whether your surname is on our list of relations."],snPh:["आडनाव लिहा","Type a surname"],
snYes:["यादीत आहे","is on the list"],snNo:["यादीत नाही. कृपया कुटुंबीयांशी संपर्क साधा.","is not on the list. Please speak with the family."],
call:["कॉल करा","Call"],wa:["WhatsApp","WhatsApp"],share:["शेअर करा","Share"],print:["प्रिंट","Print"],pdf:["बायोडाटा PDF","Biodata PDF"],vc:["संपर्क सेव्ह करा","Save contact"],
addr:["पत्ता","Address"],map:["नकाशावर पाहा","Open in Maps"],
fam:["कुटुंबीयांशी संपर्क","Family contact"],linkCopied:["लिंक कॉपी झाली","Link copied"],
note:["या पानावरील संपर्क माहिती कुटुंबाच्या संमतीने सार्वजनिक आहे.","Contact details on this page are public with the family's consent."]},
photos:["assets/photo-1.jpg","assets/photo-2.jpg","assets/photo-3.jpg"],
details:[
[["जात","Community"],["मराठा","Maratha"]],[["धर्म","Religion"],["हिंदू","Hindu"]],[["कुलदैवत","Family deity"],["खंडोबा","Khandoba"]],
[["वर्ण","Complexion"],["गहूवर्ण","Wheatish"]],[["उंची","Height"],["५ फूट ५ इंच","5 ft 5 in"]],[["रक्तगट","Blood group"],["ओ+","O+"]],
[["शिक्षण","Education"],["D. Pharmacy","D. Pharmacy"]],[["जन्म स्थळ","Birth place"],["मुकिंदपूर (नेवासा)","Mukindpur (Nevasa)"]],[["पूर्ण नाव","Full name"],["कुमारी अनुष्का सतीश दहातोंडे","Kumari Anushka Satish Dahatonde"]]],
birth:[["९ जून २००३","9 June 2003"],["सोमवार, पहाटे ५:५५","Monday, 5:55 AM"],["मुकिंदपूर (नेवासा)","Mukindpur (Nevasa)"]],
kundali:[[["राशी","Rashi"],["कन्या","Kanya"]],[["नक्षत्र","Nakshatra"],["ज्येष्ठा","Jyeshtha"]],[["गण","Gan"],["मनुष्य","Manushya"]],[["नाडी","Nadi"],["आद्य","Aadhya"]],[["देवक","Devak"],["मर्यादवेल","Maryadvel"]],[["रासनाव","Rasnaav"],["प्रीती","Preeti"]]],
parents:[
{r:["वडील","Father"],n:["श्री. सतीश गिननदेव दहातोंडे","Satish Ginandev Dahatonde"],p:"9971735429"},
{r:["आई","Mother"],n:["सौ. अरुणा सतीश दहातोंडे","Aruna Satish Dahatonde"]}],
sibs:[
{n:["ओंकार संदीप दहातोंडे","Omkar Sandeep Dahatonde"],t:"Dr."},{n:["वैभव सतीश दहातोंडे","Vaibhav Satish Dahatonde"],t:"Engr."},
{n:["प्रफुल्ल संदीप दहातोंडे","Prafull Sandeep Dahatonde"],t:"Engr."},{n:["रुद्राक्ष प्रमोद दहातोंडे","Rudraksh Pramod Dahatonde"],t:"B Pharm"},
{n:["अक्षद प्रमोद दहातोंडे","Akshad Pramod Dahatonde"],t:""}],
rel:[
{s:"pat",r:["आजोबा","Grandfather"],n:["श्री. गिननदेव त्रिंबक दहातोंडे","Ginandev Trimbak Dahatonde"],p:"9767387531"},
{s:"pat",r:["चुलते","Paternal uncle"],n:["श्री. संदीप गिननदेव दहातोंडे","Sandeep Ginandev Dahatonde"],p:"9850772127"},
{s:"pat",r:["चुलते","Paternal uncle"],n:["श्री. प्रमोद गिननदेव दहातोंडे","Pramod Ginandev Dahatonde"],p:"9850714168"},
{s:"mat",r:["आजोबा","Grandfather"],n:["श्री. मच्छिंद्र शंकर कडू (नेवासा)","Machhindra Shankar Kadu (Nevasa)"],p:"9657831892"},
{s:"mat",r:["मामा","Maternal uncle"],n:["श्री. मारुती मच्छिंद्र कडू (नेवासा)","Maruti Machhindra Kadu (Nevasa)"]},
{s:"mat",r:["मामा","Maternal uncle"],n:["श्री. बाळासाहेब मच्छिंद्र कडू (नेवासा)","Balasaheb Machhindra Kadu (Nevasa)"]},
{s:"oth",r:["काका","Uncle"],n:["श्री. सुभाष ज्ञानदेव सोनवणे (हिंगोणी)","Subhash Dyanadev Sonawane (Hingoni)"],p:"9552969403"}],
surnames:[["गाडे","Gade"],["कडू","Kadu"],["कल्हापूरे","Kalhapure"],["दरंदले","Darandale"],["शेटे","Shete"],["चौधरी","Chaudhari"],["भालदंड","Bhaldand"],["मरकड","Markad"],["डेंगळे","Dengale"],["हुरुळे","Hurule"],["कर्डिले","Kardile"],["बर्डे","Barde"],["आढाव","Aadhav"],["कनसे","Kanse"],["दोरगे","Dorge"],["मोरे","More"],["घोरपडे","Ghorpade"]],
address:["रस्तापूर रोड, मु. पो. चांदा, ता. नेवासा, जि. अहिल्यानगर","Rastapur Road, At/Post Chanda, Tal. Nevasa, Dist. Ahilyanagar"]};
