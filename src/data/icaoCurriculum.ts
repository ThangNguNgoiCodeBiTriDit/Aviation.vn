import { IcaoCurriculumModule } from '../types/aviation';

export const ICAO_ELIBRARY_EXPLORE_URL = 'https://elibrary.icao.int/explore';

export const ICAO_CURRICULUM_MODULES: IcaoCurriculumModule[] = [
  {
    id: 'CUR-01',
    docCode: 'ICAO Annex 1',
    titleEn: 'Personnel Licensing',
    titleVi: 'Cấp phép Nhân viên Hàng không & Tiêu chuẩn Y khoa',
    subject: 'human-performance',
    category: 'ICAO Annex',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Annex+1+personnel+licensing+pilot+medical+requirements',
    summaryVi:
      'Quy định chuẩn quốc tế về điều kiện cấp bằng lái tàu bay (PPL, CPL, MPL, ATPL), năng định thiết bị (IR), trình độ tiếng Anh hàng không (ICAO Language Proficiency Level 4–6) và đánh giá y khoa Class 1/Class 2.',
    keyTheoryPoints: [
      'Class 1 Medical (CPL/ATPL): hiệu lực 12 tháng dưới 60 tuổi (hoặc 6 tháng từ 40 tuổi nếu khai thác vận tải đơn phi công), tối đa 6 tháng từ 60 tuổi trở lên.',
      'Trình độ tiếng Anh hàng không ICAO tối thiểu Level 4 (Operational, gia hạn mỗi 3 năm), Level 5 (6 năm), Level 6 (Vĩnh viễn).',
      'Quy định giới hạn thời gian bay, yếu tố sinh lý thiếu oxy (Hypoxia) và Thời gian tỉnh táo hữu ích (TUC) ở mực bay cao.',
    ],
    practicalScenarios: [
      'Đeo mặt nạ oxy 100% trong 5 giây đầu khi mất áp suất ở FL370 (TUC chỉ 15–20 giây).',
      'Nhận diện ảo giác không gian (Somatogravic / Leans) và đặt niềm tin tuyệt đối vào đồng hồ PFD khi bay IMC.',
    ],
    linkedQuestionIds: ['AL-010', 'HPL-002', 'HPL-005'],
  },
  {
    id: 'CUR-02',
    docCode: 'ICAO Annex 2',
    titleEn: 'Rules of the Air',
    titleVi: 'Quy tắc Bay & Quyền Ưu tiên Tránh va chạm',
    subject: 'air-law',
    category: 'ICAO Annex',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Annex+2+rules+of+the+air+right+of+way+VFR+IFR',
    summaryVi:
      'Hệ thống quy tắc chung điều chỉnh mọi hoạt động bay VFR và IFR trên toàn cầu: quyền ưu tiên nhường đường, quy tắc bán cầu mực bay, tiêu chuẩn khí tượng VMC và tín hiệu đèn/bay chặn.',
    keyTheoryPoints: [
      'Thứ tự ưu tiên tránh va chạm: Khí cầu > Tàu lượn > Khí cầu điều khiển > Tàu bay kéo vật thể > Tàu bay động cơ.',
      'Khi hai tàu bay động cơ bay đối đầu (Head-on): cả hai cùng rẽ PHẢI; khi cắt hướng: tàu bay nào có chiếc kia ở bên PHẢI mình phải nhường đường.',
      'Tuân thủ tuyệt đối TCAS RA trong buồng lái ngay cả khi mâu thuẫn với huấn lệnh ATC.',
    ],
    practicalScenarios: [
      'Xử lý tránh va chạm trên không theo chỉ dẫn TCAS Climb / Descend RA trong vòng 5 giây.',
      'Giải mã tín hiệu đèn xanh/đỏ từ Đài kiểm soát khi mất liên lạc vô tuyến (Radio Failure).',
    ],
    linkedQuestionIds: ['AL-001', 'AL-002', 'AL-009'],
  },
  {
    id: 'CUR-03',
    docCode: 'ICAO Annex 3',
    titleEn: 'Meteorological Service for International Air Navigation',
    titleVi: 'Khí tượng Hàng không, METAR/TAF & Cảnh báo Gió cắt',
    subject: 'meteorology',
    category: 'ICAO Annex',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Annex+3+METAR+TAF+decoding+windshear+microburst+cockpit',
    summaryVi:
      'Quy chuẩn mã hóa và phát hành bản tin METAR, SPECI, TAF, SIGMET (WS/WV/WC), cảnh báo đóng băng (Icing), nhiễu động và hiện tượng gió cắt tầm thấp (Microburst/Windshear).',
    keyTheoryPoints: [
      'SIGMET thông thường hiệu lực tối đa 4 giờ; SIGMET tro bụi núi lửa (WV) và xoáy thuận nhiệt đới (WC) hiệu lực tới 6 giờ.',
      'Microburst tạo chuỗi: Gió ngược tăng mạnh (tốc độ tăng, tàu bay bồng lên) → Dòng giáng cực mạnh → Gió xuôi đột ngột (tốc độ sụt, chìm sâu).',
      'Phân biệt tốc độ đóng băng rime/clear ice trong mây đối lưu từ 0°C đến -20°C.',
    ],
    practicalScenarios: [
      'Nhận diện gió cắt trên đoạn tiếp cận cuối và thực hiện cơ động thoát hiểm Windshear TOGA giữ nguyên Flaps/Gear.',
      'Đọc và phân tích nhanh bản tin METAR/TAF trước chuyến bay để chọn sân bay dự bị.',
    ],
    linkedQuestionIds: ['MET-001', 'MET-003', 'MET-009', 'MET-010'],
  },
  {
    id: 'CUR-04',
    docCode: 'ICAO Annex 6',
    titleEn: 'Operation of Aircraft (Part I & II)',
    titleVi: 'Khai thác Tàu bay, Nhiên liệu Dự phòng & MEL',
    subject: 'operational-procedures',
    category: 'ICAO Annex',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Annex+6+flight+operations+fuel+planning+MEL+stabilized+approach',
    summaryVi:
      'Quy định bắt buộc đối với người khai thác thương mại và hàng không chung: lập kế hoạch nhiên liệu (Trip, Contingency, Alternate, Final Reserve), danh mục thiết bị tối thiểu MEL và ngưỡng tiếp cận ổn định.',
    keyTheoryPoints: [
      'Final Reserve Fuel cho tàu bay tua-bin tối thiểu đủ bay chờ 30 phút ở 1.500 ft trên sân bay dự bị (45 phút cho tàu bay pít-tông).',
      'MEL của hãng hàng không không bao giờ được phép nới lỏng hơn MMEL của nhà sản xuất.',
      'Tiêu chuẩn Stabilized Approach Gate (1.000 ft IMC / 500 ft VMC): sai cấu hình hoặc tốc độ phải bay lại ngay.',
    ],
    practicalScenarios: [
      'Quyết định hủy cất cánh tốc độ cao (RTO) trước V1 khi có cháy động cơ.',
      'Kiểm tra cổng ổn định 1.000 ft AAL trong điều kiện sương mù và ra quyết định Go-Around tại DA 200 ft.',
    ],
    linkedQuestionIds: ['PP-010', 'OPS-001', 'OPS-010'],
  },
  {
    id: 'CUR-05',
    docCode: 'ICAO Annex 8 & Doc 10002',
    titleEn: 'Airworthiness & Aircraft Systems',
    titleVi: 'Đủ điều kiện Bay & Hệ thống Thiết bị Buồng lái',
    subject: 'aircraft-general',
    category: 'ICAO Annex',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=pitot+static+system+failure+aircraft+pressurization+hydraulic+cockpit',
    summaryVi:
      'Tiêu chuẩn kỹ thuật đảm bảo tàu bay đủ điều kiện bay: hệ thống khí áp Pitot-Static, con quay hồi chuyển, điều áp khoang, dự phòng thủy lực và nguồn điện khẩn cấp.',
    keyTheoryPoints: [
      'Nếu tắc lỗ tổng áp Pitot + lỗ thoát nước ở độ cao ổn định, đồng hồ tốc độ ASI hoạt động sai như đồng hồ đo độ cao (tăng chỉ số khi leo cao).',
      'Nếu tắc cả Pitot lẫn Static đồng thời, kim ASI đóng băng giữ nguyên chỉ số cũ.',
      'Nguồn điện khẩn cấp (RAT / Battery) phải duy trì các đồng hồ và liên lạc thiết yếu tối thiểu 30 phút để hạ cánh an toàn.',
    ],
    practicalScenarios: [
      'Phát hiện lỗi chỉ số tốc độ bất thường (Unreliable Airspeed) và bay bằng bộ thông số dự phòng (Pitch & Power).',
      'Kiểm soát đồng hồ chênh áp suất khoang (Differential Pressure) và van xả an toàn (Outflow Valve).',
    ],
    linkedQuestionIds: ['AGK-001', 'AGK-004', 'AGK-009', 'AGK-010'],
  },
  {
    id: 'CUR-06',
    docCode: 'ICAO Doc 8168 (PANS-OPS)',
    titleEn: 'Procedures for Air Navigation Services — Aircraft Operations',
    titleVi: 'Phương thức Bay bằng Thiết bị, Vòng chờ & Tiếp cận ILS',
    subject: 'navigation',
    category: 'PANS & Procedures',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Doc+8168+PANS+OPS+holding+pattern+entries+ILS+missed+approach',
    summaryVi:
      'Chuẩn mực toàn cầu về phương thức khởi hành (SID), bay đường dài PBN, nhập vòng chờ 3 khu vực (Direct / Teardrop / Parallel), tiếp cận chính xác ILS và bay lại Missed Approach.',
    keyTheoryPoints: [
      'Độ dốc leo thiết kế mặc định khi cất cánh SID (PDG) là 3.3% (gồm 2.5% OIS + 0.8% biên độ an toàn địa hình MOC).',
      'Tốc độ tối đa trong vòng chờ tiêu chuẩn ICAO: 230 kt IAS ở độ cao ≤ 14.000 ft; 240 kt (14.000–20.000 ft); 265 kt (20.000–34.000 ft).',
      'Nhập vòng chờ chia theo góc 70°–110°–180° tương ứng Teardrop (Sector 2), Parallel (Sector 1) và Direct (Sector 3).',
    ],
    practicalScenarios: [
      'Thực hành tính và bay nhập vòng chờ Teardrop / Parallel Entry trên VOR/Fix kèm bù gió dạt.',
      'Thực hiện ILS CAT I đến DA 200 ft và cơ động Missed Approach khi không thấy đèn đường băng.',
    ],
    linkedQuestionIds: ['PP-009', 'NAV-005', 'NAV-009', 'NAV-010'],
  },
  {
    id: 'CUR-07',
    docCode: 'ICAO Doc 4444 (PANS-ATM)',
    titleEn: 'Air Traffic Management',
    titleVi: 'Quản lý Không lưu, Phân cách Nhiễu động & Liên lạc Chuẩn',
    subject: 'operational-procedures',
    category: 'PANS & Procedures',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Doc+4444+PANS+ATM+wake+turbulence+separation+ATC+readback',
    summaryVi:
      'Quy trình phối hợp giữa tổ lái và kiểm soát không lưu: các nội dung bắt buộc phải nhắc lại nguyên văn (Readback), phân cách nhiễu động xoáy Wake Turbulence, khai thác RVSM và quy trình khẩn nguy.',
    keyTheoryPoints: [
      'Readback bắt buộc: Huấn lệnh tuyến đường, vào/cắt/cất/hạ cánh đường băng, đường băng đang dùng, độ cao/mực bay, hướng mũi, tốc độ, QNH và mã SSR.',
      'Phân cách Wake Turbulence cất cánh: tối thiểu 2 phút (hoặc 3 phút từ giao lộ giữa đường băng) khi LIGHT/MEDIUM bay sau HEAVY.',
      'Trong khu vực RVSM (FL290–FL410), phân cách cao độ tối thiểu rút còn 1.000 ft với tàu bay đạt chuẩn RVSM.',
    ],
    practicalScenarios: [
      'Phát tín hiệu MAYDAY và phối hợp với TWR/APP sau sự cố hỏng động cơ sau V1 (EFATO).',
      'Chủ động lăn tránh và căn thời gian 2–3 phút sau tàu bay thân rộng HEAVY để tránh xoáy đầu cánh.',
    ],
    linkedQuestionIds: ['OPS-003', 'OPS-005', 'OPS-009'],
  },
  {
    id: 'CUR-08',
    docCode: 'ICAO Doc 9868 & Doc 10011',
    titleEn: 'PANS-TRG & Manual on Aeroplane Upset Prevention and Recovery (UPRT)',
    titleVi: 'Đào tạo Năng lực (CBTA) & Phục hồi Trạng thái Bất thường (UPRT)',
    subject: 'principles-of-flight',
    category: 'Training & Safety',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Doc+10011+UPRT+upset+prevention+recovery+stall+nose+high+nose+low',
    summaryVi:
      'Khung đào tạo theo năng lực PANS-TRG và kỹ thuật khí động học bắt buộc để phòng tránh và phục hồi khi tàu bay rơi vào góc chúc ngóc quá lớn (Nose-High / Stall) hoặc bổ nhào xoắn ốc (Nose-Low High-Bank).',
    keyTheoryPoints: [
      'Phục hồi Thất tốc / Nose-High: (1) Ngắt AP/AT, (2) Đẩy mũi giảm góc tấn (Push/Unload) phá vỡ stall, (3) Điều chỉnh lực đẩy và lăn cánh thẳng, (4) Kéo mũi về chân trời êm ái.',
      'Phục hồi Nose-Low High-Bank: (1) Ngắt AP/AT, (2) Rút ga Idle nếu tốc độ tăng nhanh + mở speedbrake nếu cần, (3) Lăn cánh về 0° TRƯỚC KHI kéo mũi lên để tránh quá tải G.',
      'Hệ số tải trọng tăng tỷ lệ nghịch với cos(bank angle): ở góc nghiêng 60°, hệ số tải n = 2.0 G và tốc độ thất tốc tăng 41%.',
    ],
    practicalScenarios: [
      'Thực hành quy trình UPRT Push-Power-Roll-Stabilize khi tàu bay kích hoạt Stall Warning ở độ cao thấp.',
      'Phục hồi bổ nhào xoắn ốc (Spiral Dive) mà không làm gãy cấu trúc cánh do kéo quá G.',
    ],
    linkedQuestionIds: ['POF-003', 'POF-009', 'POF-010'],
  },
  {
    id: 'CUR-09',
    docCode: 'ICAO Doc 9995',
    titleEn: 'Manual of Evidence-based Training (EBT)',
    titleVi: 'Huấn luyện Buồng lái Dựa trên Bằng chứng (EBT)',
    subject: 'performance-planning',
    category: 'Training & Safety',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Doc+9995+evidence+based+training+EBT+airline+simulator',
    summaryVi:
      'Phương pháp huấn luyện định kỳ hiện đại của ICAO thay thế việc chỉ lặp lại bài kiểm tra cứng nhắc bằng huấn luyện các kịch bản sự cố thực tế có xác suất rủi ro cao trên buồng tập mô phỏng (FSTD).',
    keyTheoryPoints: [
      'Đánh giá dựa trên 8 Năng lực Cốt lõi (PRO, COM, FPA, FPM, LTW, PSD, SAW, WLM) thay vì chỉ chấm điểm đạt/trượt từng động tác rời rạc.',
      'Tập trung các tình huống thực tế: EFATO, Windshear, Mất chỉ số tốc độ, Hạ cánh gió ngang cực hạn, Tiếp cận không ổn định.',
      'Khuyến khích tổ lái phát hiện sai lệch sớm và khôi phục an toàn (Resilience Development).',
    ],
    practicalScenarios: [
      'Huấn luyện phản xạ EFATO sau V1 kết hợp phân chia nhiệm vụ PF/PM rõ ràng dưới áp lực thời gian.',
      'Xử lý tình huống gió ngang mạnh 22 kt chuyển từ góc Crab sang De-crab trước khi chạm bánh.',
    ],
    linkedQuestionIds: ['HPL-010', 'PP-001', 'PP-004'],
  },
  {
    id: 'CUR-10',
    docCode: 'ICAO Annex 19 & Doc 9859',
    titleEn: 'Safety Management (SMS & TEM)',
    titleVi: 'Quản lý An toàn Hàng không & Mô hình TEM trong Buồng lái',
    subject: 'human-performance',
    category: 'Training & Safety',
    elibraryUrl: ICAO_ELIBRARY_EXPLORE_URL,
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=ICAO+Annex+19+SMS+Threat+and+Error+Management+TEM+cockpit',
    summaryVi:
      'Hệ thống Quản lý An toàn (SMS) theo Annex 19 và công cụ thực hành hàng ngày của phi công: Quản lý Mối đe dọa và Sai sót (TEM) nhằm chặn đứng chuỗi tai nạn từ sớm.',
    keyTheoryPoints: [
      'Mô hình TEM gồm 3 yếu tố: Threats (Mối đe dọa ngoại cảnh) → Errors (Sai sót tổ lái) → Undesired Aircraft States (Trạng thái nguy hiểm như lệch trục, bay quá thấp).',
      'Mô hình SHELL (Software - Hardware - Environment - Liveware - Liveware) phân tích tương tác con người trong buồng lái.',
      'Văn hóa công bằng (Just Culture) khuyến khích báo cáo sự cố an toàn tự nguyện để phòng ngừa tái diễn.',
    ],
    practicalScenarios: [
      'Thực hiện Briefing trước cất cánh/hạ cánh nhận diện sẵn Threats (đường băng ướt, gió ngang, địa hình cao) và biện pháp giảm thiểu.',
      'Thực hành kiểm tra chéo (Cross-check) trước khi tắt động cơ hỏng để ngăn lỗi tắt nhầm động cơ đang chạy.',
    ],
    linkedQuestionIds: ['HPL-004', 'HPL-009', 'OPS-001'],
  },
];
