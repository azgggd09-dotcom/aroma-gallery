document.addEventListener('DOMContentLoaded', function() {
    const perfumesDB = {
       "Myrrhe & Délire": {
        brand: "Chanel", year: "2024", gender: "Унисекс", family: "Восточное, амбровое",
        topNotes: "грейпфрут, бергамот", middleNotes: "османтус, лист фиалки, роза, жасмин", baseNotes: "мирра, корень солодки, бобы тонка, ладан, ваниль, пачули",
        all_notes: "грейпрут, бергамот, османтус, лист фиалки, роза, жасмин, мирра, корень солодки, бобы тонка, ладан, ваниль, пачули",
        description: "Тёплая бальзамическая интерпретация мирры с цитрусовым стартом, из эксклюзивной линейки Les Exclusifs de Chanel.",
        img:"../photo/new/Myrrhe-Delire.webp"
    },
    "Aventus Cologne": {
        brand: "Creed", year: "2018", gender: "Мужской", family: "Древесно-свежее, цитрусово-фруктовое",
        topNotes: "розовый перец, имбирь, мандарин, бергамот", middleNotes: "ветивер, пачули, ананас", baseNotes: "берёза, стиракс, мускус",
        all_notes: "розовый перец, имбирь, мандарин, бергамот, ветивер, пачули, ананас, берёза, стиракс, мускус",
        description: "Более свежая и цитрусовая вариация Aventus, официально позиционируется как «Woody Fresh, Citrus & Fruity».",
        img:"../photo/new/Aventus-Cologne.webp"
    },
    "Born in Roma Yellow Dream": {
        brand: "Valentino", year: "2021", gender: "Женский", family: "Цитрусово-цветочное",
        topNotes: "итальянский лимон Primofiore", middleNotes: "дамасская роза", baseNotes: "белый мускус",
        all_notes: "итальянский лимон Primofiore, дамасская роза, белый мускус",
        description: "Яркая «жёлтая» интерпретация линейки Born in Roma: свежий лимон, роза и мягкий мускус.",
        img:"../photo/new/Born-in-Roma-Yellow-Dream.webp"
    },
    "Oud Wood": {
        brand: "Tom Ford", year: "2007", gender: "Унисекс", family: "Древесно-восточное",
        topNotes: "кардамон, розовый перец", middleNotes: "уд, сандал, палисандр, ветивер", baseNotes: "бобы тонка, амбра, пачули",
        all_notes: "кардамон, розовый перец, уд, сандал, палисандр, ветивер, бобы тонка, амбра, пачули",
        description: "Один из самых известных уд-ароматов, дымный и древесный, с пряностями и тёплой амброй.",
        img:"../photo/new/Oud-Wood.webp"
    },
    "Paradoxe Intense": {
        brand: "Prada", year: "2023", gender: "Женский", family: "Цветочно-амбровое",
        topNotes: "бергамот, бутоны нероли, груша", middleNotes: "эссенция нероли, супер-инфузия жасмина, аккорд мха", baseNotes: "амбровый аккорд, инфузия ванили, белый мускус",
        all_notes: "бергамот, бутоны нероли, груша, эссенция нероли, супер-инфузия жасмина, аккорд мха, амбровый аккорд, инфузия ванили, белый мускус",
        description: "Усиленная версия Paradoxe, более насыщенный жасмин и амбра с мшистым аккордом.",
        img:"../photo/new/Paradoxe-Intense.webp"
    },
    "Goddess Intense": {
        brand: "Burberry", year: "2024", gender: "Женский", family: "Амброво-ванильное, древесное",
        topNotes: "лаванда", middleNotes: "трио ванилей + четвёртая нота «древесина ванили» (SFE)", baseNotes: "амбровая база",
        all_notes: "лаванда, трио ванилей, древесина ванили, амбровая база",
        description: "Более глубокая версия Goddess, лаванда встречается с усиленной ванилью и амброво-древесной базой.",
        img:"../photo/new/Goddess-Intense.webp"
    },
    "Le Male Elixir": {
        brand: "Jean Paul Gaultier", year: "2023", gender: "Мужской", family: "Ароматически-древесно-амбровое",
        topNotes: "мята", middleNotes: "лаванда", baseNotes: "бобы тонка, бензоин, медово-табачные оттенки",
        all_notes: "мята, лаванда, бобы тонка, бензоин, медово-табачные оттенки",
        description: "Сладкий густой аромат с доминирующей ванилью, мёдом и табаком на фоне лаванды.",
        img:"../photo/new/Le-Male-Elixir.webp"
    },
    "1 Million Royal": {
        brand: "Paco Rabanne", year: "2023", gender: "Мужской", family: "Древесно-пряное",
        topNotes: "кардамон, мандарин, бергамот", middleNotes: "лаванда, лист фиалки, шалфей", baseNotes: "бензоин, кедр, пачули",
        all_notes: "кардамон, мандарин, бергамот, лаванда, лист фиалки, шалфей, бензоин, кедр, пачули",
        description: "Новая интерпретация 1 Million, свежий пряный старт с лавандой и шалфеем, тёплая древесно-бальзамическая база.",
        img:"../photo/new/1-Million-Royal.webp"
    },
    "N°5 L'Eau Allure": {
        brand: "Chanel", year: "2024", gender: "Женский", family: "Цветочно-альдегидное",
        topNotes: "лимон, мандарин, апельсин, альдегиды", middleNotes: "роза, жасмин, иланг-иланг", baseNotes: "белый мускус, ветивер, кедр",
        all_notes: "лимон, мандарин, апельсин, альдегиды, роза, жасмин, иланг-иланг, белый мускус, ветивер, кедр",
        description: "Современная альдегидно-цветочная интерпретация, сохраняющая свежий профиль N°5 L'Eau.",
        img:"../photo/new/N°5-L'Eau-Allure.webp"
    },
    "Scandal Absolu": {
        brand: "Jean Paul Gaultier", year: "2024", gender: "Женский", family: "Амброво-шипровое",
        topNotes: "чёрный инжир", middleNotes: "тубероза", baseNotes: "сандал",
        all_notes: "чёрный инжир, тубероза, сандал",
        description: "Чувственная тубероза с сладким инжиром и сливочным сандалом.",
        img:"../photo/new/Scandal-Absolu.webp"
    },
    "Guidance": {
        brand: "Amouage", year: "2023", gender: "Унисекс", family: "Цветочно-фруктово-восточное",
        topNotes: "груша, ладан, лесной орех", middleNotes: "шафран, роза, жасмин самбак, османтус", baseNotes: "ладанник, сандал, акигалавуд, серая амбра, ваниль",
        all_notes: "груша, ладан, лесной орех, шафран, роза, жасмин самбак, османтус, ладанник, сандал, акигалавуд, серая амбра, ваниль",
        description: "Сложный медитативный аромат: сладкая груша и орехи переплетаются с цветами и дымным ладаном.",
        img:"../photo/new/guidance.webp"
    },
    "Oud Maracuja": {
        brand: "Maison Crivelli", year: "2023", gender: "Унисекс", family: "Кожано-фруктово-древесное",
        topNotes: "маракуйя, шафран, турецкая роза", middleNotes: "индонезийский пачули, бензоин", baseNotes: "кожа, амбровая ваниль, лабданум, акигалавуд",
        all_notes: "маракуйя, шафран, турецкая роза, индонезийский пачули, бензоин, кожа, амбровая ваниль, лабданум, акигалавуд",
        description: "Высококонцентрированный экстракт: кислинка маракуйи сталкивается с тёплым смолистым удом.",
        img:"../photo/new/Oud-Maracuja.webp"
    },
    "MYSLF": {
        brand: "Yves Saint Laurent", year: "2023", gender: "Мужской", family: "Древесно-цветочное",
        topNotes: "калабрийский бергамот (сердце) + зелёный бергамот", middleNotes: "абсолют апельсинового цвета из Туниса", baseNotes: "индонезийский пачули, Ambrofix™",
        all_notes: "калабрийский бергамот, зелёный бергамот, абсолют апельсинового цвета, индонезийский пачули, Ambrofix™",
        description: "Современный мужской аромат на контрасте свежего бергамота и чувственного апельсинового цвета с амброй.",
        img:"../photo/new/MYSLF.webp"
    },
    "Barénia": {
        brand: "Hermès", year: "2024", gender: "Женский", family: "Шипровое",
        topNotes: "лилия-бабочка", middleNotes: "чудо-ягода", baseNotes: "дуб, пачули",
        all_notes: "лилия-бабочка, чудо-ягода, дуб, пачули",
        description: "Первый шипр Кристин Нагель для Hermès: сила и нежность, тёплый чувственный характер.",
        img:"../photo/new/Barenia.webp"
    },
    "H24 Herbes Vives": {
        brand: "Hermès", year: "2024", gender: "Мужской", family: "Зелёно-травяное, свежее",
        topNotes: "свежие травы", middleNotes: "грушевая гранита", baseNotes: "молекула Physcool®",
        all_notes: "свежие травы, грушевая гранита, молекула Physcool®",
        description: "Свежая «зелёная» версия H24: скошенная трава, сочная груша и прохладный эффект.",
        img:"../photo/new/H24-Herbes-Vives.webp"
    },
    "Terre d'Hermes Eau Givree": {
        brand: "Hermès", year: "2022", gender: "Унисекс", family: "Древесно-свежее, цитрусовое",
        topNotes: "цитрон", middleNotes: "можжевельник, перец Timut", baseNotes: "минерально-древесные ноты Terre d'Hermès",
        all_notes: "цитрон, можжевельник, перец Timut, минерально-древесные ноты",
        description: "«Ледяная» интерпретация Terre d'Hermès, акцент на морозной свежести цитрусов и можжевельника.",
        img:"../photo/new/Terre-d'Hermes-Eau-Givree.webp"
    },
    "L'Homme Ideal Sport": {
        brand: "Guerlain", year: "2023", gender: "Мужской", family: "Фужерное, свежее",
        topNotes: "бергамот, розовый перец", middleNotes: "миндаль, шалфей", baseNotes: "пачули, ветивер, амбра",
        all_notes: "бергамот, розовый перец, миндаль, шалфей, пачули, ветивер, амбра",
        description: "Спортивная версия L'Homme Idéal, сохраняет миндальный аккорд, добавляет травяную свежесть.",
        img:"../photo/new/L'Homme-Ideal-Sport.webp"
    },
    "Aqua Allegoria Florabloom": {
        brand: "Guerlain", year: "2024", gender: "Унисекс", family: "Цветочно-фруктовое",
        topNotes: "мандарин, бергамот", middleNotes: "пион, роза, фиалка", baseNotes: "мускус, белый кедр",
        all_notes: "мандарин, бергамот, пион, роза, фиалка, мускус, белый кедр",
        description: "Яркий цветочный букет из линейки Aqua Allegoria, свежий и лёгкий.",
        img:"../photo/new/Aqua-Allegoria-Florabloom.webp"
    },
    "Shalimar L'Essence": {
        brand: "Guerlain", year: "2023", gender: "Женский", family: "Восточно-ванильное",
        topNotes: "бергамот, цитрусы", middleNotes: "ирис, жасмин, роза", baseNotes: "ваниль, бобы тонка, ладан, кожа",
        all_notes: "бергамот, цитрусы, ирис, жасмин, роза, ваниль, бобы тонка, ладан, кожа",
        description: "Современная интерпретация Shalimar, мягче, с акцентом на ваниль и пудровый ирис.",
        img:"../photo/new/Shalimar-L'Essence.webp"
    },
    "Idole Aura": {
        brand: "Lancôme", year: "2023", gender: "Женский", family: "Цветочно-мускусное",
        topNotes: "роза, морская соль", middleNotes: "жасмин", baseNotes: "мускус, бурбонская ваниль",
        all_notes: "роза, морская соль, жасмин, мускус, бурбонская ваниль",
        description: "Солнечная версия Idôle с солёными морскими аккордами и тёплой ванилью.",
        img:"../photo/new/Idole-Aura.webp"
    },
    "La Nuit Tresor Le Parfum": {
        brand: "Lancôme", year: "2023", gender: "Женский", family: "Восточно-гурманское",
        topNotes: "личи, малина", middleNotes: "дамасская роза, жасмин", baseNotes: "ваниль, кашмеран, пачули",
        all_notes: "личи, малина, дамасская роза, жасмин, ваниль, кашмеран, пачули",
        description: "Глубокая ночная версия Trésor, фруктово-цветочная с тёплой базой.",
        img:"../photo/new/La-Nuit-Tresor-Le-Parfum.webp"
    },
    "Born in Roma The Gold": {
        brand: "Valentino", year: "2024", gender: "Женский", family: "Цветочно-древесное",
        topNotes: "бергамот", middleNotes: "жасмин, тубероза", baseNotes: "ваниль, кедр, мускус",
        all_notes: "бергамот, жасмин, тубероза, ваниль, кедр, мускус",
        description: "«Золотая» интерпретация Born in Roma, более тёплая и обволакивающая.",
        img:"../photo/new/Born-in-Roma-The-Gold.webp"
    },
    "Paradoxe Virtual Flower": {
        brand: "Prada", year: "2024", gender: "Женский", family: "Цветочно-мускусное",
        topNotes: "Vert de Bergamot (зелёный бергамот из Италии)", middleNotes: "Жасминовый аккорд (создан с помощью ИИ), Нероли", baseNotes: "Мускус Serenolide™, Амбретта (мускусная мальва)",
        all_notes: "Vert de Bergamot, Жасминовый аккорд, Нероли, Мускус Serenolide™, Амбретта",
        description: "Цветочно-мускусный аромат, который передаёт воздушное и светящееся звучание жасмина. Ключевая особенность — жасминовый аккорд, созданный с использованием искусственного интеллекта.",
        img:"../photo/new/Paradoxe-Virtual-Flower.webp"
    },
    "Ocean di Gioia": {
        brand: "Giorgio Armani", year: "2021", gender: "Женский", family: "Водно-цветочное",
        topNotes: "груша, цитрусы", middleNotes: "жасмин, ландыш", baseNotes: "мускус, кедр",
        all_notes: "груша, цитрусы, жасмин, ландыш, мускус, кедр",
        description: "Свежая морская интерпретация линейки Gioia.",
        img:"../photo/new/Ocean-di-Gioia.webp"
    },
    "Si Passione Intense": {
        brand: "Giorgio Armani", year: "2023", gender: "Женский", family: "Шипрово-цветочное",
        topNotes: "чёрная смородина, груша", middleNotes: "роза, жасмин", baseNotes: "ваниль, пачули, мускус",
        all_notes: "чёрная смородина, груша, роза, жасмин, ваниль, пачули, мускус",
        description: "Более интенсивная версия Sì Passione с акцентом на розу и пачули.",
        img:"../photo/new/Si-Passione-Intense.webp"
    },
    "The Only One Intense": {
        brand: "Dolce & Gabbana", year: "2020", gender: "Женский", family: "Восточно-цветочное",
        topNotes: "нероли, зелёное яблоко", middleNotes: "жасмин, кокос", baseNotes: "ваниль, пачули, мускус",
        all_notes: "нероли, зелёное яблоко, жасмин, кокос, ваниль, пачули, мускус",
        description: "Более насыщенная версия The Only One.",
        img:"../photo/new/The-Only-One-Intense.webp"
    },
    "Devotion Pour Homme": {
        brand: "Dolce & Gabbana", year: "2024", gender: "Мужской", family: "Ароматически-древесное",
        topNotes: "лимон, имбирь", middleNotes: "лаванда, шалфей", baseNotes: "ваниль, пачули",
        all_notes: "лимон, имбирь, лаванда, шалфей, ваниль, пачули",
        description: "Мужская версия Devotion, свежая с пряностями и тёплой базой.",
        img:"../photo/new/Devotion-Pour-Homme.webp"
    },
    "Fame Le Parfum": {
        brand: "Paco Rabanne", year: "2023", gender: "Женский", family: "Цветочно-древесное",
        topNotes: "манго, бергамот", middleNotes: "жасмин, ирис", baseNotes: "сандал, ваниль",
        all_notes: "манго, бергамот, жасмин, ирис, сандал, ваниль",
        description: "Более насыщенная версия Fame.",
        img:"../photo/new/Fame-Le-Parfum.webp"
    },
    "Fame Blooming Pink": {
        brand: "Paco Rabanne", year: "2024", gender: "Женский", family: "Цветочно-фруктовое",
        topNotes: "розовый перец, личи", middleNotes: "пион, роза", baseNotes: "мускус, кедр",
        all_notes: "розовый перец, личи, пион, роза, мускус, кедр",
        description: "Цветочная «розовая» вариация Fame.",
        img:"../photo/new/Fame-Blooming-Pink.webp"
    },
    "Boss Alive Intense": {
        brand: "Hugo Boss", year: "2023", gender: "Женский", family: "Восточно-цветочное",
        topNotes: "чёрная смородина, бергамот", middleNotes: "жасмин, роза", baseNotes: "ваниль, сандал, мускус",
        all_notes: "чёрная смородина, бергамот, жасмин, роза, ваниль, сандал, мускус",
        description: "Более интенсивная версия Boss Alive.",
        img:"../photo/new/Boss-Alive-Intense.webp"
    },
    "Guilty Pour Femme Elixir": {
        brand: "Gucci", year: "2023", gender: "Женский", family: "Восточно-цветочное",
        topNotes: "мандарин, розовый перец", middleNotes: "жасмин, лаванда", baseNotes: "ваниль, пачули",
        all_notes: "мандарин, розовый перец, жасмин, лаванда, ваниль, пачули",
        description: "Более насыщенная эликсирная версия Guilty Pour Femme.",
        img:"../photo/new/Guilty-Pour-Femme-Elixir.webp"
    },
    "Flora Gorgeous Orchid": {
        brand: "Gucci", year: "2024", gender: "Женский", family: "Цветочно-ванильное",
        topNotes: "орхидея, груша", middleNotes: "жасмин, гардения", baseNotes: "ваниль, мускус",
        all_notes: "орхидея, груша, жасмин, гардения, ваниль, мускус",
        description: "Новая интерпретация Flora с акцентом на орхидею и ваниль.",
        img:"../photo/new/Flora-Gorgeous-Orchid.webp"
    },
    "Cosmic Kylie Jenner": {
        brand: "Kylie Cosmetics", year: "2024", gender: "Женский", family: "Цветочное, восточное (амбровое)",
        topNotes: "Звездчатый жасмин, Кровавый грейпфрут", middleNotes: "Красный пион, Бобы тонка", baseNotes: "Золотая амбра, Мускус, Сандаловое дерево",
        all_notes: "Звездчатый жасмин, Кровавый грейпфрут, Красный пион, Бобы тонка, Золотая амбра, Мускус, Сандаловое дерево",
        description: "Дебютный парфюм Кайли Дженнер. Заявлен как «тёплый, цветочный и чувственный» аромат. Кайли описывала его как ощущение «чистоты», которое она хочет оставить после себя. Композиция построена на контрасте воздушного жасмина и пиона с тёплой амброй и мускусом. Флакон выполнен в виде шара из матового стекла, вдохновлённого космосом и планетами.",
        img:"../photo/new/Cosmic-Kylie-Jenner.webp"
    },
    "The One (Women)": {
        brand: "Dolce & Gabbana", year: "2006", gender: "Женский", family: "Восточно-цветочное",
        topNotes: "бергамот, мандарин, личи, персик", middleNotes: "лилия, жасмин, ландыш", baseNotes: "ваниль, мускус, амбра",
        all_notes: "бергамот, мандарин, личи, персик, лилия, жасмин, ландыш, ваниль, мускус, амбра",
        description: "Тёплый, чувственный и женственный аромат. Сочный фруктовый старт (личи и персик) плавно переходит в нежный цветочный букет из лилии и жасмина, а база из ванили и амбры создаёт уютное, обволакивающее звучание.",
        img:"../photo/popular/The-One.webp"
    },
    "The One (Men)": {
        brand: "Dolce & Gabbana", year: "2008", gender: "Мужской", family: "Древесно-пряное",
        topNotes: "грейпфрут, кориандр, базилик", middleNotes: "кардамон, имбирь, апельсиновый цвет, кедр", baseNotes: "амбра, табак, кедр, мускус",
        all_notes: "грейпфрут, кориандр, базилик, кардамон, имбирь, апельсиновый цвет, кедр, амбра, табак, мускус",
        description: "Элегантный, классический мужской аромат. Свежий цитрусово-травяной старт (грейпфрут и базилик) сменяется пряным сердцем с кардамоном и имбирём. В базе звучит благородный табак с амброй и кедром, придающий аромату глубину и мужественность.",
        img:"../photo/popular/The-One.webp"
    },
    "Bleu de Chanel (EDT)": {
        brand: "Chanel", year: "2010", gender: "Мужской", family: "Древесно-ароматическое",
        topNotes: "грейпфрут, лимон, мята, розовый перец, бергамот, альдегиды, кориандр", middleNotes: "имбирь, мускатный орех, жасмин, дыня", baseNotes: "ладан, амбра, кедр, сандал, пачули, лабданум",
        all_notes: "грейпфрут, лимон, мята, розовый перец, бергамот, альдегиды, кориандр, имбирь, мускатный орех, жасмин, дыня, ладан, амбра, кедр, сандал, пачули, лабданум",
        description: "Первая и самая свежая версия Bleu. Яркий цитрусовый старт с прохладной мятой быстро сменяется пряным сердцем. База из ладана и кедра придаёт аромату благородную древесную строгость. Классика для повседневного ношения.",
        img:"../photo/popular/Bleu-de-Chanel.webp"
    },
    "Bleu de Chanel (EDP)": {
        brand: "Chanel", year: "2014", gender: "Мужской", family: "Древесно-ароматическое",
        topNotes: "грейпфрут, лимон, мята, розовый перец, бергамот, кориандр", middleNotes: "имбирь, жасмин, мускатный орех, дыня", baseNotes: "ладан, амбра, кедр, сандал, пачули, лабданум, ваниль",
        all_notes: "грейпфрут, лимон, мята, розовый перец, бергамот, кориандр, имбирь, жасмин, мускатный орех, дыня, ладан, амбра, кедр, сандал, пачули, лабданум, ваниль",
        description: "Более плотная, тёплая и сладкая версия. Цитрусы и мята смягчены, на первый план выходит бархатистая амбра и ваниль, смешанные с ладаном. Звучит глубже, держится дольше и больше подходит для вечера или прохладной погоды.",
        img:"../photo/popular/Bleu-de-Chanel.webp"
    },
    "Bleu de Chanel (Parfum)": {
        brand: "Chanel", year: "2018", gender: "Мужской", family: "Древесно-ароматическое",
        topNotes: "лимон, мандарин, бергамот", middleNotes: "лаванда, мята, мускатный орех, жасмин, зелёные ноты", baseNotes: "ладан, амбра, кедр, сандал, пачули, ветивер, бобы тонка",
        all_notes: "лимон, мандарин, бергамот, лаванда, мята, мускатный орех, жасмин, зелёные ноты, ладан, амбра, кедр, сандал, пачули, ветивер, бобы тонка",
        description: "Самая концентрированная, глубокая и «взрослая» версия. Меньше цитрусовой свежести, больше сандала и бобы тонка. Ладан здесь звучит дымнее и мягче, а общее звучание максимально приближено к классическому парфюмерному стилю.",
        img:"../photo/popular/Bleu-de-Chanel.webp"
    },
    "Coco Mademoiselle": {
        brand: "Chanel", year: "2001", gender: "Женский", family: "Шипрово-восточное",
        topNotes: "апельсин, бергамот, грейпфрут", middleNotes: "роза, личи, жасмин", baseNotes: "пачули, ветивер, белый мускус, ваниль",
        all_notes: "апельсин, бергамот, грейпфрут, роза, личи, жасмин, пачули, ветивер, белый мускус, ваниль",
        description: "Современная классика: свежий цитрусовый старт, цветочное сердце и пачулиево-ванильная база.",
        img:"../photo/popular/Coco-Mademoiselle.webp"
    },
    "Libre": {
        brand: "Yves Saint Laurent", year: "2019", gender: "Женский", family: "Фужерно-цветочное",
        topNotes: "лаванда, мандарин, чёрная смородина, петигрен", middleNotes: "лаванда, апельсиновый цвет, жасмин", baseNotes: "ваниль, мускус, кедр, амбра",
        all_notes: "лаванда, мандарин, чёрная смородина, петигрен, апельсиновый цвет, жасмин, ваниль, мускус, кедр, амбра",
        description: "Современная женская классика, контраст свежей лаванды и тёплой ванили.",
        img:"../photo/popular/Libre.webp"
    },
    "J'adore": {
        brand: "Dior", year: "1999", gender: "Женский", family: "Цветочно-фруктовое",
        topNotes: "груша, дыня, магнолия, персик, мандарин", middleNotes: "жасмин, ландыш, тубероза, роза, фиалка", baseNotes: "мускус, ваниль, кедр, сандал",
        all_notes: "груша, дыня, магнолия, персик, мандарин, жасмин, ландыш, тубероза, роза, фиалка, мускус, ваниль, кедр, сандал",
        description: "Классический цветочный букет, элегантный и женственный.",
        img:"../photo/popular/J'adore.webp"
    },
    "Acqua di Gio": {
        brand: "Giorgio Armani", year: "1996", gender: "Мужской", family: "Ароматически-водное",
        topNotes: "лайм, лимон, бергамот, мандарин, нероли", middleNotes: "жасмин, розмарин, персик, фенхель, фиалка", baseNotes: "мускус, кедр, дубовый мох, пачули",
        all_notes: "лайм, лимон, бергамот, мандарин, нероли, жасмин, розмарин, персик, фенхель, фиалка, мускус, кедр, дубовый мох, пачули",
        description: "Классический свежий мужской аромат, морской и цитрусовый с травяными нотами.",
        img:"../photo/popular/Acqua-di-Gio.webp"
    },
    "Invictus": {
        brand: "Paco Rabanne", year: "2013", gender: "Мужской", family: "Водно-древесное",
        topNotes: "грейпфрут, морские ноты, мандарин", middleNotes: "лавр, жасмин", baseNotes: "амброксан, древесные ноты, пачули",
        all_notes: "грейпфрут, морские ноты, мандарин, лавр, жасмин, амброксан, древесные ноты, пачули",
        description: "Спортивный свежий аромат с морскими и цитрусовыми аккордами.",
        img:"../photo/popular/Invictus.webp"
    },
    "Good Girl": {
        brand: "Carolina Herrera", year: "2016", gender: "Женский", family: "Восточно-цветочное",
        topNotes: "миндаль, кофе, бергамот, лимон", middleNotes: "тубероза, жасмин самбак, ирис", baseNotes: "какао, бобы тонка, ваниль, пачули",
        all_notes: "миндаль, кофе, бергамот, лимон, тубероза, жасмин самбак, ирис, какао, бобы тонка, ваниль, пачули",
        description: "Сладкий гурманский аромат с кофе и какао, очень популярен.",
        img:"../photo/popular/Good-Girl.webp"
    },
    "Erba Pura": {
        brand: "Xerjoff", year: "2013", gender: "Унисекс", family: "Фруктово-амбровое",
        topNotes: "сицилийский апельсин, калабрийский бергамот, сицилийский лимон", middleNotes: "фруктовые ноты (малина, ежевика)", baseNotes: "белый мускус, мадагаскарская ваниль, амбра",
        all_notes: "сицилийский апельсин, калабрийский бергамот, сицилийский лимон, малина, ежевика, белый мускус, мадагаскарская ваниль, амбра",
        description: "Яркий сладкий фруктовый аромат, очень популярен в нишевом сегменте.",
        img:"../photo/popular/Erba-Pura.webp"
    },
    "Terre d'Hermes": {
        brand: "Hermès", year: "2006", gender: "Мужской", family: "Древесно-пряное",
        topNotes: "апельсин, грейпфрут", middleNotes: "перец, герань, кедр", baseNotes: "ветивер, пачули, бензоин",
        all_notes: "апельсин, грейпфрут, перец, герань, кедр, ветивер, пачули, бензоин",
        description: "Классический древесно-цитрусовый аромат, минеральный и землистый.",
        img:"../photo/popular/Terre-d'Hermes.webp"
    },
    "Spicebomb": {
        brand: "Viktor & Rolf", year: "2012", gender: "Мужской", family: "Пряно-древесное",
        topNotes: "бергамот, грейпфрут, розовый перец", middleNotes: "корица, шафран, паприка", baseNotes: "табак, кожа, ветивер",
        all_notes: "бергамот, грейпфрут, розовый перец, корица, шафран, паприка, табак, кожа, ветивер",
        description: "«Бомба специй», пряный и тёплый, с выраженной корицей и табаком.",
        img:"../photo/popular/spicebomb.webp"
    },
    "Aventus for Her": {
        brand: "Creed", year: "2016", gender: "Женский", family: "Фруктово-цветочное",
        topNotes: "бергамот, яблоко, чёрная смородина, розовый перец", middleNotes: "роза, фиалка, жасмин", baseNotes: "мускус, амбра, сандал, пачули",
        all_notes: "бергамот, яблоко, чёрная смородина, розовый перец, роза, фиалка, жасмин, мускус, амбра, сандал, пачули",
        description: "Женская интерпретация Aventus, фруктовая и цветочная.",
        img:"../photo/popular/Aventus-for-Her.webp"
    },
    "Silver Mountain Water": {
        brand: "Creed", year: "1995", gender: "Унисекс", family: "Свежее, зелёное",
        topNotes: "бергамот, мандарин", middleNotes: "зелёный чай, чёрная смородина", baseNotes: "мускус, сандал",
        all_notes: "бергамот, мандарин, зелёный чай, чёрная смородина, мускус, сандал",
        description: "Прохладный горный аромат с металлическим оттенком и зелёным чаем.",
        img:"../photo/popular/Silver-Mountain-Water.webp"
    },
    "Green Irish Tweed": {
        brand: "Creed", year: "1985", gender: "Мужской", family: "Фужерно-зелёное",
        topNotes: "лимон, бергамот, фиалковый лист", middleNotes: "ирис, фиалка", baseNotes: "сандал, амбра, мускус",
        all_notes: "лимон, бергамот, фиалковый лист, ирис, фиалка, сандал, амбра, мускус",
        description: "Классический зелёный фужер, свежий и травяной.",
        img:"../photo/popular/Green-Irish-Tweed.webp"
    },
    "Reflection Man": {
        brand: "Amouage", year: "2007", gender: "Мужской", family: "Цветочно-древесное",
        topNotes: "розмарин, розовый перец, базилик", middleNotes: "ирис, жасмин, нероли", baseNotes: "сандал, ветивер, пачули",
        all_notes: "розмарин, розовый перец, базилик, ирис, жасмин, нероли, сандал, ветивер, пачули",
        description: "Элегантный цветочно-древесный аромат, один из самых популярных у Amouage.",
        img:"../photo/popular/Reflection-Man.webp"
    },
    "Jubilation 25": {
        brand: "Amouage", year: "2007", gender: "Унисекс", family: "Шипрово-цветочное",
        topNotes: "лимон, бергамот, эстрагон", middleNotes: "роза, жасмин, иланг-иланг", baseNotes: "ладан, мирра, пачули, амбра",
        all_notes: "лимон, бергамот, эстрагон, роза, жасмин, иланг-иланг, ладан, мирра, пачули, амбра",
        description: "Роскошный шипр, цветочный с смолистой базой.",
        img:"../photo/popular/Jubilation-25.webp"
    },
    "Beach Hut Man": {
        brand: "Amouage", year: "2017", gender: "Мужской", family: "Зелёно-древесное",
        topNotes: "мята, гальбанум", middleNotes: "ирис, жасмин", baseNotes: "ветивер, пачули, мирра",
        all_notes: "мята, гальбанум, ирис, жасмин, ветивер, пачули, мирра",
        description: "Свежий «пляжный» аромат, зелёный и древесный.",
        img:"../photo/popular/Beach-Hut-Man.webp"
    },
    "Naxos": {
        brand: "Xerjoff", year: "2015", gender: "Унисекс", family: "Восточно-гурманское",
        topNotes: "бергамот, лимон, лаванда", middleNotes: "мёд, корица, жасмин", baseNotes: "табак, бобы тонка, ваниль",
        all_notes: "бергамот, лимон, лаванда, мёд, корица, жасмин, табак, бобы тонка, ваниль",
        description: "Сладкий табачно-медовый аромат, очень популярен.",
        img:"../photo/popular/Naxos.webp"
    },
    "Alexandria II": {
        brand: "Xerjoff", year: "2012", gender: "Унисекс", family: "Восточно-древесное",
        topNotes: "лаванда, яблоко, роза", middleNotes: "уд, пачули, корица", baseNotes: "сандал, ваниль, амбра",
        all_notes: "лаванда, яблоко, роза, уд, пачули, корица, сандал, ваниль, амбра",
        description: "Роскошный уд-аромат с фруктово-пряным стартом.",
        img:"../photo/popular/Alexandria-II.webp"
    },
    "Torino22": {
        brand: "Xerjoff", year: "2022", gender: "Унисекс", family: "Свежее, цитрусово-древесное",
        topNotes: "лимон, мята", middleNotes: "зелёный чай, жасмин", baseNotes: "мускус, кедр",
        all_notes: "лимон, мята, зелёный чай, жасмин, мускус, кедр",
        description: "Свежий спортивный аромат в стиле Турина.",
        img:"../photo/popular/Torino22.webp"
    },
    "Herod": {
        brand: "Parfums de Marly", year: "2012", gender: "Мужской", family: "Восточно-табачное",
        topNotes: "корица, бергамот", middleNotes: "табак, османтус", baseNotes: "ваниль, бобы тонка, кедр",
        all_notes: "корица, бергамот, табак, османтус, ваниль, бобы тонка, кедр",
        description: "Сладкий табачно-ванильный аромат, один из самых популярных у бренда.",
        img:"../photo/popular/Herod.webp"
    },
    "Pegasus": {
        brand: "Parfums de Marly", year: "2011", gender: "Мужской", family: "Ароматически-гурманское",
        topNotes: "бергамот, гелиотроп", middleNotes: "миндаль, лаванда", baseNotes: "ваниль, сандал, амбра",
        all_notes: "бергамот, гелиотроп, миндаль, лаванда, ваниль, сандал, амбра",
        description: "Миндально-ванильный аромат, сладкий и элегантный.",
        img:"../photo/popular/Pegasus.webp"
    },
    "Carlisle": {
        brand: "Parfums de Marly", year: "2015", gender: "Унисекс", family: "Восточно-древесное",
        topNotes: "бергамот, яблоко", middleNotes: "роза, пачули", baseNotes: "ваниль, сандал, мускус",
        all_notes: "бергамот, яблоко, роза, пачули, ваниль, сандал, мускус",
        description: "Тёплый пряно-древесный аромат с фруктовым стартом.",
        img:"../photo/popular/Carlisle.webp"
    },
    "Delina": {
        brand: "Parfums de Marly", year: "2017", gender: "Женский", family: "Цветочно-фруктовое",
        topNotes: "личи, ревень, бергамот", middleNotes: "роза, пион, мускус", baseNotes: "ваниль, кедр, кашмеран",
        all_notes: "личи, ревень, бергамот, роза, пион, мускус, ваниль, кедр, кашмеран",
        description: "Очень популярный женский аромат: свежая роза с личи и ванилью.",
        img:"../photo/popular/Delina.webp"
    },
    "Tobacco Vanille": {
        brand: "Tom Ford", year: "2007", gender: "Унисекс", family: "Восточно-пряное",
        topNotes: "табак, пряности", middleNotes: "ваниль, какао, бобы тонка", baseNotes: "сухофрукты, древесные ноты",
        all_notes: "табак, пряности, ваниль, какао, бобы тонка, сухофрукты, древесные ноты",
        description: "Культовый табачно-ванильный аромат, тёплый и гурманский.",
        img:"../photo/popular/Tobacco-Vanille.webp"
    },
    "Lost Cherry": {
        brand: "Tom Ford", year: "2018", gender: "Унисекс", family: "Фруктово-гурманское",
        topNotes: "вишня, горький миндаль", middleNotes: "вишнёвый ликёр, роза", baseNotes: "бобы тонка, ваниль, сандал",
        all_notes: "вишня, горький миндаль, вишнёвый ликёр, роза, бобы тонка, ваниль, сандал",
        description: "Сладкий вишнёвый аромат, один из самых популярных у Tom Ford.",
        img:"../photo/popular/Lost-Cherry.webp"
    },
    "Rose Prick": {
        brand: "Tom Ford", year: "2020", gender: "Унисекс", family: "Цветочно-пряное",
        topNotes: "розовый перец, турмерик", middleNotes: "роза (три вида), пачули", baseNotes: "бобы тонка, мускус",
        all_notes: "розовый перец, турмерик, роза, пачули, бобы тонка, мускус",
        description: "Пряная роза с перцем и пачули.",
        img:"../photo/popular/Rose-Prick.webp"
    },
    "Grand Soir": {
        brand: "Maison Francis Kurkdjian", year: "2016", gender: "Унисекс", family: "Восточно-амбровое",
        topNotes: "лаванда, бергамот", middleNotes: "бензоин, ваниль", baseNotes: "амбра, лабданум, бобы тонка",
        all_notes: "лаванда, бергамот, бензоин, ваниль, амбра, лабданум, бобы тонка",
        description: "Роскошный вечерний амброво-ванильный аромат, очень популярен.",
        img:"../photo/popular/Grand-Soir.webp"
    },
    "Oud Satin Mood": {
        brand: "Maison Francis Kurkdjian", year: "2015", gender: "Унисекс", family: "Восточно-цветочное",
        topNotes: "фиалка, роза", middleNotes: "уд, ваниль", baseNotes: "бензоин, амбра",
        all_notes: "фиалка, роза, уд, ваниль, бензоин, амбра",
        description: "Гладкий удово-розовый аромат с ванилью, чувственный и обволакивающий.",
        img:"../photo/popular/Oud-Satin Mood.webp"
    },
    "Gentle Fluidity Gold": {
        brand: "Maison Francis Kurkdjian", year: "2019", gender: "Унисекс", family: "Восточно-древесное",
        topNotes: "можжевельник, мускатный орех", middleNotes: "ваниль, амбра", baseNotes: "мускус, кедр",
        all_notes: "можжевельник, мускатный орех, ваниль, амбра, мускус, кедр",
        description: "Тёплый амброво-ванильный аромат с пряным стартом и мягкой базой.",
        img:"../photo/popular/Gentle-Fluidity Gold.webp"
    }
    };

    const checkboxes = document.querySelectorAll('.notes-list input[type="checkbox"]');
    const resultsContainer = document.getElementById('results-track');
    const resetBtn = document.getElementById('reset-filters');
    const leftBtn = document.getElementById('slide-left');
    const rightBtn = document.getElementById('slide-right');

    function updateResults() {
        const selectedNotes = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value.toLowerCase());

        resultsContainer.innerHTML = ''; 

        if (selectedNotes.length === 0) {
            resultsContainer.innerHTML = '<p class="empty-message">Выберите ноты слева, чтобы увидеть результаты.</p>';
            return;
        }

        let foundCount = 0;

        for (const [name, data] of Object.entries(perfumesDB)) {
            const hasAllNotes = selectedNotes.every(note => 
                data.all_notes && data.all_notes.toLowerCase().includes(note)
            );

            if (hasAllNotes) {
                foundCount++;
                const card = document.createElement('div');
                card.className = 'res-card';
                
                const link = `../product/product.html?name=${encodeURIComponent(name)}&brand=${encodeURIComponent(data.brand)}&img=${encodeURIComponent(data.img)}`;

                card.innerHTML = `
                    <img src="${data.img}" alt="${name}">
                    <h3>${name.toUpperCase()}</h3>
                    <p>${data.brand}</p>
                    <a href="${link}">Подробнее</a>
                `;
                resultsContainer.appendChild(card);
            }
        }

        if (foundCount === 0) {
            resultsContainer.innerHTML = '<p class="empty-message">По вашему запросу ничего не найдено. Попробуйте выбрать меньше нот.</p>';
        }
    }

    checkboxes.forEach(cb => cb.addEventListener('change', updateResults));

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            checkboxes.forEach(cb => cb.checked = false);
            updateResults();
        });
    }

    if (leftBtn && rightBtn) {
        leftBtn.addEventListener('click', () => resultsContainer.scrollBy({ left: -260, behavior: 'smooth' }));
        rightBtn.addEventListener('click', () => resultsContainer.scrollBy({ left: 260, behavior: 'smooth' }));
    }

    // запуск при первой загрузке
    updateResults();
});


window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        // Если страница загружена из кэша принудительно обновляем результаты
        const checkboxes = document.querySelectorAll('.notes-list input[type="checkbox"]');
        const resultsContainer = document.getElementById('results-track');
        
        const selectedNotes = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value.toLowerCase());

        resultsContainer.innerHTML = ''; 

        if (selectedNotes.length === 0) {
            resultsContainer.innerHTML = '<p class="empty-message">Выберите ноты слева, чтобы увидеть результаты.</p>';
            return;
        }

        let foundCount = 0;
    
        
        // снять и поставить галочку
        const checkedBox = Array.from(checkboxes).find(cb => cb.checked);
        if (checkedBox) {
            checkedBox.dispatchEvent(new Event('change'));
        }
    }
});