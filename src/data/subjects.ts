import { SubjectId, SubjectInfo } from '../types/aviation';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'air-law',
    code: '010',
    nameVi: 'Luật Hàng không & Quy tắc bay',
    nameEn: 'Air Law & ATC Procedures',
    description:
      'Công ước Chicago, phân loại vùng trời A–G, quyền ưu tiên tránh va chạm, tiêu chuẩn VFR/IFR và tín hiệu khẩn nguy.',
    icaoAnnex: 'ICAO Annex 2 & Annex 11',
  },
  {
    id: 'aircraft-general',
    code: '020',
    nameVi: 'Kiến thức chung Tàu bay',
    nameEn: 'Aircraft General Knowledge',
    description:
      'Hệ thống đo khí áp Pitot-Static, thiết bị con quay hồi chuyển, động cơ phản lực, thủy lực, điện và tăng áp khoang.',
    icaoAnnex: 'ICAO Doc 10002 · Systems',
  },
  {
    id: 'performance-planning',
    code: '030',
    nameVi: 'Hiệu năng & Lập kế hoạch bay',
    nameEn: 'Flight Performance & Planning',
    description:
      'Các tốc độ V1/VR/V2, trọng tâm CG, ảnh hưởng của độ cao mật độ, tính toán nhiên liệu dự trữ và kế hoạch sân bay dự bị.',
    icaoAnnex: 'ICAO Annex 6 · Performance',
  },
  {
    id: 'human-performance',
    code: '040',
    nameVi: 'Yếu tố Con người & Giới hạn',
    nameEn: 'Human Performance & Limitations',
    description:
      'Thiếu oxy (Hypoxia), ảo giác không gian, nhịp sinh học, mô hình SHELL và quản lý nguồn lực tổ lái (CRM).',
    icaoAnnex: 'ICAO Annex 1 · Human Factors',
  },
  {
    id: 'meteorology',
    code: '050',
    nameVi: 'Khí tượng Hàng không',
    nameEn: 'Aviation Meteorology',
    description:
      'Giải mã bản tin METAR/TAF, khí áp QNH/QFE, hiện tượng gió đứt, đóng băng cánh, giông bão và frông thời tiết.',
    icaoAnnex: 'ICAO Annex 3 · MET',
  },
  {
    id: 'navigation',
    code: '060',
    nameVi: 'Dẫn đường Hàng không',
    nameEn: 'Navigation & Radio Aids',
    description:
      'Đường tròn lớn và đường đẳng giác, độ lệch từ, tam giác gió, VOR/DME, ILS và tính toán thời gian, tốc độ bay.',
    icaoAnnex: 'ICAO Annex 10 · PANS-OPS',
  },
  {
    id: 'operational-procedures',
    code: '070',
    nameVi: 'Quy trình Khai thác & Liên lạc',
    nameEn: 'Operational Procedures & Comms',
    description:
      'Quy trình readback bắt buộc, liên lạc khẩn cấp Mayday/Pan-Pan, hệ thống đèn PAPI, RVSM và hiệu chỉnh nhiệt độ thấp.',
    icaoAnnex: 'ICAO Annex 6 & Doc 4444',
  },
  {
    id: 'principles-of-flight',
    code: '080',
    nameVi: 'Nguyên lý Bay & Khí động học',
    nameEn: 'Principles of Flight',
    description:
      'Góc tấn tới hạn, hiện tượng thất tốc (Stall), hệ số tải trong vòng lượn, hiệu ứng mặt đất, nhiễu động xoáy đầu cánh và Mach.',
    icaoAnnex: 'Aerodynamics Fundamentals',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectInfo>
);
