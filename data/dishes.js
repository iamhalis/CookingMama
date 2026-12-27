/**
 * DISHES_DATA - Cấu hình 3 món ăn và 10 bước nấu (5 nhóm công đoạn x 2 bước)
 */
window.STAGE_GROUPS = [
  { name: "Chuẩn bị nguyên liệu", icon: "🧺" },
  { name: "Sơ chế & Rửa", icon: "💧" },
  { name: "Cắt thái", icon: "🔪" },
  { name: "Chế biến nhiệt", icon: "🍳" },
  { name: "Trình bày & Trang trí", icon: "✨" }
];

window.DISHES_DATA = [
  {
    id: "tamagoyaki",
    name: "Trứng Cuộn Phô Mai",
    emoji: "🧀",
    difficulty: 1,
    difficultyLabel: "Dễ thương • ★☆☆",
    timeLabel: "10 bước • ~3 phút",
    description: "Cuộn trứng vàng ươm mềm mịn ôm trọn phô mai tan chảy béo ngậy và sắc xanh hành lá.",
    palette: {
      raw: "#FFE89E",
      cooked: "#FFC247",
      accent: "#65C466",
      plate: "#FFFFFF"
    },
    steps: [
      {
        groupIndex: 0,
        title: "Chọn trứng gà tươi",
        actionType: "pick",
        actionPrompt: "Nhấn chọn 2 quả Trứng Gà Tươi trên kệ thả vào rổ!",
        itemLabel: "Trứng gà tươi",
        visualKind: "egg",
        decoys: ["chili", "fishbone"]
      },
      {
        groupIndex: 0,
        title: "Chọn phô mai & cà rốt",
        actionType: "pick",
        actionPrompt: "Nhấn chọn Phô mai vàng và Cà rốt tươi cho vào rổ!",
        itemLabel: "Phô mai & Cà rốt",
        visualKind: "cheese_carrot",
        decoys: ["onion_old", "candy"]
      },
      {
        groupIndex: 1,
        title: "Làm sạch vỏ trứng",
        actionType: "wash",
        actionPrompt: "Di chuột / vuốt qua lại dưới vòi nước để rửa sạch vỏ trứng!",
        itemLabel: "Trứng gà",
        visualKind: "egg"
      },
      {
        groupIndex: 1,
        title: "Rửa cà rốt & hành lá",
        actionType: "wash",
        actionPrompt: "Vuốt qua lại dưới vòi nước để cuốn trôi đất cát trên rau củ!",
        itemLabel: "Cà rốt & Hành lá",
        visualKind: "carrot_scallion"
      },
      {
        groupIndex: 2,
        title: "Thái nhỏ cà rốt & hành",
        actionType: "chop",
        actionPrompt: "Nhấn theo nhịp lên đường nét đứt để thái lát đều tay!",
        itemLabel: "Cà rốt",
        visualKind: "carrot"
      },
      {
        groupIndex: 2,
        title: "Cắt lát phô mai dẻo",
        actionType: "chop",
        actionPrompt: "Nhấn vào đường cắt nét đứt để chia phô mai thành miếng vừa cuộn!",
        itemLabel: "Phô mai",
        visualKind: "cheese"
      },
      {
        groupIndex: 3,
        title: "Đổ trứng & canh lửa vừa",
        actionType: "heat_hold",
        actionPrompt: "Nhấn giữ nút 'Giữ để chỉnh lửa vừa' để trứng chín vàng mềm mịn!",
        itemLabel: "Chảo trứng",
        visualKind: "egg_pan"
      },
      {
        groupIndex: 3,
        title: "Cuộn trứng cùng phô mai",
        actionType: "heat_stir",
        actionPrompt: "Xoay vòng tròn trên chảo để cuộn đều các lớp trứng vàng giòn!",
        itemLabel: "Cuộn trứng",
        visualKind: "egg_roll_pan"
      },
      {
        groupIndex: 4,
        title: "Xếp cuộn trứng & rắc hành",
        actionType: "garnish",
        actionPrompt: "Nhấn vào các điểm phát sáng trên đĩa để rắc hành lá thơm lừng!",
        itemLabel: "Hành lá xanh",
        visualKind: "garnish_herb"
      },
      {
        groupIndex: 4,
        title: "Trang trí sốt cà chua xinh",
        actionType: "garnish",
        actionPrompt: "Nhấn đặt những giọt sốt cà chua đỏ tươi lên đĩa hoàn thiện món!",
        itemLabel: "Sốt cà chua",
        visualKind: "garnish_sauce"
      }
    ]
  },

  {
    id: "fried-rice",
    name: "Cơm Chiên Dương Châu",
    emoji: "🍤",
    difficulty: 2,
    difficultyLabel: "Khéo tay • ★★☆",
    timeLabel: "10 bước • ~4 phút",
    description: "Hạt cơm tơi vàng óng ánh quyện cùng tôm ngọt thịt, đậu Hà Lan xanh và cà rốt hạt lựu.",
    palette: {
      raw: "#FFF3D1",
      cooked: "#FFB733",
      accent: "#FF7B6B",
      plate: "#F6FCFA"
    },
    steps: [
      {
        groupIndex: 0,
        title: "Chọn cơm nguội tơi hạt",
        actionType: "pick",
        actionPrompt: "Nhấn chọn Bát Cơm Nguội và Trứng Gà trên kệ vào rổ!",
        itemLabel: "Cơm & Trứng",
        visualKind: "rice_egg",
        decoys: ["icecream", "bread"]
      },
      {
        groupIndex: 0,
        title: "Chọn tôm tươi & rau củ",
        actionType: "pick",
        actionPrompt: "Nhấn chọn Tôm tươi và Đậu Hà Lan - Cà rốt thả vào rổ!",
        itemLabel: "Tôm & Rau củ",
        visualKind: "shrimp_veggie",
        decoys: ["candy", "soda"]
      },
      {
        groupIndex: 1,
        title: "Rửa & làm sạch tôm",
        actionType: "wash",
        actionPrompt: "Vuốt qua lại dưới vòi nước để làm sạch tôm tươi!",
        itemLabel: "Tôm tươi",
        visualKind: "shrimp"
      },
      {
        groupIndex: 1,
        title: "Rửa đậu Hà Lan & cà rốt",
        actionType: "wash",
        actionPrompt: "Di chuyển qua lại dưới vòi nước để rau củ sạch bong lấp lánh!",
        itemLabel: "Rau củ",
        visualKind: "carrot_peas"
      },
      {
        groupIndex: 2,
        title: "Thái hạt lựu cà rốt",
        actionType: "chop",
        actionPrompt: "Nhấn theo nhịp lên đường nét đứt để thái hạt lựu cà rốt đều nhau!",
        itemLabel: "Cà rốt",
        visualKind: "carrot"
      },
      {
        groupIndex: 2,
        title: "Cắt nhỏ xúc xích thơm",
        actionType: "chop",
        actionPrompt: "Nhấn lên nét đứt để cắt lát xúc xích vừa ăn cho cơm chiên!",
        itemLabel: "Xúc xích",
        visualKind: "sausage"
      },
      {
        groupIndex: 3,
        title: "Đảo cơm vàng trên chảo nóng",
        actionType: "heat_stir",
        actionPrompt: "Xoay vòng tròn trên chảo để đảo đều cơm cùng trứng vàng ươm!",
        itemLabel: "Chảo cơm chiên",
        visualKind: "rice_pan"
      },
      {
        groupIndex: 3,
        title: "Canh lửa vừa xào tôm rau",
        actionType: "heat_hold",
        actionPrompt: "Nhấn giữ nút chỉnh lửa vừa để tôm chín hồng và cơm săn hạt!",
        itemLabel: "Cơm chiên hải sản",
        visualKind: "rice_shrimp_pan"
      },
      {
        groupIndex: 4,
        title: "Rắc hành ngò xanh tươi",
        actionType: "garnish",
        actionPrompt: "Nhấn vào các vị trí phát sáng để điểm xuyết ngò rí lên cơm!",
        itemLabel: "Ngò rí",
        visualKind: "garnish_herb"
      },
      {
        groupIndex: 4,
        title: "Xếp tôm & dưa leo ăn kèm",
        actionType: "garnish",
        actionPrompt: "Nhấn đặt tôm đỏ và lát dưa leo lên đĩa để hoàn thiện món!",
        itemLabel: "Tôm & Dưa leo",
        visualKind: "garnish_shrimp"
      }
    ]
  },

  {
    id: "strawberry-pancake",
    name: "Bánh Pancake Dâu",
    emoji: "🥞",
    difficulty: 3,
    difficultyLabel: "Ngọt ngào • ★★★",
    timeLabel: "10 bước • ~4 phút",
    description: "Tháp bánh Pancake bông mềm thơm sữa, xếp dâu tây đỏ mọng và rưới mật ong óng ánh.",
    palette: {
      raw: "#FFF2C2",
      cooked: "#E8A252",
      accent: "#FF5E78",
      plate: "#FFFDF9"
    },
    steps: [
      {
        groupIndex: 0,
        title: "Chọn dâu tây đỏ mọng",
        actionType: "pick",
        actionPrompt: "Nhấn chọn những quả Dâu Tây tươi ngon trên kệ cho vào rổ!",
        itemLabel: "Dâu tây tươi",
        visualKind: "strawberry",
        decoys: ["chili", "garlic"]
      },
      {
        groupIndex: 0,
        title: "Chọn bột mì, sữa & trứng",
        actionType: "pick",
        actionPrompt: "Nhấn chọn Bột mì và Hộp sữa tươi để chuẩn bị pha bột bánh!",
        itemLabel: "Bột & Sữa",
        visualKind: "flour_milk",
        decoys: ["fishsauce", "onion_old"]
      },
      {
        groupIndex: 1,
        title: "Rửa nhẹ dâu tây tươi",
        actionType: "wash",
        actionPrompt: "Vuốt nhẹ qua lại dưới vòi nước mát để rửa sạch dâu tây!",
        itemLabel: "Dâu tây",
        visualKind: "strawberry"
      },
      {
        groupIndex: 1,
        title: "Rửa sạch quả việt quất",
        actionType: "wash",
        actionPrompt: "Di chuyển qua lại dưới tia nước để trái cây sạch lấp lánh!",
        itemLabel: "Việt quất",
        visualKind: "blueberry"
      },
      {
        groupIndex: 2,
        title: "Thái lát dâu tây xinh xắn",
        actionType: "chop",
        actionPrompt: "Nhấn lên đường nét đứt để thái lát dâu tây hình trái tim!",
        itemLabel: "Dâu tây",
        visualKind: "strawberry"
      },
      {
        groupIndex: 2,
        title: "Cắt lát bơ lạt thơm ngậy",
        actionType: "chop",
        actionPrompt: "Nhấn cắt miếng bơ vàng mịn để đặt lên đỉnh tháp bánh!",
        itemLabel: "Bơ lạt",
        visualKind: "butter"
      },
      {
        groupIndex: 3,
        title: "Khuấy bột bánh bông mịn",
        actionType: "heat_stir",
        actionPrompt: "Xoay vòng tròn nhẹ nhàng để trộn đều bột mì, sữa và trứng!",
        itemLabel: "Bát bột bánh",
        visualKind: "batter_bowl"
      },
      {
        groupIndex: 3,
        title: "Áp chảo bánh lửa nhỏ vừa",
        actionType: "heat_hold",
        actionPrompt: "Nhấn giữ nút chỉnh lửa vừa để bánh chín vàng nâu đều hai mặt!",
        itemLabel: "Bánh Pancake",
        visualKind: "pancake_pan"
      },
      {
        groupIndex: 4,
        title: "Xếp lát dâu tây lên bánh",
        actionType: "garnish",
        actionPrompt: "Nhấn đặt các lát dâu tây đỏ mọng lên vị trí phát sáng trên tháp bánh!",
        itemLabel: "Dâu tây lát",
        visualKind: "garnish_strawberry"
      },
      {
        groupIndex: 4,
        title: "Rưới mật ong & lá bạc hà",
        actionType: "garnish",
        actionPrompt: "Nhấn hoàn thiện đĩa bánh với mật ong vàng óng và lá bạc hà xanh!",
        itemLabel: "Mật ong & Bạc hà",
        visualKind: "garnish_honey"
      }
    ]
  }
];
