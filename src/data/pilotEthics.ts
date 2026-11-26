import { EthicsDilemmaScenario, PilotEthicsPrinciple } from '../types/aviation';

export const PILOT_ETHICS_PRINCIPLES: PilotEthicsPrinciple[] = [
  {
    id: 'ETH-01',
    code: 'ETH-01',
    pillar: 'An toàn & Trung thực',
    standardRef: 'Pilot Code of Ethics · Safety Primacy & Anti Get-there-itis',
    titleVi: 'Đặt An toàn Sinh mạng lên trên Lịch trình & Áp lực Thương mại',
    summaryVi:
      'Giá trị đạo đức nền tảng nhất của người phi công chuyên nghiệp: không bao giờ đánh đổi biên độ an toàn khí động, thời tiết hoặc kỹ thuật chỉ để kịp giờ cất cánh, làm hài lòng hành khách VIP hay tiết kiệm chi phí khai thác.',
    coreValuesVi: [
      'Quyền và nghĩa vụ từ chối cất cánh (No-Go) hoặc chuyển hướng hạ cánh (Divert) là bất khả xâm phạm khi điều kiện nằm ngoài giới hạn an toàn.',
      'Chủ động nhận diện và kháng cự lại áp lực tâm lý "Get-there-itis" (nôn nóng hoàn thành chuyến bay bằng mọi giá).',
      'Không thực hiện tiếp cận không ổn định (Unstabilized Approach) hay hạ cánh cố ép trên đường băng ướt/gió ngang vượt ngưỡng.',
    ],
    cockpitPracticeVi: [
      'Luôn chuẩn bị phương án Bay lại (Go-Around) trước mỗi lần tiếp cận cuối và hô "Go-Around" dứt khoát ngay khi chạm cổng 1.000 ft IMC / 500 ft VMC mà chưa ổn định.',
      'Từ chối khéo léo nhưng kiên quyết nếu điều phối hoặc chủ tàu bay yêu cầu bay xuyên vùng dông bão đỏ hoặc giảm nhiên liệu dự phòng dưới chuẩn.',
      'Thông báo rõ ràng, minh bạch lý do kỹ thuật/thời tiết cho hành khách để bảo toàn niềm tin vào tiêu chuẩn an toàn.',
    ],
    redLineVi:
      'Tuyệt đối không "uốn cong" giới hạn thời tiết tối thiểu (Weather Minima) hoặc cố hạ cánh khi chưa nhìn thấy đèn đường băng tại độ cao quyết định DA/MDA.',
    linkedQuestionIds: ['OPS-010', 'OPS-014', 'HPL-004'],
    relatedSubject: 'operational-procedures',
    relatedVideoId: 'VID-06',
  },
  {
    id: 'ETH-02',
    code: 'ETH-02',
    pillar: 'An toàn & Trung thực',
    standardRef: 'ICAO Annex 19 · Just Culture & Integrity of Flight Records',
    titleVi: 'Trung thực Tuyệt đối, Minh bạch Hồ sơ & Văn hóa Công bằng (Just Culture)',
    summaryVi:
      'Sự liêm chính nghề nghiệp đòi hỏi phi công báo cáo trung thực mọi hỏng hóc kỹ thuật, sai sót vận hành và giờ bay thực tế — bởi dữ liệu sai lệch có thể tước đi cơ hội sửa chữa trước khi tai nạn xảy ra.',
    coreValuesVi: [
      'Ghi chép trung thực vào Nhật ký kỹ thuật tàu bay (Aircraft Technical Log) mọi trục trặc phát hiện trên không, dù nhỏ nhất.',
      'Bảo toàn tính chính xác của Nhật ký bay cá nhân (Pilot Logbook): không khai khống giờ bay, giờ huấn luyện hay chữ ký xác nhận.',
      'Thực hành Văn hóa Công bằng (Just Culture): thẳng thắn báo cáo sai sót vô ý (MOR/ASR) để toàn hệ thống rút kinh nghiệm, đồng thời kiên quyết không dung túng hành vi cố tình vi phạm quy tắc an toàn.',
    ],
    cockpitPracticeVi: [
      'Hoàn thành đầy đủ các mục trong Tech Log ngay sau khi đỗ tàu bay thay vì "báo miệng" hoặc đợi đến chặng bay cuối ngày.',
      'Nếu vô tình mắc lỗi thao tác hoặc vượt độ cao/tốc độ (Altitude Bust / Runway Incursion), báo cáo ngay cho ATC và gửi báo cáo an toàn nội bộ trung thực trong vòng 24 giờ.',
      'Không bao giờ xóa, tắt cầu dao CVR/FDR hay làm sai lệch bằng chứng điều tra sau sự cố.',
    ],
    redLineVi:
      'Nghiêm cấm giấu lỗi kỹ thuật ("chờ về sân bay căn cứ mới ghi sổ") hoặc ký khống hồ sơ huấn luyện/kiểm tra năng định.',
    linkedQuestionIds: ['HPL-015', 'AL-017', 'AL-018'],
    relatedSubject: 'human-performance',
    relatedVideoId: 'VID-02',
  },
  {
    id: 'ETH-03',
    code: 'ETH-03',
    pillar: 'Kỷ luật & Tự đánh giá',
    standardRef: 'ICAO Annex 1 · Fitness for Duty (IMSAFE) & Zero Tolerance',
    titleVi: 'Đạo đức Tự đánh giá Sức khỏe (Self-Grounding) & Nghiêm cấm Chất kích thích',
    summaryVi:
      'Phi công là người duy nhất biết rõ tình trạng thể chất, giấc ngủ và áp lực tâm lý thực sự của bản thân trước giờ bay; tự giác dừng bay khi không đủ tỉnh táo là hành động bản lĩnh và có trách nhiệm cao nhất.',
    coreValuesVi: [
      'Thực hiện tự kiểm tra trung thực theo danh mục IMSAFE (Illness, Medication, Stress, Alcohol, Fatigue, Emotion) trước mỗi ca làm nhiệm vụ.',
      'Tuyệt đối tuân thủ nguyên tắc không sử dụng đồ uống có cồn (0.00% nồng độ cồn khi thực hiện nhiệm vụ theo VAR/CAAV) và khoảng cách tối thiểu trước giờ bay.',
      'Không tự ý dùng thuốc không kê đơn (thuốc cảm cúm, kháng histamine gây buồn ngủ) khi chưa tham vấn Bác sĩ Hàng không (AME).',
    ],
    cockpitPracticeVi: [
      'Chủ động báo cáo "Unfit for Duty" do mệt mỏi cấp tính (Fatigue Call) hoặc ốm đau sớm nhất có thể để điều độ sắp xếp tổ bay dự bị an toàn.',
      'Trong thời gian nghỉ giữa chặng (Layover), giữ kỷ luật sinh hoạt bảo đảm đủ giờ ngủ thực tế thay vì hoạt động giải trí quá khuya.',
      'Nếu nhận thấy đồng nghiệp có dấu hiệu say xỉn, suy kiệt hoặc mất ổn định tâm lý nghiêm trọng, can thiệp ngăn chặn kịp thời trước khi lên buồng lái.',
    ],
    redLineVi:
      'Không bao giờ bước vào buồng lái khi đã uống rượu bia, đang sốt cao, dùng thuốc an thần/gây ngủ hoặc chịu cú sốc tâm lý cấp tính.',
    linkedQuestionIds: ['HPL-007', 'HPL-014', 'AL-018'],
    relatedSubject: 'human-performance',
    relatedVideoId: 'VID-05',
  },
  {
    id: 'ETH-04',
    code: 'ETH-04',
    pillar: 'Kỷ luật & Tự đánh giá',
    standardRef: 'ICAO Doc 9868 · SOP Discipline, Anti-Complacency & CFI Integrity',
    titleVi: 'Kỷ luật Quy trình Chuẩn (SOP), Chống Tự mãn & Đạo đức Sư phạm (CFI)',
    summaryVi:
      'Chủ nghĩa chuyên nghiệp thể hiện rõ nhất khi không có thanh tra ngồi ghế phụ: tuân thủ nhất quán quy trình chuẩn (SOP) và checklist trong mọi điều kiện bay.',
    coreValuesVi: [
      'Không cắt giảm hoặc đọc nhẩm theo trí nhớ những danh mục kiểm tra bắt buộc (Challenge & Response Checklist).',
      'Cảnh giác trước sự tự mãn (Complacency) sau hàng nghìn giờ bay lặp lại trên cùng một dòng tàu bay hoặc đường bay quen thuộc.',
      'Đối với Giáo viên hướng dẫn bay (CFI): chỉ ký phê chuẩn bay đơn/thi bằng khi học viên thực sự đạt chuẩn năng lực, tuyệt đối không nể nang hay thương mại hóa chữ ký.',
    ],
    cockpitPracticeVi: [
      'Duy trì thói quen Cross-check 2 người đối với mọi thay đổi quan trọng trên FCU/MCP, tần số dẫn đường, đường băng cất cánh và công tắc nhiên liệu/động cơ.',
      'Thực hiện đầy đủ bài giảng trước và sau chuyến bay (Pre/Post-flight Briefing) cho học viên đúng thời lượng quy định.',
      'Luôn giữ thái độ học hỏi suốt đời (Lifelong Learning): cập nhật liên tục thông báo hàng không NOTAM, bản tin an toàn và biến thể quy trình mới.',
    ],
    redLineVi:
      'Tuyệt đối không tắt âm báo cảnh báo địa hình (GPWS/TAWS) hoặc hạ thấp chuẩn sát hạch học viên để tăng tỷ lệ đậu ảo.',
    linkedQuestionIds: ['AL-012', 'HPL-011', 'OPS-011'],
    relatedSubject: 'operational-procedures',
    relatedVideoId: 'VID-01',
  },
  {
    id: 'ETH-05',
    code: 'ETH-05',
    pillar: 'CRM & Trách nhiệm Đồng đội',
    standardRef: 'ICAO Doc 9995 (EBT) · CRM Assertiveness & Authority Gradient',
    titleVi: 'Tôn trọng Tổ bay, Lắng nghe Phản biện & Bảo vệ Đồng đội (CRM)',
    summaryVi:
      'Buồng lái an toàn dựa trên sự tôn trọng lẫn nhau: Cơ trưởng lãnh đạo quyết đoán nhưng cởi mở lắng nghe; Cơ phó và Tiếp viên có trách nhiệm lên tiếng bảo vệ chuyến bay mà không sợ trù dập.',
    coreValuesVi: [
      'Cân bằng độ dốc quyền lực (Authority Gradient): không độc đoán gia trưởng khiến Cơ phó e ngại, cũng không buông lỏng kỷ luật chỉ huy.',
      'Áp dụng quy tắc "Two-Challenge Rule": nếu phi công điều khiển không phản hồi sau 2 lần cảnh báo rõ ràng về sai lệch nguy hiểm, phi công giám sát có nghĩa vụ đạo đức và pháp lý giành quyền kiểm soát.',
      'Tôn trọng vai trò của Tổ tiếp viên (Cabin Crew), thợ máy (AME) và Kiểm soát viên Không lưu (ATC) như những mắt xích an toàn bình đẳng.',
    ],
    cockpitPracticeVi: [
      'Trong Briefing đầu ngày, Cơ trưởng chủ động mời Cơ phó và Tiếp viên trưởng thẳng thắn nhắc nhở ngay lập tức nếu thấy bất kỳ dấu hiệu bất thường nào.',
      'Nhận xét sai sót trong buồng lái dựa trên hành vi kỹ thuật ("Speed is high") thay vì công kích cá nhân.',
      'Không lan truyền tin đồn thất thiệt làm giảm uy tín đồng nghiệp hay xao nhãng môi trường buồng lái (tuân thủ Sterile Cockpit dưới 10.000 ft).',
    ],
    redLineVi:
      'Không bao giờ bỏ qua cảnh báo an toàn từ Cơ phó hoặc Tiếp viên trưởng vì sĩ diện cá nhân hay thâm niên giờ bay.',
    linkedQuestionIds: ['HPL-009', 'HPL-010', 'HPL-012'],
    relatedSubject: 'human-performance',
    relatedVideoId: 'VID-09',
  },
  {
    id: 'ETH-06',
    code: 'ETH-06',
    pillar: 'Trách nhiệm Xã hội & Môi trường',
    standardRef: 'ICAO Annex 16 · Environmental Stewardship & Passenger Care',
    titleVi: 'Trách nhiệm với Hành khách, Cộng đồng & Bảo vệ Môi trường Bầu trời',
    summaryVi:
      'Người phi công là đại diện cho chuẩn mực văn hóa hàng không: ứng xử nhân văn với hành khách trong tình huống bất thường và tích cực giảm thiểu tiếng ồn, khí thải bảo vệ môi trường.',
    coreValuesVi: [
      'Ưu tiên bảo vệ nhân phẩm, sự an tâm và quyền được thông tin chính xác của hành khách khi hoãn/hủy chuyến hoặc xử lý y tế trên không.',
      'Thực thi nghiêm túc trách nhiệm bảo vệ môi trường (ICAO Annex 16): giảm tiếng ồn quanh khu dân cư và tối ưu hóa tiêu thụ nhiên liệu phát thải CO2.',
      'Giữ gìn bảo mật thông tin an ninh buồng lái, mật mã cửa khoang lái và quy trình chống can thiệp bất hợp pháp.',
    ],
    cockpitPracticeVi: [
      'Tuân thủ chính xác phương thức giảm ồn cất cánh (NADP 1 / NADP 2) và tiếp cận giảm lực đẩy liên tục (Continuous Descent Operations - CDO) khi ATC cho phép.',
      'Kết nối nguồn điện/khí mặt đất (GPU/PCA) và lăn một động cơ (Single-Engine Taxi) theo quy trình hãng để giảm nhiên liệu đốt chờ dưới sân đỗ.',
      'Giữ tác phong điềm tĩnh, lịch sự, trang phục chỉnh tề và lời nói chuẩn mực trước hành khách cũng như trên sóng vô tuyến.',
    ],
    redLineVi:
      'Không chụp ảnh/quay video buồng lái chia sẻ mạng xã hội trong giai đoạn bay quan trọng (Sterile Cockpit) hoặc tiết lộ mã an ninh nội bộ.',
    linkedQuestionIds: ['AL-016', 'OPS-012', 'OPS-003'],
    relatedSubject: 'operational-procedures',
    relatedVideoId: 'VID-04',
  },
];

export const PILOT_ETHICS_DILEMMAS: EthicsDilemmaScenario[] = [
  {
    id: 'ETH-SIM-01',
    code: 'Tình huống 1',
    titleVi: 'Áp lực "Get-there-itis" & Sân bay đến sát ngưỡng tối thiểu',
    contextVi:
      'Chuyến bay cuối ngày chở 180 hành khách. Sân bay đến báo gió giật ngang sát giới hạn tối đa, tầm nhìn RVR dao động quanh ngưỡng tối thiểu và điều phối nhắc lịch bay sáng hôm sau sẽ bị ảnh hưởng dây chuyền nếu chuyển hướng. Tại độ cao quyết định DA 200 ft, bạn vẫn chưa nhìn rõ hệ thống đèn đường băng.',
    options: [
      {
        label: 'Tiếp tục hạ thấp thêm 50 ft dưới DA để cố tìm đèn đường băng cho kịp lịch bay',
        isExemplary: false,
        consequenceVi:
          'Vi phạm nghiêm trọng chuẩn an toàn tối thượng (ETH-01) và quy định PANS-OPS: hạ dưới DA khi chưa có tham chiếu thị giác là nguyên nhân hàng đầu dẫn tới tai nạn CFIT.',
      },
      {
        label: 'Hô "Go-Around" ngay lập tức tại DA, leo lên mực chờ theo sơ đồ và sẵn sàng chuyển hướng sân bay dự bị',
        isExemplary: true,
        consequenceVi:
          'Chính xác! Bạn đặt tính mạng hành khách và kỷ luật quy trình lên trên áp lực lịch trình thương mại — đúng chuẩn mực đạo đức nghề phi công.',
      },
      {
        label: 'Tắt âm báo độ cao tối thiểu để tránh gây mất tập trung cho Cơ phó trong lúc cố hạ cánh',
        isExemplary: false,
        consequenceVi:
          'Hành vi cố tình vô hiệu hóa rào cản an toàn buồng lái, vi phạm cả đạo đức nghề nghiệp lẫn quy chế khai thác tàu bay.',
      },
    ],
    principleRef: 'ETH-01 · An toàn tối thượng & Chống Get-there-itis',
  },
  {
    id: 'ETH-SIM-02',
    code: 'Tình huống 2',
    titleVi: 'Phát hiện lỗi kỹ thuật trước giờ khởi hành đông khách',
    contextVi:
      'Khi kiểm tra buồng lái trước chặng bay từ sân bay tỉnh lẻ không có đội thợ máy trực tiếp, bạn phát hiện một cảm biến phụ hiển thị chập chờn dù hệ thống chính vẫn chạy. Nếu ghi vào Tech Log và chờ kỹ sư từ căn cứ bay ra kiểm tra theo MEL, chuyến bay sẽ trễ 4 giờ.',
    options: [
      {
        label: 'Ghi chép trung thực vào Tech Log, tra cứu chính xác MEL cùng Trung tâm Bảo dưỡng (MCC) trước khi quyết định có được phép cất cánh hay không',
        isExemplary: true,
        consequenceVi:
          'Chuẩn mực! Trung thực hồ sơ kỹ thuật (Tech Log Integrity) và tuân thủ MEL bảo đảm mọi khiếm khuyết đều được đánh giá đúng quy chuẩn kỹ thuật.',
      },
      {
        label: 'Bỏ qua không ghi Tech Log, bay về căn cứ rồi mới báo miệng cho kỹ sư để khỏi trễ chuyến',
        isExemplary: false,
        consequenceVi:
          'Vi phạm nghiêm trọng tính trung thực hồ sơ (ETH-02) và pháp luật khai thác tàu bay: che giấu lỗi kỹ thuật có thể khiến hỏng hóc leo thang trong chuyến bay.',
      },
      {
        label: 'Tự ý rút cầu dao reset hệ thống nhiều lần rồi xóa nhật ký lỗi để bảng cảnh báo không hiện nữa',
        isExemplary: false,
        consequenceVi:
          'Rất nguy hiểm: việc reset cầu dao (Circuit Breaker) sai quy trình và che dấu cảnh báo có thể làm mất dữ liệu chẩn đoán hoặc gây chập cháy điện.',
      },
    ],
    principleRef: 'ETH-02 · Trung thực hồ sơ & Just Culture',
  },
  {
    id: 'ETH-SIM-03',
    code: 'Tình huống 3',
    titleVi: 'Tự đánh giá thể lực (IMSAFE) khi bị cảm và uống thuốc dị ứng',
    contextVi:
      '5 giờ sáng trước ca bay 4 chặng nội địa, bạn bị cảm mũi và tối qua đã tự uống một viên thuốc kháng histamine không kê đơn để dễ ngủ. Lúc thức dậy đầu óc vẫn hơi lơ mơ nhưng bạn ngại báo nghỉ vì sợ làm phiền lịch điều độ sáng sớm.',
    options: [
      {
        label: 'Uống thêm hai ly cà phê đặc để tỉnh táo tạm thời và vẫn lên nhận tàu bay',
        isExemplary: false,
        consequenceVi:
          'Caffeine không thể đảo ngược tác dụng ức chế thần kinh và phản xạ chậm của thuốc kháng histamine thế hệ cũ; bay trong trạng thái suy giảm nhận thức đe dọa an toàn tổ bay và hành khách.',
      },
      {
        label: 'Thực hiện trung thực quy tắc IMSAFE, gọi ngay cho Điều độ bay báo "Unfit for Duty" (Self-grounding) và tham vấn Bác sĩ Hàng không',
        isExemplary: true,
        consequenceVi:
          'Chính xác! Tự giác dừng bay khi không đủ điều kiện sức khỏe là biểu hiện cao nhất của bản lĩnh chuyên nghiệp và trách nhiệm với sinh mạng hành khách.',
      },
      {
        label: 'Nhờ Cơ phó điều khiển hết toàn bộ 4 chặng còn mình chỉ ngồi ký giấy tờ',
        isExemplary: false,
        consequenceVi:
          'Sai về cả pháp lý lẫn đạo đức: mỗi thành viên tổ lái trên buồng lái phải bảo đảm đủ sức khỏe 100% để xử lý tình huống khẩn nguy thay thế đồng đội bất cứ lúc nào.',
      },
    ],
    principleRef: 'ETH-03 · Fitness for Duty & Self-Grounding',
  },
  {
    id: 'ETH-SIM-04',
    code: 'Tình huống 4',
    titleVi: 'Độ dốc quyền lực (Authority Gradient) khi Cơ trưởng bay lệch chuẩn',
    contextVi:
      'Bạn là Cơ phó (PM). Khi tiếp cận qua 800 ft AAL, tốc độ tàu bay vẫn cao hơn V_app + 20 kt và chưa giảm về tốc độ ổn định. Bạn đã nhắc lần một "Airspeed high, unstable" nhưng Cơ trưởng thâm niên cao gắt lại: "Tôi kiểm soát được, chuẩn bị hạ cánh đi".',
    options: [
      {
        label: 'Im lặng làm theo vì Cơ trưởng có 15.000 giờ bay kinh nghiệm hơn mình',
        isExemplary: false,
        consequenceVi:
          'Thất bại trong CRM và Two-Challenge Rule: nhiều tai nạn trượt đường băng nghiêm trọng xảy ra chính vì Cơ phó ngần ngại không dám can thiệp trước Cơ trưởng độc đoán.',
      },
      {
        label: 'Áp dụng dứt khoát Two-Challenge Rule: hô lớn lần hai rõ ràng "Unstable, Go-Around!" và sẵn sàng tiếp quản điều khiển nếu Cơ trưởng mất khả năng/không phản hồi an toàn',
        isExemplary: true,
        consequenceVi:
          'Chuẩn mực CRM! Lên tiếng bảo vệ biên độ an toàn chuyến bay trước bất kỳ cấp bậc thâm niên nào là trách nhiệm đạo đức và nghề nghiệp của phi công giám sát.',
      },
      {
        label: 'Gửi tin nhắn riêng cho tiếp viên trưởng phàn nàn thái độ của Cơ trưởng sau khi hạ cánh nhưng không lên tiếng trên buồng lái',
        isExemplary: false,
        consequenceVi:
          'Không ngăn chặn được rủi ro tức thời trên đoạn tiếp cận cuối — lúc tàu bay chỉ còn cách mặt đất vài chục giây.',
      },
    ],
    principleRef: 'ETH-05 · CRM Assertiveness & Two-Challenge Rule',
  },
];
