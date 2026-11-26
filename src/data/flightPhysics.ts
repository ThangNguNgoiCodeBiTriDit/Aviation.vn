import { FlightPhysicsTopic } from '../types/aviation';

export const FLIGHT_PHYSICS_TOPICS: FlightPhysicsTopic[] = [
  {
    id: 'PHY-01',
    code: 'PHY-01',
    branch: 'Khí động học & Lực nâng',
    titleVi: 'Định luật Bernoulli, Phương trình Liên tục & Định luật III Newton',
    lawOrPrincipleEn: 'Bernoulli’s Principle, Continuity Equation & Newton’s Third Law',
    formula: 'L = ½ · ρ · V² · S · CL   |   P + ½·ρ·v² = const   |   A₁·v₁ = A₂·v₂',
    variablesVi: [
      'L: Lực nâng khí động (Newton)',
      'ρ (rho): Khối lượng riêng không khí (kg/m³), giảm khi nóng, ẩm hoặc lên cao',
      'V: Vận tốc dòng khí thực (TAS), ảnh hưởng theo bình phương (V²)',
      'S: Diện tích cánh; CL: Hệ số lực nâng phụ thuộc góc tấn (AoA) & cánh tà',
    ],
    physicsExplanationVi:
      'Dòng khí đi qua mặt trên cánh có độ cong và góc tấn dương bị thu hẹp tiết diện dòng (Phương trình Liên tục → vận tốc tăng v₂ > v₁), khiến áp suất tĩnh mặt trên giảm xuống (Định luật Bernoulli). Đồng thời, cánh làm lệch hướng khối không khí đi xuống dưới (Downwash), tạo phản lực hướng lên trên theo Định luật III Newton.',
    cockpitApplicationVi: [
      'Khi kéo cánh tà (Flaps) lúc cất/hạ cánh, diện tích S và độ cong cánh tăng giúp tăng CL, cho phép tạo đủ lực nâng L = W ở tốc độ bay V thấp hơn.',
      'Ở sân bay độ cao lớn hoặc trời nắng nóng (ρ giảm), để giữ nguyên lực nâng cần tốc độ thực TAS cao hơn → chạy đà cất cánh và hạ cánh đều dài hơn.',
      'Tốc độ V ảnh hưởng theo lũy thừa bậc hai (V²): tăng tốc độ gấp đôi làm lực nâng tăng gấp 4 lần nếu giữ nguyên góc tấn.',
    ],
    pilotPitfallVi:
      'Nhầm lẫn rằng chỉ có tốc độ thấp mới gây thất tốc: thực tế chỉ cần góc tấn (AoA) vượt quá ngưỡng tới hạn (~15–18°), dòng khí tách lớp làm CL sụt giảm đột ngột ngay cả ở tốc độ cao (Accelerated Stall).',
    linkedQuestionIds: ['POF-001', 'POF-013', 'PP-002'],
    relatedSubject: 'principles-of-flight',
    relatedVideoId: 'VID-07',
  },
  {
    id: 'PHY-02',
    code: 'PHY-02',
    branch: 'Khí động học & Lực nâng',
    titleVi: 'Lực cản Cảm ứng vs. Lực cản Ký sinh & Đường cong Công suất',
    lawOrPrincipleEn: 'Induced Drag (1/V²), Parasite Drag (V²) & Region of Reversed Command',
    formula: 'D_total = D_induced + D_parasite   |   D_i ∝ 1/V²   |   D_p ∝ V²',
    variablesVi: [
      'D_induced: Lực cản cảm ứng do xoáy đầu cánh sinh ra khi tạo lực nâng, tăng vọt khi bay chậm',
      'D_parasite: Lực cản ký sinh (ma sát bề mặt + cản hình dạng), tăng theo bình phương tốc độ',
      'V_MD (L/D max): Điểm giao nhau nơi D_i = D_p và tổng lực cản nhỏ nhất (tốc độ lướt xa nhất)',
    ],
    physicsExplanationVi:
      'Để giữ đủ lực nâng khi bay chậm, phi công phải nâng góc tấn (AoA), tạo chênh lệch áp suất trên/dưới lớn hơn làm xoáy đầu cánh mạnh lên — do đó Lực cản Cảm ứng tỷ lệ nghịch với bình phương tốc độ (1/V²). Ngược lại, bay càng nhanh thì ma sát khí động càng lớn theo V². Tổng hợp hai đường cong tạo thành hình chữ U có đáy tại V_MD.',
    cockpitApplicationVi: [
      'Khi hỏng động cơ trên không, giữ đúng tốc độ V_bg (tại điểm L/D max) giúp tối thiểu hóa lực cản tổng và đạt cự ly lướt xa nhất.',
      'Ở vùng tốc độ thấp bên trái đáy đường cong (Backside of Power Curve, dưới V_MD), càng bay chậm lại càng tốn NHIỀU lực đẩy hơn để duy trì độ cao.',
      'Trong giai đoạn tiếp cận hạ cánh (Approach), sử dụng Pitch kiểm soát tốc độ và Thrust kiểm soát độ cao/tốc độ rơi để tránh rơi vào vùng mất năng lượng phía sau đường cong.',
    ],
    pilotPitfallVi:
      'Kéo mũi lên mà không tăng ga khi tàu bay đang chìm ở tốc độ chậm (dưới V_MD): góc tấn tăng khiến D_i vọt lên theo 1/V², làm tàu bay mất tốc độ và chìm nhanh hơn.',
    linkedQuestionIds: ['POF-004', 'POF-007', 'POF-009'],
    relatedSubject: 'principles-of-flight',
    relatedVideoId: 'VID-01',
  },
  {
    id: 'PHY-03',
    code: 'PHY-03',
    branch: 'Cơ học & Năng lượng',
    titleVi: 'Định luật Bảo toàn Năng lượng Cơ học & Quản lý Năng lượng Bay',
    lawOrPrincipleEn: 'Conservation of Mechanical Energy (Kinetic + Potential) & Braking Physics',
    formula: 'E_total = m·g·h + ½·m·V²   |   ΔE_braking = ½·m·V_touchdown²',
    variablesVi: [
      'm·g·h: Thế năng trọng trường tỷ lệ với độ cao h',
      '½·m·V²: Động năng tịnh tiến tỷ lệ với BÌNH PHƯƠNG tốc độ chạm bánh',
      'ΔE: Năng lượng phanh và lực cản cần tiêu tán trên đường băng',
    ],
    physicsExplanationVi:
      'Tàu bay sở hữu hai dạng năng lượng cơ học có thể chuyển hóa qua lại tức thì bằng cần lái (Elevator): thế năng (độ cao) và động năng (tốc độ), còn lực đẩy động cơ là nguồn nạp thêm năng lượng vào hệ (Power = F · V). Trên đường băng, phanh bánh và bộ đảo chiều lực đẩy phải hấp thụ toàn bộ động năng ½mV².',
    cockpitApplicationVi: [
      'Khi tiếp cận nhanh hơn chuẩn chỉ 10% (V = 1.1 V_ref), động năng phải triệt tiêu tăng thêm 21% (1.1² = 1.21), khiến quãng đường chạy xả đà kéo dài đáng kể.',
      'Trong cơ động thoát gió cắt (Windshear) sát mặt đất, phi công đổi toàn bộ động năng dư thừa lấy thế năng (kéo mũi tới sát ngưỡng Stick Shaker) kết hợp ga TOGA.',
      'Khi phục hồi thất tốc ở độ cao lớn, đẩy mũi xuống là đổi một phần thế năng lấy động năng để khôi phục vận tốc dòng khí bám cánh.',
    ],
    pilotPitfallVi:
      'Cố đáp xuống đường băng ướt khi tốc độ tiếp cận vượt quá V_ref + 15 kt: hiệu ứng lướt nước (Hydroplaning) làm giảm hệ số ma sát μ trong khi động năng tăng theo bình phương tốc độ dễ gây trượt quá đường băng.',
    linkedQuestionIds: ['OPS-013', 'PP-006', 'MET-003'],
    relatedSubject: 'operational-procedures',
    relatedVideoId: 'VID-03',
  },
  {
    id: 'PHY-04',
    code: 'PHY-04',
    branch: 'Cơ học & Năng lượng',
    titleVi: 'Lực hướng tâm, Hệ số tải G & Tốc độ Cơ động Thiết kế (VA)',
    lawOrPrincipleEn: 'Centripetal Force, Load Factor (G) & Design Maneuvering Speed',
    formula: 'n = L / W = 1 / cos(φ)   |   V_S(turn) = V_S1 · √n   |   V_A = V_S · √n_max',
    variablesVi: [
      'φ (phi): Góc nghiêng cánh (Bank Angle) trong vòng ngoặt phối hợp giữ độ cao',
      'n: Hệ số tải (Load Factor, đơn vị G)',
      'V_A: Tốc độ cơ động tối đa cho phép đánh hết lái đột ngột mà không gãy cấu trúc',
    ],
    physicsExplanationVi:
      'Khi nghiêng cánh góc φ, vector lực nâng L nghiêng theo: thành phần thẳng đứng L·cos(φ) phải cân bằng trọng lượng W để giữ độ cao, còn thành phần ngang L·sin(φ) đóng vai trò lực hướng tâm kéo tàu bay đổi hướng. Do đó L = W/cos(φ), làm hệ số tải n tăng vọt khi φ > 45° (ở 60°, n = 2.0 G).',
    cockpitApplicationVi: [
      'Ở góc nghiêng 60° (n = 2 G), tốc độ thất tốc tăng thêm 41% (√2 ≈ 1.414): tàu bay thất tốc ở 55 kt khi bay bằng sẽ thất tốc ngay ở 78 kt khi nghiêng 60°.',
      'Vì V_A = V_S·√n_max và V_S giảm khi tàu bay nhẹ đi (ít nhiên liệu/hành khách), nên tốc độ V_A GIẢM theo trọng lượng — bay nhẹ càng phải giảm tốc dưới V_A khi gặp nhiễu động mạnh.',
      'Khi thoát bổ nhào (Spiral Dive), phải lăn cánh về 0° trước khi kéo mũi để toàn bộ lực nâng hướng thẳng lên, tránh cộng dồn tải trọng G làm hư hại cánh.',
    ],
    pilotPitfallVi:
      'Nghĩ rằng máy bay nhẹ thì an toàn hơn ở mọi tốc độ trong nhiễu động: thực ra khi nhẹ, biên độ từ tốc độ bay đến giới hạn quá tải cấu trúc thu hẹp lại (V_A thấp hơn), nên đánh lái mạnh ở tốc độ cao dễ làm hỏng cấu trúc trước khi cánh kịp thất tốc.',
    linkedQuestionIds: ['POF-003', 'POF-010', 'PP-012', 'PP-013'],
    relatedSubject: 'performance-planning',
    relatedVideoId: 'VID-08',
  },
  {
    id: 'PHY-05',
    code: 'PHY-05',
    branch: 'Cơ học & Năng lượng',
    titleVi: 'Cơ học Vật rắn: Mô-men Lực, Trọng tâm (CG) & Ổn định Dọc',
    lawOrPrincipleEn: 'Rigid Body Equilibrium, Torque Moments (M = F · d) & Longitudinal Stability',
    formula: 'ΣM = Σ(W_i · Arm_i) = 0   |   CG = Total Moment / Total Weight',
    variablesVi: [
      'W_i: Trọng lượng từng hạng mục (thân vỏ, nhiên liệu, hành khách, hành lý)',
      'Arm_i: Cánh tay đòn tính từ mặt chuẩn Datum tới vị trí tải trọng',
      'CG (Center of Gravity): Tâm khối lượng tàu bay; CP (Center of Pressure): Tâm đặt lực nâng',
    ],
    physicsExplanationVi:
      'Tàu bay là vật rắn tự do quay quanh trọng tâm CG trên 3 trục. Để bay ổn định dọc, trọng tâm CG luôn được bố trí nằm phía trước tâm áp lực CP một khoảng hợp lý, tạo mô-men chúi mũi tự nhiên được cân bằng bởi lực ấn xuống (Tail-down Force) của cánh đuôi ngang theo định luật đòn bẩy M = F × d.',
    cockpitApplicationVi: [
      'CG nằm quá về phía trước (Forward CG): đuôi ngang phải tạo lực ấn xuống lớn hơn → cánh chính phải gánh thêm lực nâng ảo → tăng lực cản cảm ứng, tốn nhiên liệu hơn, tốc độ thất tốc cao hơn và khó kéo flare khi hạ cánh.',
      'CG nằm quá về phía sau (Aft CG): cánh tay đòn giữa CG và cánh đuôi ngắn lại hoặc CG dịch ra sau CP → mất ổn định dọc, lực kéo cần lái quá nhẹ và cực kỳ khó (hoặc không thể) thoát khỏi trạng thái Spin.',
      'Luôn kiểm tra biểu đồ Weight & Balance từ lúc cất cánh cho tới lúc hạ cánh (khi nhiên liệu đã tiêu hao hết) để bảo đảm CG luôn nằm trong giới hạn.',
    ],
    pilotPitfallVi:
      'Chỉ kiểm tra trọng tâm CG tại thời điểm cất cánh (TOW) mà quên kiểm tra CG sau khi tiêu thụ nhiên liệu (Landing / Zero Fuel CG): ở một số dòng máy bay, tiêu hao hết nhiên liệu ở cánh làm CG dịch ngược ra sau vượt giới hạn an toàn.',
    linkedQuestionIds: ['PP-003', 'PP-004', 'POF-012'],
    relatedSubject: 'performance-planning',
  },
  {
    id: 'PHY-06',
    code: 'PHY-06',
    branch: 'Khí quyển & Khí nén',
    titleVi: 'Khí động học Khí nén, Tốc độ Âm thanh, Định luật Dalton & Henry',
    lawOrPrincipleEn: 'Compressibility, Speed of Sound (√γRT), Dalton’s & Henry’s Gas Laws',
    formula: 'a = √(γ · R · T)   |   M = TAS / a   |   P = ρ · R · T   |   P_O2 = 0.21 · P_total',
    variablesVi: [
      'a: Tốc độ âm thanh địa phương, CHỈ phụ thuộc vào nhiệt độ tuyệt đối T (Kelvin)',
      'M: Chỉ số Mach; M_crit: Số Mach bay mà luồng khí trên cánh bắt đầu đạt vận tốc âm thanh (Mach 1.0)',
      'P_O2: Áp suất riêng phần oxy theo Định luật Dalton (giảm theo áp suất khí quyển khi lên cao)',
    ],
    physicsExplanationVi:
      'Trong tầng đối lưu, nhiệt độ giảm dần theo độ cao (~2°C / 1.000 ft), làm tốc độ âm thanh a giảm theo √T. Nếu máy bay giữ nguyên tốc độ chỉ thị IAS khi leo cao, TAS tăng nhanh trong khi a giảm → chỉ số Mach tăng vọt tới giới hạn M_MO. Về sinh lý buồng lái, dù tỷ lệ oxy luôn là 21%, áp suất khí quyển P_total giảm mạnh khiến áp suất riêng phần P_O2 tụt xuống không đủ khuếch tán qua màng phổi (Định luật Dalton & Henry).',
    cockpitApplicationVi: [
      'Khi leo cao tới mực chuyển đổi (Crossover Altitude ~FL260–FL290), tổ lái chuyển từ giữ IAS sang giữ Mach không đổi để tránh vượt giới hạn sóng xung kích gây hiện tượng chúc mũi Mach Tuck.',
      'Ở vùng "Coffin Corner" (trần bay cao), giới hạn tốc độ thất tốc tốc độ thấp (High-speed Buffeting / Stall) và giới hạn sóng xung kích M_MO tiến sát vào nhau.',
      'Khi mất áp suất khoang ở FL370, áp suất riêng phần oxy P_O2 giảm đột ngột khiến Thời gian tỉnh táo hữu ích (TUC) chỉ còn 15–20 giây — bắt buộc đeo mặt nạ oxy 100% trước tiên.',
    ],
    pilotPitfallVi:
      'Quên rằng trời càng lạnh trên mực bay cao thì tốc độ âm thanh càng thấp: nếu bay ở IAS gần giới hạn V_MO vào ngày nhiệt độ rất lạnh trên cao, tàu bay có thể chạm ngưỡng M_MO sớm hơn dự kiến.',
    linkedQuestionIds: ['AGK-013', 'MET-013', 'HPL-013', 'AL-013', 'POF-005'],
    relatedSubject: 'aircraft-general',
    relatedVideoId: 'VID-05',
  },
];
