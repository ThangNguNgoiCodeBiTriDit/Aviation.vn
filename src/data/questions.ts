import { AviationQuestion } from '../types/aviation';

export const AVIATION_QUESTIONS: AviationQuestion[] = [
  // ==================== 010: AIR LAW (8 questions) ====================
  {
    id: 'AL-001',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Khi hai tàu bay có động cơ bay hội tụ trên cùng một mực cao (hoặc gần như cùng mực cao), tàu bay nào có quyền ưu tiên đường bay?',
    options: [
      'Tàu bay nhìn thấy tàu bay kia ở bên phải của mình phải nhường đường',
      'Tàu bay nhìn thấy tàu bay kia ở bên trái của mình phải nhường đường',
      'Tàu bay có tốc độ lớn hơn luôn có quyền ưu tiên vượt trước',
      'Cả hai tàu bay đều phải tăng độ cao khẩn cấp để tránh va chạm',
    ],
    correctIndex: 0,
    explanation:
      'Theo Quy tắc bay ICAO Annex 2, khi hai tàu bay bay hội tụ ở gần như cùng một mực, tàu bay nào nhìn thấy tàu bay kia ở bên phải mình phải nhường đường (tức tàu bay ở bên phải có quyền ưu tiên).',
    reference: 'ICAO Annex 2 · Mục 3.2.2.2 (Converging)',
  },
  {
    id: 'AL-002',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Mã phát đáp (Squawk code) chuẩn quốc tế trên bộ phát đáp SSR dùng để báo hiệu tình trạng mất liên lạc vô tuyến hai chiều là mã nào?',
    options: ['7500', '7600', '7700', '2000'],
    correctIndex: 1,
    explanation:
      'Các mã khẩn nguy chuẩn ICAO: 7500 là can thiệp bất hợp pháp (không tặc), 7600 là mất liên lạc vô tuyến (Radio failure), và 7700 là tình trạng khẩn nguy chung (Emergency).',
    reference: 'ICAO Doc 4444 · PANS-ATM',
  },
  {
    id: 'AL-003',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Trong vùng trời loại C (Class C Airspace), điều kiện phục vụ kiểm soát không lưu đối với tàu bay bay theo quy tắc bay bằng mắt (VFR) là gì?',
    options: [
      'Được bay tự do không cần huấn lệnh ATC và không cần liên lạc vô tuyến',
      'Chỉ nhận thông tin tư vấn tránh va chạm khi có yêu cầu',
      'Phải có huấn lệnh ATC, duy trì liên lạc hai chiều và được phân cách với tàu bay IFR',
      'Được phân cách với cả tàu bay IFR và tàu bay VFR khác trong mọi trường hợp',
    ],
    correctIndex: 2,
    explanation:
      'Trong vùng trời Class C, cả IFR và VFR đều được phép hoạt động. Tàu bay VFR phải có huấn lệnh ATC, duy trì liên lạc vô tuyến hai chiều, được phân cách với IFR và nhận thông tin giao thông (Traffic Information) về các tàu bay VFR khác.',
    reference: 'ICAO Annex 11 · Phụ lục 4 (ATS Airspace Classes)',
  },
  {
    id: 'AL-004',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Khi tàu bay đang bay trên đường băng hoặc trong vòng lượn sân bay vào ban đêm nhận được tín hiệu đèn lục nhấp nháy (Flashing Green) từ đài kiểm soát không lưu (TWR), ý nghĩa của tín hiệu này là gì?',
    options: [
      'Được phép hạ cánh ngay lập tức',
      'Quay trở lại để hạ cánh (Return for landing)',
      'Sân bay không an toàn, không được hạ cánh',
      'Nhường đường cho tàu bay khác và tiếp tục bay vòng chờ',
    ],
    correctIndex: 1,
    explanation:
      'Theo bảng tín hiệu đèn ICAO Annex 2 dành cho tàu bay đang bay: Đèn lục chiếu sáng liên tục = Được phép hạ cánh; Đèn lục nhấp nháy = Quay trở lại để hạ cánh (huấn lệnh hạ cánh sẽ được cấp sau bằng đèn lục liên tục).',
    reference: 'ICAO Annex 2 · Phụ lục 1 (Light Signals)',
  },
  {
    id: 'AL-005',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Thứ tự ưu tiên nhường đường nào sau đây đúng theo quy định tránh va chạm của ICAO Annex 2 (từ quyền ưu tiên cao nhất đến thấp nhất)?',
    options: [
      'Tàu bay có động cơ > Tàu lượn > Khí cầu > Khinh khí cầu',
      'Khinh khí cầu > Tàu lượn > Khí cầu > Tàu bay có động cơ',
      'Tàu lượn > Khinh khí cầu > Tàu bay có động cơ > Khí cầu',
      'Khí cầu > Khinh khí cầu > Tàu bay có động cơ > Tàu lượn',
    ],
    correctIndex: 1,
    explanation:
      'Tàu bay kém cơ động hơn luôn được ưu tiên hơn. Thứ tự ưu tiên cao nhất là Khinh khí cầu (Balloons) -> Tàu lượn (Gliders) -> Khí cầu (Airships) -> Tàu bay có động cơ (Power-driven heavier-than-air aircraft).',
    reference: 'ICAO Annex 2 · Mục 3.2.2',
  },
  {
    id: 'AL-006',
    subject: 'air-law',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo Công ước Chicago 1944, Quyền thương quyền hàng không thứ 5 (Fifth Freedom of the Air) cho phép hãng hàng không thực hiện hoạt động nào?',
    options: [
      'Bay qua không phận của một quốc gia khác mà không hạ cánh',
      'Hạ cánh tại quốc gia khác chỉ để tiếp nhiên liệu hoặc bảo dưỡng kỹ thuật',
      'Vận chuyển hành khách/hàng hóa giữa hai quốc gia nước ngoài trên đường bay xuất phát hoặc kết thúc tại quốc gia đăng ký tàu bay',
      'Vận chuyển hành khách nội địa hoàn toàn bên trong lãnh thổ của một quốc gia khác',
    ],
    correctIndex: 2,
    explanation:
      'Thương quyền 5 cho phép một hãng hàng không chở khách/hàng hóa từ nước A (nước nhà) đến nước B, rồi tiếp tục chở khách/hàng hóa từ nước B đến nước C (và chiều ngược lại). Vận chuyển nội địa ở nước ngoài là thương quyền 8/9 (Cabotage).',
    reference: 'ICAO Doc 9626 · Freedoms of the Air',
  },
  {
    id: 'AL-007',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Trong hệ thống phân cách mực bay bán nguyệt (Semi-circular Cruising Levels) tiêu chuẩn ICAO cho tàu bay IFR bay theo hướng từ (Magnetic Track) từ 000° đến 179°, mực bay nào sau đây hợp lệ?',
    options: ['FL 300, FL 320, FL 340', 'FL 310, FL 330, FL 350', 'FL 305, FL 325, FL 345', 'FL 280, FL 360, FL 380'],
    correctIndex: 1,
    explanation:
      'Theo bảng mực bay IFR bán nguyệt chuẩn (không tính khu vực đổi trục Bắc-Nam), hướng từ 000°–179° (bay về hướng Đông) sử dụng các mực bay LẺ (FL 290, FL 310, FL 330, FL 350...); hướng 180°–359° sử dụng các mực bay CHẴN.',
    reference: 'ICAO Annex 2 · Phụ lục 3 (Table of Cruising Levels)',
  },
  {
    id: 'AL-008',
    subject: 'air-law',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Đèn định vị (Navigation lights) trên đầu mút cánh và đuôi tàu bay phải tuân theo quy ước màu sắc và góc chiếu nào theo ICAO?',
    options: [
      'Đầu cánh trái màu lục (110°), đầu cánh phải màu đỏ (110°), đuôi màu trắng (140°)',
      'Đầu cánh trái màu đỏ (110°), đầu cánh phải màu lục (110°), đuôi màu trắng (140°)',
      'Đầu cánh trái màu đỏ (140°), đầu cánh phải màu lục (140°), đuôi màu trắng (80°)',
      'Đầu cánh trái màu trắng (110°), đầu cánh phải màu đỏ (110°), đuôi màu lục (140°)',
    ],
    correctIndex: 1,
    explanation:
      'Đầu cánh trái (Port) lắp đèn ĐỎ góc chiếu 110°, đầu cánh phải (Starboard) lắp đèn LỤC góc chiếu 110°, và đuôi lắp đèn TRẮNG góc chiếu 140° (tổng cộng bao phủ đủ 360° quanh tàu bay).',
    reference: 'ICAO Annex 2 · Phụ lục 1 & Annex 8',
  },

  // ==================== 020: AIRCRAFT GENERAL KNOWLEDGE (8 questions) ====================
  {
    id: 'AGK-001',
    subject: 'aircraft-general',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Những đồng hồ buồng lái cơ bản nào kết nối trực tiếp với đường áp suất tĩnh (Static Source) trong hệ thống Pitot-Static?',
    options: [
      'Chỉ có Đồng hồ đo tốc độ bay (ASI)',
      'Đồng hồ đo tốc độ bay (ASI), Đồng hồ đo độ cao (Altimeter) và Đồng hồ tốc độ đứng (VSI)',
      'Chỉ có Đồng hồ độ cao (Altimeter) và Đồng hồ tốc độ đứng (VSI)',
      'Đồng hồ chỉ hướng từ (Heading Indicator) và Chân trời nhân tạo (Attitude Indicator)',
    ],
    correctIndex: 1,
    explanation:
      'Cả 3 đồng hồ khí áp (ASI, Altimeter, VSI) đều sử dụng áp suất tĩnh từ Static port. Riêng ASI còn kết hợp thêm áp suất toàn phần (Total pressure) từ ống Pitot để tính áp suất động.',
    reference: 'Flight Instruments · Pitot-Static System',
  },
  {
    id: 'AGK-002',
    subject: 'aircraft-general',
    license: 'CPL',
    difficulty: 'Nâng cao',
    question:
      'Nếu cả lỗ lấy áp suất toàn phần (Pitot inlet) và lỗ thoát nước (Drain hole) của ống Pitot bị đóng băng bịt kín hoàn toàn trong khi cửa áp suất tĩnh (Static port) vẫn thông thoáng, đồng hồ đo tốc độ bay (ASI) sẽ phản ứng thế nào khi tàu bay lấy độ cao?',
    options: [
      'Kim ASI giảm về 0 ngay lập tức',
      'Kim ASI giữ nguyên cố định bất kể tốc độ thay đổi',
      'Kim ASI chỉ tăng lên cao hơn thực tế (hoạt động giống như đồng hồ độ cao)',
      'Kim ASI chỉ giảm dần xuống thấp hơn thực tế',
    ],
    correctIndex: 2,
    explanation:
      'Khi ống Pitot và lỗ thoát bị bít kín, áp suất bị kẹt cố định bên trong màng hộp ASI. Khi tàu bay lên cao, áp suất tĩnh xung quanh giảm xuống làm màng hộp phồng ra mạnh hơn, khiến ASI chỉ tốc độ tăng giả tạo giống nguyên lý đồng hồ đo độ cao.',
    reference: 'Flight Instruments · Pitot Blockage Failure Modes',
  },
  {
    id: 'AGK-003',
    subject: 'aircraft-general',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Nếu cửa áp suất tĩnh (Static port) bị tắc hoàn toàn ở độ cao bay bằng 5.000 ft và phi công cho tàu bay hạ độ cao xuống 2.000 ft, đồng hồ độ cao (Altimeter) sẽ hiển thị giá trị nào?',
    options: [
      'Giảm dần về đúng 2.000 ft',
      'Giữ nguyên ở mức 5.000 ft',
      'Tăng lên vượt quá 5.000 ft',
      'Giảm nhanh xuống dưới 0 ft',
    ],
    correctIndex: 1,
    explanation:
      'Đồng hồ độ cao đo sự chênh lệch giữa áp suất tĩnh bên ngoài và hộp chân không chuẩn bên trong. Khi Static port bị tắc tại 5.000 ft, áp suất trong vỏ đồng hồ bị giữ cố định ở mức của 5.000 ft nên kim chỉ sẽ đứng yên tại 5.000 ft.',
    reference: 'Flight Instruments · Static Port Blockage',
  },
  {
    id: 'AGK-004',
    subject: 'aircraft-general',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Trong động cơ tuabin phản lực cánh quạt (Turbofan) tỷ số đường vòng cao (High-bypass), phần lớn lực đẩy (khoảng 75%–85%) được tạo ra bởi bộ phận nào?',
    options: [
      'Luồng khí nóng thoát ra từ vòi phun lõi động cơ (Core exhaust)',
      'Quạt trước (Fan) đẩy luồng khí lạnh đi qua đường vòng (Bypass duct)',
      'Buồng đốt thứ cấp (Afterburner)',
      'Tầng máy nén cao áp (High-pressure compressor)',
    ],
    correctIndex: 1,
    explanation:
      'Ở động cơ High-bypass Turbofan hiện đại trên tàu bay thương mại, lực đẩy chủ yếu đến từ khối lượng khí lớn được quạt trước (Fan) gia tốc nhẹ qua đường vòng ngoài, giúp tăng hiệu suất nhiên liệu và giảm tiếng ồn.',
    reference: 'Powerplant · High-Bypass Turbofan Principles',
  },
  {
    id: 'AGK-005',
    subject: 'aircraft-general',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Hiện tượng kích nổ sớm không kiểm soát trong xi-lanh động cơ piston hàng không (Detonation) thường xảy ra do nguyên nhân nào sau đây?',
    options: [
      'Sử dụng nhiên liệu có trị số Octane cao hơn mức quy định',
      'Hỗn hợp quá nghèo (Too lean), nhiệt độ đầu xi-lanh quá cao hoặc dùng nhiên liệu thấp Octane',
      'Chạy động cơ ở vòng tua thấp với hỗn hợp giàu khi tiếp cận hạ cánh',
      'Tăng lưu lượng gió làm mát động cơ khi bay bằng',
    ],
    correctIndex: 1,
    explanation:
      'Detonation là sự cháy nổ tức thời của hỗn hợp nhiên liệu–không khí thay vì cháy lan đều, dễ gây hư hỏng piston. Nguyên nhân phổ biến là dùng nhiên liệu trị số Octane thấp, hỗn hợp quá nghèo ở công suất cao, hoặc động cơ quá nhiệt.',
    reference: 'Powerplant · Piston Engine Abnormal Combustion',
  },
  {
    id: 'AGK-006',
    subject: 'aircraft-general',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Hệ thống điều áp khoang hành khách (Cabin Pressurization) điều chỉnh áp suất trong khoang bằng cách thay đổi bộ phận nào?',
    options: [
      'Thay đổi tốc độ quay của động cơ để tăng hoặc giảm lượng khí trích (Bleed air)',
      'Điều chỉnh độ mở của van xả áp suất khoang (Outflow Valve)',
      'Bơm thêm oxy tinh khiết trực tiếp vào khoang hành khách',
      'Đóng mở cửa sổ thoát hiểm phụ trợ trên thân tàu bay',
    ],
    correctIndex: 1,
    explanation:
      'Khí nén được cấp vào khoang tương đối ổn định từ hệ thống điều hòa (Packs/Bleed air). Áp suất khoang được kiểm soát chính xác bằng cách đóng bớt hoặc mở rộng van xả khí ra ngoài (Outflow Valve).',
    reference: 'Aircraft Systems · Pressurization Control',
  },
  {
    id: 'AGK-007',
    subject: 'aircraft-general',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Trên các tàu bay trang bị đồng hồ con quay hồi chuyển truyền thống, ba đồng hồ con quay cơ bản gồm những thiết bị nào?',
    options: [
      'Chân trời nhân tạo (Attitude Indicator), Chỉ hướng (Heading Indicator) và Báo rẽ/trượt (Turn Coordinator)',
      'Đồng hồ độ cao, Chỉ hướng và La bàn từ',
      'Chân trời nhân tạo, Đồng hồ tốc độ đứng và Chỉ báo Mach',
      'Chỉ báo góc tấn, Đồng hồ RPM và Báo rẽ/trượt',
    ],
    correctIndex: 0,
    explanation:
      'Ba đồng hồ con quay hồi chuyển truyền thống là: Attitude Indicator (Chân trời nhân tạo), Heading Indicator / Directional Gyro (Chỉ hướng con quay), và Turn & Slip / Turn Coordinator (Báo rẽ và trượt).',
    reference: 'Flight Instruments · Gyroscopic Instruments',
  },
  {
    id: 'AGK-008',
    subject: 'aircraft-general',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Trong hệ thống điều khiển bay Fly-By-Wire của tàu bay thương mại hiện đại, chức năng của "Control Laws" (ví dụ Normal Law) là gì?',
    options: [
      'Thay thế hoàn toàn phi công trong mọi giai đoạn cất và hạ cánh',
      'Chuyển đổi tín hiệu điều khiển của phi công thành lệnh lái có bảo vệ giới hạn bao bay (Flight Envelope Protection)',
      'Chỉ hoạt động khi hệ thống thủy lực bị mất áp suất hoàn toàn',
      'Khóa cứng cần điều khiển khi tàu bay bay vào vùng nhiễu động',
    ],
    correctIndex: 1,
    explanation:
      'Máy tính điều khiển bay (ELAC/SEC/FCC) xử lý tín hiệu từ cần lái qua các thuật toán Control Laws để đảm bảo phản hồi ổn định và tự động bảo vệ tàu bay khỏi quá tốc độ, quá góc tấn (alpha floor) hay quá độ nghiêng.',
    reference: 'Flight Controls · Fly-By-Wire Architecture',
  },

  // ==================== 030: PERFORMANCE & PLANNING (8 questions) ====================
  {
    id: 'PP-001',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Cơ bản',
    question:
      'Định nghĩa chính xác của tốc độ quyết định cất cánh V1 là gì?',
    options: [
      'Tốc độ mà tại đó phi công kéo cần lái để nâng mũi tàu bay rời mặt đất',
      'Tốc độ tối đa mà phi công có thể quyết định hủy cất cánh an toàn và dừng tàu bay trong khoảng cách ASDA, đồng thời là tốc độ tối thiểu có thể tiếp tục cất cánh an toàn nếu hỏng một động cơ',
      'Tốc độ an toàn cất cánh cần đạt được ở độ cao 35 ft trên cuối đường băng',
      'Tốc độ tối đa cho phép khi thu càng đáp và cánh tà',
    ],
    correctIndex: 1,
    explanation:
      'V1 là tốc độ quyết định (Decision Speed): Nếu hỏng động cơ trước V1, phải hủy cất cánh (RTO); nếu hỏng động cơ tại hoặc sau V1, phải tiếp tục cất cánh vì tàu bay đủ khả năng đạt 35 ft trong quãng đường TODA.',
    reference: 'ICAO Annex 6 · Takeoff Speeds (V1/VR/V2)',
  },
  {
    id: 'PP-002',
    subject: 'performance-planning',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Khi nhiệt độ không khí ngoài trời (OAT) tăng cao và độ ẩm tăng lên tại một sân bay, độ cao mật độ (Density Altitude) và quãng đường chạy đà cất cánh sẽ thay đổi như thế nào?',
    options: [
      'Độ cao mật độ giảm; quãng đường chạy đà cất cánh ngắn lại',
      'Độ cao mật độ tăng; quãng đường chạy đà cất cánh dài ra và tốc độ leo giảm',
      'Độ cao mật độ không đổi; chỉ có tốc độ hạ cánh giảm',
      'Độ cao mật độ tăng; lực nâng tăng giúp tàu bay rời đất sớm hơn',
    ],
    correctIndex: 1,
    explanation:
      'Không khí nóng và ẩm có mật độ loãng hơn (Density Altitude cao hơn), làm giảm lực nâng của cánh, giảm lực đẩy động cơ và hiệu suất cánh quạt, dẫn đến quãng đường chạy đà cất cánh dài hơn đáng kể.',
    reference: 'Flight Performance · Density Altitude Effects',
  },
  {
    id: 'PP-003',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Nếu trọng tâm (Center of Gravity - CG) của tàu bay bị dịch chuyển quá giới hạn phía trước (Forward CG limit), hậu quả chính nào sẽ xảy ra?',
    options: [
      'Tàu bay mất ổn định dọc nghiêm trọng và dễ ngóc mũi bất ngờ',
      'Cần lực kéo cần lái lớn hơn để nâng mũi khi cất cánh/hạ cánh, tốc độ thất tốc tăng và tiêu hao nhiên liệu tăng',
      'Tốc độ thất tốc giảm xuống và khả năng thoát khỏi xoáy ốc (Spin) dễ hơn',
      'Tàu bay tự động đạt tầm bay xa hơn do giảm lực cản cánh đuôi',
    ],
    correctIndex: 1,
    explanation:
      'CG quá về phía trước làm tăng độ ổn định dọc thái quá, đòi hỏi cánh đuôi ngang tạo lực ấn xuống lớn hơn. Kết quả là lực cản cảm ứng tăng, tốc độ thất tốc cao hơn và phi công có thể không đủ hành trình lái để nâng mũi khi flare hạ cánh.',
    reference: 'Mass & Balance · Effects of CG Position',
  },
  {
    id: 'PP-004',
    subject: 'performance-planning',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    codeSnippet:
      'Dữ liệu tải trọng:\n- Dry Operating Mass (DOM): 42.000 kg (CG: 24% MAC)\n- Tổng hành khách + hành lý: 14.000 kg\n- Nhiên liệu cất cánh (TOF): 12.000 kg\n- Nhiên liệu tiêu thụ chặng (Trip Fuel): 8.500 kg\n- Giới hạn MZFM: 58.000 kg | MTOM: 70.000 kg | MLM: 61.000 kg',
    question:
      'Dựa vào dữ liệu tải trọng trên, khối lượng không nhiên liệu thực tế (AZFM) và khối lượng hạ cánh dự kiến (ALM) lần lượt là bao nhiêu, và tàu bay có vượt giới hạn nào không?',
    options: [
      'AZFM = 56.000 kg, ALM = 59.500 kg — Tất cả đều nằm trong giới hạn cho phép',
      'AZFM = 56.000 kg, ALM = 68.000 kg — Vượt giới hạn hạ cánh tối đa (MLM)',
      'AZFM = 59.500 kg, ALM = 59.500 kg — Vượt giới hạn MZFM',
      'AZFM = 54.000 kg, ALM = 62.500 kg — Vượt giới hạn MLM',
    ],
    correctIndex: 0,
    explanation:
      'AZFM = DOM + Traffic Load = 42.000 + 14.000 = 56.000 kg (<= MZFM 58.000 kg). TOM = AZFM + TOF = 56.000 + 12.000 = 68.000 kg (<= MTOM 70.000 kg). ALM = TOM - Trip Fuel = 68.000 - 8.500 = 59.500 kg (<= MLM 61.000 kg). Tất cả đều hợp lệ.',
    reference: 'Flight Planning · Mass Limitations Calculation',
  },
  {
    id: 'PP-005',
    subject: 'performance-planning',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Theo quy định ICAO Annex 6 đối với tàu bay động cơ tuabin bay IFR thương mại, lượng nhiên liệu dự trữ cuối cùng (Final Reserve Fuel) tối thiểu phải đủ cho bao nhiêu phút bay chờ ở độ cao 1.500 ft trên sân bay dự bị (hoặc sân bay đến)?',
    options: ['15 phút', '30 phút', '45 phút', '60 phút'],
    correctIndex: 1,
    explanation:
      'Với tàu bay động cơ tuabin (Turbine-engined aircraft), Final Reserve Fuel tối thiểu đủ bay 30 phút ở tốc độ bay chờ (Holding speed) tại độ cao 1.500 ft (450 m) trên mực sân bay trong điều kiện tiêu chuẩn ISA. (Tàu bay động cơ piston là 45 phút).',
    reference: 'ICAO Annex 6 Part I · Mục 4.3.6 (Fuel Requirements)',
  },
  {
    id: 'PP-006',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Khoảng cách ASDA (Accelerate-Stop Distance Available) được định nghĩa như thế nào trong tài liệu sân bay?',
    options: [
      'Chiều dài đường băng công bố (TORA) cộng với khoảng dải quang (Clearway)',
      'Chiều dài đường băng công bố (TORA) cộng với chiều dài đoạn dừng (Stopway) nếu có',
      'Khoảng cách từ ngưỡng đường băng đến điểm chạm bánh hạ cánh',
      'Chiều dài vật lý của đường băng trừ đi đoạn dốc đầu đường băng',
    ],
    correctIndex: 1,
    explanation:
      'ASDA = TORA + Stopway (SWY). Stopway là khu vực mặt đất được gia cố ở cuối đường băng đủ khả năng chịu tải trọng tàu bay khi hủy cất cánh mà không gây hư hại cấu trúc.',
    reference: 'ICAO Annex 14 · Declared Distances',
  },
  {
    id: 'PP-007',
    subject: 'performance-planning',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Mục đích của Điểm quyết định nhiên liệu trên hành trình (Decision Point / PDP Procedure) trong lập kế hoạch bay thương mại là gì?',
    options: [
      'Cho phép hủy bỏ hoàn toàn sân bay dự bị đích trên mọi đường bay',
      'Giảm lượng nhiên liệu dự phòng hành trình (Contingency Fuel) bằng cách tính trên chặng ngắn hơn từ PDP đến sân bay đến',
      'Tăng tốc độ bay bằng lên Mach tối đa để tiết kiệm giờ bay tổ lái',
      'Chỉ áp dụng cho tàu bay một động cơ bay VFR ban ngày',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình Decision Point (PDP) giúp tối ưu nhiên liệu mang theo trên các chuyến bay dài bằng cách tính Contingency Fuel (thường 5%) dựa trên đoạn từ điểm quyết định trên đường bay đến sân bay đích thay vì toàn bộ chặng bay, kèm lựa chọn sân bay hạ cánh dọc đường nếu thiếu nhiên liệu.',
    reference: 'Flight Planning · Decision Point Procedure',
  },
  {
    id: 'PP-008',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Ảnh hưởng của gió xuôi (Tailwind) đối với cất cánh và hạ cánh trên đường băng là gì?',
    options: [
      'Giảm tốc độ mặt đất tại thời điểm rời đất nên đường chạy đà cất cánh ngắn lại',
      'Làm tăng tốc độ mặt đất (Ground Speed) tại cùng một tốc độ không khí IAS, khiến quãng đường chạy đà cất cánh và hãm phanh hạ cánh đều dài ra',
      'Không ảnh hưởng đến khoảng cách chạy đà nếu trọng lượng tàu bay không đổi',
      'Làm tăng góc lấy độ cao (Climb Gradient) ngay sau khi rời đất',
    ],
    correctIndex: 1,
    explanation:
      'Tàu bay cần đạt cùng một tốc độ không khí (IAS) để cất hoặc hạ cánh. Khi có gió xuôi, GS = TAS + Tailwind, do đó tốc độ mặt đất lớn hơn, kéo dài cả quãng đường chạy đà cất cánh (TODR) lẫn quãng đường hạ cánh (LDR) và làm phẳng góc leo.',
    reference: 'Flight Performance · Wind Component Effects',
  },

  // ==================== 040: HUMAN PERFORMANCE (8 questions) ====================
  {
    id: 'HPL-001',
    subject: 'human-performance',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Trong hàng không, tình trạng thiếu oxy lên mô và não do áp suất riêng phần oxy giảm khi lên cao được gọi là gì?',
    options: ['Hyperventilation (Tăng thông khí)', 'Hypoxic Hypoxia (Thiếu oxy do giảm áp)', 'Vertigo (Chóng mặt tiền đình)', 'Decompression Sickness (Bệnh giảm áp)'],
    correctIndex: 1,
    explanation:
      'Hypoxic Hypoxia xảy ra ở độ cao lớn khi tỷ lệ oxy trong khí quyển vẫn là 21% nhưng áp suất khí quyển giảm khiến áp suất riêng phần oxy không đủ khuếch tán qua phổi vào máu.',
    reference: 'Human Performance · Respiratory Physiology',
  },
  {
    id: 'HPL-002',
    subject: 'human-performance',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Nếu khoang điều áp bị giảm áp đột ngột (Rapid Decompression) ở mực bay FL 350, "Thời gian nhận thức hữu ích" (Time of Useful Consciousness - TUC) của phi công trung bình khoảng bao lâu?',
    options: ['10 đến 15 phút', '3 đến 5 phút', '30 đến 60 giây (giảm còn 15–30 giây nếu giảm áp bùng nổ)', 'Khoảng 2 giờ'],
    correctIndex: 2,
    explanation:
      'Tại FL 350 (35.000 ft), TUC chỉ còn khoảng 30–60 giây (và giảm một nửa nếu xảy ra giảm áp bùng nổ). Đó là lý do phi công phải đeo mặt nạ oxy ngay lập tức trước khi thực hiện các thao tác khác.',
    reference: 'Human Performance · Time of Useful Consciousness',
  },
  {
    id: 'HPL-003',
    subject: 'human-performance',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Ảo giác không gian phổ biến nhất khi bay trong mây hoặc ban đêm gọi là "The Leans" (Ảo giác nghiêng) xảy ra do cơ chế nào?',
    options: [
      'Tàu bay nghiêng rất nhanh rồi giữ nguyên góc nghiêng lớn',
      'Tàu bay nghiêng từ từ dưới ngưỡng cảm nhận của ống bán khuyên, sau đó phi công chỉnh cân bằng lại nhanh khiến não cảm giác đang nghiêng sang phía ngược lại',
      'Ánh đèn đường băng bị khúc xạ qua kính chắn gió ướt mưa',
      'Tiếng ồn động cơ tần số thấp tác động vào màng nhĩ',
    ],
    correctIndex: 1,
    explanation:
      'Ống bán khuyên tai trong không cảm nhận được gia tốc góc rất nhỏ (dưới ngưỡng ~2°/s). Khi phi công sửa cánh về ngang với tốc độ nhanh hơn, dịch tai trong kích thích tạo cảm giác tàu bay đang nghiêng về phía đối diện, khiến phi công muốn nghiêng lại vào vòng lượn sai.',
    reference: 'Human Performance · Vestibular Illusions',
  },
  {
    id: 'HPL-004',
    subject: 'human-performance',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Thời gian chờ tối thiểu khuyến nghị trước khi thực hiện chuyến bay sau khi lặn biển có bình dưỡng khí (SCUBA diving) ở độ sâu đòi hỏi dừng giảm áp là bao nhiêu?',
    options: ['6 giờ', '12 giờ', '24 giờ', '48 giờ'],
    correctIndex: 2,
    explanation:
      'Sau khi lặn bình dưỡng khí (đặc biệt lặn sâu cần dừng giảm áp), khí Nitơ hòa tan trong mô cơ thể cần thời gian đào thải. ICAO khuyến nghị chờ tối thiểu 24 giờ trước khi bay (hoặc ít nhất 12 giờ với lặn nông không cần dừng giảm áp) để tránh bệnh giảm áp (DCS).',
    reference: 'ICAO Manual of Civil Aviation Medicine · Diving & Flying',
  },
  {
    id: 'HPL-005',
    subject: 'human-performance',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Trong mô hình quản lý an toàn và yếu tố con người SHELL (S-H-E-L-L), chữ "L" trung tâm đại diện cho yếu tố nào?',
    options: [
      'Logistics (Hậu cần mặt đất)',
      'Liveware (Con người — phi công, kiểm soát viên không lưu, kỹ thuật viên)',
      'Legislation (Quy chế pháp lý hàng không)',
      'Lighting (Hệ thống chiếu sáng sân bay)',
    ],
    correctIndex: 1,
    explanation:
      'Mô hình SHELL gồm: Software (quy trình/tài liệu), Hardware (máy móc/buồng lái), Environment (môi trường), Liveware (con người trung tâm) và Liveware (con người khác trong làm việc nhóm CRM).',
    reference: 'ICAO Doc 9683 · Human Factors Training Manual',
  },
  {
    id: 'HPL-006',
    subject: 'human-performance',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Khi tiếp cận hạ cánh vào một đường băng rộng hơn bình thường (Wider-than-usual runway) vào ban đêm, ảo giác thị giác thường khiến phi công có cảm giác như thế nào và dễ dẫn đến sai sót gì?',
    options: [
      'Cảm giác tàu bay đang ở quá cao so với quỹ đạo, dẫn đến xu hướng hạ thấp độ cao sớm (approach too low)',
      'Cảm giác tàu bay đang ở quá thấp so với quỹ đạo, dẫn đến tiếp cận quá cao',
      'Cảm giác đường băng dài hơn thực tế và phanh quá sớm',
      'Cảm giác tốc độ bay đang bằng 0',
    ],
    correctIndex: 0,
    explanation:
      'Đường băng rộng hơn bình thường khiến hình ảnh đường băng trong tầm nhìn giống như khi tàu bay đang ở gần mặt đất/cao hơn góc trượt chuẩn, đánh lừa phi công hạ độ cao sớm (nguy cơ chạm đất trước đường băng). Ngược lại, đường băng hẹp tạo cảm giác đang bay quá thấp.',
    reference: 'Human Performance · Visual Approach Illusions',
  },
  {
    id: 'HPL-007',
    subject: 'human-performance',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Khí Carbon Monoxide (CO) từ hệ thống sưởi động cơ piston gây nguy hiểm đặc biệt cho phi công vì lý do sinh lý nào?',
    options: [
      'CO kích thích phổi thở nhanh gây tăng thông khí ngay lập tức',
      'CO có ái lực gắn với Hemoglobin cao gấp ~200–250 lần so với Oxy, tạo ra Hypemic Hypoxia rất khó nhận biết sớm',
      'CO làm đóng băng các tế bào thần kinh thị giác ở độ cao thấp',
      'CO chỉ ảnh hưởng đến hành khách ở khoang sau và không có mùi',
    ],
    correctIndex: 1,
    explanation:
      'CO gắn kết bền vững với Hemoglobin tạo Carboxyhemoglobin, ngăn máu vận chuyển oxy đến não dù áp suất oxy bên ngoài bình thường (Hypemic Hypoxia). Đèn báo CO trong buồng lái giúp phát hiện sớm loại khí không màu không mùi này.',
    reference: 'Human Performance · Hypemic Hypoxia & CO Poisoning',
  },
  {
    id: 'HPL-008',
    subject: 'human-performance',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Trong vòng tròn nhận thức và ra quyết định (Situational Awareness), dấu hiệu nào cảnh báo tổ lái đang bị mất nhận thức tình huống (Loss of SA)?',
    options: [
      'Phi công thường xuyên đối chiếu đồng hồ và kiểm tra chéo (cross-check) kế hoạch bay',
      'Tập trung quá mức vào một lỗi kỹ thuật nhỏ (Fixation), bỏ qua độ cao/tốc độ, hoặc có sự bất đồng không được giải quyết giữa hai phi công',
      'Yêu cầu ATC nhắc lại huấn lệnh khi nghe chưa rõ',
      'Thực hiện đúng danh mục kiểm tra (Checklist) trước khi hạ cánh',
    ],
    correctIndex: 1,
    explanation:
      'Tập trung vào một vấn đề đơn lẻ (Tunnel vision / Fixation), sai lệch không được giải thích, không tuân thủ quy trình SOP và thiếu giao tiếp mở là những dấu hiệu kinh điển của mất nhận thức tình huống.',
    reference: 'CRM · Situational Awareness & Threat Error Management',
  },

  // ==================== 050: METEOROLOGY (8 questions) ====================
  {
    id: 'MET-001',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'Cơ bản',
    codeSnippet: 'METAR VVTS 260700Z 14012KT 9999 FEW020 SCT100 31/24 Q1009 NOSIG=',
    question:
      'Giải mã chính xác thông tin gió, tầm nhìn và điểm sương trong bản tin METAR sân bay Tân Sơn Nhất (VVTS) ở trên là gì?',
    options: [
      'Gió hướng 140° thật tốc độ 12 knots, tầm nhìn từ 10 km trở lên, nhiệt độ 31°C, điểm sương 24°C, QNH 1009 hPa',
      'Gió hướng 140° từ tốc độ 12 km/h, tầm nhìn 999 m, nhiệt độ 24°C, điểm sương 31°C',
      'Gió hướng 140° tốc độ 12 m/s, mây rải rác ở 2.000 ft, QFE 1009 hPa',
      'Gió giật 12 knots, tầm nhìn 9.999 dặm, áp suất chuẩn 1013 hPa',
    ],
    correctIndex: 0,
    explanation:
      'Trong METAR: 14012KT = hướng gió 140° (theo Bắc thật) tốc độ 12 knots; 9999 = tầm nhìn >= 10 km; FEW020 = mây ít (1–2/8) tại 2.000 ft; 31/24 = nhiệt độ 31°C / điểm sương 24°C; Q1009 = QNH 1009 hPa; NOSIG = không có thay đổi đáng kể trong 2 giờ tới.',
    reference: 'ICAO Annex 3 · METAR Code Format',
  },
  {
    id: 'MET-002',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Khi phi công bay từ vùng có khí áp cao sang vùng có khí áp thấp mà KHÔNG chỉnh lại giá trị QNH trên đồng hồ độ cao, độ cao thực của tàu bay so với giá trị chỉ báo trên đồng hồ sẽ như thế nào?',
    options: [
      'Độ cao thực cao hơn độ cao chỉ báo (An toàn)',
      'Độ cao thực thấp hơn độ cao chỉ báo ("High to Low, Look Out Below")',
      'Độ cao thực bằng đúng độ cao chỉ báo vì áp suất bên ngoài không ảnh hưởng',
      'Đồng hồ độ cao sẽ tự động cập nhật theo nhiệt độ không khí',
    ],
    correctIndex: 1,
    explanation:
      'Khi bay từ vùng áp cao sang vùng áp thấp (hoặc từ vùng nóng sang vùng lạnh) mà không cập nhật QNH giảm xuống, đồng hồ vẫn tưởng áp suất mặt đất cao hơn thực tế nên chỉ độ cao lớn hơn độ cao thật — tàu bay thực tế đang bay thấp hơn chỉ số trên đồng hồ.',
    reference: 'Aviation Meteorology · Altimetry Errors',
  },
  {
    id: 'MET-003',
    subject: 'meteorology',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Ba điều kiện cần thiết để hình thành một cơn giông (Thunderstorm - CB) là gì?',
    options: [
      'Khí áp cao, không khí khô và tầng nghịch nhiệt ổn định',
      'Độ ẩm dồi dào, khí quyển bất ổn định có điều kiện (Instability) và cơ chế nâng đẩy ban đầu (Lifting action)',
      'Gió tầng cao êm dịu, sương mù bức xạ và nhiệt độ dưới 0°C tại mặt đất',
      'Mây tầng cao Cirrus, độ ẩm dưới 20% và gió đông bắc yếu',
    ],
    correctIndex: 1,
    explanation:
      'Giông (mây tích vũ CB) cần hội tụ 3 yếu tố: (1) Nguồn ẩm đủ lớn, (2) Lớp khí quyển bất ổn định sâu, và (3) Tác nhân nâng ban đầu (nhiệt đối lưu, frông, địa hình núi hoặc hội tụ gió).',
    reference: 'Aviation Meteorology · Thunderstorm Formation',
  },
  {
    id: 'MET-004',
    subject: 'meteorology',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Khi tàu bay cất cánh hoặc tiếp cận hạ cánh đi xuyên qua luồng giáng mạnh cục bộ (Microburst), trình tự thay đổi hiệu năng khí động học nguy hiểm mà phi công gặp phải là gì?',
    options: [
      'Gió xuôi mạnh -> dòng thăng -> gió ngược mạnh',
      'Gió ngược (Headwind) tăng mạnh -> dòng giáng (Downdraft) mạnh -> gió xuôi (Tailwind) tăng đột ngột làm tụt tốc độ và mất độ cao',
      'Chỉ có mưa lớn làm giảm tầm nhìn mà không thay đổi tốc độ bay',
      'Dòng thăng liên tục đẩy tàu bay vượt quá tốc độ giới hạn Vmo',
    ],
    correctIndex: 1,
    explanation:
      'Khi bay vào tâm Microburst: đầu tiên gặp gió ngược mạnh (tăng IAS giả tạo khiến phi công dễ giảm ga), ngay sau đó là dòng không khí đổ xuống thẳng đứng rất mạnh, và khi thoát ra gặp gió xuôi đột ngột làm mất tốc độ không khí (IAS) và sụt độ cao nghiêm trọng.',
    reference: 'ICAO Doc 9817 · Manual on Low-level Wind Shear',
  },
  {
    id: 'MET-005',
    subject: 'meteorology',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Loại đóng băng cánh (Airframe Icing) nào bám chắc nhất, trong suốt, khó phát hiện bằng mắt và dễ làm biến dạng nghiêm trọng biên dạng khí động học của cánh trong dải nhiệt độ từ 0°C đến -10°C?',
    options: [
      'Đóng băng mờ (Rime Ice)',
      'Đóng băng trong (Clear / Glaze Ice)',
      'Sương muối (Hoar Frost)',
      'Băng khô tầng cao (Cirrus Ice)',
    ],
    correctIndex: 1,
    explanation:
      'Clear Ice (Glaze Ice) hình thành khi các giọt nước siêu lạnh kích thước lớn (thường trong mây đối lưu Cu/CB ở 0°C đến -10°C) chảy lan trên bề mặt cánh trước khi đóng băng hoàn toàn, tạo lớp băng đặc, nặng, trong suốt và làm mất lực nâng nhanh chóng.',
    reference: 'Aviation Meteorology · Aircraft Icing Types',
  },
  {
    id: 'MET-006',
    subject: 'meteorology',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    codeSnippet: 'TAF VVNB 260500Z 2606/2712 12008KT 8000 SCT018 BKN080\n  TEMPO 2608/2612 25018G30KT 2000 +TSRA BKN012CB\n  BECMG 2614/2616 05006KT 4000 BR=',
    question:
      'Trong bản tin TAF sân bay Nội Bài (VVNB) trên, nhóm "TEMPO 2608/2612 25018G30KT 2000 +TSRA BKN012CB" dự báo điều kiện thời tiết gì?',
    options: [
      'Thời tiết thay đổi vĩnh viễn từ 0800Z ngày 26 với sương mù nhẹ tầm nhìn 4.000 m',
      'Dao động tạm thời từng lúc (mỗi đợt dưới 1 giờ) trong khoảng 0800Z–1200Z ngày 26: gió hướng 250° 18 kt giật 30 kt, tầm nhìn 2.000 m, mưa giông lớn và mây CB nhiều (5–7/8) chân mây 1.200 ft',
      'Gió giật cố định suốt 24 giờ liên tục với trần mây 12.000 ft',
      'Xác suất 30% có tuyết rơi nhẹ vào lúc 1200Z',
    ],
    correctIndex: 1,
    explanation:
      'TEMPO chỉ biến động tạm thời kéo dài dưới 1 giờ mỗi đợt (và tổng thời gian ít hơn một nửa giai đoạn dự báo). +TSRA là mưa giông cường độ mạnh (Heavy Thunderstorm with Rain); BKN012CB là mây nhiều (5–7/8) loại Cumulonimbus có đáy ở 1.200 ft AGL.',
    reference: 'ICAO Annex 3 · TAF Decoding',
  },
  {
    id: 'MET-007',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Trong khí quyển tiêu chuẩn quốc tế (ISA) tại mực nước biển trung bình (MSL), các giá trị nhiệt độ, áp suất và tốc độ giảm nhiệt độ theo độ cao (Lapse rate) chuẩn là bao nhiêu?',
    options: [
      '20°C, 1000 hPa, giảm 3°C mỗi 1.000 ft',
      '15°C, 1013.25 hPa, giảm 1.98°C (~2°C) mỗi 1.000 ft đến đỉnh tầng đối lưu',
      '0°C, 1013.25 hPa, không đổi theo độ cao',
      '25°C, 1020 hPa, giảm 1°C mỗi 1.000 ft',
    ],
    correctIndex: 1,
    explanation:
      'Điều kiện ISA chuẩn tại MSL: Nhiệt độ = +15°C, Áp suất = 1013.25 hPa (29.92 inHg), tỷ trọng = 1.225 kg/m³, và độ dốc nhiệt độ tầng đối lưu là -1.98°C/1.000 ft (-6.5°C/km) lên tới Tropopause (36.090 ft / -56.5°C).',
    reference: 'ICAO Doc 7488 · Manual of the ICAO Standard Atmosphere',
  },
  {
    id: 'MET-008',
    subject: 'meteorology',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Sương mù bức xạ (Radiation Fog) dễ hình thành nhất trong điều kiện thời tiết nào sau đây?',
    options: [
      'Ban ngày nắng gắt, gió mạnh trên 25 knots và nhiều mây tầng thấp',
      'Đêm trời quang mây, gió rất nhẹ (2–5 knots) giúp xáo trộn nhẹ và độ ẩm mặt đất cao (gần điểm sương)',
      'Ngay phía sau khi một frông lạnh mạnh vừa quét qua với gió giật',
      'Trên bề mặt đại dương vào giữa trưa mùa hè',
    ],
    correctIndex: 1,
    explanation:
      'Sương mù bức xạ hình thành trên đất liền vào ban đêm/sáng sớm khi bầu trời quang mây (mặt đất bức xạ nhiệt lạnh đi nhanh), không khí ẩm và có gió nhẹ (~2–5 kt) khuếch tán hơi lạnh lên lớp không khí sát mặt đất. Gió mạnh quá sẽ thổi tan sương thành mây tầng thấp.',
    reference: 'Aviation Meteorology · Fog Formation',
  },

  // ==================== 060: NAVIGATION (8 questions) ====================
  {
    id: 'NAV-001',
    subject: 'navigation',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Cho hướng đường bay thật (True Course) là 085°, độ lệch từ địa phương (Magnetic Variation) là 5° Đông (5°E), và sai số la bàn (Compass Deviation) là 2° Tây (2°W). Hướng la bàn từ (Compass Heading chưa tính gió) là bao nhiêu?',
    options: ['088°', '082°', '092°', '078°'],
    correctIndex: 1,
    explanation:
      'Áp dụng quy tắc "Variation East, Magnetic Least / Variation West, Magnetic Best": Magnetic = True - East Var = 085° - 5° = 080°. Tiếp theo "Deviation West, Compass Best": Compass = Magnetic + West Dev = 080° + 2° = 082°.',
    reference: 'General Navigation · True / Magnetic / Compass Conversion',
  },
  {
    id: 'NAV-002',
    subject: 'navigation',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Đường tròn lớn (Great Circle) trên bề mặt Trái Đất có đặc điểm hình học nào sau đây?',
    options: [
      'Luôn cắt tất cả các kinh tuyến dưới một góc không đổi',
      'Là khoảng cách ngắn nhất giữa hai điểm trên mặt cầu, mặt phẳng của nó đi qua tâm Trái Đất',
      'Chỉ tồn tại tại các vĩ tuyến 45° Bắc và Nam',
      'Luôn dài hơn đường đẳng giác (Rhumb Line) nối cùng hai điểm',
    ],
    correctIndex: 1,
    explanation:
      'Đường tròn lớn (Great Circle) là giao tuyến của mặt cầu với mặt phẳng đi qua tâm Trái Đất (như đường Xích đạo và các cặp kinh tuyến đối diện). Đây là đường bay ngắn nhất giữa hai điểm bất kỳ trên Trái Đất.',
    reference: 'General Navigation · Earth Geometry',
  },
  {
    id: 'NAV-003',
    subject: 'navigation',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Một tàu bay duy trì tốc độ mặt đất (Ground Speed) là 150 knots. Thời gian cần thiết để bay hết chặng đường dài 75 hải lý (NM) là bao nhiêu?',
    options: ['20 phút', '30 phút', '45 phút', '50 phút'],
    correctIndex: 1,
    explanation:
      'Thời gian = Quãng đường / Tốc độ = 75 NM / 150 kt = 0.5 giờ = 30 phút.',
    reference: 'Dead Reckoning · Time-Speed-Distance',
  },
  {
    id: 'NAV-004',
    subject: 'navigation',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Khi tàu bay bay trực tiếp hướng về đài VOR trên Radial 270 (tức đường bay là 090° TO), nếu phi công vặn núm OBS sang 090° thì chỉ thị TO/FROM trên đồng hồ CDI sẽ báo gì?',
    options: [
      'Báo FROM',
      'Báo TO',
      'Hiện cờ cảnh báo OFF vì trùng hướng ngược',
      'Kim CDI lệch hết sang phải 5 chấm',
    ],
    correctIndex: 1,
    explanation:
      'Radial 270 nằm ở phía Tây của đài VOR. Khi tàu bay ở phía Tây của đài và người lái đặt OBS = 090° (hướng từ vị trí tàu bay đi về phía đài), cờ chỉ thị sẽ báo TO và kim nằm chính giữa nếu đang bám đúng đường bay.',
    reference: 'Radio Navigation · VOR Operation & OBS Selection',
  },
  {
    id: 'NAV-005',
    subject: 'navigation',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Góc quét toàn thang đo (Full-scale deflection) của thanh chỉ báo đường trượt (Glide Slope) trên hệ thống hạ cánh chính xác ILS là bao nhiêu độ tính từ tâm đường trượt chuẩn (thường 3°)?',
    options: [
      '±2.5° trên và dưới tâm đường trượt',
      '±0.7° (tổng bề rộng chùm tia 1.4°)',
      '±5.0° trên và dưới tâm đường trượt',
      '±10.0° trên và dưới tâm đường trượt',
    ],
    correctIndex: 1,
    explanation:
      'Độ nhạy của ILS Glide Slope cao hơn nhiều so với Localizer: toàn bộ độ lệch kim (Full-scale deflection) ứng với ±0.7° tính từ đường trượt 3° (Localizer thường khoảng ±2.5° tùy chiều dài đường băng).',
    reference: 'ICAO Annex 10 · ILS Glide Path Sensitivity',
  },
  {
    id: 'NAV-006',
    subject: 'navigation',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Khi tàu bay bay qua ngay phía trên trạm phát khoảng cách DME ở độ cao 6.076 ft AGL (1 hải lý thẳng đứng), màn hình DME trong buồng lái sẽ hiển thị khoảng cách xấp xỉ bao nhiêu?',
    options: ['0.0 NM', '1.0 NM', '2.5 NM', '6.0 NM'],
    correctIndex: 1,
    explanation:
      'DME đo khoảng cách nghiêng (Slant Range) từ tàu bay đến trạm mặt đất chứ không phải khoảng cách ngang. Khi bay ngay đỉnh trạm ở độ cao 1 NM (~6.076 ft), khoảng cách nghiêng bằng đúng chiều cao 1.0 NM.',
    reference: 'Radio Navigation · DME Slant Range',
  },
  {
    id: 'NAV-007',
    subject: 'navigation',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Tàu bay dự kiến bay theo đường ray thật (True Track) 360° với TAS = 120 knots. Gió thổi từ hướng 270° (từ phía Tây sang) với tốc độ 20 knots. Phi công cần chỉnh mũi tàu bay (Heading) theo hướng nào để giữ đúng đường ray 360°?',
    options: [
      'Hướng về bên phải (khoảng 010°) để đón gió',
      'Hướng về bên trái (khoảng 350°) để bù trôi dạt về phía Tây (Into the wind)',
      'Giữ nguyên mũi 360° vì gió thổi vuông góc không làm lệch đường bay',
      'Giảm tốc độ xuống 100 knots',
    ],
    correctIndex: 1,
    explanation:
      'Gió thổi từ 270° (từ trái sang phải đường bay 360°), sẽ đẩy tàu bay trôi sang phải (hướng Đông). Do đó phi công phải hướng mũi tàu bay chếch sang trái ("Crab into the wind"), khoảng 350° (sin⁻¹(20/120) ≈ 9.6°), để giữ Track 360°.',
    reference: 'General Navigation · Wind Drift Correction',
  },
  {
    id: 'NAV-008',
    subject: 'navigation',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Trong khái niệm Dẫn đường theo tính năng (PBN - Performance Based Navigation), ký hiệu RNP 1 khác với RNAV 1 ở điểm cốt lõi nào?',
    options: [
      'RNP 1 chỉ dùng được cho máy bay trực thăng bay VFR',
      'RNP 1 yêu cầu tàu bay phải có chức năng tự giám sát và cảnh báo tính năng dẫn đường trên khoang (On-board Performance Monitoring and Alerting)',
      'RNAV 1 yêu cầu sai số nhỏ hơn gấp 10 lần so với RNP 1',
      'RNP 1 không sử dụng tín hiệu vệ tinh GNSS',
    ],
    correctIndex: 1,
    explanation:
      'Cả RNAV 1 và RNP 1 đều yêu cầu độ chính xác ±1 NM trong 95% thời gian bay. Điểm khác biệt bắt buộc của RNP (Required Navigation Performance) là tàu bay phải có khả năng tự theo dõi và cảnh báo phi công ngay khi sai số vượt ngưỡng.',
    reference: 'ICAO Doc 9613 · PBN Manual',
  },

  // ==================== 070: OPERATIONAL PROCEDURES & COMMS (8 questions) ====================
  {
    id: 'OPS-001',
    subject: 'operational-procedures',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Bức điện cấp cứu bằng thoại (Distress message) khi tàu bay đang gặp nguy hiểm nghiêm trọng, đe dọa tính mạng và cần trợ giúp ngay lập tức phải bắt đầu bằng từ nào (đọc 3 lần)?',
    options: ['PAN-PAN, PAN-PAN, PAN-PAN', 'MAYDAY, MAYDAY, MAYDAY', 'SECURITE, SECURITE, SECURITE', 'EMERGENCY, EMERGENCY, EMERGENCY'],
    correctIndex: 1,
    explanation:
      'Theo quy định liên lạc vô tuyến ICAO Annex 10: MAYDAY (đọc 3 lần) dùng cho tình huống khẩn nguy cấp bách (Distress); PAN-PAN (đọc 3 lần) dùng cho tình huống khẩn trương (Urgency) nhưng chưa đe dọa tức thì tính mạng tàu bay.',
    reference: 'ICAO Annex 10 Vol II · Distress & Urgency Comms',
  },
  {
    id: 'OPS-002',
    subject: 'operational-procedures',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Khi phi công nhìn thấy hệ thống đèn chỉ thị góc tiếp cận chính xác PAPI gồm 4 đèn sáng theo thứ tự từ trái sang phải là: 3 đèn ĐỎ và 1 đèn TRẮNG, vị trí của tàu bay so với đường trượt chuẩn 3° đang ở đâu?',
    options: [
      'Đang ở đúng trên đường trượt chuẩn',
      'Hơi cao hơn đường trượt chuẩn',
      'Thấp hơn đường trượt chuẩn (Slightly Low)',
      'Quá cao so với đường trượt chuẩn',
    ],
    correctIndex: 2,
    explanation:
      'Quy tắc đèn PAPI: 2 Trắng 2 Đỏ = Đúng đường trượt; 3 Trắng 1 Đỏ = Hơi cao; 4 Trắng = Quá cao; 3 Đỏ 1 Trắng = Hơi thấp; 4 Đỏ = Quá thấp ("White on White, check your height; Red on Red, you are dead").',
    reference: 'ICAO Annex 14 · PAPI Visual Approach Slope',
  },
  {
    id: 'OPS-003',
    subject: 'operational-procedures',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo quy định ICAO Doc 4444, nội dung nào dưới đây phi công BẮT BUỘC phải nhắc lại nguyên văn (Readback) cho kiểm soát viên không lưu?',
    options: [
      'Thông tin thời tiết QNH/nhiệt độ sân bay trong bản tin ATIS khi mới lên liên lạc',
      'Huấn lệnh đường băng đang sử dụng, huấn lệnh vào/cắt ngang/chờ trước đường băng, cất/hạ cánh, mực bay, hướng bay, tốc độ và mã SSR',
      'Lời chào và thông báo tình trạng nhiễu động nhẹ từ tàu bay đi trước',
      'Chỉ cần nhắc lại tên gọi của tàu bay (Callsign)',
    ],
    correctIndex: 1,
    explanation:
      'Để tránh hiểu nhầm gây va chạm hoặc xâm nhập đường băng (Runway Incursion), ICAO quy định bắt buộc phải readback đầy đủ các huấn lệnh liên quan đến đường băng (cất/hạ/chờ/vào đường băng), huấn lệnh tuyến đường, mực bay, hướng bay, tốc độ, QNH và mã Squawk.',
    reference: 'ICAO Doc 4444 · Mục 4.5.7.5 (Read-back requirements)',
  },
  {
    id: 'OPS-004',
    subject: 'operational-procedures',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Vùng trời RVSM (Reduced Vertical Separation Minimum) áp dụng phân cách cao tối thiểu 1.000 ft giữa các tàu bay trang bị thiết bị đạt chuẩn trong dải mực bay nào?',
    options: ['Từ FL 100 đến FL 290', 'Từ FL 290 đến FL 410 (bao gồm cả hai mực)', 'Từ FL 410 đến FL 600', 'Trên mọi mực bay từ mặt đất đến FL 450'],
    correctIndex: 1,
    explanation:
      'RVSM giảm phân cách cao từ 2.000 ft xuống còn 1.000 ft trong khoảng từ FL 290 đến FL 410 (inclusive), giúp tăng gấp đôi dung lượng vùng trời bay bằng cho các tàu bay có thiết bị đo độ cao chính xác cao và hệ thống giữ độ cao tự động.',
    reference: 'ICAO Doc 9574 · RVSM Manual',
  },
  {
    id: 'OPS-005',
    subject: 'operational-procedures',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Khi hạ cánh vào mùa đông tại một sân bay có nhiệt độ mặt đất rất lạnh (ví dụ -25°C, thấp hơn nhiều so với ISA), điều gì xảy ra với độ cao thực tế của tàu bay so với độ cao chỉ báo trên đồng hồ khí áp và phi công cần làm gì ở các điểm độ cao tối thiểu tiếp cận (MDA/DA/FAF)?',
    options: [
      'Độ cao thực cao hơn chỉ báo; không cần hiệu chỉnh gì thêm',
      'Độ cao thực thấp hơn chỉ báo; phi công phải cộng thêm giá trị hiệu chỉnh nhiệt độ lạnh (Cold Temperature Correction) vào độ cao tối thiểu công bố trên sơ đồ tiếp cận',
      'Độ cao thực bằng đúng chỉ báo nếu đã đặt đúng QNH sân bay',
      'Phi công phải trừ bớt 500 ft khỏi độ cao DA trên sơ đồ',
    ],
    correctIndex: 1,
    explanation:
      'Không khí lạnh co lại nên các bề mặt đẳng áp bị nén sát xuống mặt đất hơn. Vì vậy ở nhiệt độ rất thấp dưới ISA, độ cao thực thấp hơn số chỉ trên đồng hồ. Theo PANS-OPS, phải cộng thêm phần hiệu chỉnh nhiệt độ thấp vào các mực cao tối thiểu và FAF/DA.',
    reference: 'ICAO Doc 8168 (PANS-OPS) · Cold Temperature Corrections',
  },
  {
    id: 'OPS-006',
    subject: 'operational-procedures',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Trong liên lạc hàng không chuẩn ICAO, cụm từ "STANDBY" từ kiểm soát viên không lưu mang ý nghĩa gì cho phi công?',
    options: [
      'Huấn lệnh được phép thực hiện thao tác ngay lập tức',
      'Hãy chờ và tôi sẽ gọi lại bạn (không phải là chấp thuận hay từ chối huấn lệnh)',
      'Giữ nguyên vị trí chờ trước đường băng hiện tại',
      'Chuyển sang tần số khẩn nguy 121.5 MHz',
    ],
    correctIndex: 1,
    explanation:
      'Theo thuật ngữ chuẩn ICAO Annex 10, "STANDBY" có nghĩa là "Hãy chờ và tôi sẽ gọi lại". Nó tuyệt đối không đồng nghĩa với việc cấp huấn lệnh (Clearance) hay từ chối.',
    reference: 'ICAO Annex 10 · Standard Phraseology',
  },
  {
    id: 'OPS-007',
    subject: 'operational-procedures',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Hệ thống tiếp cận hạ cánh bằng thiết bị chính xác CAT IIIB cho phép khai thác với tầm nhìn đường băng (RVR) và chiều cao quyết định (DH) tiêu chuẩn tối thiểu nào?',
    options: [
      'DH không nhỏ hơn 200 ft và RVR không dưới 550 m',
      'DH từ 100 ft đến dưới 200 ft và RVR từ 300 m',
      'DH dưới 50 ft (hoặc không có DH) và RVR dưới 175 m nhưng không thấp hơn 75 m (hoặc 50 m tùy quy định khai thác)',
      'Chỉ áp dụng cho hạ cánh bằng mắt không cần hệ thống hạ cánh tự động Autoland',
    ],
    correctIndex: 2,
    explanation:
      'Phân hạng ILS chuẩn ICAO: CAT I (DH >= 200 ft, RVR >= 550 m), CAT II (100 <= DH < 200 ft, RVR >= 300 m), CAT IIIA (DH < 100 ft hoặc no DH, RVR >= 175 m), CAT IIIB (DH < 50 ft hoặc no DH, 50/75 m <= RVR < 175 m).',
    reference: 'ICAO Annex 6 · All-Weather Operations (ILS Categories)',
  },
  {
    id: 'OPS-008',
    subject: 'operational-procedures',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Khi trên đường băng có tuyết ướt, nước đọng sâu hoặc lớp bùn tuyết (Slush) làm tăng nguy cơ trượt nước (Hydroplaning), cách hiệu quả nhất để giảm nguy cơ này sau khi chạm bánh là gì?',
    options: [
      'Đặt lốp ở áp suất thấp hơn mức chuẩn trước khi bay',
      'Chạm bánh chắc chắn trong vùng chạm bánh (Touchdown zone), sử dụng ngay lực đẩy ngược (Reverse thrust), tấm cản lực nâng (Spoilers) và phanh phù hợp',
      'Kéo giữ mũi tàu bay ngóc lên cao càng lâu càng tốt ở tốc độ cao',
      'Bay tiếp cận nhanh hơn tốc độ Vref thêm 25 knots rồi mới giảm ga',
    ],
    correctIndex: 1,
    explanation:
      'Dynamic hydroplaning xảy ra khi lớp nước không kịp thoát dưới lốp bánh xe đang quay ở tốc độ cao (V_p ≈ 9 * sqrt(áp suất lốp PSI)). Chạm bánh chắc chắn để phá màng nước, bung Spoilers ngay để truyền trọng lượng lên bánh đáp và dùng Reverse Thrust giúp giảm tốc an toàn.',
    reference: 'Flight Operations · Contaminated Runway & Hydroplaning',
  },

  // ==================== 080: PRINCIPLES OF FLIGHT (8 questions) ====================
  {
    id: 'POF-001',
    subject: 'principles-of-flight',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Yếu tố duy nhất quyết định trực tiếp việc cánh tàu bay đi vào trạng thái thất tốc (Aerodynamic Stall) là gì?',
    options: [
      'Tốc độ bay xuống dưới 100 knots bất kể tư thế tàu bay',
      'Góc tấn (Angle of Attack - AoA) vượt quá góc tấn tới hạn (Critical Angle of Attack)',
      'Động cơ bị tắt giữa không trung',
      'Độ cao bay vượt quá 10.000 ft',
    ],
    correctIndex: 1,
    explanation:
      'Tàu bay có thể thất tốc ở bất kỳ tốc độ và tư thế nào nếu Góc tấn (góc giữa dây cung cánh và hướng dòng khí tới tương đối) vượt quá góc tấn tới hạn (~15°–18° tùy biên dạng cánh), khiến dòng khí tách lớp khỏi mặt trên cánh.',
    reference: 'Principles of Flight · Critical Angle of Attack & Stall',
  },
  {
    id: 'POF-002',
    subject: 'principles-of-flight',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Khi một tàu bay thực hiện vòng lượn cân bằng (Level Coordinated Turn) ở góc nghiêng cánh (Bank Angle) 60°, hệ số tải (Load Factor - n) và tốc độ thất tốc mới sẽ thay đổi như thế nào?',
    options: [
      'Hệ số tải n = 1.41 g; tốc độ thất tốc tăng thêm 19%',
      'Hệ số tải n = 2.0 g; tốc độ thất tốc tăng thêm khoảng 41% (nhân với căn bậc 2 của 2)',
      'Hệ số tải n = 1.0 g; tốc độ thất tốc không đổi',
      'Hệ số tải n = 2.0 g; tốc độ thất tốc tăng gấp đôi (200%)',
    ],
    correctIndex: 1,
    explanation:
      'Trong vòng lượn giữ độ cao: Load factor n = 1 / cos(bank angle). Tại góc nghiêng 60°, cos(60°) = 0.5 nên n = 1 / 0.5 = 2.0 g. Tốc độ thất tốc mới Vs_turn = Vs_1g * sqrt(n) = Vs * sqrt(2) ≈ 1.414 * Vs (tăng ~41%).',
    reference: 'Principles of Flight · Load Factor in Turns',
  },
  {
    id: 'POF-003',
    subject: 'principles-of-flight',
    license: 'CPL',
    difficulty: 'Cơ bản',
    question:
      'Khi tàu bay bay vào vùng hiệu ứng mặt đất (Ground Effect, ở độ cao trong khoảng nửa sải cánh đến một sải cánh tính từ mặt đất), sự thay đổi khí động học nào xảy ra?',
    options: [
      'Dòng khí thổi xuống (Downwash) giảm đi, xoáy đầu cánh yếu bớt, làm giảm lực cản cảm ứng (Induced Drag) và tăng lực nâng ở cùng góc tấn',
      'Lực cản cảm ứng tăng mạnh khiến tàu bay đột ngột chúi mũi xuống đường băng',
      'Tốc độ thất tốc tăng cao đột biến ngay sát mặt đất',
      'Hiệu ứng mặt đất chỉ xuất hiện khi bay ngược gió trên 30 knots',
    ],
    correctIndex: 0,
    explanation:
      'Mặt đất ngăn cản sự hình thành đầy đủ của xoáy đầu cánh và làm giảm góc dòng khí thổi xuống (Downwash), giúp giảm lực cản cảm ứng (Induced Drag). Vì vậy nếu bay vào Ground Effect với tốc độ hơi dư, tàu bay có thể "trôi" dài trên đường băng (Float).',
    reference: 'Principles of Flight · Ground Effect',
  },
  {
    id: 'POF-004',
    subject: 'principles-of-flight',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Nhiễu động xoáy đầu cánh (Wake Turbulence) của một tàu bay hạng nặng (Heavy) đạt cường độ mạnh nhất trong cấu hình và giai đoạn bay nào?',
    options: [
      'Hạng nhẹ, cấu hình thả hết cánh tà và tốc độ cao',
      'Khối lượng nặng, cấu hình sạch (Clean — thu cánh tà/càng đáp) và bay ở tốc độ chậm',
      'Đang chạy đà trên đường băng trước khi nhấc mũi',
      'Bay bằng ở tốc độ Mach tối đa trên mực bay FL 410',
    ],
    correctIndex: 1,
    explanation:
      'Cường độ xoáy đầu cánh tỷ lệ thuận với trọng lượng tàu bay và tỷ lệ nghịch với tốc độ cũng như sải cánh. Do đó, tàu bay "Heavy, Clean, Slow" (nặng, không thả cánh tà chia đều lực nâng, tốc độ chậm ở góc tấn lớn) tạo ra xoáy đầu cánh nguy hiểm nhất.',
    reference: 'Principles of Flight · Wake Turbulence Characteristics',
  },
  {
    id: 'POF-005',
    subject: 'principles-of-flight',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Số Mach tới hạn (Critical Mach Number - M_crit) của một tàu bay được định nghĩa như thế nào?',
    options: [
      'Tốc độ Mach tối đa cho phép trong khai thác thương mại (Mmo)',
      'Số Mach của dòng khí tự do (Free-stream Mach) mà tại đó vận tốc dòng khí cục bộ ở một điểm trên bề mặt cánh lần đầu tiên đạt đúng Mach 1.0',
      'Số Mach tại thời điểm toàn bộ thân tàu bay vượt qua tốc độ âm thanh',
      'Tỷ số giữa tốc độ thực TAS và tốc độ gió ngược',
    ],
    correctIndex: 1,
    explanation:
      'Do dòng khí tăng tốc khi đi qua mặt cong trên của cánh, ngay cả khi tàu bay đang bay dưới tốc độ âm thanh (ví dụ M 0.78), dòng khí trên lưng cánh có thể chạm tới tốc độ âm thanh (M = 1.0). Giá trị Mach của tàu bay tại thời điểm đó gọi là M_crit.',
    reference: 'High-Speed Aerodynamics · Critical Mach Number',
  },
  {
    id: 'POF-006',
    subject: 'principles-of-flight',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Hiện tượng "Mach Tuck" (tự động chúi mũi khi tốc độ vượt qua M_crit tiến vào vùng cận âm) xảy ra chủ yếu do nguyên nhân nào?',
    options: [
      'Tâm áp suất (Center of Pressure) trên cánh dịch chuyển về phía sau khi sóng xung kích hình thành và đẩy dòng khí tách lớp phía sau cánh',
      'Động cơ phản lực mất lực đẩy hoàn toàn ở độ cao lớn',
      'Cánh tà tự động bung ra ở tốc độ cao',
      'Gió tầng bình lưu luôn thổi từ trên xuống dưới',
    ],
    correctIndex: 0,
    explanation:
      'Khi sóng xung kích (Shockwave) xuất hiện và lùi dần về phía mép sau cánh, tâm áp suất (CP) dịch chuyển về sau trọng tâm CG, tạo mô-men chúi mũi xuống (Nose-down pitching moment) gọi là Mach Tuck. Hệ thống Mach Trim tự động bù lại mô-men này.',
    reference: 'High-Speed Aerodynamics · Transonic Mach Tuck',
  },
  {
    id: 'POF-007',
    subject: 'principles-of-flight',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Nếu phi công kéo thả cánh tà (Flaps) ở một tốc độ bay ổn định, tác động chính lên đặc tính khí động học của cánh là gì?',
    options: [
      'Giảm cả lực nâng lẫn lực cản để tàu bay tăng tốc nhanh hơn',
      'Tăng hệ số lực nâng cực đại (CL_max), giảm tốc độ thất tốc, đồng thời tăng lực cản giúp hạ cánh ở góc tiếp cận dốc hơn mà không tăng tốc độ',
      'Tăng góc tấn tới hạn lên gấp đôi',
      'Chỉ tạo lực đẩy ngang giúp lái hướng khi có gió cạnh',
    ],
    correctIndex: 1,
    explanation:
      'Thả cánh tà làm tăng độ cong (Camber) và diện tích hiệu dụng của cánh, tăng CL_max và giảm tốc độ thất tốc (Vs). Ở góc thả lớn (Landing flaps), lực cản tăng mạnh giúp tàu bay giảm tốc và giữ góc xuống ổn định.',
    reference: 'Principles of Flight · High-Lift Devices (Flaps)',
  },
  {
    id: 'POF-008',
    subject: 'principles-of-flight',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Hiện tượng bất đối xứng lực đẩy ở cánh quạt (P-Factor) khiến tàu bay một động cơ quay thuận chiều kim đồng hồ (nhìn từ buồng lái) có xu hướng kéo mũi về phía nào khi bay ở góc tấn cao (như lúc cất cánh leo cao)?',
    options: [
      'Kéo mũi sang phải (Right Yaw)',
      'Kéo mũi sang trái (Left Yaw) do lá cánh quạt đi xuống ở bên phải có góc tấn hiệu dụng và lực đẩy lớn hơn',
      'Làm tàu bay tự động chúc mũi xuống',
      'Không gây mô-men lệch hướng nào nếu không có gió cạnh',
    ],
    correctIndex: 1,
    explanation:
      'Ở góc tấn dương lớn (cất cánh/lấy độ cao), lá cánh quạt đi xuống ở phía bên phải trục động cơ gặp dòng khí tới với góc tấn lớn hơn lá đi lên bên trái, tạo lực đẩy bên phải mạnh hơn và kéo mũi tàu bay lệch sang trái (cần đạp bàn đạp lái hướng phải để giữ thẳng).',
    reference: 'Principles of Flight · Propeller Asymmetric Blade Effect (P-Factor)',
  },
  // --- 16 Câu hỏi bổ sung từ Giáo trình ICAO eLibrary (Annexes, PANS-OPS, PANS-ATM, PANS-TRG, EBT, UPRT, SMS) ---
  {
    id: 'AL-009',
    subject: 'air-law',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo quy định ICAO Annex 2 và Doc 4444 (PANS-ATM), khi hệ thống cảnh báo tránh va chạm trên không (ACAS/TCAS) phát ra chỉ dẫn giải quyết xung đột (TCAS RA) mâu thuẫn với huấn lệnh của Kiểm soát viên không lưu (ATC), phi công phải hành động như thế nào?',
    options: [
      'Luôn tuân thủ huấn lệnh của ATC trước và bỏ qua TCAS RA',
      'Tuân thủ ngay lập tức chỉ dẫn của TCAS RA (trừ trường hợp gây mất an toàn nghiêm trọng cho tàu bay) và thông báo "TCAS RA" cho ATC',
      'Xin phép ATC xác nhận bằng văn bản trước khi thay đổi độ cao',
      'Tắt bộ phát đáp Transponder để ngắt cảnh báo',
    ],
    correctIndex: 1,
    explanation:
      'Theo ICAO Annex 2 và Doc 4444 (Chương 15), phi công phải phản ứng ngay theo TCAS RA trong vòng 5 giây kể cả khi trái ngược huấn lệnh ATC, không thực hiện cơ động ngược chiều RA, và thông báo "TCAS RA" cho ATC.',
    reference: 'ICAO Annex 2 & Doc 4444 (PANS-ATM) · ACAS/TCAS RA Procedures',
  },
  {
    id: 'AL-010',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Annex 1 (Personnel Licensing), thời hạn hiệu lực tối đa của Giấy chứng nhận sức khỏe Loại 1 (Class 1 Medical Assessment) đối với phi công khai thác vận tải hàng không thương mại (CPL/ATPL) từ đủ 60 tuổi trở lên là bao lâu?',
    options: [
      '24 tháng',
      '12 tháng',
      '6 tháng',
      '3 tháng',
    ],
    correctIndex: 2,
    explanation:
      'ICAO Annex 1 quy định Class 1 Medical Assessment có hiệu lực 12 tháng đối với phi công dưới 60 tuổi (hoặc 6 tháng từ 40 tuổi trở lên nếu khai thác vận tải hành khách đơn phi công) và rút xuống tối đa 6 tháng đối với phi công từ đủ 60 tuổi trở lên.',
    reference: 'ICAO Annex 1 · Chapter 1 & Chapter 6 (Medical Provisions)',
  },
  {
    id: 'AGK-009',
    subject: 'aircraft-general',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo giáo trình ICAO Annex 8 và tài liệu hệ thống tàu bay, khi cả lỗ tĩnh (Static Port) và lỗ tổng áp (Pitot Tube) bị đóng băng tắc hoàn toàn ở độ cao đang bay, đồng hồ tốc độ (ASI) sẽ phản ứng thế nào nếu tàu bay tiếp tục lấy độ cao?',
    options: [
      'Chỉ số tốc độ tăng vọt dù tốc độ thực không đổi',
      'Kim đồng hồ tốc độ đóng băng giữ nguyên tại giá trị lúc bị tắc do cả hai buồng áp suất động và tĩnh đều bị cô lập',
      'Kim đồng hồ tốc độ rơi về 0 ngay lập tức',
      'Kim đồng hồ tốc độ dao động liên tục giữa 0 và Vne',
    ],
    correctIndex: 1,
    explanation:
      'Đồng hồ tốc độ đo hiệu áp (Tổng áp Pt - Áp suất tĩnh Ps). Nếu cả hai đường dẫn cùng bị bịt kín đồng thời, áp suất hai bên màng hộp bị giữ cố định nên kim ASI đứng yên không thay đổi theo độ cao hay tốc độ thực.',
    reference: 'ICAO Doc 10002 / Annex 8 · Pitot-Static System Failures',
  },
  {
    id: 'AGK-010',
    subject: 'aircraft-general',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo tiêu chuẩn thiết kế đủ điều kiện bay ICAO Annex 8 đối với tàu bay vận tải lớn, nếu bị mất toàn bộ máy phát điện chính (Main AC Generators) trên không, nguồn điện dự phòng tối thiểu (RAT / Battery / Standby Bus) phải đảm bảo cung cấp cho các thiết bị bay cốt lõi trong ít nhất bao lâu?',
    options: [
      '5 phút',
      '15 phút',
      '30 phút (hoặc thời gian tối thiểu theo chứng chỉ loại để tiếp cận và hạ cánh an toàn)',
      '120 phút trong mọi trường hợp',
    ],
    correctIndex: 2,
    explanation:
      'ICAO Annex 8 yêu cầu hệ thống điện dự phòng (Emergency Electrical Power) phải duy trì đủ năng lượng tối thiểu 30 phút (hoặc lâu hơn đối với tàu bay khai thác ETOPS) cho các thiết bị bay, thông tin liên lạc và dẫn đường thiết yếu để hạ cánh an toàn.',
    reference: 'ICAO Annex 8 · Part IIIB Electrical & Emergency Power Systems',
  },
  {
    id: 'PP-009',
    subject: 'performance-planning',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo ICAO Doc 8168 (PANS-OPS Vol I), khi thực hiện cất cánh theo phương thức khởi hành bằng thiết bị (SID) mà không có công bố độ dốc leo riêng, độ dốc leo tối thiểu thiết kế (Procedure Design Gradient - PDG) được mặc định là bao nhiêu?',
    options: [
      '2.0%',
      '2.4%',
      '3.3%',
      '5.0%',
    ],
    correctIndex: 2,
    explanation:
      'Trong ICAO Doc 8168 (PANS-OPS), độ dốc leo thiết kế tiêu chuẩn (PDG) của phương thức khởi hành bằng thiết bị là 3.3% (gồm 2.5% biên độ tăng độ cao tối thiểu trên mặt phẳng chướng ngại vật OIS 2.5% + 0.8% biên độ an toàn bổ sung MOC).',
    reference: 'ICAO Doc 8168 (PANS-OPS Vol I) · Departure Procedures (PDG 3.3%)',
  },
  {
    id: 'PP-010',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Annex 6 (Part I), đối với tàu bay động cơ tua-bin (Turbine-engined aeroplanes), lượng nhiên liệu dự phòng cuối cùng (Final Reserve Fuel) tối thiểu phải đủ để bay chờ trong bao lâu ở độ cao 1.500 ft (450 m) trên sân bay dự bị (hoặc sân bay đến nếu không cần dự bị) trong điều kiện tiêu chuẩn?',
    options: [
      '15 phút ở tốc độ hành trình',
      '30 phút ở tốc độ bay chờ (Holding Speed)',
      '45 phút ở công suất tối đa',
      '60 phút ở độ cao mực bay hành trình',
    ],
    correctIndex: 1,
    explanation:
      'ICAO Annex 6 Part I (Chương 4) quy định rõ Final Reserve Fuel tối thiểu là 30 phút bay chờ ở độ cao 1.500 ft trên độ cao sân bay cho tàu bay tua-bin, và 45 phút cho tàu bay động cơ pít-tông.',
    reference: 'ICAO Annex 6 Part I · Chapter 4 Fuel Planning & Management',
  },
  {
    id: 'HPL-009',
    subject: 'human-performance',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Trong khung chương trình Đào tạo Dựa trên Bằng chứng (EBT - ICAO Doc 9995) và Quản lý An toàn (Annex 19), mô hình TEM (Threat and Error Management) giúp tổ lái kiểm soát rủi ro buồng lái dựa trên ba thành tố cốt lõi nào?',
    options: [
      'Threats (Mối đe dọa), Errors (Sai sót của con người), và Undesired Aircraft States (Trạng thái tàu bay ngoài ý muốn)',
      'Weather (Thời tiết), Fuel (Nhiên liệu), và Airframe (Khung thân)',
      'Pitch (Chúc ngóc), Roll (Nghiêng cánh), và Yaw (Hướng mũi)',
      'PPL, CPL, và ATPL',
    ],
    correctIndex: 0,
    explanation:
      'Mô hình TEM theo ICAO Doc 9995 & Doc 9683 tập trung vào việc tổ lái nhận diện sớm Threats (yếu tố bên ngoài như thời tiết xấu, thay đổi đường băng), ngăn chặn/sửa Errors (sai sót thao tác/quy trình) để không dẫn đến Undesired Aircraft States (ví dụ tiếp cận không ổn định, bay lệch đường).',
    reference: 'ICAO Doc 9995 (Manual of EBT) & Annex 19 · TEM Framework',
  },
  {
    id: 'HPL-010',
    subject: 'human-performance',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Doc 9868 (PANS-TRG) và Doc 9995 (EBT), bộ 8 Năng lực Cốt lõi của Phi công (Pilot Core Competencies - CBTA) bao gồm nhóm năng lực nào dưới đây?',
    options: [
      'Chỉ bao gồm kỹ năng lái tay (Manual Flight) và thuộc lòng Checklist',
      'Ứng dụng quy trình, Giao tiếp, Điều khiển đường bay tự động & bằng tay, Lãnh đạo/Làm việc nhóm, Giải quyết vấn đề & Ra quyết định, Nhận thức tình huống, và Quản lý khối lượng công việc',
      'Chỉ tập trung vào tính toán tải trọng và giải mã METAR',
      'Khả năng sửa chữa động cơ phản lực tại sân đỗ',
    ],
    correctIndex: 1,
    explanation:
      'Khung năng lực ICAO CBTA/EBT (Doc 9868 & Doc 9995) chuẩn hóa 8 năng lực cốt lõi: PRO, COM, FPA, FPM, LTW, PSD, SAW, WLM (cộng với KNO - Knowledge) nhằm đánh giá toàn diện năng lực xử lý tình huống buồng lái.',
    reference: 'ICAO Doc 9868 (PANS-TRG) & Doc 9995 · ICAO Pilot Competencies',
  },
  {
    id: 'MET-009',
    subject: 'meteorology',
    license: 'CPL',
    difficulty: 'Nâng cao',
    question:
      'Theo ICAO Annex 3 (Meteorological Service for International Air Navigation), bản tin SIGMET về tro bụi núi lửa (VA SIGMET) hoặc xoáy thuận nhiệt đới (TC SIGMET) được phép có thời hạn hiệu lực tối đa bao lâu?',
    options: [
      '1 giờ kể từ thời điểm phát hành',
      '2 giờ kể từ thời điểm phát hành',
      '4 giờ đối với mọi hiện tượng',
      '6 giờ đối với VA SIGMET và TC SIGMET (so với 4 giờ đối với SIGMET thông thường)',
    ],
    correctIndex: 3,
    explanation:
      'Theo ICAO Annex 3 (Chương 7 & Phụ lục 6), bản tin SIGMET thông thường (WS) có hiệu lực tối đa 4 giờ, trong khi WV (Tro bụi núi lửa) và WC (Xoáy thuận nhiệt đới) có thể hiệu lực tới 6 giờ.',
    reference: 'ICAO Annex 3 · Chapter 7 SIGMET Information Validity',
  },
  {
    id: 'MET-010',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Trong bản tin METAR chuẩn ICAO Annex 3, cụm ký hiệu "+TSRA BKN012CB" mô tả điều kiện thời tiết hiện tại nào tại sân bay?',
    options: [
      'Mưa phùn nhẹ kèm sương mù ở độ cao 1.200 m',
      'Dông kèm mưa lớn (Heavy Thunderstorm with Rain) và mây Cumulonimbus che phủ 5–7/8 bầu trời ở chân mây 1.200 ft AGL',
      'Tuyết rơi nhẹ và mây tầng cao không có dông',
      'Mưa rào vừa phải và tầm nhìn trên 10 km',
    ],
    correctIndex: 1,
    explanation:
      'Trong mã ICAO METAR: "+" là cường độ mạnh (Heavy), "TSRA" là Thunderstorm with Rain, "BKN012CB" là mây Broken (5–7 okta) chân mây 1.200 ft AGL thuộc loại mây dông Cumulonimbus (CB).',
    reference: 'ICAO Annex 3 · Appendix 3 METAR/SPECI Code Forms',
  },
  {
    id: 'NAV-009',
    subject: 'navigation',
    license: 'CPL',
    difficulty: 'Nâng cao',
    question:
      'Theo ICAO Doc 8168 (PANS-OPS Vol I), khi tiếp cận đài vòng chờ (Holding Fix) có hướng bay vào (Inbound Track) là 090° (vòng chờ rẽ phải chuẩn), nếu tàu bay bay tới đài trên hướng bay (Aircraft Heading) 240°, phi công phải thực hiện phương thức nhập vòng chờ nào?',
    options: [
      'Nhập trực tiếp (Direct Entry - Sector 3)',
      'Nhập giọt nước (Teardrop / Offset Entry - Sector 2)',
      'Nhập song song (Parallel Entry - Sector 1)',
      'Bay thẳng qua đài và giảm độ cao ngay lập tức',
    ],
    correctIndex: 1,
    explanation:
      'Với Inbound Track 090° (hướng bay ra Outbound = 270°) và vòng chờ rẽ phải chuẩn theo ICAO Doc 8168: khu vực nhập Teardrop (Sector 2, góc 70°) trải từ 200° đến 270°; khu vực Parallel (Sector 1, 110°) từ 270° đến 020°; khu vực Direct (Sector 3, 180°) từ 020° qua 090° đến 200°. Hướng bay tới 240° nằm gọn trong khoảng 200°–270° nên phải thực hiện nhập giọt nước (Teardrop Entry).',
    reference: 'ICAO Doc 8168 (PANS-OPS Vol I) · Holding Entry Sectors',
  },
  {
    id: 'NAV-010',
    subject: 'navigation',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo bảng tốc độ bay chờ tối đa tiêu chuẩn của ICAO Doc 8168 (PANS-OPS Vol I) trong điều kiện bình thường cho tàu bay phản lực thương mại (Category C/D) ở độ cao từ 14.000 ft (4.250 m) trở xuống, tốc độ IAS tối đa cho phép trong vòng chờ là bao nhiêu?',
    options: [
      '170 kt IAS',
      '230 kt IAS',
      '265 kt IAS',
      '280 kt IAS',
    ],
    correctIndex: 1,
    explanation:
      'ICAO Doc 8168 quy định tốc độ tối đa trong vòng chờ (Holding Speed) ở điều kiện thường: tối đa 230 kt IAS tới và bao gồm 14.000 ft (4.250 m); 240 kt IAS trên 14.000 ft đến 20.000 ft; 265 kt IAS trên 20.000 ft đến 34.000 ft.',
    reference: 'ICAO Doc 8168 (PANS-OPS Vol I) · Table I-4-3-1 Holding Speeds',
  },
  {
    id: 'OPS-009',
    subject: 'operational-procedures',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo ICAO Doc 4444 (PANS-ATM), khoảng cách phân cách nhiễu động xoáy (Wake Turbulence Separation) tối thiểu theo thời gian khi một tàu bay hạng LIGHT (Nhẹ) cất cánh ngay sau một tàu bay hạng HEAVY (Nặng) từ cùng đường băng (hoặc đường băng song song cách dưới 760 m) là bao lâu?',
    options: [
      '1 phút',
      '2 phút (hoặc 3 phút nếu khởi hành từ điểm giữa đường băng - intersection)',
      '5 phút cố định',
      '30 giây',
    ],
    correctIndex: 1,
    explanation:
      'ICAO Doc 4444 quy định tối thiểu 2 phút phân cách cất cánh đối với tàu bay LIGHT hoặc MEDIUM cất cánh sau HEAVY từ cùng ngưỡng đường băng, và tăng lên 3 phút nếu tàu bay sau cất cánh từ giao lộ đường lăn giữa đường băng (Intersection Departure).',
    reference: 'ICAO Doc 4444 (PANS-ATM) · Chapter 5 Wake Turbulence Separation',
  },
  {
    id: 'OPS-010',
    subject: 'operational-procedures',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Annex 6 (Part I), Danh mục Thiết bị Tối thiểu (MEL - Minimum Equipment List) của hãng hàng không phải đáp ứng nguyên tắc pháp lý nào so với Danh mục Thiết bị Tối thiểu Gốc (MMEL) của nhà sản xuất?',
    options: [
      'Có thể nới lỏng hơn MMEL để tăng tỷ lệ đúng giờ của chuyến bay',
      'Không được phép nới lỏng (ít nghiêm ngặt hơn) so với MMEL và phải được Nhà chức trách hàng không phê chuẩn',
      'Chỉ áp dụng cho tàu bay dưới 5.700 kg',
      'Cho phép cơ trưởng tự xóa hỏng hóc mà không cần ghi Nhật ký kỹ thuật (Technical Log)',
    ],
    correctIndex: 1,
    explanation:
      'ICAO Annex 6 Part I quy định MEL do người khai thác xây dựng phải dựa trên MMEL của quốc gia thiết kế, KHÔNG được kém khắt khe hơn MMEL (no less restrictive than MMEL) và phải được cơ quan quản lý phê chuẩn.',
    reference: 'ICAO Annex 6 Part I · Attachment E Minimum Equipment List (MEL)',
  },
  {
    id: 'POF-009',
    subject: 'principles-of-flight',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo Tài liệu Đào tạo Phòng tránh & Phục hồi Trạng thái Bất thường ICAO Doc 10011 (UPRT) và Doc 9868 (PANS-TRG), bước ĐẦU TIÊN bắt buộc khi tàu bay rơi vào trạng thái thất tốc (Aerodynamic Stall) là gì?',
    options: [
      'Đẩy hết ga TOGA trước rồi giữ nguyên góc chúc mũi',
      'Giảm góc tấn (Pitch Nose Down / Unload) để phá vỡ trạng thái thất tốc và khôi phục dòng khí bám cánh, ngay cả khi đang ở độ cao thấp',
      'Lăn cánh nghiêng 45° để thoát xuống nhanh',
      'Kéo phanh giảm tốc Speedbrakes toàn phần',
    ],
    correctIndex: 1,
    explanation:
      'Theo ICAO Doc 10011 (Manual on Aeroplane Upset Prevention and Recovery Training), nguyên nhân gốc rễ của thất tốc là vượt quá góc tấn tới hạn (Critical AoA). Vì vậy hành động ưu tiên số 1 luôn là giảm góc tấn (Nose-down pitch / Push) để giảm AoA dưới ngưỡng tới hạn, sau đó mới đẩy lực đẩy, cân bằng cánh và kéo lại nhẹ nhàng.',
    reference: 'ICAO Doc 10011 (UPRT) & Doc 9868 (PANS-TRG) · Stall Recovery Template',
  },
  {
    id: 'POF-010',
    subject: 'principles-of-flight',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Trong cơ động phục hồi trạng thái chúi mũi quá thấp kèm góc nghiêng cánh lớn (Nose-Low High-Bank Upset Recovery) theo ICAO Doc 10011 (UPRT), tại sao phi công phải lăn cánh về gần 0° TRƯỚC KHI kéo cần lái ngóc mũi lên?',
    options: [
      'Để đèn hạ cánh sáng rõ hơn',
      'Vì kéo cần lái khi đang nghiêng cánh lớn sẽ làm tăng bán kính ngoặt ngang, tăng tốc độ mất độ cao và dễ vượt quá giới hạn hệ số tải G (Load Factor) gây quá tải cấu trúc',
      'Vì cánh liệng không hoạt động khi mũi chúi xuống',
      'Để tiết kiệm nhiên liệu động cơ phản lực',
    ],
    correctIndex: 1,
    explanation:
      'Khi tàu bay vừa chúi mũi vừa nghiêng cánh lớn (Spiral Dive), kéo cần lái ngay sẽ hướng vector lực nâng sang ngang thay vì hướng lên trên, vừa làm vòng xoắn thắt chặt hơn (tăng tốc độ rơi), vừa dễ vượt giới hạn G. Vì vậy phải giảm ga (nếu cần), lăn cánh về thẳng (Wings Level) trước rồi mới kéo mũi lên êm ái.',
    reference: 'ICAO Doc 10011 (UPRT) · Nose-Low Recovery Technique',
  },
  {
    id: 'AL-011',
    subject: 'air-law',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Annex 1 (Mục 2.8 Flight Instructor Rating), để được cấp năng định Giáo viên hướng dẫn bay (FI/CFI), ứng viên phải đáp ứng yêu cầu tối thiểu nào về kiến thức lý thuyết và kỹ năng giảng dạy?',
    options: [
      'Chỉ cần có bằng PPL và 50 giờ bay tích lũy',
      'Phải đạt trình độ kiến thức lý thuyết tối thiểu tương đương bằng CPL (hoặc bằng đang giảng dạy), hoàn thành khóa đào tạo phương pháp sư phạm và vượt qua bài sát hạch giảng dạy cả trên mặt đất lẫn trên buồng lái',
      'Chỉ cần vượt qua bài thi vấn đáp về Luật hàng không của sân bay địa phương',
      'Phải có tối thiểu 3.000 giờ bay cơ trưởng trên tàu bay phản lực thương mại',
    ],
    correctIndex: 1,
    explanation:
      'ICAO Annex 1 (2.8.1) quy định ứng viên cấp năng định Giáo viên hướng dẫn bay phải đạt kiến thức tương đương tối thiểu CPL (cho FI máy bay), được huấn luyện kỹ thuật giảng dạy (Instructional Techniques), đánh giá năng lực học viên, và sát hạch thực hành khả năng hướng dẫn cả dưới mặt đất (Pre/Post-flight briefing) lẫn trên không.',
    reference: 'ICAO Annex 1 · Section 2.8 Flight Instructor Rating',
  },
  {
    id: 'AL-012',
    subject: 'air-law',
    license: 'CFI',
    difficulty: 'Nâng cao',
    question:
      'Khi Giáo viên hướng dẫn bay (CFI) ký phê chuẩn cho học viên bay đơn (First Solo hoặc Solo Cross-Country), trách nhiệm pháp lý bắt buộc nào thuộc về giáo viên trước khi học viên cất cánh?',
    options: [
      'Giáo viên không chịu trách nhiệm nếu học viên đã tự ký nhật ký bay',
      'Phải kiểm tra học viên đã hoàn tất đầy đủ các bài tập khẩn nguy bắt buộc, có giấy chứng nhận sức khỏe hợp lệ, kiểm tra bản kế hoạch bay/khí tượng hiện hành và ghi rõ giới hạn cho phép vào nhật ký bay học viên',
      'Chỉ cần nhắn tin qua điện thoại cho Đài không lưu là đủ thay cho chữ ký logbook',
      'Học viên bay đơn được phép chở tối đa 1 hành khách nếu giáo viên đồng ý miệng',
    ],
    correctIndex: 1,
    explanation:
      'Theo quy định cấp phép ICAO Annex 1 và quy chế huấn luyện bay (ATO/FTO): học viên chỉ được bay đơn dưới sự giám sát và ủy quyền bằng văn bản (Endorsement) của giáo viên hướng dẫn bay sau khi giáo viên xác nhận năng lực điều khiển, xử lý khẩn nguy, hồ sơ y khoa và điều kiện khí tượng an toàn; học viên bay đơn tuyệt đối không được chở người khác.',
    reference: 'ICAO Annex 1 · Student Pilot Supervision & Solo Authorization',
  },
  {
    id: 'HPL-011',
    subject: 'human-performance',
    license: 'CFI',
    difficulty: 'Cơ bản',
    question:
      'Trong Lý thuyết Sư phạm Hàng không (Fundamentals of Instructing), "Quy luật Ấn tượng đầu tiên" (Law of Primacy) của Thorndike nhấn mạnh điều gì đối với công tác giảng dạy của CFI?',
    options: [
      'Học viên luôn nhớ kỹ nhất bài học cuối cùng trước khi thi',
      'Những kiến thức hoặc thao tác được dạy đầu tiên tạo dấu ấn sâu sắc và bền vững nhất, nên CFI phải thị phạm đúng chuẩn ngay từ lần đầu để tránh học viên hình thành thói quen sai khó sửa',
      'Chỉ cần lặp lại nhiều lần một lỗi sai thì học viên sẽ tự nhận ra',
      'Học viên chỉ tiếp thu tốt khi bị áp lực thời gian cao',
    ],
    correctIndex: 1,
    explanation:
      'Theo Law of Primacy (Quy luật Ấn tượng đầu tiên): điều được học đầu tiên tạo ấn tượng rất mạnh trong trí nhớ vận động và nhận thức. Nếu CFI dạy sai kỹ thuật hoặc bỏ qua checklist ở buổi đầu, việc "tái huấn luyện" để xóa thói quen xấu sẽ tốn thời gian gấp nhiều lần.',
    reference: 'Aviation Instructor’s Handbook · Thorndike Laws of Learning (Primacy)',
  },
  {
    id: 'HPL-012',
    subject: 'human-performance',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi tiến hành nhận xét sau chuyến bay (Post-flight Critique / Debriefing) theo chuẩn sư phạm CFI, nếu học viên mắc sai sót liên tiếp khi hạ cánh do lo lắng, giáo viên nên áp dụng nguyên tắc nào để buổi đánh giá đạt hiệu quả cao nhất?',
    options: [
      'Phê bình gay gắt ngay trên tần số liên lạc khi đang lăn về sân đỗ để học viên nhớ lâu',
      'Áp dụng đánh giá khách quan, mang tính xây dựng (Constructive Critique): ghi nhận điểm làm đúng trước, chỉ rõ nguyên nhân kỹ thuật cụ thể cần sửa và cùng học viên thống nhất kế hoạch khắc phục cho chuyến tới',
      'Bỏ qua toàn bộ lỗi sai để giữ tâm lý thoải mái tuyệt đối cho học viên',
      'So sánh trực tiếp học viên đó với các học viên giỏi hơn trong lớp',
    ],
    correctIndex: 1,
    explanation:
      'Một buổi nhận xét (Critique) hiệu quả của CFI phải bảo đảm các tiêu chí: Khách quan (Objective), Linh hoạt, Chấp nhận được, Mang tính xây dựng (Constructive), Toàn diện và Cụ thể. Tránh mỉa mai hoặc làm bẽ mặt học viên vì sẽ kích hoạt cơ chế phòng vệ tâm lý (Defense Mechanisms) làm cản trở việc tiếp thu.',
    reference: 'ICAO Doc 9868 (CBTA Assessment) & Instructor Critique Principles',
  },
  {
    id: 'POF-011',
    subject: 'principles-of-flight',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi hướng dẫn học viên thực hành cất cánh và leo cao trên tàu bay một động cơ cánh quạt quay cùng chiều kim đồng hồ (nhìn từ buồng lái), CFI phải giải thích yếu tố nào trong "4 xu hướng kéo mũi sang trái" (Left-Turning Tendencies) là nguyên nhân chính gây lệch trái khi mũi ngóc cao ở tốc độ thấp?',
    options: [
      'Lực nâng không đối xứng giữa cánh trái và cánh phải do gió ngang',
      'P-Factor (Lực đẩy lệch tâm của lá cánh quạt đi xuống bên phải có góc tấn lớn hơn lá cánh đi lên bên trái) kết hợp xoắn dòng khí (Spiraling Slipstream) đập vào cánh đứng đuôi bên trái',
      'Lực ly tâm quay ngược chiều kim đồng hồ của bánh càng chính',
      'Hiệu ứng mặt đất (Ground Effect) chỉ tác động lên cánh trái',
    ],
    correctIndex: 1,
    explanation:
      'Khi góc chúc mũi cao ở công suất lớn và tốc độ thấp (Takeoff / Climb), lá cánh quạt đi xuống ở bên phải có góc tấn hiệu dụng và lực đẩy lớn hơn lá đi lên bên trái (P-Factor), đồng thời luồng khí xoắn (Spiraling Slipstream) đập vào mặt trái đuôi đứng đẩy đuôi sang phải — cả hai cùng kéo mũi tàu bay lệch sang TRÁI, đòi hỏi học viên phải đạp Right Rudder.',
    reference: 'CFI Aerodynamics · Four Left-Turning Tendencies (P-Factor & Slipstream)',
  },
  {
    id: 'POF-012',
    subject: 'principles-of-flight',
    license: 'CFI',
    difficulty: 'Nâng cao',
    question:
      'Trong bài giảng nhận diện và phục hồi xoáy ốc (Spin Awareness & Recovery) cho học viên CFI, tại sao phải giữ cần liệng ở vị trí TRUNG TÍNH (Ailerons Neutral) khi thực hiện quy trình thoát xoáy ốc PARE?',
    options: [
      'Vì cánh liệng tự động bị khóa cơ khí khi tốc độ giảm dưới Vs0',
      'Vì đánh cánh liệng ngược chiều xoay sẽ làm tăng góc tấn ở cánh phía trong (đã thất tốc sâu hơn), làm tăng lực cản và khiến vòng xoáy siết chặt hoặc chuyển sang xoáy phẳng (Flat Spin)',
      'Để tăng tốc độ quay quanh trục đứng giúp thoát xoáy nhanh hơn',
      'Vì cần liệng chỉ có tác dụng khi đã thả hết cánh tà',
    ],
    correctIndex: 1,
    explanation:
      'Trong trạng thái Spin, cả hai cánh đều thất tốc nhưng cánh phía trong vòng xoay có góc tấn sâu hơn. Nếu học viên theo phản xạ dùng Aileron lăn ngược chiều xoay, cánh liệng đi xuống ở cánh phía trong làm tăng thêm góc tấn và lực cản tạo mô-men đảo chiều (Adverse Yaw), làm trầm trọng thêm vòng xoáy. Chuẩn PARE: Power Idle → Ailerons Neutral → Rudder Full Opposite → Elevator Forward briskly.',
    reference: 'CFI Spin Training · PARE Recovery & Stall/Spin Aerodynamics',
  },
  {
    id: 'OPS-011',
    subject: 'operational-procedures',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Quy trình bàn giao quyền điều khiển tàu bay an toàn ("Positive Exchange of Flight Controls") giữa giáo viên (CFI) và học viên trong buồng lái gồm đủ 3 bước khẩu lệnh nào?',
    options: [
      'CFI chỉ cần gật đầu và buông tay khỏi cần lái',
      '(1) Người giao nói "You have the flight controls", (2) Người nhận cầm chắc cần lái và đáp "I have the flight controls", (3) Người giao xác nhận lại "You have the flight controls" và quan sát bằng mắt đối phương đã nắm lái trước khi buông tay',
      'Người nhận chỉ cần nói "OK" khi chạm nhẹ vào bàn đạp lái',
      'Chỉ áp dụng quy trình này ở độ cao trên 5.000 ft AGL',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình 3 bước "Positive Exchange of Flight Controls" ngăn chặn triệt để rủi ro không ai điều khiển hoặc cả hai người cùng giằng cần lái (đặc biệt trong giai đoạn Flare hạ cánh hoặc xử lý khẩn nguy). Giáo viên luôn kiểm tra bằng mắt rằng tay học viên đã đặt đúng trên cần lái trước khi rời tay.',
    reference: 'Aviation Instructor’s Handbook · Positive Exchange of Flight Controls',
  },
  {
    id: 'OPS-012',
    subject: 'operational-procedures',
    license: 'CFI',
    difficulty: 'Nâng cao',
    question:
      'Khi đào tạo học viên về Ra quyết định Hàng không (ADM) và Quản lý Nguồn lực Đơn phi công (SRM), CFI sử dụng danh mục kiểm tra "PAVE" trước chuyến bay để hướng dẫn học viên đánh giá 4 nhóm rủi ro nào?',
    options: [
      'Power - Altitude - Velocity - Endurance',
      'Pilot (Phi công) - Aircraft (Tàu bay) - enVironment (Môi trường/Thời tiết/Sân bay) - External Pressures (Áp lực bên ngoài như lịch trình "Get-there-itis")',
      'Pitch - Airspeed - Vertical Speed - Engine',
      'Pre-flight - Approach - Vector - Emergency',
    ],
    correctIndex: 1,
    explanation:
      'Mô hình PAVE (Pilot, Aircraft, enVironment, External Pressures) giúp học viên đánh giá rủi ro có hệ thống trước mỗi chuyến bay, kết hợp với IMSAFE (cho yếu tố Pilot) và mô hình 3P (Perceive - Process - Perform) trong suốt chuyến bay.',
    reference: 'ICAO Annex 19 TEM & FAA/ICAO ADM Risk Management (PAVE)',
  },
  {
    id: 'AGK-011',
    subject: 'aircraft-general',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Trên tàu bay huấn luyện đồng hồ cơ bản trang bị van nguồn tĩnh dự phòng (Alternate Static Source) nằm trong khoang lái, khi giáo viên hướng dẫn học viên kéo van này do tắc lỗ tĩnh ngoài thân, sai số nào thường xuất hiện trên đồng hồ độ cao và tốc độ?',
    options: [
      'Đồng hồ độ cao chỉ THẤP hơn thực tế và tốc độ ASI chỉ THẤP hơn thực tế',
      'Do áp suất không khí trong khoang lái đang bay hơi thấp hơn áp suất tĩnh bên ngoài (hiệu ứng Venturi quanh thân vỏ), đồng hồ độ cao sẽ chỉ CAO hơn một chút và ASI chỉ CAO hơn thực tế một chút',
      'Cả 3 đồng hồ Pitot-Static đều dừng về 0 ngay lập tức',
      'Chỉ có la bàn từ bị sai lệch 30°',
    ],
    correctIndex: 1,
    explanation:
      'Luồng khí chảy quanh vỏ máy bay tạo áp suất hút nhẹ bên trong khoang lái không điều áp, khiến áp suất tĩnh dự phòng (Alternate Static) hơi thấp hơn áp suất tĩnh chuẩn bên ngoài. Áp suất tĩnh giảm làm màng hộp đồng hồ độ cao giãn ra (chỉ cao hơn thực tế), VSI nảy dương thoáng qua và ASI chỉ cao hơn thực tế nhẹ.',
    reference: 'CFI Systems Briefing · Pitot-Static Alternate Source Errors',
  },
  {
    id: 'AGK-012',
    subject: 'aircraft-general',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi giảng dạy vận hành động cơ pít-tông huấn luyện cho học viên, giáo viên cần nhấn mạnh sự khác biệt cơ bản giữa hiện tượng Kích nổ (Detonation) và Đánh lửa sớm (Pre-ignition) như thế nào?',
    options: [
      'Cả hai đều chỉ xảy ra khi tắt công tắc Magneto',
      'Detonation là sự nổ tức thời, mất kiểm soát của phần hòa khí chưa cháy sau khi bugi đã đánh lửa (thường do xăng sai chỉ số Octane, hòa khí quá nghèo ở công suất cao); còn Pre-ignition là hòa khí tự bốc cháy do điểm nóng trong xi-lanh TRƯỚC KHI bugi đánh lửa',
      'Pre-ignition chỉ xảy ra trên động cơ phản lực tuốc-bin',
      'Detonation giúp tăng công suất động cơ và tiết kiệm nhiên liệu hơn',
    ],
    correctIndex: 1,
    explanation:
      'Hiểu đúng Detonation vs. Pre-ignition là kiến thức bắt buộc của CFI khi dạy sử dụng cần hòa khí (Mixture) và theo dõi nhiệt độ đầu xi-lanh (CHT). Cả hai đều gây quá nhiệt và phá hủy pít-tông/xi-lanh nhanh chóng; biện pháp xử lý tức thì trên không là làm giàu hòa khí (Enrich Mixture), giảm công suất (Reduce Throttle) và chúi mũi tăng tốc làm mát.',
    reference: 'CFI Aircraft Powerplant · Detonation vs. Pre-ignition',
  },
  {
    id: 'PP-011',
    subject: 'performance-planning',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi giải thích đồ thị hiệu năng leo cao cho học viên chuẩn bị thi CPL/PPL, giáo viên cần chỉ rõ xu hướng thay đổi của hai tốc độ Vx (góc leo tốt nhất) và Vy (tốc độ leo nhanh nhất) khi độ cao mật độ tăng lên như thế nào?',
    options: [
      'Cả Vx và Vy đều giảm mạnh cho tới mực bay FL400',
      'Khi độ cao tăng, Vy (IAS) GIẢM dần còn Vx (IAS) TĂNG nhẹ cho đến khi hai tốc độ giao nhau tại Trần bay Tuyệt đối (Absolute Ceiling)',
      'Vx luôn lớn hơn Vy ở mọi độ cao',
      'Cả Vx và Vy giữ nguyên không đổi theo độ cao',
    ],
    correctIndex: 1,
    explanation:
      'Ở mực nước biển, Vy > Vx. Khi độ cao tăng (mật độ không khí giảm, công suất dư và lực đẩy dư giảm): tốc độ Vy giảm dần (theo IAS), còn Vx tăng nhẹ lên cho tới khi Vx = Vy tại Trần bay Tuyệt đối (nơi tốc độ leo bằng 0 fpm). Giáo viên dùng kiến thức này để dạy học viên chọn đúng Vx vượt chướng ngại vật rồi chuyển sang Vy khi an toàn.',
    reference: 'CFI Performance Briefing · Vx & Vy Variation with Altitude',
  },
  {
    id: 'PP-012',
    subject: 'performance-planning',
    license: 'CFI',
    difficulty: 'Nâng cao',
    question:
      'Trước khi hướng dẫn học viên thực hành bài Ngoặt nghiêng lớn (Steep Turns 45°–60°), CFI chứng minh sự gia tăng tốc độ thất tốc theo góc nghiêng. Ở góc nghiêng cánh phối hợp 60° (Load Factor n = 2.0 G), tốc độ thất tốc tăng thêm xấp xỉ bao nhiêu phần trăm so với bay bằng 1 G?',
    options: [
      'Tăng 10%',
      'Tăng 41% (tức Vs_new = Vs × √2 ≈ 1.414 × Vs)',
      'Tăng 100% (gấp đôi tốc độ thất tốc)',
      'Không thay đổi vì trọng lượng máy bay không đổi',
    ],
    correctIndex: 1,
    explanation:
      'Trong vòng ngoặt phối hợp giữ độ cao, hệ số tải n = 1 / cos(bank). Với bank = 60°, cos(60°) = 0.5 nên n = 2.0 G. Vì tốc độ thất tốc tỷ lệ thuận với √n, nên Vs tại 60° = Vs × √2 ≈ 1.414 × Vs (tăng khoảng 41.4%). Nếu tàu bay thất tốc ở 50 kt khi bay bằng, nó sẽ thất tốc ở ~71 kt tại góc nghiêng 60°.',
    reference: 'CFI Steep Turns & Accelerated Stall · Load Factor Formula',
  },
  {
    id: 'MET-011',
    subject: 'meteorology',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi giảng cho học viên bay trên tàu bay sử dụng bộ chế hòa khí (Carburetor), giáo viên cần cảnh báo hiện tượng Đóng băng bộ chế hòa khí (Carburetor Icing) có khả năng xảy ra ở dải nhiệt độ ngoài trời (OAT) nào khi độ ẩm không khí cao?',
    options: [
      'Chỉ xảy ra khi nhiệt độ ngoài trời dưới -10°C',
      'Có thể xảy ra ngay cả khi nhiệt độ ngoài trời ấm áp từ khoảng -7°C lên đến +21°C (đặc biệt ở chế độ ga nhỏ khi giảm độ cao) do hiệu ứng giãn nở Venturi và bay hơi nhiên liệu làm tụt nhiệt độ họng hút tới 15–20°C',
      'Chỉ xảy ra khi bay xuyên qua mây bão Cumulonimbus',
      'Chỉ xảy ra khi động cơ đang chạy hết ga cất cánh ở mực nước biển',
    ],
    correctIndex: 1,
    explanation:
      'Tại họng Venturi của bộ chế hòa khí, áp suất giảm và quá trình bay hơi xăng hấp thụ nhiệt khiến nhiệt độ khí nạp có thể giảm tới ~20°C (60–70°F) so với OAT. Do đó ở ngày trời ấm +20°C độ ẩm cao, hơi ẩm vẫn có thể đóng băng bít bướm ga (đặc biệt khi rút ga Idle để hạ độ cao). CFI phải hướng dẫn học viên bật Carb Heat đúng quy trình.',
    reference: 'CFI Meteorology & Powerplant · Carburetor Icing Conditions',
  },
  {
    id: 'MET-012',
    subject: 'meteorology',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Trong bài giảng về nhận diện và tránh mây dông cho học viên, giáo viên giải thích 3 giai đoạn vòng đời một ổ dông (Cumulus, Mature, Dissipating). Dấu hiệu đặc trưng báo hiệu ổ dông đã bước vào giai đoạn Cực đại (Mature Stage — nguy hiểm nhất) là gì?',
    options: [
      'Chỉ có dòng khí bốc lên (Updraft) và chưa có giọt mưa nào rơi khỏi chân mây',
      'Mưa bắt đầu rơi từ chân mây xuống, tạo ra đồng thời cả dòng thăng mạnh (Updraft) và dòng giáng dữ dội (Downdraft) gây gió cắt (Windshear) và sét đánh cực mạnh',
      'Đỉnh mây biến mất hoàn toàn và bầu trời quang đãng',
      'Chỉ còn dòng giáng nhẹ ở phần đỉnh mây hình đe',
    ],
    correctIndex: 1,
    explanation:
      'Ổ dông có 3 giai đoạn: (1) Cumulus (chỉ có dòng thăng Updraft), (2) Mature (khởi phát khi mưa rơi khỏi chân mây, kéo theo dòng giáng Downdraft lạnh tồn tại song song với dòng thăng — tạo nhiễu động, gió giật Microburst, mưa đá và sét tối đa), (3) Dissipating (chỉ còn dòng giáng, mây tan dần).',
    reference: 'ICAO Annex 3 & Aviation Weather · Thunderstorm Life Cycle',
  },
  {
    id: 'NAV-011',
    subject: 'navigation',
    license: 'CFI',
    difficulty: 'Trung bình',
    question:
      'Khi huấn luyện học viên bay đường dài bằng mắt thường (VFR Cross-Country), giáo viên dạy quy trình xử lý khi nghi ngờ bị lạc hướng ("Lost Procedures - 5C") theo trình tự hợp lý nào?',
    options: [
      'Hạ thấp xuống sát ngọn cây để đọc biển báo giao thông đường bộ',
      'Climb (Leo cao để tăng tầm nhìn & tầm phủ sóng vô tuyến/VOR) → Communicate (Liên lạc ATC) → Confess (Thành thật báo đang bị mất phương hướng) → Comply (Tuân thủ hướng dẫn vector/squawk) → Conserve (Tiết kiệm nhiên liệu)',
      'Tắt máy phát đáp Transponder để tiết kiệm điện ắc-quy',
      'Bay vòng tròn liên tục ở độ cao 500 ft AGL chờ hết mây',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình 5C (Climb, Communicate, Confess, Comply, Conserve) là nguyên tắc vàng CFI truyền đạt cho học viên PPL/CPL: việc leo cao giúp bắt được đài VOR/ATC và quan sát địa tiêu rộng hơn; thừa nhận sớm ("Confess") với ATC giúp kiểm soát viên hỗ trợ định vị radar kịp thời trước khi cạn nhiên liệu.',
    reference: 'CFI VFR Navigation · Lost Procedures (5C Framework)',
  },
  {
    id: 'NAV-012',
    subject: 'navigation',
    license: 'CFI',
    difficulty: 'Nâng cao',
    question:
      'Khi hướng dẫn học viên sử dụng la bàn từ dự phòng (Magnetic Compass) ở Bắc Bán Cầu bằng hai quy tắc ghi nhớ "UNOS" và "ANDS", học viên cần thực hiện thao tác nào khi ngoặt từ hướng 270° để dừng đúng hướng BẮC (360°)?',
    options: [
      'Ngoặt quá qua 360° tới 020° mới trả cánh thẳng (Overshoot North)',
      'Dừng ngoặt SỚM trước khi kim la bàn chỉ 360° (Undershoot North, ví dụ trả cánh ở ~330° tùy vĩ độ + 1/2 góc nghiêng) do sai số nghiêng từ (Northerly Turning Error)',
      'Đạp hết chân lái trái trong suốt vòng ngoặt',
      'Tăng ga tối đa để la bàn chỉ đúng hướng Nam',
    ],
    correctIndex: 1,
    explanation:
      'Ở Bắc Bán Cầu: UNOS = Undershoot North, Overshoot South (do thành phần từ trường thẳng đứng kéo cực bắc của nam châm la bàn chúi xuống khi nghiêng cánh). ANDS = Accelerate North, Decelerate South (xảy ra khi tăng/giảm tốc trên hướng Đông hoặc Tây). CFI kiểm tra rất kỹ 2 quy tắc này trong bài bay dùng đồng hồ dự phòng (Partial Panel).',
    reference: 'CFI Instrument & Navigation · Magnetic Compass Errors (UNOS / ANDS)',
  },
  {
    id: 'POF-013',
    subject: 'principles-of-flight',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Dựa trên phương trình lực nâng khí động học L = ½ · ρ · V² · S · CL, khi cất cánh tại sân bay có độ cao lớn và trời nắng nóng khiến khối lượng riêng không khí (ρ) giảm 20% so với mực nước biển tiêu chuẩn, phi công phải điều chỉnh gì (giữ nguyên CL và trọng lượng) để đạt đủ lực nâng rời mặt đất?',
    options: [
      'Cần tốc độ thực (TAS) cất cánh cao hơn khoảng 11.8% (do V_new = V / √0.8 ≈ 1.118 V) và chạy đà đường băng dài hơn đáng kể',
      'Giảm tốc độ rời đất xuống 20% để tiết kiệm lực nâng',
      'Không cần thay đổi tốc độ thực vì động cơ tự bù mật độ không khí',
      'Chỉ cần thu sạch cánh tà trước khi chạy đà',
    ],
    correctIndex: 0,
    explanation:
      'Theo L = ½·ρ·V²·S·CL, để L giữ nguyên bằng trọng lượng tàu bay W khi ρ giảm còn 0.8ρ₀ và CL giữ nguyên, bình phương tốc độ thực V² phải tăng lên 1/0.8 = 1.25 lần, tức V_TAS = √1.25 ≈ 1.118 V₀ (+11.8%). Cùng lúc đó lực đẩy động cơ cũng suy giảm theo mật độ nên quãng đường chạy đà dài hơn rõ rệt.',
    reference: 'Flight Physics · Lift Equation L = ½ρV²SCL & Density Altitude',
  },
  {
    id: 'PP-013',
    subject: 'performance-planning',
    license: 'CPL',
    difficulty: 'Nâng cao',
    question:
      'Theo cơ học bay, tốc độ cơ động thiết kế VA = VS · √n_max (trong đó n_max là hệ số tải giới hạn cấu trúc). Khi tàu bay tiêu thụ hết nhiên liệu làm trọng lượng nhẹ đi đáng kể, tốc độ VA thực tế sẽ thay đổi như thế nào và ý nghĩa khi lái qua vùng nhiễu động là gì?',
    options: [
      'VA tăng lên giúp phi công đánh lái mạnh hơn ở tốc độ cao',
      'VA GIẢM xuống (vì tốc độ thất tốc cơ bản VS giảm theo căn bậc hai của trọng lượng), nên khi tàu bay nhẹ đi phi công phải giảm tốc độ xuống thấp hơn nữa nếu gặp nhiễu động mạnh',
      'VA là hằng số vật lý cố định không phụ thuộc vào trọng lượng tàu bay',
      'VA bằng đúng tốc độ V_NO ở mọi mức tải trọng',
    ],
    correctIndex: 1,
    explanation:
      'Vì VS tỷ lệ thuận với √W và VA = VS · √n_max, nên khi trọng lượng giảm, cánh cần góc tấn nhỏ hơn để bay bằng ở cùng tốc độ — nghĩa là có biên độ dự trữ lớn hơn trước khi thất tốc, khiến một cú giật gió hoặc kéo lái đột ngột có thể đạt ngưỡng quá tải cấu trúc n_max trước khi cánh kịp thất tốc. Do đó VA giảm khi tàu bay nhẹ.',
    reference: 'Flight Physics · Load Factor & Design Maneuvering Speed (VA)',
  },
  {
    id: 'NAV-013',
    subject: 'navigation',
    license: 'CPL',
    difficulty: 'Nâng cao',
    question:
      'Theo phép cộng vector vận tốc (V_GS = V_TAS + V_Wind), giả sử một tàu bay có V_TAS = 120 kt bay khứ hồi giữa hai sân bay A và B cách nhau 120 NM. So sánh giữa ngày lặng gió và ngày có gió thổi dọc đường bay 30 kt (lượt đi ngược gió 30 kt, lượt về xuôi gió 30 kt), tổng thời gian bay khứ hồi sẽ thay đổi như thế nào?',
    options: [
      'Tổng thời gian không đổi vì 30 kt gió xuôi bù hoàn toàn cho 30 kt gió ngược',
      'Tổng thời gian bay TĂNG lên (từ 2 giờ 00 phút lên 2 giờ 08 phút) vì tàu bay chịu tác động gió ngược lâu hơn thời gian được hưởng gió xuôi',
      'Tổng thời gian bay giảm xuống còn 1 giờ 52 phút',
      'Chỉ phụ thuộc vào hướng từ trường Trái Đất',
    ],
    correctIndex: 1,
    explanation:
      'Lặng gió: t = 120/120 + 120/120 = 2.00 giờ. Có gió 30 kt dọc tuyến: lượt ngược gió GS = 90 kt → t₁ = 120/90 = 1.333 giờ; lượt xuôi gió GS = 150 kt → t₂ = 120/150 = 0.800 giờ. Tổng thời gian = 2.133 giờ (2 giờ 08 phút). Về mặt vật lý, vận tốc trung bình điều hòa v_avg = (V² - W²)/V luôn nhỏ hơn V!',
    reference: 'Flight Physics · Vector Kinematics & Round-Trip Wind Effect',
  },
  {
    id: 'MET-013',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'Trung bình',
    question:
      'Theo Định luật Khí lý tưởng (P = ρ · R · T) và nguyên lý khối lượng phân tử khí, tại sao không khí ẨM (độ ẩm cao) lại có khối lượng riêng (ρ) NHỎ hơn không khí khô ở cùng nhiệt độ và áp suất?',
    options: [
      'Vì phân tử hơi nước H2O (khối lượng mol ~18 g/mol) nhẹ hơn phân tử Nitơ N2 (~28 g/mol) và Oxy O2 (~32 g/mol) mà nó thay thế trong cùng một thể tích khí quyển',
      'Vì hơi nước làm tăng lực hút trọng trường lên cánh máy bay',
      'Vì độ ẩm cao làm tăng tốc độ phản xạ của phi công',
      'Vì hơi nước nặng hơn không khí khô gấp đôi',
    ],
    correctIndex: 0,
    explanation:
      'Theo Định luật Avogadro, cùng một thể tích khí ở cùng T và P chứa cùng số lượng phân tử. Khi hơi nước H2O (18 g/mol) thế chỗ các phân tử N2 (28 g/mol) và O2 (32 g/mol), tổng khối lượng trên một đơn vị thể tích (mật độ ρ) giảm xuống — đồng nghĩa Độ cao Mật độ tăng lên, làm giảm lực nâng cánh và giảm hiệu suất động cơ.',
    reference: 'Atmospheric Physics · Ideal Gas Law & Moist Air Density',
  },
  {
    id: 'AGK-013',
    subject: 'aircraft-general',
    license: 'ATPL',
    difficulty: 'Nâng cao',
    question:
      'Theo công thức vật lý tốc độ truyền âm trong chất khí lý tưởng a = √(γ · R · T), khi tàu bay phản lực leo cao trong tầng đối lưu với tốc độ chỉ thị IAS giữ không đổi, tại sao chỉ số Mach (M = TAS / a) lại tăng dần lên?',
    options: [
      'Vì tốc độ âm thanh a tăng theo độ cao nên Mach tăng',
      'Vì đồng thời cả hai hiệu ứng xảy ra: (1) Mật độ ρ giảm làm TAS tăng nhanh hơn IAS, và (2) Nhiệt độ T giảm theo độ cao làm tốc độ âm thanh a giảm xuống — khiến tỷ số M = TAS / a tăng mạnh',
      'Vì áp suất tĩnh tăng khi lên cao làm đồng hồ Mach quay nhanh',
      'Vì động cơ phản lực tự động đẩy tốc độ TAS bằng hằng số',
    ],
    correctIndex: 1,
    explanation:
      'Tốc độ âm thanh a = √(γRT) chỉ phụ thuộc vào nhiệt độ tuyệt đối T (K). Khi leo cao trong tầng đối lưu, T giảm nên a giảm; trong khi giữ IAS không đổi ở nơi mật độ không khí loãng dần thì TAS lại tăng lên. Tử số (TAS) tăng và mẫu số (a) giảm khiến chỉ số Mach tăng nhanh tới khi gặp mực chuyển đổi (Crossover Altitude).',
    reference: 'Compressible Flow Physics · Speed of Sound & Crossover Altitude',
  },
  {
    id: 'OPS-013',
    subject: 'operational-procedures',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Áp dụng định lý động năng E_k = ½ · m · V² vào thực hành tiếp cận hạ cánh: nếu phi công tiếp cận vượt quá tốc độ tham chiếu V_ref chỉ +10% (tức V_touchdown = 1.10 × V_ref), năng lượng động học mà hệ thống phanh phải tiêu tán trên đường băng tăng thêm bao nhiêu phần trăm?',
    options: [
      'Tăng đúng 10%',
      'Tăng 21% (vì 1.10² = 1.21) và đồng thời làm tăng xu hướng bay là (Float) trong hiệu ứng mặt đất',
      'Tăng 5%',
      'Không đổi vì khối lượng tàu bay giữ nguyên',
    ],
    correctIndex: 1,
    explanation:
      'Động năng tỷ lệ với BÌNH PHƯƠNG vận tốc (E_k = ½mV²). Vì vậy dư +10% tốc độ chạm bánh làm động năng tăng (1.10)² - 1 = 0.21 (21%). Cộng thêm quãng bay là (Float) trong hiệu ứng mặt đất để tiêu bớt tốc độ dư, quãng đường hạ cánh thực tế có thể tăng thêm 25–35%, rất nguy hiểm trên đường băng ngắn hoặc ướt.',
    reference: 'Landing Physics · Kinetic Energy ½mV² & Stopping Distance',
  },
  {
    id: 'HPL-013',
    subject: 'human-performance',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Dù tỷ lệ khí Oxy trong khí quyển vẫn giữ không đổi ở mức ~21% từ mực nước biển lên tới tầng bình lưu, tại sao phi công vẫn bị thiếu oxy (Hypoxic Hypoxia) khi mất áp suất khoang ở độ cao trên 10.000 ft? Giải thích dựa trên Định luật vật lý nào?',
    options: [
      'Định luật Archimedes về lực đẩy chất lỏng',
      'Định luật Dalton về áp suất riêng phần (P_O2 = 0.21 × P_total): khi lên cao áp suất khí quyển P_total giảm mạnh khiến áp suất riêng phần oxy tụt xuống dưới ngưỡng khuếch tán qua màng phế nang vào máu',
      'Định luật Ohm về điện trở mô phổi',
      'Do nhiệt độ thấp làm các phân tử oxy đóng băng trong khí quản',
    ],
    correctIndex: 1,
    explanation:
      'Theo Định luật Dalton, tổng áp suất hỗn hợp khí bằng tổng áp suất riêng phần từng khí thành phần (P_O2 = 21% × P_total). Ở mực nước biển (760 mmHg), P_O2 ≈ 160 mmHg đủ đẩy oxy vào hồng cầu; ở FL350 (~179 mmHg), P_O2 chỉ còn ~37 mmHg khiến oxy không thể khuếch tán đủ qua màng phế nang (Định luật Henry & khuếch tán Fick).',
    reference: 'Aviation Physiology Physics · Dalton’s Law & Henry’s Law',
  },
  {
    id: 'AL-013',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Cơ sở vật lý áp suất thủy tĩnh nào giải thích tại sao phi công phải vặn đồng hồ độ cao về mức chuẩn 1013.25 hPa (QNE) khi leo qua Độ cao chuyển tiếp (Transition Altitude) để bay theo Mực bay (Flight Level)?',
    options: [
      'Để tăng lực nâng của cánh trên mực bay cao',
      'Vì áp suất khí quyển giảm theo quy luật hàm mũ khi lên cao và thay đổi theo từng vùng thời tiết; đặt chung mức quy chiếu 1013.25 hPa giúp mọi tàu bay bay đường dài giữ cùng mặt đẳng áp chuẩn, bảo đảm phân cách độ cao an toàn bất chấp biến thiên thời tiết cục bộ',
      'Vì cảm biến Pitot bị đóng băng ở mực chuyển tiếp',
      'Để la bàn từ không bị lệch từ trường địa phương',
    ],
    correctIndex: 1,
    explanation:
      'Đồng hồ độ cao khí áp thực chất là một áp kế đo áp suất tĩnh bên ngoài. Gần mặt đất cần đặt QNH địa phương để đọc chính xác độ cao so với mực nước biển và chướng ngại vật; nhưng trên đường dài, nếu mỗi tàu bay dùng một giá trị QNH sân bay khác nhau sẽ có nguy cơ mất phân cách cao độ. Đặt chung 1013.25 hPa giúp tất cả tàu bay bám chung hệ thống mặt đẳng áp (Isobaric Surfaces).',
    reference: 'Altimetry Physics & ICAO Doc 8168 · QNH vs. Standard 1013.25 hPa',
  },
  {
    id: 'AL-014',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo hệ thống các Quyền Tự do Không phận (Freedoms of the Air) gắn với Công ước Chicago 1944, "Quyền Tự do thứ 2" (Second Freedom) cho phép hãng hàng không của Quốc gia A thực hiện quyền nào trên lãnh thổ Quốc gia B?',
    options: [
      'Bay qua không phận Quốc gia B nhưng tuyệt đối không được chạm đất',
      'Hạ cánh xuống Quốc gia B vì mục đích KỸ THUẬT (như tiếp nhiên liệu, bảo dưỡng khẩn cấp) nhưng không được đón hoặc trả khách/hàng hóa thương mại',
      'Đón hành khách tại Quốc gia B để chở sang Quốc gia C',
      'Khai thác vận chuyển hành khách nội địa giữa hai sân bay bên trong Quốc gia B',
    ],
    correctIndex: 1,
    explanation:
      'Quyền Tự do thứ 1 là bay quá cảnh qua không phận nước khác không hạ cánh; Quyền Tự do thứ 2 là quyền hạ cánh xuống lãnh thổ nước khác vì mục đích phi thương mại/kỹ thuật (tiếp nhiên liệu, sửa chữa) mà không được phép bốc dỡ hành khách, hành lý hoặc hàng hóa.',
    reference: 'Chicago Convention 1944 · IASTA & Five Freedoms of the Air',
  },
  {
    id: 'AL-015',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Theo Luật Hàng không Dân dụng Việt Nam và Bộ Quy chế An toàn Hàng không (VARs), tàu bay mang quốc tịch Việt Nam phải đáp ứng quy định đăng ký và khai thác thương mại nào dưới đây?',
    options: [
      'Được phép đăng ký đồng thời hai quốc tịch để bay quốc tế thuận tiện hơn',
      'Mang dấu hiệu quốc tịch "VN", chỉ có một quốc tịch tại một thời điểm, và tổ chức muốn khai thác vận tải hàng không thương mại bắt buộc phải có Chứng chỉ Nhà khai thác Tàu bay (AOC) do Cục HKVN cấp',
      'Không cần Giấy chứng nhận đủ điều kiện bay (CofA) nếu tàu bay mới xuất xưởng dưới 2 năm',
      'Dấu hiệu quốc tịch của tàu bay Việt Nam là "VT-" theo chuẩn khu vực',
    ],
    correctIndex: 1,
    explanation:
      'Theo Điều 13–17 Luật HKDD Việt Nam và Điều 18 Công ước Chicago: tàu bay không thể đăng ký hợp lệ tại nhiều quốc gia cùng lúc; tàu bay dân dụng Việt Nam mang dấu hiệu quốc tịch "VN" (ví dụ VN-Axxx), phải có CofA còn hiệu lực và muốn khai thác vận tải thương mại bắt buộc phải có AOC (VAR Phần 12) do Cục HKVN cấp.',
    reference: 'Luật Hàng không Dân dụng Việt Nam · Điều 13–22 & VAR Phần 12 (AOC)',
  },
  {
    id: 'AL-016',
    subject: 'air-law',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Theo Công ước Tokyo năm 1963 về các hành vi vi phạm trên tàu bay, nếu một hành khách có hành vi gây rối nghiêm trọng uy hiếp an toàn chuyến bay quốc tế đang bay trên không phận biển cả, ai có thẩm quyền áp dụng biện pháp cưỡng chế hợp lý và quốc gia nào có quyền tài phán chính?',
    options: [
      'Tổ tiếp viên chỉ được nhắc nhở bằng lời nói cho đến khi hạ cánh và chỉ quốc gia nơi sản xuất tàu bay có thẩm quyền',
      'Người chỉ huy tàu bay (Cơ trưởng) có quyền áp dụng biện pháp ngăn chặn/khống chế hợp lý, được miễn trừ trách nhiệm dân sự/hình sự nếu hành động thiện chí, và Quốc gia đăng ký tàu bay có thẩm quyền tài phán chính',
      'Chỉ Cảnh sát tại sân bay xuất phát mới có quyền cho phép Cơ trưởng khống chế hành khách qua liên lạc vô tuyến',
      'Mọi hành vi trên biển cả đều nằm ngoài phạm vi điều chỉnh của pháp luật hàng không',
    ],
    correctIndex: 1,
    explanation:
      'Công ước Tokyo 1963 trao thẩm quyền tài phán chính cho Quốc gia đăng ký tàu bay đối với các hành vi phạm tội trên khoang, đồng thời trao cho Cơ trưởng (Aircraft Commander) quyền khống chế hành khách gây rối bằng biện pháp hợp lý và giao nộp cho nhà chức trách tại sân bay hạ cánh tiếp theo mà không bị truy cứu trách nhiệm (Điều 10).',
    reference: 'Tokyo Convention 1963 · Articles 3, 6 & 10 (Commander Authority)',
  },
  {
    id: 'AL-017',
    subject: 'air-law',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Theo ICAO Annex 13 (Điều tra Tai nạn và Sự cố Tàu bay), mục đích DUY NHẤT của việc tiến hành điều tra tai nạn hàng không là gì và quốc gia nào chịu trách nhiệm khởi xướng cuộc điều tra?',
    options: [
      'Tìm cá nhân có lỗi để truy tố hình sự và định mức bồi thường dân sự; do hãng bảo hiểm khởi xướng',
      'Mục đích duy nhất là phòng ngừa các tai nạn và sự cố tương tự trong tương lai (không nhằm quy kết lỗi hay trách nhiệm pháp lý); do Quốc gia nơi xảy ra tai nạn khởi xướng',
      'Xác định giá trị thanh lý tàu bay; do nhà sản xuất động cơ khởi xướng',
      'Bảo mật vĩnh viễn kết luận điều tra, không chia sẻ cho quốc gia đăng ký tàu bay',
    ],
    correctIndex: 1,
    explanation:
      'Điều 3.1 của ICAO Annex 13 khẳng định: "Mục đích duy nhất của cuộc điều tra tai nạn hoặc sự cố là nhằm phòng ngừa tai nạn và sự cố; hoạt động này không nhằm quy kết lỗi hoặc trách nhiệm". Quốc gia nơi xảy ra tai nạn (State of Occurrence) có trách nhiệm tiến hành điều tra và cho phép Đại diện của Quốc gia đăng ký, khai thác, thiết kế và chế tạo tham gia.',
    reference: 'ICAO Annex 13 · Chapter 3 (Objective of Investigation) & Chapter 5',
  },
  {
    id: 'HPL-014',
    subject: 'human-performance',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Theo chuẩn mực đạo đức tự đánh giá sức khỏe nghề nghiệp (Fitness for Duty / IMSAFE), nếu phi công tự uống thuốc cảm cúm không kê đơn chứa chất kháng histamine gây buồn ngủ 6 giờ trước giờ khởi hành, hành động đúng đắn và có trách nhiệm nhất là gì?',
    options: [
      'Uống thêm cà phê để giữ tỉnh táo và vẫn thực hiện chuyến bay như kế hoạch',
      'Trung thực tự dừng bay (Self-grounding), báo cáo kịp thời cho bộ phận điều độ/giáo viên và tham vấn Bác sĩ Hàng không (AME) trước khi bay trở lại',
      'Chỉ thông báo cho tiếp viên trưởng để tiếp viên mang cà phê vào buồng lái liên tục',
      'Chỉ áp dụng tự dừng bay đối với các chuyến bay quốc tế dài trên 6 giờ',
    ],
    correctIndex: 1,
    explanation:
      'Đạo đức nghề phi công đặt an toàn tính mạng hành khách và bản thân lên hàng đầu: thuốc kháng histamine làm giảm tốc độ phản xạ và gây buồn ngủ ngầm dù người uống không tự cảm nhận rõ. Việc chủ động báo Unfit for Duty (Self-grounding) theo danh mục IMSAFE là trách nhiệm pháp lý và đạo đức bắt buộc.',
    reference: 'ICAO Annex 1 & Doc 8984 · Fitness for Duty (IMSAFE) & Self-Grounding',
  },
  {
    id: 'HPL-015',
    subject: 'human-performance',
    license: 'ATPL',
    difficulty: 'Trung bình',
    question:
      'Trong Văn hóa Công bằng (Just Culture) và đạo đức nghề nghiệp hàng không theo ICAO Annex 19, ranh giới phân biệt rõ ràng nhất giữa hành vi được bảo vệ miễn trừ kỷ luật khi tự giác báo cáo và hành vi không được dung túng là gì?',
    options: [
      'Mọi sai phạm đều bị sa thải ngay lập tức để răn đe bất kể nguyên nhân',
      'Sai sót vô ý của con người (Honest Error / Slip) được bảo vệ nhằm rút kinh nghiệm phòng ngừa; ngược lại hành vi cố tình vi phạm quy tắc an toàn, coi thường rủi ro (Reckless Violation) hoặc che giấu/làm giả dữ liệu vẫn bị xử lý nghiêm khắc',
      'Chỉ bảo vệ Cơ trưởng có trên 5.000 giờ bay, không áp dụng cho Cơ phó',
      'Không cần báo cáo sự cố nếu tàu bay vẫn hạ cánh an toàn mà không hư hỏng bên ngoài',
    ],
    correctIndex: 1,
    explanation:
      'Just Culture không phải là văn hóa "miễn trách nhiệm tuyệt đối" (Blame-free). Hệ thống khuyến khích báo cáo trung thực các sai sót vô ý của con người để cải thiện quy trình an toàn, nhưng vạch rõ ranh giới đỏ với sự cẩu thả nghiêm trọng (Gross Negligence), cố tình vi phạm SOP hoặc làm giả hồ sơ an toàn.',
    reference: 'ICAO Annex 19 & Doc 9859 · Just Culture & Pilot Ethics',
  },
  {
    id: 'OPS-014',
    subject: 'operational-procedures',
    license: 'CPL',
    difficulty: 'Trung bình',
    question:
      'Khi đối diện với áp lực tâm lý muốn hoàn thành chuyến bay đúng giờ ("Get-there-itis") và nhận thấy tàu bay vẫn chưa ổn định tốc độ/cấu hình tại cổng ổn định 1.000 ft AAL trong điều kiện IMC, chuẩn mực đạo đức và khai thác chuyên nghiệp yêu cầu tổ lái làm gì?',
    options: [
      'Giữ kín lo ngại và tiếp tục giảm ga sâu hơn để cố cứu bài hạ cánh khỏi bị chậm chuyến',
      'Đặt an toàn lên trên lịch trình thương mại, thực hiện dứt khoát lệnh Bay lại (Go-Around) ngay lập tức và báo cáo trung thực lý do với hành khách và ATC',
      'Chỉ bay lại nếu Đài kiểm soát không lưu chủ động ra lệnh Go-Around',
      'Giữ tiếp cận đến 200 ft rồi mới quyết định có hạ cánh hay không dù đang không ổn định',
    ],
    correctIndex: 1,
    explanation:
      'Chủ nghĩa chuyên nghiệp và đạo đức phi công khẳng định: an toàn sinh mạng luôn đứng trên lịch trình khai thác và chi phí nhiên liệu. Tiếp cận không ổn định (Unstabilized Approach) là yếu tố hàng đầu gây trượt đường băng và CFIT; phi công có toàn quyền và nghĩa vụ đạo đức hô Go-Around dứt khoát.',
    reference: 'Pilot Code of Ethics & ICAO Annex 6 · Safety Primacy & Stabilized Approach',
  },
  {
    id: 'AL-018',
    subject: 'air-law',
    license: 'PPL',
    difficulty: 'Cơ bản',
    question:
      'Về mặt đạo đức liêm chính nghề nghiệp và quy định pháp luật hàng không (ICAO Annex 1 & Luật HKDD Việt Nam), phi công phải tuân thủ nghiêm ngặt yêu cầu nào đối với Nhật ký bay cá nhân (Logbook) và Nhật ký kỹ thuật tàu bay (Tech Log)?',
    options: [
      'Có thể tự ghi thêm giờ bay mô phỏng thành giờ bay thực tế nếu giáo viên đồng ý miệng',
      'Mọi thông tin về giờ bay, vai trò tổ lái, chữ ký xác nhận và các hỏng hóc kỹ thuật phát hiện trong chuyến bay phải được ghi chép trung thực, đầy đủ và chính xác tuyệt đối',
      'Có thể bỏ qua không ghi hỏng hóc nhỏ vào Tech Log nếu chặng sau vẫn là chính mình bay tiếp',
      'Chỉ cần ghi nhật ký kỹ thuật mỗi tháng một lần khi bảo dưỡng định kỳ',
    ],
    correctIndex: 1,
    explanation:
      'Tính liêm chính của hồ sơ hàng không (Logbook & Tech Log Integrity) là trụ cột của cả pháp luật lẫn đạo đức nghề phi công. Làm giả giờ bay hoặc che giấu hỏng hóc kỹ thuật đe dọa trực tiếp đến tình trạng đủ điều kiện bay của tàu bay và năng lực thực tế của người lái.',
    reference: 'ICAO Annex 1 & Luật HKDD Việt Nam · Pilot Integrity & Technical Log',
  },
];
