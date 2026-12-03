export interface AlbumPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  chapterNote: string;
  objectPosition?: string;
  layout: 'wide' | 'tall' | 'offset-a' | 'offset-b' | 'cinematic';
  aspectClass: string;
}

export interface LoveMilestone {
  id: string;
  code: string;
  year: string;
  enTitle: string;
  viTitle: string;
  location: string;
  narrative: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  detail: string;
}

export interface GiftAccount {
  id: string;
  role: string;
  ownerName: string;
  bankName: string;
  accountNumber: string;
  branch: string;
  note: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  date: string;
  isDemo?: boolean;
}

export const WEDDING_DATA = {
  brand: {
    name: 'HỶ DUYÊN',
    hanzi: '囍',
    tagline: 'Một lời mời – Một đời thương.',
    concept: 'HỒNG HỶ – THE ART OF TOGETHERNESS',
  },
  couple: {
    groom: {
      shortName: 'Giàng Thành',
      fullName: 'Giàng Thành',
      roleLabel: 'Chú rể',
    },
    bride: {
      shortName: 'Hầu Phua',
      fullName: 'Hầu Phua',
      roleLabel: 'Cô dâu',
    },
    quote: 'Trăm năm tình viên mãn – Bạc đầu nghĩa phu thê.',
    heroImage: '/images/a4.webp',
    heroAlt: 'Giàng Thành và Hầu Phua rạng rỡ dưới vòm hoa trắng trong ngày cưới',
  },
  families: {
    groomSide: {
      title: 'NHÀ TRAI',
      father: 'Ông: Giàng A Vàng',
      mother: 'Bà: Ma Thị Giàng',
      address: 'Bản Giang Ma – Xã Tả Lèng – Tỉnh Lai Châu',
    },
    brideSide: {
      title: 'NHÀ GÁI',
      father: 'Ông: Hầu A Súa',
      mother: 'Bà: Giàng Thị Lý',
      address: '',
    },
  },
  ceremony: {
    eventTitle: 'Lễ Thành Hôn',
    isoDate: '2026-12-14T16:00:00+07:00',
    timeLabel: '16 giờ 00',
    timeDisplayUpper: '16 GIỜ 00 – THỨ HAI',
    dayOfWeek: 'Thứ Hai',
    dayOfWeekUpper: 'THỨ HAI',
    day: '14',
    month: '12',
    year: '2026',
    displayDate: '14 · 12 · 2026',
    slashDate: '14/12/2026',
    lunarDate: '06 tháng 11 năm Bính Ngọ',
    lunarNote: '(Tức ngày 06 tháng 11 Âm lịch)',
    monthTitle: 'Tháng 12 năm 2026',
    invitationBlock: {
      heading: 'TRÂN TRỌNG KÍNH MỜI',
      intro: 'Tới dự bữa cơm thân mật, chung vui cùng gia đình chúng tôi.',
      leadTime: 'Hôn lễ được tổ chức vào hồi:',
      closing: 'Hân hạnh được đón tiếp!',
    },
    schedule: [
      {
        time: '15:00',
        title: 'Đón khách',
        detail: 'Đón tiếp họ hàng, bạn bè thân hữu tới dự và lưu bút chúc phúc tại gia đình nhà trai.',
      },
      {
        time: '16:00',
        title: 'Lễ Thành Hôn',
        detail: 'Cử hành nghi thức Lễ Thành Hôn trang trọng cùng gia đình hai bên.',
      },
      {
        time: '16:45',
        title: 'Bữa cơm thân mật',
        detail: 'Chung vui bữa cơm thân mật ấm áp cùng gia đình tại Bản Giang Ma, Tả Lèng.',
      },
      {
        time: '18:00',
        title: 'Giao lưu & chụp ảnh',
        detail: 'Nâng ly chúc mừng và lưu giữ những khung hình kỷ niệm cùng đôi uyên ương.',
      },
    ] as ScheduleItem[],
  },
  venue: {
    name: 'Tại gia đình nhà trai',
    subName: 'Bản Giang Ma – Không gian sum vầy ấm áp',
    address: 'Bản Giang Ma – Xã Tả Lèng – Tỉnh Lai Châu',
    image: '/images/a7.webp',
    imageAlt: 'Giàng Thành và Hầu Phua trong không gian lễ đường cổ điển ấm áp ánh đèn',
    objectPosition: '50% 24%',
    lat: 22.3965,
    lng: 103.5045,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3n+Giang+Ma,+X%C3%A3+T%E1%BA%A3+L%C3%A8ng,+Lai+Ch%C3%A2u',
    directions: [
      'Từ trung tâm thành phố Lai Châu di chuyển theo hướng Quốc lộ 4D về phía Xã Tả Lèng (Tam Đường).',
      'Rẽ vào lối dẫn lên Bản Giang Ma theo biển chỉ dẫn vào khu vực nhà trai.',
      'Gia đình có chuẩn bị khu vực đón tiếp và gửi xe thuận tiện ngay tại sân nhà.',
    ],
  },
  album: [
    {
      id: 'photo-1',
      src: '/images/a3.webp',
      alt: 'Hầu Phua giơ cao bó hoa cưới bên Giàng Thành trước tấm rèm nhung đỏ thẫm',
      caption: 'Khoảnh khắc rạng rỡ dưới sắc đỏ hỷ sự',
      chapterNote: '01 · Duyên lành',
      objectPosition: '50% 20%',
      layout: 'wide',
      aspectClass: 'aspect-[4/3] sm:aspect-[16/10]',
    },
    {
      id: 'photo-2',
      src: '/images/a5.webp',
      alt: 'Giàng Thành ngắm nhìn Hầu Phua rạng rỡ trong chiếc váy cưới trắng cầm bó hoa',
      caption: 'Ánh nhìn dịu dàng thay cho ngàn lời hứa',
      chapterNote: '02 · Chờ mong',
      objectPosition: '50% 15%',
      layout: 'offset-a',
      aspectClass: 'aspect-[3/4]',
    },
    {
      id: 'photo-3',
      src: '/images/a9.webp',
      alt: 'Hầu Phua khoác tay Giàng Thành mỉm cười hạnh phúc trong bộ lễ phục cưới',
      caption: 'Tay trong tay bước vào trang mới',
      chapterNote: '03 · Gắn kết',
      objectPosition: '50% 16%',
      layout: 'offset-b',
      aspectClass: 'aspect-[3/4]',
    },
    {
      id: 'photo-4',
      src: '/images/a13.webp',
      alt: 'Giàng Thành và Hầu Phua trong trang phục cưới truyền thống dân tộc đầy tự hào',
      caption: 'Nét đẹp truyền thống trong ngày chung đôi',
      chapterNote: '04 · Bản sắc',
      objectPosition: '50% 15%',
      layout: 'tall',
      aspectClass: 'aspect-[2/3]',
    },
    {
      id: 'photo-5',
      src: '/images/a14.webp',
      alt: 'Đôi uyên ương sánh bước trong bộ trang phục truyền thống bên hoa trắng tinh khôi',
      caption: 'Một lời mời – Một đời thương',
      chapterNote: '05 · Trọn vẹn',
      objectPosition: '50% 16%',
      layout: 'cinematic',
      aspectClass: 'aspect-[16/10] sm:aspect-[16/9]',
    },
  ] as AlbumPhoto[],
  albumQuotes: [
    '“Giữa muôn ngàn ngã rẽ của tháng năm, điều đẹp nhất không phải là đi thật nhanh, mà là có một người cùng chậm lại để nắm tay suốt đời.”',
    '“Hôn nhân viên mãn là khi mỗi ngày trôi qua, ta lại chọn yêu thương cùng một người thêm một lần nữa.”',
  ],
  filmReel: {
    title: 'HỶ DUYÊN – SHORT WEDDING FILM',
    subtitle: 'Những thước phim lặng lẽ giữ lại hơi ấm của ngày 14 tháng 12',
    durationSeconds: 24,
    scenes: [
      {
        image: '/images/a4.webp',
        verse: 'Nắng dịu sưởi ấm nụ cười trong ngày chung đôi...',
      },
      {
        image: '/images/a3.webp',
        verse: 'Sắc đỏ rực rỡ gói trọn niềm vui hai họ...',
      },
      {
        image: '/images/a13.webp',
        verse: 'Tình yêu gắn liền với cội nguồn và nét đẹp truyền thống...',
      },
      {
        image: '/images/a7.webp',
        verse: 'Một lời mời – Một đời thương.',
      },
    ],
  },
  loveStory: {
    concept: 'THE CHRONICLES OF TWO HEARTS',
    enHeading: 'OUR LOVE STORY',
    enSubline: 'Every love story is beautiful, but ours is our favorite.',
    intro:
      'Mỗi câu chuyện tình yêu đều mang một vẻ đẹp riêng, và câu chuyện của chúng tôi là điều trân quý nhất.',
    milestones: [
      {
        id: 'ms-2019',
        code: 'MILESTONE 01 · THE FIRST MEETING',
        year: '2019',
        enTitle: 'THE FIRST MEETING',
        viTitle: 'LẦN ĐẦU GẶP GỠ',
        location: 'Khởi đầu bình dị',
        narrative:
          'Giữa những ngày bình thường, chúng tôi tình cờ gặp nhau. Một cuộc gặp gỡ tưởng chừng giản đơn lại mở đầu cho một câu chuyện đặc biệt.',
        image: '/images/a1.webp',
        imageAlt: 'Giàng Thành và Hầu Phua nắm tay trong trang phục truyền thống ngày gặp gỡ',
        objectPosition: '50% 16%',
      },
      {
        id: 'ms-2021',
        code: 'MILESTONE 02 · THE BEGINNING',
        year: '2021',
        enTitle: 'THE BEGINNING',
        viTitle: 'NGÀY CHÚNG MÌNH BẮT ĐẦU',
        location: 'Những rung động đầu tiên',
        narrative:
          'Từ những cuộc trò chuyện nhỏ, những lần quan tâm âm thầm, chúng tôi dần nhận ra rằng người kia đã trở thành một phần quan trọng trong cuộc sống.',
        image: '/images/a6.webp',
        imageAlt: 'Giàng Thành hướng ánh nhìn về Hầu Phua rạng rỡ bên bó hoa trắng',
        objectPosition: '50% 15%',
      },
      {
        id: 'ms-2023',
        code: 'MILESTONE 03 · GROWING TOGETHER',
        year: '2023',
        enTitle: 'GROWING TOGETHER',
        viTitle: 'CÙNG NHAU TRƯỞNG THÀNH',
        location: 'Đồng hành qua tháng năm',
        narrative:
          'Chúng tôi cùng đi qua những niềm vui, thử thách và những khoảnh khắc đáng nhớ. Tình yêu không chỉ là những lời hứa mà còn là sự đồng hành.',
        image: '/images/a10.webp',
        imageAlt: 'Khoảnh khắc trưởng thành cùng nhau trong trang phục lễ cưới trang nhã',
        objectPosition: '50% 16%',
      },
      {
        id: 'ms-2026',
        code: 'MILESTONE 04 · THE PROMISE',
        year: '2026',
        enTitle: 'THE PROMISE',
        viTitle: 'LỜI HỨA TRĂM NĂM',
        location: '14/12/2026 · Bản Giang Ma, Tả Lèng',
        narrative:
          'Sau những tháng ngày cùng nhau vun đắp, chúng tôi quyết định viết tiếp câu chuyện của mình bằng một lời hứa trọn đời.',
        image: '/images/a12.webp',
        imageAlt: 'Lời hứa trăm năm của Giàng Thành và Hầu Phua',
        objectPosition: '50% 16%',
      },
    ] as LoveMilestone[],
    finalMemory: {
      image: '/images/a2.webp',
      imageAlt: 'Giàng Thành và Hầu Phua hạnh phúc dưới vòm hoa hồng trắng',
      objectPosition: '50% 22%',
      enTitle: 'HAPPILY EVER AFTER',
      date: '14 · 12 · 2026',
      message: 'Và hành trình đẹp nhất của chúng tôi sẽ bắt đầu từ ngày hôm nay.',
    },
    nextCta: 'TIẾP TỤC HÀNH TRÌNH',
    nextSupportText: 'Tiếp tục khám phá ngày trọng đại của chúng tôi.',
  },
  gifts: {
    isDemoData: true,
    demoNotice:
      'Thông tin tài khoản mẫu (Demo) phục vụ trình diễn giao diện — vui lòng thay bằng số tài khoản thật của Giàng Thành & Hầu Phua trước khi phát hành chính thức.',
    accounts: [
      {
        id: 'groom-bank',
        role: 'MỪNG CƯỚI CHÚ RỂ',
        ownerName: 'GIANG THANH (Demo)',
        bankName: 'Vietcombank (Demo)',
        accountNumber: '0011 0048 9271 00',
        branch: 'Chi nhánh Lai Châu',
        note: 'Mừng cưới Giàng Thành & Hầu Phua',
      },
      {
        id: 'bride-bank',
        role: 'MỪNG CƯỚI CÔ DÂU',
        ownerName: 'HAU PHUA (Demo)',
        bankName: 'Agribank (Demo)',
        accountNumber: '7800 2051 4910 18',
        branch: 'Chi nhánh Tả Lèng – Lai Châu',
        note: 'Mừng cưới Giàng Thành & Hầu Phua',
      },
    ] as GiftAccount[],
  },
  initialWishes: [
    {
      id: 'wish-demo-1',
      name: 'Anh Minh & Chị Lan (Demo)',
      message:
        'Chúc Giàng Thành và Hầu Phua trăm năm hạnh phúc, thuận hòa êm ấm và luôn rạng rỡ bên nhau!',
      date: '02/12/2026',
      isDemo: true,
    },
    {
      id: 'wish-demo-2',
      name: 'Nhóm Bạn Bản Giang Ma (Demo)',
      message:
        'Hẹn gặp hai bạn chiều Thứ Hai 14/12 tại nhà trai! Chúc đôi uyên ương mãi trọn nghĩa phu thê.',
      date: '01/12/2026',
      isDemo: true,
    },
    {
      id: 'wish-demo-3',
      name: 'Gia đình Cô Chú Tả Lèng (Demo)',
      message:
        'Chúc hai cháu tân hôn đại cát, xây dựng tổ ấm bình an và hạnh phúc viên mãn.',
      date: '29/11/2026',
      isDemo: true,
    },
  ] as GuestbookEntry[],
  thankYou: {
    title: 'Thank You',
    message: 'Sự hiện diện của Quý Khách là niềm vinh dự của gia đình chúng tôi.',
  },
};

export const CHAPTERS = [
  { id: 'chapter-01', code: '01', label: 'Phong Thư', en: 'The Invitation' },
  { id: 'chapter-02', code: '02', label: 'Đôi Uyên Ương', en: 'The Couple' },
  { id: 'chapter-03', code: '03', label: 'Kỷ Niệm', en: 'Memories' },
  { id: 'chapter-04', code: '04', label: 'Chuyện Tình', en: 'Love Story' },
  { id: 'chapter-05', code: '05', label: 'Ngày Cưới', en: 'Wedding Day' },
  { id: 'chapter-06', code: '06', label: 'Hồi Đáp & Quà', en: 'With Love' },
] as const;
