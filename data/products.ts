// Content scraped from tesla.com with Firecrawl and translated into Mongolian.
// Model and trim names (Model 3, Premium, Cyberbeast...) stay in English. Text and images are property of Tesla, Inc.

export type Stat = { value: string; label: string };
export type Link = { label: string; href: string; /** Open the Cal.com test-drive booking popup instead of following href. */ testDrive?: boolean };
export type Card = { image: string; title: string; text: string };
export type Wide = { image: string; title: string; text: string };

export type Section = {
  title: string;
  lead?: string;
  stats?: Stat[];
  cards?: Card[];
  wide?: Wide;
  specs?: [string, string][];
  note?: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  heroImage: string;
  tileImage: string;
  tileSubtitle: string;
  stats: Stat[];
  primary: Link;
  secondary: Link;
  sections: Section[];
  sourceUrl: string;
};

const img = (name: string) =>
  `https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/${name}`;

export const products: Product[] = [
  {
    slug: "model3",
    name: "Model 3",
    tagline: "Спорт седан — $36,990-аас эхэлнэ",
    heroImage: img("Model-3-Premium-Hero-Desktop-LHD-US.jpg"),
    tileImage: img("Model-3-Premium-Hero-Desktop-LHD-US.jpg"),
    tileSubtitle: "Спорт седан",
    stats: [
      { value: "363 миль", label: "Хүртэлх явах зай (EPA тооцоо)" },
      { value: "2.9 сек", label: "0-60 mph хурдлалт (Performance)" },
      { value: "163 mph", label: "Дээд хурд (Performance)" },
    ],
    primary: { label: "Test Drive", href: "https://cal.com/sanjaajav-molomjav-qnmoux/test-drive-30-min", testDrive: true },
    secondary: { label: "Загваруудыг харьцуулах", href: "https://www.tesla.com/compare" },
    sections: [
      {
        title: "Model 3-тай танилцаарай",
        lead: "Хамгийн хямд загварт маань шилдэг бүх боломж багтсан бөгөөд урт хугацаандаа эзэмших зардал нь хамгийн бага.",
        cards: [
          {
            image: img("Model-3-Standard-Affordable-Carousel-Slide-1-Desktop.jpg"),
            title: "Төвлөрсөн дизайн",
            text: "Минималист дизайныг баримталж, явалтын тав тух, найдвартай байдлыг нэгдүгээрт тавьдаг тул чанараа алдалгүйгээр үнээ бага байлгадаг.",
          },
          {
            image: img("Model-3-Standard-Affordable-Carousel-Slide-2-Desktop.jpg"),
            title: "Хэмнэлттэй жолоодлого",
            text: "Цэнэглэх нь ихэвчлэн бензин хийлгэхээс хямд байдаг. Model 3 нь цэнэг бүрийг аль болох удаан хүрэлцээтэй байлгаж, явах зайг дээд зэргээр нэмэгдүүлэхээр бүтээгдсэн.",
          },
          {
            image: img("Model-3-Standard-Affordable-Carousel-Slide-3-Desktop.jpg"),
            title: "Засвар үйлчилгээ бага",
            text: "Tesla машинууд бензин хөдөлгүүрийн оронд цахилгаан мотортой. Иймээс жил бүр хийх засвар үйлчилгээ эрс багасдаг.",
          },
        ],
        wide: {
          image: img("Model-3-Standard-Safety-Desktop.jpg"),
          title: "Таны аюулгүй байдлын төлөө",
          text: "Машин бүр цохилт шингээх бүс, гаднаас нэвтрэлтийг багасгах хатуу бүхээг, олон аюулгүйн дэртэй. Урд талын мөргөлдөөний сануулга, яаралтай автомат тоормос, эгнээнээс гарахаас сэргийлэх систем стандартаар суурилагдсан.",
        },
      },
      {
        title: "Model 3-ийн үзүүлэлтүүд",
        specs: [
          ["Явах зай (EPA тооцоо)", "321 миль (RWD) · 346 миль (Premium AWD)"],
          ["Хурдлалт", "0-60 mph 5.8 сек (RWD)"],
          ["Ачааны багтаамж", "24 куб фут"],
          ["Суудал", "5 суудал"],
          ["Дэлгэц", '16" төв мэдрэгч дэлгэц'],
          ["Supercharger цэнэглэлт", "Дээд тал нь 225 кВт · 15 минутад 170 миль хүртэл"],
          ["Баталгаа", "Батарей ба хөдөлгүүр: 8 жил эсвэл 100,000 миль"],
        ],
      },
    ],
    sourceUrl: "https://www.tesla.com/model3",
  },
  {
    slug: "modely",
    name: "Model Y",
    tagline: "Дунд оврын цахилгаан SUV",
    heroImage: img("Model-Y-Premium-Hero-Desktop-NA.jpg"),
    tileImage: img("Model-Y-Premium-Hero-Desktop-NA.jpg"),
    tileSubtitle: "Дунд оврын цахилгаан SUV",
    stats: [
      { value: "355 миль", label: "Хүртэлх явах зай (EPA тооцоо)" },
      { value: "5 од", label: "Аюулгүй байдлын үнэлгээ" },
      { value: "7 хүртэл", label: "Суудал" },
    ],
    primary: { label: "Test Drive", href: "https://cal.com/sanjaajav-molomjav-qnmoux/test-drive-30-min", testDrive: true },
    secondary: { label: "Загваруудыг харьцуулах", href: "https://www.tesla.com/compare" },
    sections: [
      {
        title: "Уран хийцтэй гадна төрх",
        lead: "Гадна талын өнцөг бүрийг гоо зүй, аэродинамикийн үүднээс нарийн тооцоолон бүтээсэн.",
        cards: [
          {
            image: img("Model-Y-Toggle-Standard-Desktop-NA-v2.jpg"),
            title: "Model Y",
            text: "348 миль явах зай (EPA тооцоо), аюулгүй байдлын 5 одны үнэлгээ, 74 куб фут ачааны багтаамжтай.",
          },
          {
            image: img("Model-Y-Toggle-Premium-Desktop-NA.jpg"),
            title: "Model Y Premium",
            text: "327 миль явах зай, 0-60 mph 4.3 секундэд, 15 минутын цэнэглэлтээр 169 миль хүртэл явна.",
          },
          {
            image: img("Model-Y-L-Toggle-Desktop.jpg"),
            title: "Model Y L Premium",
            text: "Урт тэнхлэгтэй, 6 суудалтай, 332 миль явах зайтай, 15 минутын цэнэглэлтээр 172 миль явна.",
          },
          {
            image: img("Model-Y-Toggle-Performance-Desktop-NA.jpg"),
            title: "Model Y Performance",
            text: "306 миль явах зай, 0-60 mph 3.3 секундэд, дээд хурд 155 mph.",
          },
        ],
        wide: {
          image: img("Model-Y-Meet-Carousel-Utility-All-Devices-Dark.jpg"),
          title: "Өргөн багтаамж",
          text: "76 куб фут багтаамжтай тул долоон хүн болон тэдний авч явах бүх зүйл багтана. Гар хүрэлгүй нээгддэг ачааны тэвш таныг ойртоход автоматаар түгжээгээ тайлна.",
        },
      },
      {
        title: "Дээд зэргийн тав тух",
        lead: "Бүхэлдээ шилэн дээвэртэй өргөн бүхээгт долоон хүн хүртэл тухтай сууна. Урд, хойд мэдрэгч дэлгэц, HEPA агаар шүүлтүүр, эхний хоёр эгнээнд цахилгаан налуулагчтай, халаалттай суудлууд бий.",
        specs: [
          ["Явах зай (EPA тооцоо)", "355 миль (RWD) · 327 миль (Premium AWD)"],
          ["Хурдлалт", "0-60 mph 4.3 сек (Premium AWD)"],
          ["Ачааны багтаамж", "76 куб фут"],
          ["Дэлгэц", '16" төв · 8" хойд мэдрэгч дэлгэц'],
          ["Supercharger цэнэглэлт", "Дээд тал нь 250 кВт"],
          ["Баталгаа", "Батарей ба хөдөлгүүр: 8 жил эсвэл 120,000 миль"],
        ],
      },
    ],
    sourceUrl: "https://www.tesla.com/modely",
  },
  {
    slug: "cybertruck",
    name: "Cybertruck",
    tagline: "Пикап машиныг шинээр тодорхойлогч",
    heroImage: img("Cybertruck-Hero-Desktop-NA-SA-APAC.png"),
    tileImage: img("Cybertruck-Hero-Desktop-NA-SA-APAC.png"),
    tileSubtitle: "Пикап машиныг шинээр тодорхойлогч",
    stats: [
      { value: "5 од", label: "Аюулгүй байдлын үнэлгээ" },
      { value: "325 миль", label: "Явах зай (EPA тооцоо)" },
      { value: "6'x4'", label: "Ачааны тэвш" },
    ],
    primary: { label: "Test Drive", href: "https://cal.com/sanjaajav-molomjav-qnmoux/test-drive-30-min", testDrive: true },
    secondary: { label: "Загваруудыг харьцуулах", href: "https://www.tesla.com/compare" },
    sections: [
      {
        title: "Ямар ч ажил, зам, цаг агаарт",
        lead: "Cybertruck бүх зүйлийг даван туулахаар бүтээгдсэн.",
        cards: [
          {
            image: img("Cybertruck-InsideOutside-Carousel-Slide-1-Ready-Desktop-v2.jpg"),
            title: "Бүгдийг авч яв",
            text: "Амралтын өдрийн аялал, байгальд гарах эсвэл барилгын талбай дээрх ажлын өдөр — 120 куб фут хүртэлх ачааны багтаамжтай тул хэрэгтэй бүхнээ авч явж болно.",
          },
          {
            image: img("Cybertruck-InsideOutside-Carousel-Slide-2-Enter-Desktop.jpg"),
            title: "Юуг ч тэсвэрлэнэ",
            text: "Зэвэрдэггүй гангаар хийсэн их бие, бейсболын бөмбөгийн хэмжээтэй мөндрийн цохилтыг ч даах хагардаггүй хуягт шилтэй.",
          },
          {
            image: img("Cybertruck-InsideOutside-Carousel-Slide-3-Fun-Desktop.jpg"),
            title: "Бэлэн цахилгаан эх үүсвэр",
            text: "Бүхээг болон тэвшинд 120 V залгуурууд, нэмээд 240 V залгуур бий — хүнд даацын багаж хэрэгсэлд нийт 9.6 кВт хүртэл цахилгаан өгнө.",
          },
        ],
        wide: {
          image: img("Cybertruck-Terrain-Badge-Desktop-NA-SA-APAC.png"),
          title: "Ямар ч гадаргууг давна",
          text: "Slippery Surface (гулгаа зам), Overland (бартаат зам), Wade (усан гарам) горимууд жолоодлогыг тань ажил болон замын нөхцөлд тохируулна.",
        },
      },
      {
        title: "Cyberbeast-ийн хүч чадал",
        stats: [
          { value: "2.6 сек", label: "0-60 mph хурдлалт" },
          { value: "11,000 фунт", label: "Чирэх чадал" },
          { value: "845 м.х", label: "Хөдөлгүүрийн хүч" },
        ],
        specs: [
          ["Явах зай (тооцоо)", "320 миль (Cyberbeast) · 325 миль (Premium AWD)"],
          ["Дээд хурд", "130 mph (Cyberbeast)"],
          ["Ачааны багтаамж", "120.7 куб фут"],
          ["Суудал", "5 суудал"],
          ["Дэлгэц", "18.5” төв · 9.4” хойд мэдрэгч дэлгэц"],
          ["Supercharger цэнэглэлт", "Дээд тал нь 325 кВт · 15 минутад 137 миль хүртэл"],
        ],
      },
    ],
    sourceUrl: "https://www.tesla.com/cybertruck",
  },
  {
    slug: "roadster",
    name: "Roadster",
    tagline: "Жинхэнэ нисгэгчийн машин",
    heroImage: img("Roadster-01-Hero-Desktop.jpg"),
    tileImage: img("Roadster-01-Hero-Desktop.jpg"),
    tileSubtitle: "Жинхэнэ нисгэгчийн машин",
    stats: [
      { value: "< 1 сек", label: "0-60 mph хурдлалт (Thrust)" },
      { value: "Идэвхтэй", label: "Аэродинамик" },
      { value: "Хүйтэн хийн", label: "Түлхэгчүүд" },
    ],
    primary: { label: "Test Drive", href: "https://cal.com/sanjaajav-molomjav-qnmoux/test-drive-30-min", testDrive: true },
    secondary: { label: "Мэдээлэл авах", href: "https://www.tesla.com/updates" },
    sections: [
      {
        title: "Жинхэнэ нисгэгчийн машин",
        lead: "Roadster үйлдвэрийн бусад ямар ч машинаас давсан түвшинд ажиллана. Plaid-аас ч давж, жолоодлогын цоо шинэ хэмжээсийг нээнэ. Дизайн, инженерчлэл, физикийн хязгаарыг сорьж, өөр гарагаас ирсэн мэт нарийн урласан машин юм.",
        cards: [
          {
            image: img("Roadster-03-Carousel-Slide-1-Desktop.jpg"),
            title: "Далд аэродинамик",
            text: "Далд урд гэрэл, бүтэн урттай арын гэрэл, их биетэй тэгшлэн суурилуулсан аэродинамик хэсгүүд машины жинхэнэ дүр төрхийг нууна.",
          },
          {
            image: img("Roadster-03-Carousel-Slide-2-Desktop.jpg"),
            title: "Ano White",
            text: "Сансрын хатуу нөхцөлд хэт ягаан туяа, хэт хүйтнээс хамгаалдаг сансар судлалын технологиос санаа авсан будаг.",
          },
          {
            image: img("Roadster-03-Carousel-Slide-4-Desktop.jpg"),
            title: "Supersonic",
            text: "Саарал микро замшаар чимэглэсэн Ultrawhite дотор засал, steer-by-wire жолоодлогод зориулсан yoke жолоо, төв мэдрэгч дэлгэц болон урд талын хоёр жижиг дэлгэцтэй.",
          },
          {
            image: img("Roadster-03-Carousel-Slide-5-Desktop.jpg"),
            title: "Жингийн хяналт",
            text: "Магни, титан, нүүрстөрөгчийн эслэг зэрэг хөнгөн, бат бөх материалын ачаар Roadster жолоочийн үйлдэлд бараг агшин зуур хариу үзүүлнэ.",
          },
        ],
        wide: {
          image: img("Roadster-04-World-Desktop.jpg"),
          title: "Энэ ертөнцөөс гадуурх",
          text: "Бид Roadster-ийг пуужинд суулгаж сансарт илгээсэн. Одоо харин Roadster-т пуужин суулгалаа. SpaceX-ийн нэмэлт эд ангиуд замын гүйцэтгэлийг жинхэнэ хувьсгалт туршлага болгон хувиргана.",
        },
      },
      {
        title: "Гүйцэтгэлийн хувилбарууд",
        specs: [
          ["Performance — Урьдчилсан захиалгаар", "Замд явахад бэлэн, хоёр суудалтай. Идэвхтэй аэродинамик, олон горимт сорох системтэй."],
          ["Thrust — Хязгаарлагдмал тоогоор", "Уралдаанд бэлэн, хоёр суудалтай. Хүйтэн хийн түлхэгчүүд Roadster-ийг 1 секунд хүрэхгүй хугацаанд 0-60 mph хурдлуулна."],
          ["Rocket — Зөвхөн урилгаар", "Агаарт хөөрөхөд бэлэн, нэг суудалтай. Их биеийн эргэн тойронд байрлах түлхэгчүүд урагш, дээш болон эргэх хөдөлгөөнийг дэмжинэ. Тийм ээ, нисч чадна."],
        ],
      },
    ],
    sourceUrl: "https://www.tesla.com/roadster",
  },
  {
    slug: "robotaxi",
    name: "Robotaxi",
    tagline: "Хүн бүрт бие даасан жолоодлого",
    heroImage: img("Robotaxi-End-Desktop-v2.jpg"),
    tileImage: img("Robotaxi-End-Desktop-v2.jpg"),
    tileSubtitle: "Хүн бүрт бие даасан жолоодлого",
    stats: [
      { value: "12,083,965", label: "Жолоочгүй туулсан миль" },
      { value: "8", label: "АНУ-ын хот" },
      { value: "0", label: "Утаа ялгаруулалт" },
    ],
    primary: { label: "App Store", href: "https://apps.apple.com/app/tesla-robotaxi/id6744257048" },
    secondary: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.tesla.riders" },
    sections: [
      {
        title: "Хүн бүрт, аялал бүрт бие даасан жолоодлого",
        lead: "Жолоочгүй явдаг машинуудын парк маань тээврийг урьд өмнөхөөс илүү үр ашигтай, хямд, хүртээмжтэй болгож, хүмүүсийн зорчих арга барилыг өөрчилж байна. Ихэнх машин жолоочид зориулагддаг бол Cybercab зорчигчид зориулагдсан.",
        cards: [
          {
            image: img("Robotaxi-Forget-Youre-in-a-Car-Slide1-Desktop.jpg"),
            title: "Жолоо, дөрөө, жолоочгүй",
            text: "Бүрэн бие даан явдаг тул жолооны хүрд, дөрөө, толь хэрэггүй. Машин бүхэлдээ зөвхөн танд.",
          },
          {
            image: img("Robotaxi-Forget-Youre-in-a-Car-Slide3-Desktop.jpg"),
            title: "Их багтаамжтай тэвш",
            text: "Тэвшинд 4 чемодан, 15 гаруй уут хүнс эсвэл бусад 20 куб фут ачаа багтана.",
          },
          {
            image: img("Robotaxi-Forget-Youre-in-a-Car-Slide4-Desktop.jpg"),
            title: "Хүн бүрт хүртээмжтэй",
            text: "Үйлчилгээний амьтан, туслах хэрэгсэлд зориулсан зай бий. Апп нь дэлгэц уншигчтай нийцтэй бөгөөд 29 хэлээр ашиглах боломжтой.",
          },
        ],
      },
      {
        title: "Бүрэн бие даасан машинуудын парк",
        lead: "Аялал бүрт тохирох машин.",
        cards: [
          {
            image: img("Robotaxi-Our-Fully-Autonomous-Fleet-Slide-2-Desktop.jpg"),
            title: "Cybercab",
            text: "Жолооны хүрд, дөрөөгүй, бүрэн бие даан явахаар бүтээгдсэн. Хоёр хүртэл зорчигчийн вандан суудалтай.",
          },
          {
            image: img("Robotaxi-Our-Fully-Autonomous-Fleet-Slide-1-Desktop.jpg"),
            title: "Model Y",
            text: "Дөрвөн хүртэл зорчигчийг ачаа тээштэй нь бие даан тээвэрлэнэ. Урд, хойд мэдрэгч дэлгэцтэй.",
          },
          {
            image: img("Robotaxi-Our-Fully-Autonomous-Fleet-Slide-3-Desktop.jpg"),
            title: "Robovan — Удахгүй",
            text: "Олон хүнтэй бүлэгт тохирсон, хүн бүрт хүртээмжтэй байхаар бүтээсэн жолоочгүй микро тээвэр.",
          },
        ],
        note: "Остин, Даллас, Форт-Уэрт, Хьюстон, Майами, Орландо, Сан-Антонио, Тампа хотуудад үйлчилж байгаа бөгөөд удахгүй бусад хотуудад нэмэгдэнэ.",
      },
    ],
    sourceUrl: "https://www.tesla.com/robotaxi",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
