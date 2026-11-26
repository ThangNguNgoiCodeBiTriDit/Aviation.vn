import { AviationLawModule } from '../types/aviation';

export const AVIATION_LAW_MODULES: AviationLawModule[] = [
  {
    id: 'LAW-01',
    code: 'LAW-01',
    category: 'Công ước Quốc tế & Chủ quyền',
    legalSource: 'Công ước Chicago 1944 · ICAO Doc 7300 & 5 Quyền Tự do Không phận',
    titleVi: 'Công ước Chicago 1944, Chủ quyền Vùng trời & Quyền Tự do Vận chuyển Hàng không',
    summaryVi:
      'Nền tảng pháp lý cao nhất của hàng không dân dụng quốc tế: xác lập chủ quyền hoàn toàn và riêng biệt của quốc gia đối với vùng trời lãnh thổ, thành lập ICAO và quy định quốc tịch tàu bay.',
    keyProvisionsVi: [
      'Điều 1 (Chủ quyền vùng trời): Mỗi quốc gia có chủ quyền hoàn toàn và tuyệt đối đối với khoảng không trên lãnh thổ và lãnh hải của mình.',
      'Điều 3 (Tàu bay dân dụng & Nhà nước): Công ước chỉ áp dụng cho tàu bay dân dụng; cấm sử dụng vũ khí chống lại tàu bay dân dụng đang bay.',
      'Điều 17–20 (Quốc tịch & Đăng ký): Tàu bay mang quốc tịch của quốc gia nơi đăng ký; không được đăng ký hợp lệ tại hơn một quốc gia cùng lúc.',
      'Quyền Tự do Không phận (Freedoms of the Air): Quyền 1 (bay qua không hạ cánh) & Quyền 2 (hạ cánh kỹ thuật tiếp dầu/sửa chữa) thuộc Hiệp định Quá cảnh (IASTA); Quyền 3, 4, 5 điều chỉnh quyền vận tải thương mại song phương.',
    ],
    pilotComplianceVi: [
      'Luôn mang theo đủ bộ giấy tờ bắt buộc trên khoang (Điều 29): Giấy chứng nhận đăng ký (CofR), Giấy chứng nhận đủ điều kiện bay (CofA), Giấy phép tổ lái, Nhật ký hành trình (Journey Log), Giấy phép đài vô tuyến và danh sách hành khách/hàng hóa.',
      'Xin phép bay qua vùng trời/hạ cánh (Overflight & Landing Permit) trước khi khai thác chuyến bay quốc tế vào không phận quốc gia khác.',
      'Không thực hiện quyền vận tải nội địa tại nước ngoài (Cabotage — Quyền thứ 8/9) nếu không có chấp thuận đặc biệt.',
    ],
    legalNoteVi:
      'Quyền tự do thứ 5 cho phép hãng hàng không nước A chở khách từ nước A sang nước B rồi chở tiếp khách từ nước B sang nước C trên cùng chặng bay mở rộng.',
    linkedQuestionIds: ['AL-007', 'AL-014'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-09',
  },
  {
    id: 'LAW-02',
    code: 'LAW-02',
    category: 'Luật HKDD Việt Nam & CAAV',
    legalSource: 'Luật HKDD Việt Nam (66/2006/QH11 & 61/2014/QH13) · Bộ Quy chế VARs',
    titleVi: 'Luật Hàng không Dân dụng Việt Nam, Thẩm quyền CAAV & Bộ Quy chế VARs',
    summaryVi:
      'Hệ thống văn bản quy phạm pháp luật quốc gia điều chỉnh hoạt động hàng không tại Việt Nam, nội luật hóa các Phụ ước (Annexes) của ICAO thành Bộ Quy chế An toàn Hàng không (VARs).',
    keyProvisionsVi: [
      'Cục Hàng không Việt Nam (CAAV) trực thuộc Bộ Giao thông Vận tải thực hiện chức năng quản lý nhà nước chuyên ngành, cấp giấy phép nhân viên, AOC, CofA và giám sát an toàn (USOAP).',
      'Đăng ký tàu bay Việt Nam: Dấu hiệu quốc tịch là "VN", nối tiếp bằng gạch nối và ký hiệu đăng ký (ví dụ: VN-A321); phải gắn biển kim loại chống cháy ghi số đăng ký trên thân tàu bay.',
      'Chứng chỉ Nhà khai thác Tàu bay (AOC — VAR Phần 12): Tổ chức chỉ được phép khai thác vận tải hàng không thương mại khi được Cục HKVN cấp AOC hợp lệ.',
      'Trách nhiệm của Người chỉ huy tàu bay (Cơ trưởng — Luật HKDD Điều 74–76): Có quyền cao nhất trên tàu bay nhằm bảo đảm an toàn, an ninh và kỷ luật chuyến bay.',
    ],
    pilotComplianceVi: [
      'Đảm bảo Bằng lái (Pilot License), Năng định loại/thiết bị (Type/IR Rating) và Giấy chứng nhận sức khỏe (Class 1 / Class 2) đều còn hiệu lực theo VAR Phần 7 trước khi ký nhận chuyến bay.',
      'Tuân thủ nghiêm ngặt giới hạn thời gian làm nhiệm vụ bay và thời gian nghỉ ngơi (FTL — VAR Phần 15) để phòng ngừa mệt mỏi.',
      'Không được phép khai thác tàu bay khi thiếu bất kỳ trang thiết bị tối thiểu nào vượt ngoài giới hạn cho phép của MEL đã được Cục HKVN phê chuẩn.',
    ],
    legalNoteVi:
      'Khi quy định trong điều ước quốc tế (ICAO Annexes / Công ước quốc tế mà Việt Nam là thành viên) có điểm khác với luật trong nước, áp dụng quy định của điều ước quốc tế đó.',
    linkedQuestionIds: ['AL-011', 'AL-012', 'AL-015'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-01',
  },
  {
    id: 'LAW-03',
    code: 'LAW-03',
    category: 'Quy tắc Bay & Vùng trời',
    legalSource: 'ICAO Annex 2 (Rules of the Air) · Thông tư điều hành bay Việt Nam',
    titleVi: 'Quy tắc Bay VFR/IFR, Quyền Ưu tiên Tránh va chạm & Tín hiệu Bay chặn',
    summaryVi:
      'Các quy phạm bắt buộc điều chỉnh hành vi điều khiển tàu bay trên không và trên sân bay nhằm ngăn ngừa va chạm và duy trì trật tự lưu thông hàng không.',
    keyProvisionsVi: [
      'Nguyên tắc thấy và tránh (See and Avoid): Phi công vẫn phải quan sát tránh va chạm ngay cả khi đang bay theo huấn lệnh IFR trong điều kiện khí tượng bằng mắt (VMC).',
      'Quy tắc Bán cầu Mực bay (Semicircular Rule): Hướng từ 000°–179° bay mực lẻ (FL310, FL330, FL350... hoặc 3.500/5.500 ft cho VFR); hướng từ 180°–359° bay mực chẵn (FL300, FL320, FL340... hoặc 4.500/6.500 ft cho VFR).',
      'Quyền ưu tiên nhường đường: Khí cầu > Tàu lượn > Khí cầu điều khiển > Tàu bay kéo vật thể > Tàu bay động cơ; đối đầu rẽ phải; cắt hướng nhường bên phải.',
      'Quy tắc bay chặn (Interception): Lắc cánh ("Bạn đã bị chặn, hãy bay theo tôi"); bật hạ càng + bật đèn hạ cánh liên tục khi bay qua sân bay ("Hạ cánh tại sân bay này").',
    ],
    pilotComplianceVi: [
      'Trên đường băng hoặc khu vực di chuyển sân bay, tàu bay đang hạ cánh hoặc đang tiếp cận hạ cánh luôn được ưu tiên hơn tàu bay đang lăn.',
      'Khi mất liên lạc vô tuyến (Radio Failure): đặt mã Squawk 7600, tuân thủ quy trình VFR (hạ cánh sân bay gần nhất phù hợp) hoặc IFR (giữ tốc độ/mực bay và tuyến đường huấn lệnh cuối cùng).',
      'Tàu bay bay theo chỉ dẫn TCAS RA phải tuân thủ ngay lập tức dù trái với huấn lệnh ATC.',
    ],
    legalNoteVi:
      'Trong khu vực RVSM (FL290–FL410), phân cách cao độ giảm còn 1.000 ft nên bảng mực bay bán cầu dùng bước nhảy 1.000 ft thay vì 2.000 ft như trên FL410.',
    linkedQuestionIds: ['AL-001', 'AL-002', 'AL-006', 'AL-009'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-09',
  },
  {
    id: 'LAW-04',
    code: 'LAW-04',
    category: 'Quy tắc Bay & Vùng trời',
    legalSource: 'ICAO Annex 11 (ATS) & Doc 4444 (PANS-ATM)',
    titleVi: 'Phân loại Vùng trời ATS (Loại A–G), Quy chế VFR Đặc biệt & Giới hạn Độ cao',
    summaryVi:
      'Cấu trúc phân chia không phận quốc tế thành 7 hạng A–G xác định rõ loại hình chuyến bay được phép, yêu cầu liên lạc vô tuyến, phân cách ATC và tiêu chuẩn VMC tối thiểu.',
    keyProvisionsVi: [
      'Vùng trời Kiểm soát (A, B, C, D, E): Vùng trời A chỉ dành cho IFR; từ B–D bắt buộc xin huấn lệnh ATC cho cả VFR và IFR; vùng trời E cho phép VFR không cần huấn lệnh ATC.',
      'Vùng trời Không kiểm soát (F, G): Cung cấp dịch vụ tư vấn (F) hoặc thông báo bay (G); không phân cách giao thông bằng ATC.',
      'Độ cao tối thiểu bay bằng mắt VFR: Không bay thấp hơn 1.000 ft (300 m) trên chướng ngại vật cao nhất trong bán kính 600 m tại khu vực đông dân cư; và 500 ft (150 m) ở khu vực khác (trừ khi cất/hạ cánh).',
      'Đặc quyền VFR Đặc biệt (Special VFR): Chỉ được cấp trong vùng kiểm soát CTR với tầm nhìn tối thiểu 1.500 m (theo khuyến cáo ICAO) và thoát mây để cất/hạ cánh.',
    ],
    pilotComplianceVi: [
      'Luôn tuân thủ giới hạn tốc độ 250 kt IAS dưới 10.000 ft MSL trong vùng trời C, D, E, F, G (trừ khi có phê chuẩn đặc biệt hoặc vận tốc an toàn tối thiểu lớn hơn 250 kt).',
      'Vặn đồng hồ độ cao về mức chuẩn 1013.25 hPa (QNE) khi leo qua Độ cao Chuyển tiếp (Transition Altitude) để bay theo Flight Level.',
      'Nếu không có thiết bị vô tuyến 2 chiều hoặc năng định IFR, tuyệt đối không xâm nhập vùng trời hạng A, B, C, D.',
    ],
    legalNoteVi:
      'Tại ranh giới giữa hai hạng vùng trời liền kề (ví dụ lớp C chồng lên lớp E), luôn áp dụng tiêu chuẩn khắt khe hơn cho tàu bay hoạt động ngay trên mặt ranh giới.',
    linkedQuestionIds: ['AL-003', 'AL-004', 'AL-005', 'AL-013'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-10',
  },
  {
    id: 'LAW-05',
    code: 'LAW-05',
    category: 'An ninh, Khai thác & Trách nhiệm',
    legalSource: 'Công ước Tokyo 1963 · Hague 1970 · Montreal 1971 · ICAO Annex 17 & 18',
    titleVi: 'Luật Hình sự Hàng không, Thẩm quyền Cơ trưởng & An ninh (Unruly Passengers)',
    summaryVi:
      'Quy định thẩm quyền tài phán đối với tội phạm trên tàu bay đang bay, quyền cưỡng chế hợp pháp của Cơ trưởng và quy định vận chuyển hàng hóa nguy hiểm.',
    keyProvisionsVi: [
      'Công ước Tokyo 1963 (Hành vi vi phạm trên tàu bay): Quốc gia đăng ký tàu bay có thẩm quyền tài phán chính đối với các hành vi phạm tội xảy ra trên tàu bay; trao quyền cho Cơ trưởng khống chế, trói giữ (Restraint) và bàn giao người vi phạm tại sân bay hạ cánh kế tiếp.',
      'Bảo vệ miễn trừ pháp lý (Tokyo Điều 10): Cơ trưởng, thành viên tổ bay và hành khách hỗ trợ không phải chịu trách nhiệm dân sự hay hình sự nếu hành động khống chế người gây rối là hợp lý và thiện chí.',
      'Công ước Hague 1970 & Montreal 1971 (và Nghị định thư Bắc Kinh 2010): Hình sự hóa nghiêm khắc hành vi không tặc (Hijacking), phá hoại tàu bay hoặc công trình dẫn đường.',
      'Vận chuyển Hàng hóa Nguy hiểm (ICAO Annex 18 & Doc 9284): Bắt buộc khai báo NOTOC cho Cơ trưởng trước khi cất cánh đối với pin Lithium, chất ăn mòn, chất dễ cháy hoặc vật liệu phóng xạ được phép chở.',
    ],
    pilotComplianceVi: [
      'Khi tiếp nhận hành khách gây rối đe dọa an toàn bay: Cơ trưởng có toàn quyền áp dụng biện pháp ngăn chặn cần thiết, quyết định chuyển hướng hạ cánh khẩn (Diversion) và lập biên bản bàn giao cho công an cửa khẩu.',
      'Kiểm tra kỹ bảng NOTOC (Notification to Captain) trước khi đóng cửa khoang hàng để biết chính xác loại hàng nguy hiểm, vị trí xếp và mã ứng phó khẩn cấp (ERG Code).',
      'Khi bị can thiệp bất hợp pháp (Không tặc): kích hoạt kín mã Transponder 7500 và tuân thủ quy trình an ninh buồng lái khóa kín.',
    ],
    legalNoteVi:
      'Theo Nghị định thư Montreal 2014 sửa đổi Công ước Tokyo 1963, quốc gia nơi tàu bay hạ cánh cũng có thẩm quyền truy tố hành khách gây rối chứ không chỉ riêng quốc gia đăng ký tàu bay.',
    linkedQuestionIds: ['AL-008', 'AL-016', 'OPS-004'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-05',
  },
  {
    id: 'LAW-06',
    code: 'LAW-06',
    category: 'An ninh, Khai thác & Trách nhiệm',
    legalSource: 'Công ước Montreal 1999 (MC99) · ICAO Annex 13 & Annex 16',
    titleVi: 'Trách nhiệm Dân sự Montreal 1999, Điều tra Tai nạn (Annex 13) & Môi trường',
    summaryVi:
      'Khung pháp lý về bồi thường thiệt hại hành khách/hàng hóa trong vận tải quốc tế, nguyên tắc điều tra tai nạn tàu bay độc lập và tiêu chuẩn bảo vệ môi trường.',
    keyProvisionsVi: [
      'Công ước Montreal 1999 (Thay thế hệ thống Warsaw 1929): Thiết lập chế độ trách nhiệm 2 tầng đối với thương vong hành khách — tầng 1 chịu trách nhiệm nghiêm ngặt (Strict Liability) tới ngưỡng quy định bằng Quyền rút vốn đặc biệt (SDR), tầng 2 không giới hạn mức bồi thường trừ khi hãng chứng minh không có lỗi.',
      'Giới hạn trách nhiệm đối với chậm chuyến, mất/hư hỏng hành lý và hàng hóa tính theo đơn vị SDR của Quỹ Tiền tệ Quốc tế (IMF) và được ICAO rà soát định kỳ 5 năm.',
      'ICAO Annex 13 (Điều tra Tai nạn & Sự cố): Mục tiêu DUY NHẤT của điều tra an toàn là phòng ngừa tai nạn tái diễn trong tương lai — KHÔNG nhằm mục đích quy kết lỗi hay phân định trách nhiệm bồi thường/hình sự.',
      'Bảo vệ Dữ liệu An toàn & Hộp đen (CVR/FDR): Quốc gia xảy ra tai nạn chịu trách nhiệm mở cuộc điều tra; quốc gia đăng ký, khai thác, thiết kế và chế tạo tàu bay có quyền cử Đại diện được ủy quyền (Accredited Representative) tham gia.',
    ],
    pilotComplianceVi: [
      'Sau tai nạn hoặc sự cố nghiêm trọng: tổ lái có nghĩa vụ bảo vệ hiện trường, không xóa dữ liệu hộp đen CVR/FDR và phối hợp trung thực với Ủy ban Điều tra Tai nạn theo Annex 13.',
      'Thực hiện đúng phương thức giảm tiếng ồn cất cánh (NADP 1 / NADP 2 — ICAO Annex 16 & Doc 8168) khi hoạt động tại các sân bay gần khu dân cư.',
      'Báo cáo kịp thời sự cố an toàn tự nguyện (Mandatory & Voluntary Occurrence Reporting) để duy trì văn hóa an toàn Just Culture.',
    ],
    legalNoteVi:
      'Trong Annex 13, báo cáo điều tra tai nạn không được sử dụng làm bằng chứng buộc tội trực tiếp đối với tổ lái nếu quốc gia áp dụng cơ chế bảo vệ dữ liệu an toàn theo Phụ lục 2 của Annex 13 & Annex 19.',
    linkedQuestionIds: ['AL-010', 'AL-017', 'HPL-009'],
    relatedSubject: 'air-law',
    relatedVideoId: 'VID-02',
  },
];
