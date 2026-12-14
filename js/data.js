// Dữ liệu học tiếng Thái cho người mới bắt đầu (Tiếng Việt)

window.THAI_DATA = {
  consonants: [
    // Nhóm Trung (อักษรกลาง - 9 chữ)
    { char: "ก", name: "ก ไก่", phonetic: "ko kài", sound: "k / g (không bật hơi)", cls: "mid", meaning: "con gà", example: "ไก่ (kài) = con gà" },
    { char: "จ", name: "จ จาน", phonetic: "cho chaan", sound: "ch (nhẹ)", cls: "mid", meaning: "cái đĩa", example: "จาน (chaan) = cái đĩa" },
    { char: "ด", name: "ด เด็ก", phonetic: "do dèk", sound: "đ", cls: "mid", meaning: "trẻ em", example: "เด็ก (dèk) = trẻ em" },
    { char: "ต", name: "ต เต่า", phonetic: "to tàu", sound: "t (không bật hơi)", cls: "mid", meaning: "con rùa", example: "เต่า (tàu) = con rùa" },
    { char: "บ", name: "บ ใบไม้", phonetic: "bo bai-mái", sound: "b", cls: "mid", meaning: "chiếc lá", example: "บ้าน (bâan) = nhà" },
    { char: "ป", name: "ป ปลา", phonetic: "po plaa", sound: "p (không bật hơi)", cls: "mid", meaning: "con cá", example: "ปลา (plaa) = con cá" },
    { char: "อ", name: "อ อ่าง", phonetic: "o àang", sound: "âm câm / o", cls: "mid", meaning: "cái chậu", example: "อาหาร (aa-hăan) = đồ ăn" },

    // Nhóm Cao (อักษรสูง - tiêu biểu)
    { char: "ข", name: "ข ไข่", phonetic: "khǒ khài", sound: "kh (bật hơi)", cls: "high", meaning: "quả trứng", example: "ไข่ (khài) = trứng" },
    { char: "ฉ", name: "ฉ ฉิ่ง", phonetic: "chǒ chìng", sound: "ch (bật hơi)", cls: "high", meaning: "chũm chọe", example: "ฉัน (chăn) = tôi (nữ)" },
    { char: "ถ", name: "ถ ถุง", phonetic: "thǒ thǔng", sound: "th (bật hơi)", cls: "high", meaning: "cái túi", example: "ถนน (thà-nǒn) = đường phố" },
    { char: "ผ", name: "ผ ผึ้ง", phonetic: "phǒ phûeng", sound: "ph (bật hơi)", cls: "high", meaning: "con ong", example: "ผัก (phàk) = rau" },
    { char: "ฝ", name: "ฝ ฝา", phonetic: "fǒ făa", sound: "ph / f", cls: "high", meaning: "cái nắp", example: "ฝน (fǒn) = mưa" },
    { char: "ส", name: "ส เสือ", phonetic: "sǒ sǔea", sound: "x / s", cls: "high", meaning: "con hổ", example: "สวัสดี (sa-wàt-dii) = xin chào" },
    { char: "ห", name: "ห หีบ", phonetic: "hǒ hìip", sound: "h", cls: "high", meaning: "cái rương", example: "หิว (hǐu) = đói" },

    // Nhóm Thấp (อักษรต่ำ - tiêu biểu)
    { char: "ค", name: "ค ควาย", phonetic: "kho khwaai", sound: "kh (bật hơi)", cls: "low", meaning: "con trâu", example: "คุณ (khun) = bạn" },
    { char: "ง", name: "ง งู", phonetic: "ngo nguu", sound: "ng", cls: "low", meaning: "con rắn", example: "เงิน (ngoen) = tiền" },
    { char: "ช", name: "ช ช้าง", phonetic: "cho cháang", sound: "ch (bật hơi)", cls: "low", meaning: "con voi", example: "ชา (chaa) = trà" },
    { char: "ท", name: "ท ทหาร", phonetic: "tho thá-hăan", sound: "th (bật hơi)", cls: "low", meaning: "người lính", example: "ไทย (thai) = Thái Lan" },
    { char: "น", name: "น หนู", phonetic: "no nǔu", sound: "n", cls: "low", meaning: "con chuột", example: "น้ำ (náam) = nước" },
    { char: "พ", name: "พ พาน", phonetic: "pho phaan", sound: "ph (bật hơi)", cls: "low", meaning: "cái khay", example: "พูด (phûut) = nói" },
    { char: "ม", name: "ม ม้า", phonetic: "mo máa", sound: "m", cls: "low", meaning: "con ngựa", example: "มา (maa) = đến" },
    { char: "ย", name: "ย ยักษ์", phonetic: "yo yák", sound: "d / y", cls: "low", meaning: "quỷ khổng lồ", example: "เย็น (yen) = mát mẻ / tối" },
    { char: "ร", name: "ร เรือ", phonetic: "ro ruea", sound: "r", cls: "low", meaning: "con thuyền", example: "ร้อน (rón) = nóng" },
    { char: "ล", name: "ล ลิง", phonetic: "lo ling", sound: "l", cls: "low", meaning: "con khỉ", example: "ลา (laa) = tạm biệt" },
    { char: "ว", name: "ว แหวน", phonetic: "wo wăen", sound: "qu / w", cls: "low", meaning: "chiếc nhẫn", example: "วัน (wan) = ngày" }
  ],

  vowels: [
    { char: "อะ / อา", name: "สระอะ - อา", phonetic: "a (ngắn) / aa (dài)", pos: "Đứng sau phụ âm", example: "มา (maa) = đến" },
    { char: "อิ / อี", name: "สระอิ - อี", phonetic: "i (ngắn) / ii (dài)", pos: "Đứng trên phụ âm", example: "ดี (dii) = tốt" },
    { char: "อุ / อู", name: "สระอุ - อู", phonetic: "u (ngắn) / uu (dài)", pos: "Đứng dưới phụ âm", example: "ดู (duu) = xem" },
    { char: "เอะ / เอ", name: "สระเอะ - เอ", phonetic: "ê (ngắn) / êê (dài)", pos: "Đứng trước phụ âm", example: "เท (thêê) = rót" },
    { char: "แอะ / แอ", name: "สระแอะ - แอ", phonetic: "e (ngắn) / ee (dài)", pos: "Đứng trước phụ âm", example: "แม่ (mêê) = mẹ" },
    { char: "โอะ / โอ", name: "สระโอะ - โอ", phonetic: "ô (ngắn) / ôô (dài)", pos: "Đứng trước phụ âm", example: "โต (tôô) = to lớn" },
    { char: "เอาะ / ออ", name: "สระเอาะ - ออ", phonetic: "o (ngắn) / oo (dài)", pos: "Đứng sau phụ âm", example: "ขอ (khǒo) = xin" },
    { char: "ไอ / ใอ", name: "สระไอ - ใอ", phonetic: "ai", pos: "Đứng trước phụ âm", example: "ไป (pai) = đi / ใจ (chai) = tim" },
    { char: "เอา", name: "สระเอา", phonetic: "ao", pos: "Bao quanh phụ âm", example: "เรา (rao) = chúng tôi" },
    { char: "อำ", name: "สระอำ", phonetic: "ăm", pos: "Trên & sau phụ âm", example: "ทำ (tham) = làm" }
  ],

  tones: [
    {
      name: "Thanh Ngang (สามัญ - Sa-man)",
      mark: "Không có dấu",
      pitch: "Mức trung bình, đi ngang đều (giống thanh ngang tiếng Việt)",
      contour: "33",
      exampleThai: "คา",
      examplePhonetic: "khaa",
      exampleMeaning: "mắc kẹt / cỏ tranh"
    },
    {
      name: "Thanh Huyền / Thấp (เอก - Èk)",
      mark: "อ่ (Mai Èk)",
      pitch: "Hạ thấp và đều (gần giống thanh huyền tiếng Việt)",
      contour: "21",
      exampleThai: "ข่า",
      examplePhonetic: "khàa",
      exampleMeaning: "củ riềng"
    },
    {
      name: "Thanh Sắc-Hạ (โท - Thôô)",
      mark: "อ้ (Mai Thôô)",
      pitch: "Lên cao rồi đổ xuống nhanh (gần giống thanh sắc + nặng nhẹ)",
      contour: "41",
      exampleThai: "ข้าว",
      examplePhonetic: "khâao",
      exampleMeaning: "cơm / gạo"
    },
    {
      name: "Thanh Cao (ตรี - Trii)",
      mark: "อ๊ (Mai Trii)",
      pitch: "Bắt đầu cao và vút lên (giống thanh sắc tiếng Việt)",
      contour: "45",
      exampleThai: "โต๊ะ",
      examplePhonetic: "tó",
      exampleMeaning: "cái bàn"
    },
    {
      name: "Thanh Hỏi (จัตวา - Chàt-ta-waa)",
      mark: "อ๋ (Mai Chàt-ta-waa)",
      pitch: "Hạ xuống rồi vút lên cao (giống thanh hỏi tiếng Việt)",
      contour: "214",
      exampleThai: "ขา",
      examplePhonetic: "khăa",
      exampleMeaning: "cái chân"
    }
  ],

  vocabTopics: [
    { id: "greetings", name: "Chào hỏi cơ bản", icon: "👋" },
    { id: "idol", name: "Đu Idol & Fandom", icon: "🌟" },
    { id: "numbers", name: "Số đếm", icon: "🔢" },
    { id: "food", name: "Ẩm thực & Gọi món", icon: "🍜" },
    { id: "travel", name: "Du lịch & Mua sắm", icon: "🚕" },
    { id: "daily", name: "Sinh hoạt hàng ngày", icon: "☀️" }
  ],

  vocabulary: [
    // Greetings
    { id: "v1", topic: "greetings", thai: "สวัสดี", phonetic: "sa-wàt-dii", meaning: "Xin chào / Tạm biệt", note: "Thêm ครับ (nam) hoặc ค่ะ (nữ) ở cuối để lịch sự." },
    { id: "v2", topic: "greetings", thai: "ขอบคุณ", phonetic: "khòp-khun", meaning: "Cảm ơn", note: "Cảm ơn nhiều: ขอบคุณมาก (khòp-khun mâak)." },
    { id: "v3", topic: "greetings", thai: "ขอโทษ", phonetic: "khǒo-thôot", meaning: "Xin lỗi", note: "Dùng khi xin lỗi hoặc muốn hỏi đường/làm phiền ai đó." },
    { id: "v4", topic: "greetings", thai: "ไม่เป็นไร", phonetic: "mâi pen rai", meaning: "Không sao đâu", note: "Câu cửa miệng nổi tiếng của người Thái khi đáp lại lời xin lỗi/cảm ơn." },
    { id: "v5", topic: "greetings", thai: "สบายดีไหม", phonetic: "sa-baai dii măi", meaning: "Bạn có khỏe không?", note: "Trả lời: สบายดี (sa-baai dii) = Tôi khỏe." },
    { id: "v6", topic: "greetings", thai: "ใช่ / ไม่ใช่", phonetic: "châi / mâi châi", meaning: "Đúng / Không đúng", note: "Dùng để xác nhận thông tin." },
    { id: "v7", topic: "greetings", thai: "เข้าใจ", phonetic: "khâo-chai", meaning: "Hiểu", note: "Không hiểu: ไม่เข้าใจ (mâi khâo-chai)." },

    // Numbers
    { id: "n1", topic: "numbers", thai: "หนึ่ง", phonetic: "nùeng", meaning: "Số 1", note: "Khi đứng cuối (21, 31...) đọc là เอ็ด (èt)." },
    { id: "n2", topic: "numbers", thai: "สอง", phonetic: "sǒong", meaning: "Số 2", note: "Số 20 đọc đặc biệt là ยี่สิบ (yîi-sìp)." },
    { id: "n3", topic: "numbers", thai: "สาม", phonetic: "săam", meaning: "Số 3", note: "" },
    { id: "n4", topic: "numbers", thai: "สี่", phonetic: "sìi", meaning: "Số 4", note: "" },
    { id: "n5", topic: "numbers", thai: "ห้า", phonetic: "hâa", meaning: "Số 5", note: "Người Thái hay nhắn '555' thay cho tiếng cười 'ha ha ha'!" },
    { id: "n6", topic: "numbers", thai: "หก", phonetic: "hòk", meaning: "Số 6", note: "" },
    { id: "n7", topic: "numbers", thai: "เจ็ด", phonetic: "chèt", meaning: "Số 7", note: "" },
    { id: "n8", topic: "numbers", thai: "แปด", phonetic: "pàet", meaning: "Số 8", note: "" },
    { id: "n9", topic: "numbers", thai: "เก้า", phonetic: "kâao", meaning: "Số 9", note: "Số 9 được coi là số may mắn ở Thái Lan." },
    { id: "n10", topic: "numbers", thai: "สิบ", phonetic: "sìp", meaning: "Số 10", note: "100 = หนึ่งร้อย (nùeng rói)." },

    // Food
    { id: "f1", topic: "food", thai: "อาหาร", phonetic: "aa-hăan", meaning: "Đồ ăn / Thức ăn", note: "" },
    { id: "f2", topic: "food", thai: "น้ำ", phonetic: "náam", meaning: "Nước", note: "Nước lọc: น้ำเปล่า (náam plào)." },
    { id: "f3", topic: "food", thai: "อร่อย", phonetic: "à-ròi", meaning: "Ngon", note: "Rất ngon: อร่อยมาก (à-ròi mâak)." },
    { id: "f4", topic: "food", thai: "เผ็ด", phonetic: "phèt", meaning: "Cay", note: "Không cay: ไม่เผ็ด (mâi phèt); Cay ít: เผ็ดน้อย (phèt nói)." },
    { id: "f5", topic: "food", thai: "หิว", phonetic: "hǐu", meaning: "Đói", note: "Tôi đói rồi: หิวแล้ว (hǐu láeo)." },
    { id: "f6", topic: "food", thai: "เช็คบิล", phonetic: "chék-bin", meaning: "Tính tiền", note: "Hoặc dùng เก็บเงิน (kèp ngoen)." },

    // Travel & Shopping
    { id: "t1", topic: "travel", thai: "ที่ไหน", phonetic: "thîi năi", meaning: "Ở đâu?", note: "Ví dụ: ห้องน้ำอยู่ที่ไหน (Nhà vệ sinh ở đâu?)." },
    { id: "t2", topic: "travel", thai: "เท่าไหร่", phonetic: "thâo-rài", meaning: "Bao nhiêu tiền?", note: "Cực kỳ hữu ích khi đi chợ đêm!" },
    { id: "t3", topic: "travel", thai: "แพง", phonetic: "phaeng", meaning: "Đắt / Mắc", note: "Giảm giá được không: ลดได้ไหม (lót dâi măi)." },
    { id: "t4", topic: "travel", thai: "ห้องน้ำ", phonetic: "hông-náam", meaning: "Nhà vệ sinh", note: "" },
    { id: "t5", topic: "travel", thai: "สนามบิน", phonetic: "sa-năam-bin", meaning: "Sân bay", note: "" },
    { id: "t6", topic: "travel", thai: "โรงแรม", phonetic: "roong-raem", meaning: "Khách sạn", note: "" },

    // Daily
    { id: "d1", topic: "daily", thai: "วันนี้", phonetic: "wan-níi", meaning: "Hôm nay", note: "" },
    { id: "d2", topic: "daily", thai: "พรุ่งนี้", phonetic: "phrûng-níi", meaning: "Ngày mai", note: "" },
    { id: "d3", topic: "daily", thai: "ชอบ", phonetic: "chôop", meaning: "Thích", note: "Tôi thích Thái Lan: ฉันชอบเมืองไทย." },
    { id: "d4", topic: "daily", thai: "รัก", phonetic: "rák", meaning: "Yêu", note: "Tôi yêu bạn: ฉันรักคุณ (chăn rák khun)." },
    { id: "d5", topic: "daily", thai: "ดีมาก", phonetic: "dii mâak", meaning: "Rất tốt", note: "" },
    { id: "d6", topic: "daily", thai: "ช่วยด้วย", phonetic: "chûai dûai", meaning: "Cứu với / Giúp với", note: "Dùng trong trường hợp khẩn cấp." },

    // Idol & Fandom
    { id: "i1", topic: "idol", thai: "ศิลปิน", phonetic: "sǐn-lá-pin", meaning: "Nghệ sĩ / Idol", note: "Hoặc người Thái hay gọi mượn tiếng Anh là ไอดอล (ai-dôn)." },
    { id: "i2", topic: "idol", thai: "แฟนคลับ", phonetic: "faen-khlàp", meaning: "Fanclub / Người hâm mộ", note: "Tôi là fan của bạn: ฉันเป็นแฟนคลับของคุณ." },
    { id: "i3", topic: "idol", thai: "น่ารักมาก", phonetic: "nâa-rák mâak", meaning: "Dễ thương quá!", note: "Từ khen kinh điển khi đi fanmeeting hoặc comment livestream." },
    { id: "i4", topic: "idol", thai: "หล่อมาก", phonetic: "lòo mâak", meaning: "Đẹp trai quá!", note: "Dùng khen idol nam; với nữ dùng สวยมาก (sǔai mâak)." },
    { id: "i5", topic: "idol", thai: "เก่งมาก", phonetic: "kèng mâak", meaning: "Giỏi quá / Tuyệt vời!", note: "Khen idol hát hay, diễn tốt hoặc nhảy đẹp." },
    { id: "i6", topic: "idol", thai: "คิดถึง", phonetic: "khít-thǔeng", meaning: "Nhớ nhung", note: "Nhớ bạn lắm: คิดถึงมาก (khít-thǔeng mâak)." },
    { id: "i7", topic: "idol", thai: "สู้ๆ นะ", phonetic: "sûu-sûu ná", meaning: "Cố lên nhé!", note: "Câu cổ vũ phổ biến nhất của fan Thái." },
    { id: "i8", topic: "idol", thai: "คอนเสิร์ต", phonetic: "khon-sòet", meaning: "Concert / Buổi hòa nhạc", note: "Đi xem concert: ไปดูคอนเสิร์ต (pai duu khon-sòet)." },
    { id: "i9", topic: "idol", thai: "ขอลายเซ็น", phonetic: "khǒo laai-sen", meaning: "Xin chữ ký", note: "Thêm หน่อยได้ไหม để hỏi lịch sự khi fansign." },
    { id: "i10", topic: "idol", thai: "ดูแลตัวเองด้วยนะ", phonetic: "duu-lae tua-eeng dûai ná", meaning: "Hãy giữ gìn sức khỏe nhé", note: "Dùng nhắn gửi idol nghỉ ngơi, đừng làm việc quá sức." }
  ],

  phraseCategories: [
    {
      id: "intro",
      title: "Làm quen & Lịch sự",
      icon: "🤝",
      items: [
        {
          thai: "สวัสดีครับ / ค่ะ",
          phonetic: "Sa-wàt-dii khráp / khâ",
          meaning: "Xin chào (lịch sự)",
          tip: "Nam giới nói ครับ (khráp), nữ giới nói ค่ะ (khâ) và chắp tay (Wai) trước ngực."
        },
        {
          thai: "ผมชื่อ... / ดิฉันชื่อ...",
          phonetic: "Phǒm chûe... / Dì-chăn chûe...",
          meaning: "Tôi tên là...",
          tip: "ผม (Phǒm) dùng cho nam; ดิฉัน (Dì-chăn) hoặc ฉัน (Chăn) dùng cho nữ."
        },
        {
          thai: "ยินดีที่ได้รู้จัก",
          phonetic: "Yin-dii thîi dâi rúu-chàk",
          meaning: "Rất vui được làm quen",
          tip: "Dùng khi mới gặp mặt lần đầu."
        },
        {
          thai: "คุณพูดภาษาอังกฤษได้ไหม",
          phonetic: "Khun phûut phaa-săa ang-krìt dâi măi",
          meaning: "Bạn có nói được tiếng Anh không?",
          tip: "Từ ไหม (măi) ở cuối biến câu thành câu hỏi Có/Không."
        }
      ]
    },
    {
      id: "restaurant",
      title: "Tại nhà hàng & Quán ăn",
      icon: "🍲",
      items: [
        {
          thai: "ขอเมนูหน่อยครับ / ค่ะ",
          phonetic: "Khǒo mee-nuu nòi khráp / khâ",
          meaning: "Cho tôi xem thực đơn với ạ",
          tip: "หน่อย (nòi) làm câu nhờ vả nhẹ nhàng, thân thiện hơn."
        },
        {
          thai: "ไม่ใส่ผงชูรส ไม่เผ็ด",
          phonetic: "Mâi sài phǒng-chuu-rót, mâi phèt",
          meaning: "Không bỏ bột ngọt, không cay",
          tip: "Rất cần thiết nếu bạn không ăn được đồ cay Thái!"
        },
        {
          thai: "อาหารอร่อยมาก",
          phonetic: "Aa-hăan à-ròi mâak",
          meaning: "Đồ ăn rất ngon",
          tip: "Người bán hàng Thái rất thích nghe câu khen này."
        },
        {
          thai: "เก็บเงินด้วยครับ / ค่ะ",
          phonetic: "Kèp ngoen dûai khráp / khâ",
          meaning: "Tính tiền giúp tôi với ạ",
          tip: "Hoặc nói ngắn gọn là เช็คบิล (chék-bin)."
        }
      ]
    },
    {
      id: "shopping",
      title: "Mua sắm & Đi lại",
      icon: "🛍️",
      items: [
        {
          thai: "อันนี้ราคาเท่าไหร่",
          phonetic: "An-níi raa-khaa thâo-rài",
          meaning: "Cái này giá bao nhiêu?",
          tip: "Chỉ vào món đồ và hỏi câu này."
        },
        {
          thai: "ลดได้ไหมครับ / คะ",
          phonetic: "Lót dâi măi khráp / khá",
          meaning: "Giảm giá được không ạ?",
          tip: "Lưu ý nữ giới hỏi dùng คะ (khá) lên giọng ở cuối."
        },
        {
          thai: "ไปส่งที่... หน่อยครับ",
          phonetic: "Pai sòng thîi... nòi khráp",
          meaning: "Chở tôi đến... với ạ",
          tip: "Dùng khi đi Tuk-tuk hoặc Taxi."
        },
        {
          thai: "ตรงไป / เลี้ยวซ้าย / เลี้ยวขวา",
          phonetic: "Trong pai / Líeo sáai / Líeo khwăa",
          meaning: "Đi thẳng / Rẽ trái / Rẽ phải",
          tip: "Từ vựng chỉ đường cơ bản."
        }
      ]
    },
    {
      id: "idol",
      title: "Đu Idol & Fanmeeting",
      icon: "🌟",
      items: [
        {
          thai: "ฉันเป็นแฟนคลับจากเวียดนาม",
          phonetic: "Chăn pen faen-khlàp chàak Wîat-naam",
          meaning: "Tôi là fan đến từ Việt Nam",
          tip: "Nam có thể đổi ฉัน (chăn) thành ผม (phǒm) cho tự nhiên."
        },
        {
          thai: "วันนี้หล่อมาก / สวยมากเลย",
          phonetic: "Wan-níi lòo mâak / sǔai mâak loei",
          meaning: "Hôm nay bạn đẹp trai / xinh đẹp quá trời luôn!",
          tip: "Thêm เลย (loei) ở cuối để nhấn mạnh cảm xúc 'quá trời luôn'."
        },
        {
          thai: "ถ่ายรูปด้วยกันได้ไหมคะ",
          phonetic: "Thàai rûup dûai-kan dâi măi khá",
          meaning: "Chúng mình chụp ảnh cùng nhau được không ạ?",
          tip: "Nam dùng ครับ (khráp) thay cho คะ (khá)."
        },
        {
          thai: "จะคอยสนับสนุนตลอดไปนะ",
          phonetic: "Chà khooi sa-nàp-sa-nǔn tà-lòot pai ná",
          meaning: "Mình sẽ luôn ủng hộ bạn mãi nhé",
          tip: "Câu viết trên bảng LED, thư tay hoặc comment cho idol."
        },
        {
          thai: "ขอบคุณที่ทำให้มีความสุข",
          phonetic: "Khòp-khun thîi tham hâi mii khwaam-sùk",
          meaning: "Cảm ơn vì đã mang lại niềm vui cho mình",
          tip: "ความสุข (khwaam-sùk) nghĩa là hạnh phúc / niềm vui."
        },
        {
          thai: "พักผ่อนเยอะๆ นะ สู้ๆ",
          phonetic: "Phák-phòon yóe-yóe ná, sûu-sûu",
          meaning: "Nghỉ ngơi thật nhiều nhé, cố lên!",
          tip: "Rất hay dùng sau khi idol vừa diễn xong concert hoặc quay phim."
        }
      ]
    }
  ]
};
