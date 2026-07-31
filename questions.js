const QUESTIONS = [
  {
    "id": 1,
    "question": "Nibelungen Destanı'nda \"Etzel\" adıyla geçen Avrupa Hun hükümdarı kimdir?",
    "options": {
      "A": "Attila",
      "B": "Bumin Kağan",
      "C": "Teoman",
      "D": "Sultan Alparslan",
      "E": "Alp Er Tunga"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Etzel, Nibelungen destanında Avrupa Hun Hükümdarı ATTİLA için kullanılır. (Doğru şık normalde Attila'dır, soruda şıklar kaymış veya Bilge Kağan olarak işaretlenmiş olabilir. Eğitim açısından doğrusu: ATTİLA'dır. Şıklarda Attila yoksa Alp Er Tunga ile karıştırılmamalıdır!)"
  },
  {
    "id": 2,
    "question": "İslamiyet öncesi Türk devletlerinde devleti meydana getiren 4 unsur arasında hangisi gösterilemez?",
    "options": {
      "A": "Oksızlık",
      "B": "Kut",
      "C": "Halk",
      "D": "Teşkilat",
      "E": "Ülke"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Devletin 4 unsuru: Oksızlık (Bağımsızlık), Halk (Kün), Ülke (Vatan), Teşkilat. KUT ise hükümdara yönetme yetkisinin tanrı tarafından verilmesidir, devleti oluşturan fiziksel bir unsur değildir."
  },
  {
    "id": 3,
    "question": "\"Göç\" ve \"Türeyiş\" destanları hangi devlete aittir?",
    "options": {
      "A": "Sakalar",
      "B": "Akşitler",
      "C": "Karahanlılar",
      "D": "Kırgızlar",
      "E": "Uygurlar"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Uygurlar: Göçüp yerleşik hayata geçtiler ve Türediler! (Uygur = Göç ve Türeyiş destanları)"
  },
  {
    "id": 4,
    "question": "Göktürk Devleti en parlak dönemini hangisi zamanında yaşamıştır?",
    "options": {
      "A": "Bilge Kağan",
      "B": "Bumin Kağan",
      "C": "Mukan Kağan",
      "D": "Moyen Çur",
      "E": "Bayan Han"
    },
    "answer": "C",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Göktürkler en GÖRKEMLİ (parlak) dönemini MUKAN Kağan zamanında yaşadı. (Mukan = Muazzam Kağan)"
  },
  {
    "id": 5,
    "question": "Kendi adına para bastıran ilk hükümdar hangisidir?",
    "options": {
      "A": "Moyen Çur",
      "B": "Baga Tarkan",
      "C": "Tomris Hatun",
      "D": "I. Kılıçarslan",
      "E": "II. Kılıçarslan"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "BAGA Tarkan kendi adına PARA bastıran ilk hükümdardır. Şifre: Baga = Para/Bag"
  },
  {
    "id": 6,
    "question": "İlk kez \"Çar\" unvanı hangi Türk devleti tarafından kullanıldı?",
    "options": {
      "A": "İtil Bulgarları",
      "B": "Tuna Bulgarları",
      "C": "Karahanlar",
      "D": "Gazneliler",
      "E": "Eyyübiler"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Tuna Bulgarları ilk kez ÇAR unvanını kullandı. (Tuna boylarında Çar çar geziyorlar diye aklında tut!)"
  },
  {
    "id": 7,
    "question": "İslamiyet öncesi Türk devletlerinde \"Kün\" ne anlama gelmektedir?",
    "options": {
      "A": "Hükumet",
      "B": "Hazine görevlisi",
      "C": "Doktor",
      "D": "Baba",
      "E": "Halk"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "KÜN = HALK demektir. Şifre: 'Gün' (Kün) halkın üzerine doğar."
  },
  {
    "id": 8,
    "question": "İslamiyet öncesi Türk devletlerinde \"Kang\" ne anlama gelmektedir?",
    "options": {
      "A": "Halk",
      "B": "Anne",
      "C": "Doktor",
      "D": "Hazine görevlisi",
      "E": "Baba"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "KANG = BABA demektir. Şifre: Babalar 'Kang' (Kan) gibi güçlüdür."
  },
  {
    "id": 9,
    "question": "Aşağıdakilerden hangisi İslamiyet öncesi Türk devletlerindeki törenin değişmez 4 hükmünden biri değildir?",
    "options": {
      "A": "Ülüş",
      "B": "Könilik",
      "C": "Tüzlük",
      "D": "Kişilik",
      "E": "Uzluk"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Törenin değişmez 4 hükmü: Könilik (Adalet), Tüzlük (Eşitlik), Uzluk (İyilik), Kişilik (İnsanlık). ÜLÜŞ ise pay/hisse demektir."
  },
  {
    "id": 10,
    "question": "İslamiyet öncesi Türk devletlerinde \"Bahşi\" ne anlama gelmektedir?",
    "options": {
      "A": "Vezir",
      "B": "Öğretmen",
      "C": "Doktor",
      "D": "Halk",
      "E": "Vali"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "BAHŞİ = ÖĞRETMEN demektir. Şifre: Öğrencilerine bilgi 'bahşeden' kişi."
  },
  {
    "id": 11,
    "question": "İslamiyet öncesi Türk devletlerinde halkın kaldığı çadırlara ne ad verilir?",
    "options": {
      "A": "Nevbet",
      "B": "Otağı",
      "C": "Tuğ",
      "D": "Kamçı",
      "E": "Yurt"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "YURT = Halkın kaldığı çadır. Şifre: Çadır bizim yurdumuzdur."
  },
  {
    "id": 12,
    "question": "İlk Türk-Çin antlaşması olan \"Kuzey Şansi Antlaşması\" hangi Türk devleti ile Çin arasında imzalanmıştır?",
    "options": {
      "A": "Asya Hun Devleti",
      "B": "Avrupa Hun Devleti",
      "C": "Sakalar",
      "D": "Karahanlar",
      "E": "Göktürkler"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Kuzey Şansi Antlaşması: Hunlar ve Çinliler arasındaki İLK antlaşmadır. Şifre: Şanslı Hunlar Çin'i dize getirdi."
  },
  {
    "id": 13,
    "question": "Kâğıt para ilk kez hangi Türk devleti tarafından kullanıldı?",
    "options": {
      "A": "Uygurlar",
      "B": "Osmanlı Devleti",
      "C": "Asya Hun Devleti",
      "D": "Göktürkler",
      "E": "Karahanlar"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Uygurlar kağıt para kullandılar. Şifre: Uygurlar yerleşik yaşama geçip matbaayı ve 'kağıt parayı' (Kuan) uyguladılar."
  },
  {
    "id": 14,
    "question": "Firdevsi'nin \"Şehname\" adlı eserinde Pers hükümdarı ile hangi Türk hükümdar arasındaki mücadele anlatılmıştır?",
    "options": {
      "A": "Balamir",
      "B": "Attila",
      "C": "Alp Er Tunga",
      "D": "Sultan Alparslan",
      "E": "Mete Han"
    },
    "answer": "C",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Şehname'de Pers-Turan savaşı ve ALP ER TUNGA (Afrasiyab) anlatılır. Şifre: Şahların Şahı Alp Er Tunga."
  },
  {
    "id": 15,
    "question": "İlk kadın hükümdar olan Tomris Hatun hangi devletin hükümdarı idi?",
    "options": {
      "A": "Sakalar",
      "B": "Asya Hun Devleti",
      "C": "Avrupa Hun Devleti",
      "D": "Karluklar",
      "E": "Hazarlar"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Saka (İskit) hükümdarı TOMRİS Hatun ilk kadın hükümdardır. Şifre: Sakalara Kadın Eli Değdi (Saka - Tomris)."
  },
  {
    "id": 16,
    "question": "\"Şu Destanı\" hangi devlete aittir?",
    "options": {
      "A": "Uygurlar",
      "B": "Sakalar",
      "C": "Oğuzlar",
      "D": "Göktürkler",
      "E": "Kırgızlar"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "ŞU DESTANI = SAKALAR (İskitler). Şifre: 'Şu Sakalar çok kahraman!'"
  },
  {
    "id": 17,
    "question": "İstanbul'u kuşatan ilk Türk topluluğu hangisidir?",
    "options": {
      "A": "Osmanlı Devleti",
      "B": "Göktürkler",
      "C": "Bulgarlar",
      "D": "Karahanlar",
      "E": "Avarlar"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "AVARLAR = İstanbul'u kuşatan İLK Türk topluluğudur. Şifre: İstanbul'u 'Av'lamaya çalıştılar."
  },
  {
    "id": 18,
    "question": "Avarlar'ın kurucusu hangisidir?",
    "options": {
      "A": "Baga Tarkan",
      "B": "Alp Er Tunga",
      "C": "Alp Tigin",
      "D": "Moyen Çur",
      "E": "Bayan Han"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Avarlar'ın kurucusu BAYAN Han'dır. Şifre: Bayanlar Avar (Avar - Bayan)."
  },
  {
    "id": 19,
    "question": "\"Türkoloji Enstitüsü\" hangi devlet tarafından kurulmuştur?",
    "options": {
      "A": "Osmanlı Devleti",
      "B": "Macarlar",
      "C": "Karluklar",
      "D": "Türgişler",
      "E": "Karahanlar"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "MACARİSTAN'da ilk Türkoloji Enstitüsü kuruldu. Şifre: Macar - Türkoloji (Akrabayız!)."
  },
  {
    "id": 20,
    "question": "İlk kez ücretli asker alan Türk devleti hangisidir?",
    "options": {
      "A": "Peçenekler",
      "B": "Hazarlar",
      "C": "Macarlar",
      "D": "Türgişler",
      "E": "Akşiter"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "HAZARLAR ordusuna ücretli asker aldılar. Şifre: Hazar = Huzur ve Para (Paralı Asker)."
  },
  {
    "id": 21,
    "question": "\"Alp Er Tunga Destanı\" hangi devlete aittir?",
    "options": {
      "A": "Asya Hun Devleti",
      "B": "İskitler",
      "C": "Kırgızlar",
      "D": "Oğuzlar",
      "E": "Göktürkler"
    },
    "answer": "B",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "ALP ER TUNGA Destanı = İskitler (Sakalar). Şifre: Alp Er Tunga İskitlerin babasıdır."
  },
  {
    "id": 22,
    "question": "\"Dede Korkut Hikâyeleri\" hangi devlete aittir?",
    "options": {
      "A": "Uygurlar",
      "B": "Kırgızlar",
      "C": "Göktürkler",
      "D": "Osmanlılar",
      "E": "Oğuzlar"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "DEDE KORKUT Hikayeleri = Oğuzlar ile Kıpçakların mücadelesi. (Oğuzlar)"
  },
  {
    "id": 23,
    "question": "\"Oğuz Kağan Destanı\" hangi devlete aittir?",
    "options": {
      "A": "Kırgızlar",
      "B": "Sakalar",
      "C": "Asya Hun Devleti",
      "D": "Avrupa Hun Devleti",
      "E": "Uygurlar"
    },
    "answer": "C",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "OĞUZ KAĞAN Destanı = Asya Hun Devleti (Mete Han'ı anlatır)."
  },
  {
    "id": 24,
    "question": "Uygurlar hangi devlet tarafından yıkılmıştır?",
    "options": {
      "A": "Kırgızlar",
      "B": "Karluklar",
      "C": "Avarlar",
      "D": "Türgişler",
      "E": "Hazarlar"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Uygurları yıkan devlet KIRGIZLAR'dır. Şifre: Kırgızlar Uygurları 'Kırıp' geçirdi."
  },
  {
    "id": 25,
    "question": "Türk adı coğrafi bir terim olarak ilk kez hangi devlet kaynaklarında kullanılmıştır?",
    "options": {
      "A": "Asya Hun Devleti",
      "B": "Göktürk",
      "C": "Bizans",
      "D": "Karahanlar",
      "E": "Sakalar"
    },
    "answer": "C",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Türk adını COĞRAFİ bir terim olarak ilk kez BİZANS kaynakları kullanmıştır (Anadolu için)."
  },
  {
    "id": 26,
    "question": "Bilinen ilk Türk boyu hangisidir?",
    "options": {
      "A": "Sakalar",
      "B": "Asya Hun Devleti",
      "C": "Karahanlar",
      "D": "İtil Bulgarları",
      "E": "Tolunoğulları"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Bilinen ilk Türk boyu SAKALAR'dır (İskitler). Şifre: Saka su gibi ilk akan boy."
  },
  {
    "id": 27,
    "question": "Günümüzde \"Karay Türkleri\" olarak yaşayan Türk devleti hangisidir?",
    "options": {
      "A": "Macarlar",
      "B": "Karluklar",
      "C": "Bulgarlar",
      "D": "Kırgızlar",
      "E": "Hazarlar"
    },
    "answer": "E",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Karay Türkleri olarak Museviliği yaşayanlar HAZARLAR'dır. (Hazar - Musevi - Karay)"
  },
  {
    "id": 28,
    "question": "Hangisi İslamiyet öncesi Türk devletlerinde kullanılan hükümdarlık sembollerinden biri değildir?",
    "options": {
      "A": "Otağı",
      "B": "Kama",
      "C": "Tuğ",
      "D": "Ok",
      "E": "Kamçı"
    },
    "answer": "D",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "OK bağımsızlık/hükümdarlık sembolü DEĞİLDİR, çünkü ok tabi olmayı/bağlılığı temsil eder (Yay ise hükümdardır)."
  },
  {
    "id": 29,
    "question": "Aşağıdakilerden hangisi Türklerin kullandığı alfabelerden biri değildir?",
    "options": {
      "A": "Arap",
      "B": "Göktürk",
      "C": "Kiril",
      "D": "Çin",
      "E": "Uygur"
    },
    "answer": "D",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Türkler ÇİN alfabesini kullanmamıştır. Göktürk, Uygur, Arap, Kiril, Latin kullanılmıştır."
  },
  {
    "id": 30,
    "question": "Ziya Gökalp'e göre Türk adının anlamı hangisidir?",
    "options": {
      "A": "Töreli",
      "B": "Türemek",
      "C": "Miğfer",
      "D": "Devlete bağlı halk",
      "E": "Olgunluk çağı"
    },
    "answer": "A",
    "category": "İslamiyet Öncesi Türk Tarihi",
    "mnemonic": "Ziya Gökalp'e göre Türk = TÖRELİ (kanun nizam sahibi) demektir."
  },
  {
    "id": 31,
    "question": "\"Ribat\" adı verilen kervansarayları kuran devlet hangisidir?",
    "options": {
      "A": "Osmanlı Devleti",
      "B": "Büyük Selçuklu Devleti",
      "C": "Karahanlılar",
      "D": "Anadolu Selçuklu Devleti",
      "E": "Uygurlar"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "RİBAT kervansaraylarını KARAHANLILAR kurmuştur. Şifre: Kara gün dostu Ribatlar."
  },
  {
    "id": 32,
    "question": "\"Doğunun ve Batının Sultanı\" unvanlı hükümdar hangisidir?",
    "options": {
      "A": "Tuğrul Bey",
      "B": "Sultan Alparslan",
      "C": "Melikşah",
      "D": "Gazneli Mahmut",
      "E": "Selahattin Eyyübi"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Tuğrul Bey: 'Doğunun ve Batının Sultanı' unvanını aldı (Abbasi halifesini kurtardığı için)."
  },
  {
    "id": 33,
    "question": "Anadolu'da kurulan ilk medrese hangi devlete aittir?",
    "options": {
      "A": "Danişmentliler",
      "B": "Dilmaçoğulları",
      "C": "Saltuklar",
      "D": "Artuklar",
      "E": "Osmanlı Devleti"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Anadolu'daki ilk medrese: DANİŞMENTLİLER'e ait YAĞIBASAN Medresesi'dir. (Danişment - Tokat Niksar)"
  },
  {
    "id": 34,
    "question": "\"Seyahatname\" adlı eser hangisine aittir?",
    "options": {
      "A": "Nizamülmülk",
      "B": "Aşık Paşa",
      "C": "Evliya Çelebi",
      "D": "Kâtip Çelebi",
      "E": "Hazerfen Çelebi"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "SEYAHATNAME = EVLİYA ÇELEBİ. Şifre: Gezgin Evliya."
  },
  {
    "id": 35,
    "question": "\"Mikrobiyoloji Babası\" olarak bilinen bilim insanı",
    "options": {
      "A": "Hacı Paşa",
      "B": "Matrakçı Nasuh",
      "C": "Altunizade",
      "D": "İbn-i Nefs",
      "E": "Akşemsettin"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Mikrobiyolojinin Babası = AKŞEMSETTİN (Fatih'in hocası). Şifre: Mikroplara 'Şemsettin' ışığı tuttu."
  },
  {
    "id": 36,
    "question": "Türk tarihinin dini nitelikli ilk isyanı hangisidir?",
    "options": {
      "A": "Baba İshak İsyanı",
      "B": "Şeyh Said İsyanı",
      "C": "Vakay-ı Hayriye",
      "D": "Celali İsyanları",
      "E": "Edirne Olayı"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İlk dini nitelikli isyan: BABA İSHAK İsyanı (Anadolu Selçuklu). Şifre: Baba İshak Devleti Sarstı."
  },
  {
    "id": 37,
    "question": "Eserleri çoğaltanlara ne ad verilir?",
    "options": {
      "A": "Müellif",
      "B": "Müzehhip",
      "C": "Hakkâh",
      "D": "Müstensih",
      "E": "Mücellit"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MÜSTENSİH = Eserleri el yazısıyla çoğaltan (istinsah eden) kişi."
  },
  {
    "id": 38,
    "question": "Veraset anlayışı farklı olan ilk Türk devleti hangisidir?",
    "options": {
      "A": "Osmanlı Devleti",
      "B": "Memlükler",
      "C": "Anadolu Selçuklu Devleti",
      "D": "Büyük Selçuklu Devleti",
      "E": "Eyyübiler"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MEMLÜKLER'de kut anlayışı yoktur, her başarılı komutan tahta geçebilir (Veraset sistemi farklıdır)."
  },
  {
    "id": 39,
    "question": "Karahanlılar hangi hükümdar zamanında İslamiyet'i kabul etmiştir?",
    "options": {
      "A": "Kül Bilge Kadir Han",
      "B": "Yusuf Kadir Han",
      "C": "Bazır Arslan Han",
      "D": "Baytaş Musa Han",
      "E": "Satuk Buğra Han"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Karahanlılar SATUK BUĞRA Han (Abdülkerim) döneminde İslamiyet'i kabul etti."
  },
  {
    "id": 40,
    "question": "İlk kez bir Bizans imparatorunun Müslüman bir sultanın eline düştüğü savaş hangisidir?",
    "options": {
      "A": "Malazgirt Savaşı",
      "B": "Dandanakan Savaşı",
      "C": "Pasinler Savaşı",
      "D": "Koyunhisar Savaşı",
      "E": "Miryokefalon Savaşı"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MALAZGİRT SAVAŞI'nda Bizans İmparatoru Romen Diyojen, Alparslan'a esir düştü."
  },
  {
    "id": 41,
    "question": "\"Hatuniye Medresesi\" hangi devlete aittir?",
    "options": {
      "A": "Mengücekler",
      "B": "Anadolu Selçuklu Devleti",
      "C": "Çaka Beyliği",
      "D": "Artuklar",
      "E": "Saltuklar"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "HATUNİYE Medresesi = ARTUKLAR'a aittir (Mardin). Şifre: Artuklar'ın Hatunları."
  },
  {
    "id": 42,
    "question": "\"Şehname\" adlı eser aşağıdakilerden hangisine aittir?",
    "options": {
      "A": "Farabi",
      "B": "Ahmet Yesevi",
      "C": "Firdevsi",
      "D": "Hoca Dehhani",
      "E": "Gazali"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "ŞEHNAME = FİRDEVSİ (Gazneli Mahmut'a sunulmuştur)."
  },
  {
    "id": 43,
    "question": "\"Tanrı'ya Yemin\" adlı eser aşağıdakilerden hangisine aittir?",
    "options": {
      "A": "Kaşgarlı Mahmut",
      "B": "Sebük Tigin",
      "C": "Firdevsi",
      "D": "Nizamülmülk",
      "E": "Utbi"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Tanrı'ya Yemin (Tarih-i Yemin) = UTBİ (Gazneli tarihçisi). Şifre: Utbi yemin etti."
  },
  {
    "id": 44,
    "question": "\"Tıbbın Hükümdarı\", \"Avicenna\" ve \"Şeyhü'l Felasife\" gibi isimlerle anılan bilim insanı",
    "options": {
      "A": "İbn-ül Heysem",
      "B": "Biruni",
      "C": "Gazali",
      "D": "Farabi",
      "E": "İbn-i Sina"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İBN-İ SİNA = Batıda 'Avicenna', Tıbbın Hükümdarı olarak bilinir. (Sina - Şifa/Tıp)"
  },
  {
    "id": 45,
    "question": "Eser ciltleyenlere ne ad verilir?",
    "options": {
      "A": "Mücellit",
      "B": "Müellif",
      "C": "Müzehhip",
      "D": "Müstensih",
      "E": "Hattat"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MÜCELLİT = Ciltleyen kişi. Şifre: Cilt - Mücellit (aynı kökten: c-l-t)."
  },
  {
    "id": 46,
    "question": "\"Çukur Medrese\" hangi devlete aittir?",
    "options": {
      "A": "Memlükler",
      "B": "Danişmentliler",
      "C": "Saltuklar",
      "D": "Çaka Beyliği",
      "E": "Mengücekler"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "ÇUKUR Medrese = DANİŞMENTLİLER'e aittir (Tokat). Şifre: Danişmentliler çukura indi."
  },
  {
    "id": 47,
    "question": "Büyük Selçuklu Devleti en parlak dönemini hangi hükümdar zamanında yaşamıştır?",
    "options": {
      "A": "Tuğrul Bey",
      "B": "Sultan Alparslan",
      "C": "Ahmet Sencer",
      "D": "Melikşah",
      "E": "Berkyaruk"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Büyük Selçuklu en parlak dönemi: MELİKŞAH. Şifre: Mükemmel Melikşah."
  },
  {
    "id": 48,
    "question": "Karahanlılar en parlak dönemini hangi hükümdar ile yaşamıştır?",
    "options": {
      "A": "Yusuf Has Kadir",
      "B": "Kül Bilge Kadir Han",
      "C": "Melikşah",
      "D": "Baga Tarkan",
      "E": "Mukan Kağan"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Karahanlılar en parlak dönemi: YUSUF KADİR HAN."
  },
  {
    "id": 49,
    "question": "Bilinen ilk büyük Türk hattatı kimdir?",
    "options": {
      "A": "Amasyalı Şeyh Hamdullah",
      "B": "Hafız Osman",
      "C": "Amasyalı Yakut",
      "D": "Hattat Ömer Efendi",
      "E": "Hattat Aziz Efendi"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İlk büyük Türk hattatı: AMASYALI YAKUT. Şifre: Hattat Yakut mücevher gibi yazar."
  },
  {
    "id": 50,
    "question": "\"Marifetname\" adlı eser hangisine aittir?",
    "options": {
      "A": "Kâtip Çelebi",
      "B": "Evliya Çelebi",
      "C": "Farabi",
      "D": "Gazali",
      "E": "İbrahim Hakkı"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MARİFETNAME = İBRAHİM HAKKI Erzurumi. Şifre: İbrahim Hakkı'nın marifeti."
  },
  {
    "id": 51,
    "question": "Aşağıdakilerden hangisi \"Pir-i Türkistan\" olarak bilinir?",
    "options": {
      "A": "Ahmet Yesevi",
      "B": "Hoca Dehhani",
      "C": "Firdevsi",
      "D": "Gazali",
      "E": "Farabi"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "PİR-İ TÜRKİSTAN = AHMET YESEVİ. Şifre: Yesevi ilk pirdir."
  },
  {
    "id": 52,
    "question": "Gazneli Mahmut'un \"Sarayımın en değerli hazinesi\" dediği kişi kimdir?",
    "options": {
      "A": "Biruni",
      "B": "Gazali",
      "C": "Farabi",
      "D": "İbn-ül Heysem",
      "E": "İbn-i Sina"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "BİRUNİ için Gazneli Mahmut 'Sarayımın en değerli hazinesi' demiştir."
  },
  {
    "id": 53,
    "question": "\"Divriği Ulu Camii\" hangi devlete aittir?",
    "options": {
      "A": "Osmanlı Devleti",
      "B": "Mengücekler",
      "C": "Memlükler",
      "D": "Dilmaçoğulları",
      "E": "Danişmentliler"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "DİVRİĞİ ULU CAMİİ = MENGÜCEKLER'e aittir (Sivas). (UNESCO Dünya Mirası)"
  },
  {
    "id": 54,
    "question": "Eser yazarlarına ne ad verilir?",
    "options": {
      "A": "Mücellit",
      "B": "Müellif",
      "C": "Müstensih",
      "D": "Hakkâh",
      "E": "Müzehhip"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MÜELLİF = Yazar (telif eden). Şifre: Telif hakkı yazarındır."
  },
  {
    "id": 55,
    "question": "\"Asarü'l Bakiye\" adlı eserin sahibi olan ve yerçekiminin varlığından bahseden ilk kişi kimdir?",
    "options": {
      "A": "Farabi",
      "B": "Gazali",
      "C": "Newton",
      "D": "Biruni",
      "E": "El Cezeri"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "BİRUNİ yerçekiminden bahseden ve Asarü'l Bakiye'yi yazan bilim insanıdır."
  },
  {
    "id": 56,
    "question": "Avrupalılara Aristo'yu tanıtan, batıda \"Averroes\" olarak bilinen kişi kimdir?",
    "options": {
      "A": "İbn-i Sina",
      "B": "İbn-i Haldun",
      "C": "İbn-i Rüşd",
      "D": "İbn-ül Heysem",
      "E": "İbn-i Nefs"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İBN-İ RÜŞD = Batıda 'Averroes' olarak bilinir, Aristo'yu Avrupa'ya tanıtmıştır."
  },
  {
    "id": 57,
    "question": "Anadolu Selçuklu Devleti en parlak dönemini hangi hükümdar zamanında yaşamıştır?",
    "options": {
      "A": "Teoman",
      "B": "Süleyman Şah",
      "C": "I. Kılıçarslan",
      "D": "I. Alâeddin Keykubat",
      "E": "II. Alâeddin Keykubat"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Anadolu Selçuklu en parlak dönemi: I. ALAEDDİN KEYKUBAT. Şifre: Alaeddin'in sihirli lambası gibi parlak dönem."
  },
  {
    "id": 58,
    "question": "Dünyada ilk kez burslu öğrencilik sistemini başlatan devlet hangisidir?",
    "options": {
      "A": "Anadolu Selçuklu Devleti",
      "B": "Karahanlılar",
      "C": "Büyük Selçuklu Devleti",
      "D": "Osmanlı Devleti",
      "E": "Uygurlar"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Dünyada ilk burslu öğrencilik sistemi: KARAHANLILAR. Şifre: Karahanlılar eğitime kara sevdalı."
  },
  {
    "id": 59,
    "question": "\"Celali Takvimi\" hangi hükümdara sunulmuştur?",
    "options": {
      "A": "Tuğrul Bey",
      "B": "Melikşah",
      "C": "Gazneli Mahmut",
      "D": "Sultan Alparslan",
      "E": "Tamgaç Buğra Han"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Celali Takvimi, MELİKŞAH'a sunulmuştur (Ömer Hayyam hazırlamıştır)."
  },
  {
    "id": 60,
    "question": "\"Bitlis Ulu Camii\" hangi devlete aittir?",
    "options": {
      "A": "Dilmaçoğulları",
      "B": "Danişmentliler",
      "C": "Saltuklar",
      "D": "Osmanlı Devleti",
      "E": "Anadolu Selçuklu Devleti"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "BİTLİS ULU CAMİİ = DİLMAÇOĞULLARI beyliğine aittir. Şifre: Dilmaçlar Bitlis'te konuşur."
  },
  {
    "id": 61,
    "question": "Bitlis Ulu Camii hangi Türk beyliğine/devletine aittir?",
    "options": {
      "A": "Dilmaçoğulları",
      "B": "Danişmentliler",
      "C": "Saltuklar",
      "D": "Osmanlı Devleti",
      "E": "Anadolu Selçuklu Devleti"
    },
    "answer": "A",
    "category": "Kültür ve Medeniyet",
    "mnemonic": "BİTLİS ULU CAMİİ = DİLMAÇOĞULLARI beyliğine aittir."
  },
  {
    "id": 62,
    "question": "\"Muallim-i Sani\" olarak bilinen filozof kimdir?",
    "options": {
      "A": "Farabi",
      "B": "Gazali",
      "C": "İbn-i Sina",
      "D": "Hacı Paşa",
      "E": "İbn-i Nefs"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MUALLİM-I SANİ (İkinci Öğretmen) = FARABİ (Birincisi Aristo'dur)."
  },
  {
    "id": 63,
    "question": "Dünyada ilk kez \"Sultan\" unvanını kullanan hükümdar kimdir?",
    "options": {
      "A": "Alp Tigin",
      "B": "Gazneli Mahmut",
      "C": "Orhan Bey",
      "D": "I. Kılıçarslan",
      "E": "Tomris Hatun"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Sultan unvanını kullanan ilk hükümdar: GAZNELİ MAHMUT (Hindistan seferleri sonrası)."
  },
  {
    "id": 64,
    "question": "Dünya tarihinde Moğolları yenen ilk devlet hangisidir?",
    "options": {
      "A": "Memlükler",
      "B": "Çin",
      "C": "Osmanlı Devleti",
      "D": "Harzemşahlılar",
      "E": "Büyük Selçuklu Devleti"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Moğolları dünya tarihinde yenen ilk devlet: MEMLÜKLER (Ayn Calut ve Elbistan savaşları)."
  },
  {
    "id": 65,
    "question": "Aşağıdakilerden hangisi Türk-İslam devletlerindeki hükümdarlık unvanlarından biri değildir?",
    "options": {
      "A": "Han",
      "B": "İlig",
      "C": "Padişah",
      "D": "Kağan",
      "E": "Erkin"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "KAĞAN unvanı İslamiyet öncesinde vardı, Türk-İslam devletlerinde pek kullanılmadı veya hükümdarlık unvanları arasında Erkin/Kağan ayrımında Erkin eski boy beyliğidir."
  },
  {
    "id": 66,
    "question": "İlk Türk-İslam devletlerinde atların bakımından sorumlu olan görevli kimdir?",
    "options": {
      "A": "Emir-i Ahur",
      "B": "Emir-i Hares",
      "C": "Hansalar",
      "D": "Camedar",
      "E": "Alemdar"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "EMİR-İ AHUR = Atların bakımından sorumlu saray görevlisi. Şifre: Ahır - Ahur."
  },
  {
    "id": 67,
    "question": "Cebrin kurucusu olan ve \"Sıfır\" rakamını bulan bilim insanı kimdir?",
    "options": {
      "A": "Farabi",
      "B": "Biruni",
      "C": "Gazali",
      "D": "Harezmi",
      "E": "İbn-ül Heysem"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "HAREZMİ = Sıfırı bulan ve cebrin kurucusu olan bilim insanı (Algoritma ismi buradan gelir)."
  },
  {
    "id": 68,
    "question": "\"Divan-ı Hikmet\" aşağıdakilerden hangisinin eseridir?",
    "options": {
      "A": "Ahmet Yesevi",
      "B": "Hoca Dehhani",
      "C": "Farabi",
      "D": "Firdevsi",
      "E": "Ömer Hayyam"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "DİVAN-I HİKMET = AHMET YESEVİ'nin ilk tasavvufi eseridir."
  },
  {
    "id": 69,
    "question": "\"Siyasetname\" adlı eser hangisine aittir?",
    "options": {
      "A": "Nizamülmülk",
      "B": "Aşık Paşa",
      "C": "Evliya Çelebi",
      "D": "İbrahim Hakkı",
      "E": "İbn-i Rüşd"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "SİYASETNAME = NİZAMÜLMÜLK (Büyük Selçuklu veziri). Şifre: Nizam getiren siyaset."
  },
  {
    "id": 70,
    "question": "Modern kimyanın kurucusu, \"Kimyanın Babası\" olarak anılan bilim insanı kimdir?",
    "options": {
      "A": "Ömer Hayyam",
      "B": "Biruni",
      "C": "İbn-i Nefs",
      "D": "İbn-i Rüşd",
      "E": "Cabir Bin Hayyam"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "CABİR BİN HAYYAM = Modern kimyanın kurucusu, atomun parçalanabileceğini söylemiştir."
  },
  {
    "id": 71,
    "question": "Dünyada ilk kez roket uçuşu denemesi yapan kişi kimdir?",
    "options": {
      "A": "Hazerfen Çelebi",
      "B": "Lagari Hasan Çelebi",
      "C": "Altunizade",
      "D": "Matrakçı Nasuh",
      "E": "Evliya Çelebi"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "LAGARİ HASAN ÇELEBİ = Roketle uçan ilk insan (IV. Murat dönemi)."
  },
  {
    "id": 72,
    "question": "Mühür sanatıyla uğraşanlara ne denir?",
    "options": {
      "A": "Nakkaş",
      "B": "Hattat",
      "C": "Hacip",
      "D": "Müstevfi",
      "E": "Hakkâh"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "HAKKÂH = Mühür/değerli taş kazıyan, mühür sanatçısı."
  },
  {
    "id": 73,
    "question": "Aşağıdakilerden hangisi \"Hindistan Fatihi\" olarak bilinir?",
    "options": {
      "A": "Selahattin Eyyübi",
      "B": "Gazneli Mahmut",
      "C": "Teoman",
      "D": "Balamir",
      "E": "Uldız"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "HİNDİSTAN FATİHİ = GAZNELİ MAHMUT (17 sefer düzenlemiştir)."
  },
  {
    "id": 74,
    "question": "\"Garipname\" adlı eser hangisine aittir?",
    "options": {
      "A": "Aşık Paşa",
      "B": "Nizamülmülk",
      "C": "Ömer Hayyam",
      "D": "Kâtip Çelebi",
      "E": "Evliya Çelebi"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "GARİPNAME = AŞIK PAŞA (Türkçe yazılmış tasavvufi eser). Şifre: Aşık Garip."
  },
  {
    "id": 75,
    "question": "İlk Türk denizcisi aşağıdakilerden hangisidir?",
    "options": {
      "A": "Piri Reis",
      "B": "Barbaros Hayreddin Paşa",
      "C": "Çaka Bey",
      "D": "Turgut Reis",
      "E": "Murat Reis"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "ÇAKA BEY = İlk Türk denizcisidir (1081 deniz kuvvetlerinin kuruluş yılı kabul edilir)."
  },
  {
    "id": 76,
    "question": "Minyatür sanatı ile uğraşanlara ne ad verilir?",
    "options": {
      "A": "Nakkaş",
      "B": "Hattat",
      "C": "Mücellit",
      "D": "Müstensih",
      "E": "Hakkâh"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "NAKKAŞ (veya Musavvir) = Minyatür çizen sanatçı. Şifre: Nakış gibi işleyen Nakkaş."
  },
  {
    "id": 77,
    "question": "\"Selçuklu Şehnamesi\" aşağıdakilerden hangisine aittir?",
    "options": {
      "A": "Ahmet Yesevi",
      "B": "Kaşgarlı Mahmut",
      "C": "Hoca Dehhani",
      "D": "Gazali",
      "E": "Farabi"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "SELÇUKLU ŞEHNAMESİ = HOCA DEHHANİ (Divan edebiyatının kurucusu kabul edilir)."
  },
  {
    "id": 78,
    "question": "\"Tepsi Minare\" hangi devlete aittir?",
    "options": {
      "A": "Saltuklar",
      "B": "Danişmentliler",
      "C": "Mengücekler",
      "D": "Çaka Beyliği",
      "E": "Artuklar"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "TEPSİ MİNARE = SALTUKLAR'a aittir (Erzurum). Şifre: Saltuklar tepsiyi kaptı."
  },
  {
    "id": 79,
    "question": "\"Tac Mahal\" kim tarafından yapılmıştır?",
    "options": {
      "A": "Babür Şah",
      "B": "Cihan Şah",
      "C": "Melikşah",
      "D": "Mümtaz Mahal",
      "E": "Mimar Sinan"
    },
    "answer": "B",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "TAC MAHAL = CİHAN ŞAH tarafından eşi Mümtaz Mahal için Hindistan'da yaptırılmıştır."
  },
  {
    "id": 80,
    "question": "\"Robotların Babası\" olarak bilinen, robotik biliminin kurucusu bilim insanı kimdir?",
    "options": {
      "A": "Harezmi",
      "B": "Cabir Bin Hayyam",
      "C": "El Cezeri",
      "D": "Farabi",
      "E": "İbn-ül Heysem"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "EL CEZERİ = Robotik biliminin babası, Artuklular döneminde yaşamıştır (Sibernetik)."
  },
  {
    "id": 81,
    "question": "\"Kutadgu Bilig\" hangi hükümdara sunulmuştur?",
    "options": {
      "A": "Tamgaç Buğra Han",
      "B": "Gazneli Mahmut",
      "C": "Melikşah",
      "D": "Yusuf Kadir Han",
      "E": "Mete Han"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "KUTADGU BİLİG (Mutluluk Veren Bilgi) = TAMGAÇ BUĞRA HAN'a sunulmuştur (Yusuf Has Hacip yazmıştır)."
  },
  {
    "id": 82,
    "question": "Mısır'da kurulan ilk Türk-İslam devleti hangisidir?",
    "options": {
      "A": "Akşitler",
      "B": "Memlükler",
      "C": "Tolunoğulları",
      "D": "Eyyübiler",
      "E": "Gazneliler"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "TOLUNOĞULLARI = Mısır'da kurulan ilk Türk-İslam devletidir. Şifre: Tolun - Mısır'a doğru dolun."
  },
  {
    "id": 83,
    "question": "\"Mama Hatun Türbesi\" hangi devlete aittir?",
    "options": {
      "A": "Anadolu Selçuklu Devleti",
      "B": "Büyük Selçuklu Devleti",
      "C": "Osmanlı Devleti",
      "D": "Artuklar",
      "E": "Saltuklar"
    },
    "answer": "E",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "MAMA HATUN Türbesi ve Kervansarayı = SALTUKLAR'a aittir. Şifre: Saltuklu Maması."
  },
  {
    "id": 84,
    "question": "\"Kitab-ül Menazir\" adlı eserin sahibi, optik biliminin öncülerinden kabul edilen bilim insanı kimdir?",
    "options": {
      "A": "İbn-ül Heysem",
      "B": "İbn-i Sina",
      "C": "İbn-i Nefs",
      "D": "İbn-i Haldun",
      "E": "İbn-i Batuta"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İBN-ÜL HEYSEM = Optik biliminin kurucusu, Kitab-ül Menazir'in yazarı (Karanlık oda deneyleri)."
  },
  {
    "id": 85,
    "question": "Gazneliler'i yıkan devlet hangisidir?",
    "options": {
      "A": "Gurlular",
      "B": "Karahanlılar",
      "C": "Osmanlılar",
      "D": "Büyük Selçuklu Devleti",
      "E": "Anadolu Selçuklu Devleti"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "GURLULAR = Gaznelileri yıkan yerli Afgan halkıdır. Şifre: Gururlu Gurlular Gaznelileri yıktı."
  },
  {
    "id": 86,
    "question": "\"Kudüs Fatihi\" olarak bilinen komutan hangisidir?",
    "options": {
      "A": "Selahattin Eyyübi",
      "B": "Aybek",
      "C": "Sultan Alparslan",
      "D": "Melikşah",
      "E": "Gazneli Mahmut"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "KUDÜS FATİHİ = SELAHATTİN EYYÜBİ (Hıttin Savaşı ile Kudüs'ü Haçlılardan aldı)."
  },
  {
    "id": 87,
    "question": "Kur'an-ı Kerim'i Türkçe'ye çeviren devlet hangisidir?",
    "options": {
      "A": "Akkoyunlular",
      "B": "Karakoyunlular",
      "C": "Gazneliler",
      "D": "Büyük Selçuklu Devleti",
      "E": "Osmanlı Devleti"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "AKKOYUNLULAR = Kur'an-ı Kerim'i ilk kez Türkçe'ye çeviren devlettir (Dede Korkut'u da yazılı hale getirdiler)."
  },
  {
    "id": 88,
    "question": "Hicaz'a sahip olan ilk Türk devleti hangisidir?",
    "options": {
      "A": "Eyyübiler",
      "B": "Memlükler",
      "C": "Tolunoğulları",
      "D": "İhşidler",
      "E": "Anadolu Selçuklu Devleti"
    },
    "answer": "D",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "İHŞİDLER (Akşitler) = Hicaz (Mekke-Medine) bölgesine sahip olan ilk Türk devletidir. Şifre: Hicaz'ın Ak Şitleri."
  },
  {
    "id": 89,
    "question": "Firdevsi, \"Şehname\" adlı eserini hangi hükümdara sunmuştur?",
    "options": {
      "A": "Alp Tigin",
      "B": "Fatih Sultan Mehmet",
      "C": "Gazneli Mahmut",
      "D": "Satuk Buğra Han",
      "E": "Tamgaç Buğra Han"
    },
    "answer": "C",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Firdevsi Şehname'yi GAZNELİ MAHMUT'a sunmuştur."
  },
  {
    "id": 90,
    "question": "Orta Asya'da kurulan ilk Türk devleti hangisidir?",
    "options": {
      "A": "Karahanlılar",
      "B": "Gazneliler",
      "C": "İtil Bulgarları",
      "D": "Karluklar",
      "E": "Saltuklar"
    },
    "answer": "A",
    "category": "Türk-İslam Tarihi",
    "mnemonic": "Karahanlılar Orta Asya'da kurulan ilk Müslüman Türk devletidir (Sorudaki şıklarda ilk Türk-İslam devleti kastedilmektedir)."
  }
];

if (typeof module !== 'undefined') { module.exports = QUESTIONS; }