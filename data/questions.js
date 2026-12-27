/**
 * QUESTIONS_DATA - Dữ liệu câu hỏi trắc nghiệm (10 câu cho mỗi món ăn).
 * Giáo viên hoặc người chơi có thể chỉnh sửa trực tiếp mảng JSON/JS này
 * hoặc dùng nút "Sửa bộ câu hỏi" ngay trong màn hình chính.
 *
 * Phân bổ chuẩn 10 câu:
 *  - Câu 1–2: Chọn nguyên liệu tươi, dinh dưỡng
 *  - Câu 3–4: Vệ sinh an toàn thực phẩm, cách sơ chế
 *  - Câu 5–6: Kỹ năng dùng dao, kích thước cắt thái
 *  - Câu 7–8: Nhiệt độ, thời gian nấu, nêm gia vị
 *  - Câu 9–10: Trình bày, kết hợp món ăn & bảo quản
 */
window.QUESTIONS_DATA = {
  "tamagoyaki": [
    {
      category: "Chọn nguyên liệu",
      question: "Cách nào giúp nhận biết quả trứng gà còn tươi ngon khi chọn mua?",
      options: [
        "Vỏ trứng có lớp phấn mỏng tự nhiên, lắc nhẹ không nghe tiếng lọc xọc",
        "Vỏ trứng thật bóng loáng và khi lắc kêu lọc xọc bên trong",
        "Quả trứng nổi hoàn toàn lên mặt nước khi thả vào bát nước",
        "Vỏ trứng có nhiều đốm mốc xám để tăng hương vị"
      ],
      correctIndex: 0,
      explanation: "Trứng tươi có vỏ hơi nhám với lớp phấn bảo vệ, lòng đặc nên lắc không kêu và sẽ chìm ngang đáy nước."
    },
    {
      category: "Dinh dưỡng nguyên liệu",
      question: "Phô mai kết hợp với trứng gà mang lại nhóm chất dinh dưỡng nổi bật nào giúp xương chắc khỏe?",
      options: [
        "Chỉ có chất xơ và đường mía",
        "Canxi và chất đạm (Protein) chất lượng cao",
        "Vitamin C và chất tạo màu thực phẩm",
        "Tinh bột chuyển hóa nhanh"
      ],
      correctIndex: 1,
      explanation: "Trứng giàu protein còn phô mai giàu canxi và vitamin D, rất tốt cho sự phát triển chiều cao và cơ bắp."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Vì sao chúng ta nên rửa sạch vỏ trứng (hoặc lau sạch) trước khi đập vào bát?",
      options: [
        "Để trứng đổi màu vàng đậm hơn",
        "Để lòng trắng trứng biến mất",
        "Loại bỏ bụi bẩn và vi khuẩn bám trên vỏ không rơi vào phần trứng",
        "Để trứng chín ngay mà không cần bật bếp"
      ],
      correctIndex: 2,
      explanation: "Vỏ trứng dễ dính bụi hoặc vi khuẩn từ chuồng trại; làm sạch trước khi đập giúp món ăn hợp vệ sinh hơn."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Khi rửa hành lá và cà rốt để trộn vào trứng, bước nào đúng an toàn thực phẩm?",
      options: [
        "Ngâm rau củ với xà phòng rửa bát cho sạch bóng",
        "Rửa dưới vòi nước sạch đang chảy và chà nhẹ phần đất bám",
        "Chỉ lau qua bằng khăn giấy khô rồi cắt luôn",
        "Rửa sau khi đã chiên chín trong chảo dầu"
      ],
      correctIndex: 1,
      explanation: "Rửa rau củ dưới vòi nước sạch đang chảy giúp cuốn trôi đất cát và tạp chất an toàn, tuyệt đối không dùng xà phòng."
    },
    {
      category: "Kỹ năng cắt thái",
      question: "Khi thái cà rốt và hành lá cho món trứng cuộn, kích thước nào là hợp lý nhất?",
      options: [
        "Cắt khúc thật to bằng ngón tay cái để dễ gắp",
        "Để nguyên củ cà rốt rồi cuộn thẳng vào trứng",
        "Thái hạt lựu thật nhỏ và đều để chín nhanh, dễ cuộn không bị rách trứng",
        "Băm nát thành nước ép rồi bỏ hết bã"
      ],
      correctIndex: 2,
      explanation: "Nguyên liệu phụ thái nhỏ đều giúp chín kịp với trứng và giữ cuộn trứng phẳng mịn, không bị bục."
    },
    {
      category: "Kỹ năng dùng dao",
      question: "Tư thế tay giữ nguyên liệu nào an toàn nhất khi dùng dao thái hành, cà rốt trên thớt?",
      options: [
        "Duỗi thẳng các ngón tay sát lưỡi dao",
        "Khụm nhẹ các đầu ngón tay kiểu 'móng vuốt mèo' để đốt ngón tựa vào mặt dao",
        "Cầm nguyên liệu giơ lên không trung rồi cắt",
        "Vừa cắt vừa nhìn sang chỗ khác cho đỡ mỏi mắt"
      ],
      correctIndex: 1,
      explanation: "Kỹ thuật 'móng vuốt mèo' giấu đầu ngón tay vào trong, giúp dẫn hướng lưỡi dao chuẩn mà tránh đứt tay."
    },
    {
      category: "Nhiệt độ & Nêm nếm",
      question: "Khi tráng và cuộn trứng phô mai trên chảo chống dính, nên giữ lửa ở mức nào?",
      options: [
        "Lửa thật to hết cỡ để trứng cháy đen mặt ngoài",
        "Không cần bật lửa, chỉ phơi nắng",
        "Lửa vừa hoặc nhỏ vừa để trứng chín mềm, vàng đều mà không bị khét",
        "Lúc bật lửa to hết cỡ, lúc tắt hẳn bếp liên tục"
      ],
      correctIndex: 2,
      explanation: "Trứng và phô mai rất dễ cháy; lửa nhỏ vừa giúp lớp trứng chín mịn, phô mai tan chảy dẻo thơm."
    },
    {
      category: "Kỹ thuật chế biến",
      question: "Vì sao khi đánh trứng ta thường cho thêm 1–2 thìa nhỏ sữa tươi hoặc nước lọc?",
      options: [
        "Để món trứng có màu xanh lá cây",
        "Giúp trứng mềm xốp, ẩm mịn và dễ cuộn thành nhiều lớp hơn",
        "Để trứng cứng giòn như bánh quy",
        "Làm giảm hoàn toàn mùi vị của trứng"
      ],
      correctIndex: 1,
      explanation: "Một chút sữa hoặc nước tạo hơi ẩm nhẹ khi gặp nhiệt, giúp cuộn trứng bông mềm và thơm béo."
    },
    {
      category: "Trình bày món ăn",
      question: "Để đĩa trứng cuộn phô mai trông hấp dẫn hơn, nên cắt và trang trí thế nào?",
      options: [
        "Cắt khoanh vừa ăn xếp ngay ngắn, rắc thêm hành lá xanh hoặc tương cà",
        "Để nguyên cả cuộn dài trên thớt nhựa mang ra bàn",
        "Đè dẹt cuộn trứng xuống cho nát ra",
        "Trộn chung với đá viên cho mát"
      ],
      correctIndex: 0,
      explanation: "Cắt khoanh đều lộ lớp phô mai vàng óng bên trong cùng chút sắc xanh đỏ của hành và sốt sẽ cực kỳ bắt mắt."
    },
    {
      category: "Thưởng thức & Bảo quản",
      question: "Nếu còn dư trứng cuộn chưa ăn hết, cách bảo quản nào đúng và an toàn nhất?",
      options: [
        "Để ngoài bàn ăn đến ngày hôm sau rồi ăn nguội",
        "Đợi nguội bớt, cho vào hộp kín cất ngăn mát tủ lạnh và hâm nóng lại trong 1–2 ngày",
        "Ngâm cả đĩa trứng vào nước lạnh",
        "Phơi ngoài ban công cho khô ráo"
      ],
      correctIndex: 1,
      explanation: "Đậy kín và bảo quản ở ngăn mát tủ lạnh giúp hạn chế vi khuẩn sinh sôi và giữ món ăn an toàn khi hâm lại."
    }
  ],

  "fried-rice": [
    {
      category: "Chọn nguyên liệu",
      question: "Loại cơm nào giúp món Cơm Chiên Dương Châu tơi hạt và ngon nhất?",
      options: [
        "Cơm vừa mới nấu còn ướt nhão và bốc hơi nghi ngút",
        "Cơm nấu hơi ráo nước, để nguội hoặc để tủ lạnh qua đêm cho hạt cơm săn lại",
        "Gạo sống chưa nấu chín",
        "Cháo trắng nấu loãng"
      ],
      correctIndex: 1,
      explanation: "Cơm nguội ráo nước có hạt săn chắc, khi chiên sẽ tơi rời từng hạt, không bị vón cục hay nát."
    },
    {
      category: "Dinh dưỡng nguyên liệu",
      question: "Đậu Hà Lan, cà rốt và tôm trong Cơm Chiên Dương Châu giúp bữa ăn cân bằng nhờ bổ sung gì?",
      options: [
        "Chỉ có muối ăn",
        "Vitamin, chất xơ từ rau củ và đạm từ tôm, trứng",
        "Chỉ có đường tinh luyện",
        "Chất bảo quản công nghiệp"
      ],
      correctIndex: 1,
      explanation: "Sự kết hợp giữa tinh bột (cơm), đạm (tôm, trứng) và rau củ nhiều màu sắc tạo nên bữa ăn đủ chất."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Khi sơ chế tôm tươi trước khi chế biến, ta nên làm gì để tôm sạch và không bị tanh?",
      options: [
        "Bóc vỏ, rút chỉ đen trên lưng tôm rồi rửa sạch dưới vòi nước",
        "Để nguyên đầu, vỏ cứng và chỉ đen chiên trực tiếp",
        "Rửa tôm bằng nước ngọt có ga",
        "Ngâm tôm trong nước ấm 3 tiếng đồng hồ"
      ],
      correctIndex: 0,
      explanation: "Chỉ đen trên lưng tôm là đường tiêu hóa của tôm; rút bỏ và rửa sạch giúp tôm thơm ngon, sạch sẽ."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Để giữ vệ sinh khi sơ chế vừa tôm sống vừa rau củ trên bếp, nguyên tắc quan trọng là gì?",
      options: [
        "Dùng chung 1 con dao và thớt không cần rửa giữa chừng",
        "Rửa sạch tay, tách riêng hoặc rửa kỹ dao thớt sau khi chạm vào hải sản sống",
        "Lau dao vào áo tạp dề rồi thái rau luôn",
        "Không cần rửa rau nếu rau trông có vẻ sạch"
      ],
      correctIndex: 1,
      explanation: "Tách riêng hoặc rửa sạch dụng cụ giữa đồ sống và rau củ giúp tránh nhiễm khuẩn chéo trong bếp."
    },
    {
      category: "Kỹ năng cắt thái",
      question: "Cà rốt và xúc xích (hoặc chả lụa) cho vào cơm chiên nên cắt hình dáng thế nào?",
      options: [
        "Cắt hạt lựu nhỏ xíu bằng hạt đậu Hà Lan để chín đều và dễ xúc cùng cơm",
        "Cắt miếng dày 5cm để che hết phần cơm",
        "Bổ đôi theo chiều dọc rồi để nguyên",
        "Không cắt mà bẻ bằng tay"
      ],
      correctIndex: 0,
      explanation: "Thái hạt lựu nhỏ đồng đều giúp nguyên liệu hòa quyện với từng thìa cơm, chín nhanh và đẹp mắt."
    },
    {
      category: "Kỹ năng dùng dao",
      question: "Để thái cà rốt hình tròn không bị lăn trượt trên thớt gây nguy hiểm, mẹo nhỏ là gì?",
      options: [
        "Đặt dao thật mạnh rồi đập xuống",
        "Cắt một lát mỏng dọc thân củ cà rốt để tạo mặt phẳng đặt cố định lên thớt",
        "Cầm cà rốt bằng một tay trên không",
        "Bôi thêm dầu ăn lên mặt thớt cho trơn"
      ],
      correctIndex: 1,
      explanation: "Tạo mặt phẳng tiếp xúc giúp củ quả đứng vững trên thớt, không bị lăn khi bạn thái lát hay thái hạt lựu."
    },
    {
      category: "Nhiệt độ & Thời gian",
      question: "Khi chiên cơm, nên đảo chảo như thế nào để hạt cơm săn vàng, không bị cháy đáy?",
      options: [
        "Đổ cơm vào rồi đứng im không đảo trong 15 phút",
        "Đảo đều tay liên tục trên lửa vừa lớn đến khi hạt cơm nóng tơi và nhảy lách tách",
        "Cho thật nhiều nước lọc vào chảo cơm",
        "Đậy vung thật kín suốt lúc chiên để cơm ướt sũng"
      ],
      correctIndex: 1,
      explanation: "Đảo đều tay giúp hơi ẩm thoát nhanh, từng hạt cơm áo trứng vàng ươm và săn chắc thơm lừng."
    },
    {
      category: "Nêm gia vị",
      question: "Thời điểm nào thích hợp nhất để cho hành lá thái nhỏ vào chảo cơm chiên?",
      options: [
        "Cho vào từ đầu cùng lúc đun nóng dầu ăn",
        "Cho vào gần cuối khi cơm đã gần chín để hành giữ màu xanh và mùi thơm tươi",
        "Cho hành lá vào tủ đông trước khi rắc",
        "Không cần bật bếp, rắc hành rồi tắt điện"
      ],
      correctIndex: 1,
      explanation: "Hành lá rất nhanh chín; cho vào cuối cùng giúp hành không bị héo đen và dậy mùi thơm hấp dẫn."
    },
    {
      category: "Trình bày món ăn",
      question: "Mẹo đơn giản nào giúp trình bày đĩa cơm chiên tròn trịa như ở nhà hàng?",
      options: [
        "Đổ đại cơm thành đống lệch sang một bên đĩa",
        "Nén nhẹ cơm vào một cái bát con rồi úp ngược ra giữa đĩa, trang trí thêm ngò rí",
        "Trải cơm mỏng kín tận mép ngoài đĩa",
        "Đặt cơm lên khăn giấy"
      ],
      correctIndex: 1,
      explanation: "Úp bát tạo hình vòm tròn gọn gàng, thêm vài lát dưa leo và nhánh ngò xanh sẽ khiến món ăn vô cùng chuyên nghiệp."
    },
    {
      category: "Kết hợp & Bảo quản",
      question: "Món ăn kèm nào giúp cân bằng vị béo của cơm chiên và bổ sung thêm rau tươi?",
      options: [
        "Một bát dầu ăn thêm",
        "Vài lát dưa leo, cà chua tươi hoặc một bát canh rau thanh mát",
        "Thêm 3 thìa muối trắng",
        "Một đĩa kẹo ngọt ngay trong cơm"
      ],
      correctIndex: 1,
      explanation: "Dưa leo, cà chua hoặc canh rau giúp giải ngấy, bổ sung nước và vitamin cho bữa ăn hài hòa."
    }
  ],

  "strawberry-pancake": [
    {
      category: "Chọn nguyên liệu",
      question: "Làm sao để chọn được những quả dâu tây tươi ngon, ngọt tự nhiên cho món bánh Pancake?",
      options: [
        "Quả đỏ mọng đều màu, cuống lá còn xanh tươi, không bị dập nát",
        "Quả màu xanh nhạt toàn bộ và bị mềm nhũn",
        "Quả có vết thâm đen và mùi chua nồng",
        "Chọn những quả đã mất hết cuống và chảy nước"
      ],
      correctIndex: 0,
      explanation: "Dâu tây chín ngon có màu đỏ tươi từ đầu đến cuống, cuống xanh cứng cáp và hương thơm dịu nhẹ."
    },
    {
      category: "Dinh dưỡng nguyên liệu",
      question: "Quả dâu tây đỏ mọng cung cấp nhiều vitamin nào giúp tăng cường sức đề kháng?",
      options: [
        "Vitamin C và chất chống oxy hóa tự nhiên",
        "Chỉ có chất béo bão hòa",
        "Muối khoáng natri hàm lượng cao",
        "Không chứa vitamin nào"
      ],
      correctIndex: 0,
      explanation: "Dâu tây rất giàu Vitamin C giúp tăng miễn dịch và chất xơ tốt cho tiêu hóa."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Cách rửa dâu tây đúng chuẩn để dâu sạch mà không bị nát hay mất vị ngọt?",
      options: [
        "Cắt bỏ cuống trước rồi ngâm dâu trong nước nóng",
        "Giữ nguyên cuống xanh khi rửa nhẹ dưới vòi nước mát, sau đó mới cắt cuống",
        "Chà mạnh bằng bàn chải cứng",
        "Không cần rửa vì dâu mọc trên cây"
      ],
      correctIndex: 1,
      explanation: "Giữ cuống khi rửa giúp nước không ngấm vào lõi quả làm dâu bị nhạt và dễ dập."
    },
    {
      category: "Vệ sinh & Sơ chế",
      question: "Trước khi rây bột mì và đánh bột bánh Pancake, đầu bếp cần đảm bảo điều gì?",
      options: [
        "Bát trộn bột còn đọng đầy nước lã",
        "Rửa tay sạch bằng xà phòng và lau khô bát, phới lồng sạch sẽ",
        "Đổ bột trực tiếp xuống mặt bàn chưa lau",
        "Dùng tay ướt bốc thẳng bột baking powder"
      ],
      correctIndex: 1,
      explanation: "Tay sạch và dụng cụ khô ráo sạch sẽ giúp bột bánh không bị vón cục và đảm bảo an toàn vệ sinh."
    },
    {
      category: "Kỹ năng cắt thái",
      question: "Để trang trí mặt bánh Pancake đẹp mắt và dễ ăn, nên cắt dâu tây như thế nào?",
      options: [
        "Để nguyên quả to cứng đặt chênh vênh dễ lăn rơi",
        "Bỏ cuống rồi thái lát dọc hoặc cắt đôi/cắt tư đều nhau",
        "Nghiền nát dâu cùng cả cuống lá",
        "Cắt nhỏ li ti như hạt cát rồi giấu dưới gầm đĩa"
      ],
      correctIndex: 1,
      explanation: "Dâu thái lát hoặc cắt đôi giữ được hình trái tim đỏ xinh xắn, vừa miệng và bám tốt trên mặt bánh."
    },
    {
      category: "Kỹ năng pha bột",
      question: "Khi trộn bột bánh Pancake với sữa và trứng, nên khuấy như thế nào để bánh bông mềm?",
      options: [
        "Đánh máy tốc độ cao liên tục trong 20 phút cho bột chai cứng",
        "Khuấy nhẹ nhàng vừa đủ hòa quyện, có thể còn vài hạt bột nhỏ xíu cũng không sao",
        "Không khuấy gì cả mà đổ bột khô lên chảo",
        "Cho thêm thật nhiều muối để bột đặc lại"
      ],
      correctIndex: 1,
      explanation: "Trộn quá kỹ làm gluten phát triển khiến bánh bị dai; khuấy nhẹ vừa hòa quyện giúp bánh nở xốp mềm."
    },
    {
      category: "Nhiệt độ & Thời gian",
      question: "Dấu hiệu nào báo hiệu mặt dưới bánh Pancake đã chín vàng và đến lúc lật bánh?",
      options: [
        "Mặt trên xuất hiện nhiều bong bóng nhỏ vỡ ra và viền bánh se khô lại",
        "Bột bánh vẫn lỏng hoàn toàn và chưa có hơi ấm",
        "Chảo bốc khói đen kịt",
        "Đợi đúng 30 phút mới lật"
      ],
      correctIndex: 0,
      explanation: "Khi bọt khí nổi đều trên mặt bột và mép bánh hơi se, mặt dưới đã đạt màu vàng nâu đẹp mắt để lật."
    },
    {
      category: "Nhiệt độ chế biến",
      question: "Nên để mức lửa nào khi áp chảo bánh Pancake để bánh chín tới bên trong mà không cháy vỏ?",
      options: [
        "Lửa thật to hết cỡ",
        "Lửa nhỏ đến vừa trên chảo chống dính đã làm nóng nhẹ",
        "Đặt chảo lên ngăn đá tủ lạnh",
        "Bật lửa to rồi đổ ngập dầu như chiên khoai"
      ],
      correctIndex: 1,
      explanation: "Pancake chứa đường và sữa nên dễ sậm màu; lửa nhỏ vừa giúp bánh chín xốp đều hai mặt vàng ươm."
    },
    {
      category: "Trình bày món ăn",
      question: "Cách xếp bánh Pancake kiểu tháp cổ điển giúp món tráng miệng trông thật ngon mắt là gì?",
      options: [
        "Xếp chồng 3 chiếc bánh ngay ngắn, đặt viên bơ/kem tươi, xếp dâu tây và rưới mật ong",
        "Xé vụn bánh ra thành từng mảnh nhỏ",
        "Úp ngược đĩa lên trên chiếc bánh",
        "Rưới nước mắm lên mặt bánh ngọt"
      ],
      correctIndex: 0,
      explanation: "Chồng bánh cao xen kẽ sắc đỏ dâu tây và dòng mật ong óng ánh tạo điểm nhấn cực kỳ thu hút."
    },
    {
      category: "Thưởng thức & Bảo quản",
      question: "Khi rưới mật ong hoặc siro lên bánh Pancake, lượng vừa đủ giúp gì cho sức khỏe?",
      options: [
        "Ăn thật nhiều đường để no thay cơm",
        "Rưới lượng vừa phải giúp bánh ngọt dịu thơm ngon mà không nạp quá nhiều đường",
        "Đổ ngập cả đĩa cho bánh chìm hẳn",
        "Không bao giờ được ăn kèm trái cây"
      ],
      correctIndex: 1,
      explanation: "Vị ngọt tự nhiên từ dâu tây kết hợp lượng mật ong vừa phải vừa ngon miệng vừa tốt cho sức khỏe."
    }
  ]
};
