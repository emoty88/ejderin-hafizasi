// Main-series social relationships. Source offsets are retained for editorial verification.
const ejderRelationshipPeople = [
  {"id": "akmer", "name": "Akmer", "alias": "Tepegöz Kaptan", "image": "assets/akmer.webp"},
  {"id": "ito", "name": "İto", "image": "assets/ito.webp"},
  {"id": "kalender", "name": "Kalender", "image": "assets/kalender.webp"},
  {"id": "rori", "name": "Rori", "image": "assets/rori.webp"},
  {"id": "adnan", "name": "Kaptan Adnan", "initials": "A"},
  {"id": "akmer-father", "name": "Akmer’in babası", "initials": "AB"},
  {"id": "ammon", "name": "Ammon", "initials": "A"},
  {"id": "cemil", "name": "Cemil", "initials": "C"},
  {"id": "devran", "name": "Devran", "initials": "DN"},
  {"id": "devrim", "name": "Devrim", "initials": "DM"},
  {"id": "doktor-aktar", "name": "Doktor Aktar", "initials": "DA"},
  {"id": "ibo", "name": "İbo", "initials": "İ"},
  {"id": "jifa", "name": "Jifa", "initials": "J"},
  {"id": "kor-kapak", "name": "Kör Kapak", "initials": "KK"},
  {"id": "pastirman", "name": "Pastırman", "initials": "P"},
  {"id": "sancar", "name": "Sancar", "initials": "S"},
  {"id": "subira", "name": "Subira", "initials": "S"},
  {"id": "veganata", "name": "Veganata", "initials": "V"},
  {"id": "kavurhan", "name": "Kavurhan Satıroğlu", "initials": "KS"},
  {"id": "arif-bey", "name": "Arif Bey", "initials": "AB"},
  {"id": "arifler-loncasi", "name": "Arifler Loncası", "initials": "AL", "nodeType": "organization"},
  {"id": "dennu", "name": "Dennu", "initials": "D"},
  {"id": "dennu-daughter", "name": "Dennu’nun kızı", "initials": "DK"},
  {"id": "valeria", "name": "Valeria", "initials": "V"},
  {"id": "kara-pancar", "name": "Kara Pancar", "initials": "KP", "nodeType": "ship"},
  {"id": "cart-curtoglu", "name": "Cart Curtoğlu", "initials": "CC"},
  {"id": "saray-guvenligi", "name": "Saray güvenliği", "initials": "SG", "nodeType": "organization"},
  {"id": "yok-olus", "name": "Yok Oluş", "initials": "YO"},
];

const ejderRelationshipRecords = [
  {
    "id": "social-01", "source": "akmer", "target": "rori", "kind": "social",
    "sourceRole": "Hayat arkadaşı", "targetRole": "Hayat arkadaşı",
    "title": "Hayat arkadaşlığı", "detail": "Akmer, Rori’yi hayat arkadaşı ve hayatındaki en önemli insan olarak tanımlar.",
    "evidence": [{"episode": "32", "videoId": "Eu8PWuid0JY", "start": "02:12:37"}]
  },
  {
    "id": "social-02", "source": "ito", "target": "akmer", "kind": "social",
    "sourceRole": "Yakın arkadaşı", "targetRole": "Yakın arkadaşı",
    "title": "Yakın arkadaşlık", "detail": "İto, Subira’yla konuşurken Akmer’i çok yakın arkadaşı olarak tanıtır.",
    "evidence": [{"episode": "12", "videoId": "wre8CxopGgk", "start": "01:54:05"}]
  },
  {
    "id": "social-03", "source": "kalender", "target": "ito", "kind": "social",
    "sourceRole": "Çocukluk arkadaşı", "targetRole": "Çocukluk arkadaşı",
    "title": "Yetimhaneden arkadaşlık", "detail": "Kalender, çocukluk arkadaşı İto’yla yetimhanede dersten kaçtıkları günü hatırlar.",
    "evidence": [{"episode": "26", "videoId": "G4JhIDeKrcI", "start": "01:32:30"}, {"episode": "32", "videoId": "Eu8PWuid0JY", "start": "03:11:22"}]
  },
  {
    "id": "social-04", "source": "akmer", "target": "kalender", "kind": "social",
    "sourceRole": "Ekip arkadaşı", "targetRole": "Ekip arkadaşı",
    "title": "Ekip arkadaşlığı", "detail": "Arkadaşlarından ayrı düştüklerinde Akmer, Kalender’e kendilerini buldurmayı önerir. Kalender ona güvendiğini söyler ve ikili Kızıl ile Gümüş diye sahneye çıkar.",
    "evidence": [{"episode": "22", "videoId": "9TSpZMmZdPA", "start": "01:32:35"}]
  },
  {
    "id": "social-05", "source": "rori", "target": "kalender", "kind": "social",
    "sourceRole": "Ekip arkadaşı", "targetRole": "Ekip arkadaşı",
    "title": "Ekip arkadaşlığı", "detail": "Rori, ayrılmayı düşünen Kalender’e anlaşmazlıkların sevgiyi ortadan kaldırmadığını söyler ve kulağına kırmızı bir çiçek takar. Konuşmanın sonunda Kalender grupla kalır.",
    "evidence": [{"episode": "28", "videoId": "RNmLsNOVUks", "start": "00:29:52"}]
  },
  {
    "id": "social-06", "source": "rori", "target": "ito", "kind": "social",
    "sourceRole": "Ekip arkadaşı", "targetRole": "Ekip arkadaşı",
    "title": "Ekip arkadaşlığı", "detail": "Komutan İto’nun sırtındaki ağızdan kuşkulanınca Rori onu yumuşak kalpli diyerek savunur.",
    "evidence": [{"episode": "14", "videoId": "m3Gk9mqkFCo", "start": "01:52:57"}]
  },
  {
    "id": "social-07", "source": "akmer", "target": "akmer-father", "kind": "family",
    "sourceRole": "Babası", "targetRole": "Kızı",
    "title": "Baba ve kız", "detail": "Akmer, zindana inmeden önce babasına bir mektup bırakır. Babasının sözlerinin kendisini nasıl etkilediğini daha sonra Yeşim’e anlatır.",
    "evidence": [{"episode": "05", "videoId": "bT67ldIGpT4", "start": "00:53:17"}, {"episode": "09", "videoId": "fNTrInKTCjk", "start": "01:21:10"}]
  },
  {
    "id": "social-08", "source": "akmer", "target": "doktor-aktar", "kind": "family",
    "sourceRole": "Amcası", "targetRole": "Yeğeni",
    "title": "Amca ve yeğen", "detail": "Akmer, Doktor Aktar’ı amcası olarak tanıtır ve çocukken onun hazır karışımlarından sütlaç yaptığını anlatır.",
    "evidence": [{"episode": "24", "videoId": "8O-tgsydDVU", "start": "03:05:43"}]
  },
  {
    "id": "social-09", "source": "sancar", "target": "devran", "kind": "family",
    "sourceRole": "Oğlu", "targetRole": "Babası",
    "title": "Baba ve oğul", "detail": "Sancar, Devran’ı oğlu olarak tanıtır. Daha önce iki oğlu olduğunu söylediğini hatırlayınca bir oğlu ve bir kızı olduğunu açıklar.",
    "evidence": [{"episode": "16", "videoId": "KPyRjxzUq7A", "start": "00:04:29"}]
  },
  {
    "id": "social-10", "source": "sancar", "target": "devrim", "kind": "family",
    "sourceRole": "Kızı", "targetRole": "Babası",
    "title": "Baba ve kız", "detail": "Anlatıcı, Devrim’i Devran’ın kız kardeşi olarak tanıtır. Bölüm sonunda Sancar, Devran’la birlikte ölen kızı Devrim’in başında kalır.",
    "evidence": [{"episode": "32", "videoId": "Eu8PWuid0JY", "start": "01:11:58"}, {"episode": "32", "videoId": "Eu8PWuid0JY", "start": "03:34:42"}]
  },
  {
    "id": "social-11", "source": "devran", "target": "devrim", "kind": "family",
    "sourceRole": "Kız kardeşi", "targetRole": "Erkek kardeşi",
    "title": "Kardeşler", "detail": "Anlatıcı, Kalender’le mücadele eden Devrim’i, sahneyi izleyen Devran’ın kız kardeşi olarak tarif eder.",
    "evidence": [{"episode": "32", "videoId": "Eu8PWuid0JY", "start": "01:11:58"}]
  },
  {
    "id": "social-12", "source": "rori", "target": "sancar", "kind": "social",
    "sourceRole": "Baba figürü", "targetRole": "Onu baba gibi görüyor",
    "title": "Baba figürü", "detail": "Bölüm özetinde anlatıcı, Rori’nin Sancar’ı bir baba gibi sevdiğini söyler.",
    "evidence": [{"episode": "31", "videoId": "9ouYgXH-kms", "start": "00:02:17"}]
  },
  {
    "id": "social-13", "source": "devrim", "target": "rori", "kind": "claim",
    "sourceRole": "Soy bağı iddiası", "targetRole": "Soy bağı iddiası",
    "title": "Devrim’in soy bağı iddiası", "detail": "Devrim, Rori’ye “kızım” diye seslenir ve ondan ve soyundan saklandığını ileri sürer. Rori, Devrim’den kendisini bırakmasını ister. Soy bağı bu konuşmada iddia olarak kalır.",
    "evidence": [{"episode": "32", "videoId": "Eu8PWuid0JY", "start": "03:05:30"}]
  },
  {
    "id": "social-14", "source": "kalender", "target": "sancar", "kind": "authority",
    "sourceRole": "Kuşatmada müttefik", "targetRole": "Kuşatmada müttefik",
    "title": "Kuşatma sırasında iş birliği", "detail": "Sancar, Kavurhan’la karşılaşmada Kalender’i destekler ve askerler Kalender’in adını söyleyerek ona katılır.",
    "evidence": [{"episode": "17", "videoId": "QYr8xdPXVjs", "start": "02:02:19"}]
  },
  {
    "id": "social-15", "source": "kalender", "target": "pastirman", "kind": "faith",
    "sourceRole": "Eski ilahı", "targetRole": "Eski inananı",
    "title": "Eski inanç bağı", "detail": "Kalender erken bölümlerde Pastırman’ı kendi tanrısı olarak tanıtır. Daha sonra Pastırman’a artık inanmadığını doğrudan söyler.",
    "evidence": [{"episode": "02", "videoId": "pe2xG7jzZwI", "start": "00:59:21"}, {"episode": "27", "videoId": "3n6a4K0axHs", "start": "00:29:37"}]
  },
  {
    "id": "social-16", "source": "rori", "target": "veganata", "kind": "faith",
    "sourceRole": "İnancının kaynağı", "targetRole": "İnananı",
    "title": "İnanç bağı", "detail": "Rori, Veganata’dan güç alan bir druid olduğunu açıklar. İlerleyen bölümlerde Veganata’ya inancını koruduğunu söyler.",
    "evidence": [{"episode": "13", "videoId": "qe1x4FviFPg", "start": "00:02:57"}, {"episode": "25", "videoId": "kc6ZSV5cwiw", "start": "01:33:38"}]
  },
  {
    "id": "social-17", "source": "rori", "target": "cemil", "kind": "social",
    "sourceRole": "Hayvan yoldaşı", "targetRole": "Yol arkadaşı",
    "title": "Hayvan yoldaşlığı", "detail": "Cemil yolculukta Rori’ye eşlik eder. Rori onu keşfe gönderir ve Beast Sense ile gördüklerini paylaşır.",
    "evidence": [{"episode": "05", "videoId": "bT67ldIGpT4", "start": "01:10:41"}, {"episode": "11", "videoId": "Z8Gh_yxUiSg", "start": "01:02:47"}]
  },
  {
    "id": "social-18", "source": "kalender", "target": "ibo", "kind": "social",
    "sourceRole": "Hayvan yoldaşı", "targetRole": "Yol arkadaşı",
    "title": "Hayvan yoldaşlığı", "detail": "Kalender, korkan İbrahim’le ilgilenirken gruptan geride kalır. Daha sonra odasındaki ayinde İbo yanındadır.",
    "evidence": [{"episode": "05", "videoId": "bT67ldIGpT4", "start": "01:24:44"}, {"episode": "11", "videoId": "Z8Gh_yxUiSg", "start": "02:04:14"}]
  },
  {
    "id": "social-19", "source": "ito", "target": "subira", "kind": "social",
    "sourceRole": "İlgi duyduğu kişi", "targetRole": "Ona ilgi duyuyor",
    "title": "İto’nun Subira’ya ilgisi", "detail": "İto, Subira’ya ilgisini açıkça dile getirir. Subira diğerleri giderken ondan kalmasını ister ve tanışmak için elini uzatır.",
    "evidence": [{"episode": "11", "videoId": "Z8Gh_yxUiSg", "start": "02:02:09"}]
  },
  {
    "id": "social-20", "source": "subira", "target": "ammon", "kind": "authority",
    "sourceRole": "Okul yöneticisi", "targetRole": "Okulun hocası",
    "title": "Okuldaki görev ilişkisi", "detail": "Ammon, büyülü eşya ve silahlar konusunda okulun hocası Subira’ya yönlendirir. Subira daha sonra Ammon’u okul yöneticisi olarak anar.",
    "evidence": [{"episode": "11", "videoId": "Z8Gh_yxUiSg", "start": "01:32:33"}, {"episode": "16", "videoId": "KPyRjxzUq7A", "start": "01:51:54"}]
  },
  {
    "id": "social-21", "source": "adnan", "target": "kor-kapak", "kind": "authority",
    "sourceRole": "Sağ kolu", "targetRole": "Kaptanı",
    "title": "Kaptan ve sağ kolu", "detail": "Anlatıcı, Kör Kapak’ı Kaptan Adnan’ın sağ kolu ve geminin birinci zabiti olarak tanıtır.",
    "evidence": [{"episode": "01", "videoId": "FOcrqNZczsQ", "start": "00:27:11"}]
  },
  {
    "id": "social-22", "source": "rori", "target": "jifa", "kind": "social",
    "sourceRole": "Dostluk", "targetRole": "Dostluk",
    "title": "Dostluk ve destek", "detail": "Rori, Jifa’ya dost sayılıp sayılmadıklarını sorarak yardım ister. Jifa, yardım etmesi için sormasının yeterli olduğunu söyler.",
    "evidence": [{"episode": "06", "videoId": "PehA_a3bxcI", "start": "01:36:07"}]
  },
  {
    "id": "social-23", "source": "kavurhan", "target": "sancar", "kind": "social",
    "sourceRole": "Askerî rakibi", "targetRole": "Askerî rakibi",
    "title": "Karşı saflardaki komutanlar", "detail": "Kavurhan, Sancar’ı düşmanı olarak tanımlar. Aynı konuşmada onun savaşçılığına ve stratejisine duyduğu saygıyı dile getirir.",
    "evidence": [{"episode": "17", "videoId": "QYr8xdPXVjs", "start": "00:58:28"}, {"episode": "19", "videoId": "dm5Tht7edAI", "start": "02:09:42"}]
  },
  {
    "id": "social-24", "source": "kavurhan", "target": "pastirman", "kind": "faith",
    "sourceRole": "Hizmet ettiği ilah", "targetRole": "İnananı",
    "title": "Kavurhan’ın Pastırman inancı", "detail": "Kavurhan, kuşatma sırasında Pastırman’a hizmet ettiğini açıkça söyler.",
    "evidence": [{"episode": "19", "videoId": "dm5Tht7edAI", "start": "02:06:16"}]
  },
  {
    "id": "social-25", "source": "kavurhan", "target": "kalender", "kind": "social",
    "sourceRole": "Kuşatmada karşı safta", "targetRole": "Kuşatmada karşı safta",
    "title": "Aynı ilah, karşı saflar", "detail": "Kavurhan, kuşatmada karşı taraflarda olsalar da ikisinin de Pastırman’a hizmet ettiğini söyler. Bu söz o karşılaşmadaki inanç bağını anlatır.",
    "evidence": [{"episode": "19", "videoId": "dm5Tht7edAI", "start": "02:06:16"}]
  },
  {
    "id": "social-26", "source": "arif-bey", "target": "arifler-loncasi", "kind": "authority",
    "sourceRole": "Başında olduğu lonca", "targetRole": "Loncanın başı",
    "title": "Ariflerin başı", "detail": "Arif Bey, ekibe Ariflerin başı olarak tanıtılır.",
    "evidence": [{"episode": "08", "videoId": "KPAVC5_R3ps", "start": "01:49:55"}]
  },
  {
    "id": "social-27", "source": "subira", "target": "arifler-loncasi", "kind": "authority",
    "sourceRole": "Üyesi olduğu lonca", "targetRole": "Lonca üyesi",
    "title": "Subira’nın lonca üyeliği", "detail": "Subira öğrencilerinin önünde hem öğretmen olduğunu hem de Arifler Loncası’na üye olduğunu söyler.",
    "evidence": [{"episode": "12", "videoId": "wre8CxopGgk", "start": "02:00:51"}]
  },
  {
    "id": "social-28", "source": "dennu", "target": "dennu-daughter", "kind": "family",
    "sourceRole": "Kızı", "targetRole": "Babası",
    "title": "Dennu’nun ailesi", "detail": "Dennu, hasta kızına yardım etmeleri için ekibi evine götürür. Kalender kızın tedavisine yardım eder.",
    "evidence": [{"episode": "08", "videoId": "KPAVC5_R3ps", "start": "00:55:26"}, {"episode": "08", "videoId": "KPAVC5_R3ps", "start": "01:07:19"}]
  },
  {
    "id": "social-29", "source": "dennu", "target": "ammon", "kind": "authority",
    "sourceRole": "Kuşatmada danıştığı büyücü", "targetRole": "Kendisine danışan komutan",
    "title": "Kuşatmada danışmanlık", "detail": "Dennu, kuşatmalarda akıl aldığı büyücüyü çağırır. Büyücünün adı ilk sahnede Rer diye geçer. Oyun yöneticisi daha sonra onun Ammon olduğunu açıklar.",
    "evidence": [{"episode": "08", "videoId": "KPAVC5_R3ps", "start": "00:36:15"}, {"episode": "15", "videoId": "yDyhmosOGOo", "start": "01:25:20"}]
  },
  {
    "id": "social-30", "source": "ito", "target": "valeria", "kind": "social",
    "sourceRole": "Ekibe koruma sözü veren", "targetRole": "Kurtarma sözü veren",
    "title": "Kurtarma ve koruma sözleri", "detail": "İto gemide Valeria’yı kurtarmaya söz verir. Valeria karşılığında elinden gelen yardımı yapacağını söyler ve daha sonra ekibi koruma sözünü İto’ya hatırlatır.",
    "evidence": [{"episode": "26", "videoId": "G4JhIDeKrcI", "start": "01:44:26"}, {"episode": "28", "videoId": "RNmLsNOVUks", "start": "02:00:32"}]
  },
  {
    "id": "social-31", "source": "ito", "target": "yok-olus", "kind": "magic",
    "sourceRole": "Sırtındaki varlık", "targetRole": "Bağlandığı kişi",
    "title": "İto ve Yok Oluş", "detail": "İto’nun sırtındaki ağız, İto’nun denetimi dışında konuşur ve kendisini Yok Oluş diye tanıtır.",
    "evidence": [{"episode": "18", "videoId": "mUVn8bBfkbY", "start": "02:11:38"}]
  },
  {
    "id": "social-32", "source": "cart-curtoglu", "target": "saray-guvenligi", "kind": "authority",
    "sourceRole": "Yönettiği birim", "targetRole": "Güvenliğin başı",
    "title": "Saray güvenliğinin başı", "detail": "Cart Curtoğlu, artık saray güvenliğinin başında olduğunu söyler. Bunu eski rütbesinden ayrı bir görev olarak anlatır.",
    "evidence": [{"episode": "29", "videoId": "OK2ycKCOzjM", "start": "02:25:39"}]
  },
  {
    "id": "social-33", "source": "akmer", "target": "kara-pancar", "kind": "authority",
    "sourceRole": "Kaptanlık yaptığı gemi", "targetRole": "Tepegöz Kaptan",
    "title": "Kara Pancar’ın yeni kaptanı", "detail": "Adnan kaptanlıktan düştükten sonra tayfa Akmer’e Tepegöz Kaptan diye seslenir. Ertesi bölümde kaptanın adı sorulduğunda Akmer kendi adını verir.",
    "evidence": [{"episode": "01", "videoId": "FOcrqNZczsQ", "start": "01:50:32"}, {"episode": "02", "videoId": "pe2xG7jzZwI", "start": "00:48:15"}]
  },
  {
    "id": "social-34", "source": "adnan", "target": "kara-pancar", "kind": "authority",
    "sourceRole": "Kaptanlık yaptığı gemi", "targetRole": "Eski kaptanı",
    "title": "Kara Pancar’ın eski kaptanı", "detail": "Tayfa, yönetim el değiştirdikten sonra Adnan’dan eski kaptan diye söz eder.",
    "evidence": [{"episode": "01", "videoId": "FOcrqNZczsQ", "start": "01:35:29"}]
  },
  {
    "id": "social-35", "source": "kor-kapak", "target": "kara-pancar", "kind": "authority",
    "sourceRole": "Görev yaptığı gemi", "targetRole": "Birinci zabiti",
    "title": "Kara Pancar’ın birinci zabiti", "detail": "Kara Pancar’ın kamaraları anlatılırken Kör Kapak, Adnan’ın sağ kolu ve geminin birinci zabiti olarak tanımlanır.",
    "evidence": [{"episode": "01", "videoId": "FOcrqNZczsQ", "start": "00:27:11"}]
  },
];
