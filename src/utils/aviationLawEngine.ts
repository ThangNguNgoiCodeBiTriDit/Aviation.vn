import { AviationLawCategory, AviationLawModule } from '../types/aviation';

export type AirspaceClass = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';

export interface AirspaceRuleSummary {
  airspaceClass: AirspaceClass;
  classificationLabel: string;
  flightRulesAllowed: string;
  atcClearanceRequired: string;
  separationProvided: string;
  speedLimitKt: string;
  radioRequirement: string;
  vfrVisibilityMin: string;
  vfrCloudClearance: string;
}

export type RightOfWayScenarioId =
  | 'head-on'
  | 'converging'
  | 'overtaking'
  | 'landing'
  | 'aircraft-hierarchy';

export interface RightOfWayRule {
  id: RightOfWayScenarioId;
  titleVi: string;
  priorityRuleVi: string;
  pilotActionVi: string;
  legalBasis: string;
}

export function getAirspaceRules(
  airspaceClass: AirspaceClass,
  aboveFl100: boolean
): AirspaceRuleSummary {
  const speedHigh = 'Không giới hạn (trừ quy định riêng từng quốc gia)';
  const speedLow = 'Tối đa 250 kt IAS';

  switch (airspaceClass) {
    case 'A':
      return {
        airspaceClass: 'A',
        classificationLabel: 'Vùng trời kiểm soát nghiêm ngặt (chỉ IFR)',
        flightRulesAllowed: 'Chỉ cho phép bay bằng thiết bị (IFR)',
        atcClearanceRequired: 'Bắt buộc có huấn lệnh ATC trước khi vào',
        separationProvided: 'Phân cách mọi tàu bay IFR với nhau',
        speedLimitKt: 'Không áp dụng giới hạn 250 kt (trừ khu vực tiếp cận)',
        radioRequirement: 'Bắt buộc liên lạc vô tuyến 2 chiều liên tục',
        vfrVisibilityMin: 'Không áp dụng (cấm VFR)',
        vfrCloudClearance: 'Không áp dụng (cấm VFR)',
      };
    case 'B':
      return {
        airspaceClass: 'B',
        classificationLabel: 'Vùng trời kiểm soát quanh sân bay bận rộn',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Bắt buộc có huấn lệnh ATC cho cả IFR và VFR',
        separationProvided: 'Phân cách mọi tàu bay (IFR–IFR, IFR–VFR, VFR–VFR)',
        speedLimitKt: aboveFl100 ? speedHigh : speedLow,
        radioRequirement: 'Bắt buộc liên lạc vô tuyến 2 chiều liên tục',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km',
        vfrCloudClearance: 'Thoát khỏi mây (Clear of cloud)',
      };
    case 'C':
      return {
        airspaceClass: 'C',
        classificationLabel: 'Vùng trời kiểm soát phổ biến (TMA / CTR lớn)',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Bắt buộc có huấn lệnh ATC cho cả IFR và VFR',
        separationProvided: 'IFR tách biệt IFR & VFR; VFR nhận thông tin giao thông về VFR khác',
        speedLimitKt: aboveFl100 ? 'Không giới hạn (IFR) · 250 kt (VFR tuỳ quốc gia)' : '250 kt IAS cho VFR',
        radioRequirement: 'Bắt buộc liên lạc vô tuyến 2 chiều liên tục',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km',
        vfrCloudClearance: '1.500 m ngang · 300 m (1.000 ft) đứng khỏi mây',
      };
    case 'D':
      return {
        airspaceClass: 'D',
        classificationLabel: 'Vùng trời kiểm soát quanh sân bay trung bình',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Bắt buộc có huấn lệnh ATC cho cả IFR và VFR',
        separationProvided: 'IFR tách biệt IFR; IFR & VFR nhận thông tin giao thông lẫn nhau',
        speedLimitKt: speedLow,
        radioRequirement: 'Bắt buộc liên lạc vô tuyến 2 chiều liên tục',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km',
        vfrCloudClearance: '1.500 m ngang · 300 m (1.000 ft) đứng khỏi mây',
      };
    case 'E':
      return {
        airspaceClass: 'E',
        classificationLabel: 'Vùng trời kiểm soát cho IFR (VFR tự do bay)',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Chỉ bắt buộc đối với IFR; VFR không cần huấn lệnh ATC',
        separationProvided: 'Chỉ phân cách IFR–IFR; cung cấp thông tin giao thông trong khả năng',
        speedLimitKt: aboveFl100 ? speedHigh : speedLow,
        radioRequirement: 'Bắt buộc với IFR; không bắt buộc với VFR',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km',
        vfrCloudClearance: '1.500 m ngang · 300 m (1.000 ft) đứng khỏi mây',
      };
    case 'F':
      return {
        airspaceClass: 'F',
        classificationLabel: 'Vùng trời tư vấn không lưu (Advisory)',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Không yêu cầu huấn lệnh ATC (cung cấp dịch vụ tư vấn cho IFR tham gia)',
        separationProvided: 'Tư vấn tách biệt IFR–IFR trong khả năng + Thông tin bay (FIS)',
        speedLimitKt: aboveFl100 ? speedHigh : speedLow,
        radioRequirement: 'Bắt buộc với IFR; không bắt buộc với VFR',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km (hoặc thấp hơn ≤ 3.000 ft theo quốc gia)',
        vfrCloudClearance: '1.500 m ngang · 300 m đứng (thoát mây nếu ≤ 3.000 ft)',
      };
    case 'G':
      return {
        airspaceClass: 'G',
        classificationLabel: 'Vùng trời không kiểm soát (Uncontrolled)',
        flightRulesAllowed: 'Cho phép cả IFR và VFR',
        atcClearanceRequired: 'Không yêu cầu huấn lệnh ATC',
        separationProvided: 'Không phân cách ATC; chỉ cung cấp dịch vụ thông báo bay (FIS)',
        speedLimitKt: aboveFl100 ? speedHigh : speedLow,
        radioRequirement: 'Bắt buộc liên lạc 2 chiều với IFR; không bắt buộc với VFR',
        vfrVisibilityMin: aboveFl100 ? '8 km' : '5 km (≥ 1.5–5 km ở thấp ≤ 3.000 ft / 140 kt)',
        vfrCloudClearance: '1.500 m ngang · 300 m đứng (thoát mây & thấy mặt đất nếu ≤ 3.000 ft)',
      };
  }
}

export const RIGHT_OF_WAY_RULES: RightOfWayRule[] = [
  {
    id: 'head-on',
    titleVi: 'Hai tàu bay đối đầu (Approaching Head-on)',
    priorityRuleVi: 'Không bên nào được ưu tiên hơn bên nào.',
    pilotActionVi: 'Cả hai tổ lái phải chủ động đổi hướng rẽ sang PHẢI (Alter heading to the right) để giữ khoảng cách an toàn.',
    legalBasis: 'ICAO Annex 2 · Mục 3.2.2.2',
  },
  {
    id: 'converging',
    titleVi: 'Hai tàu bay bay cắt hướng (Converging)',
    priorityRuleVi: 'Tàu bay nào thấy tàu bay kia ở bên PHẢI mình phải nhường đường (trừ quy tắc thứ tự loại tàu bay).',
    pilotActionVi: 'Nếu thấy đèn xanh (cánh phải) hoặc thân chiếc khác bên phải: giảm tốc hoặc rẽ tránh, không cắt ngang mũi.',
    legalBasis: 'ICAO Annex 2 · Mục 3.2.2.3',
  },
  {
    id: 'overtaking',
    titleVi: 'Vượt tàu bay đi trước (Overtaking)',
    priorityRuleVi: 'Tàu bay bị vượt luôn có quyền ưu tiên; tàu bay đang vượt từ góc > 70° phía sau phải nhường đường.',
    pilotActionVi: 'Tàu bay vượt phải đổi hướng sang PHẢI để vượt qua và giữ khoảng cách an toàn cho tới khi vượt hẳn.',
    legalBasis: 'ICAO Annex 2 · Mục 3.2.2.4',
  },
  {
    id: 'landing',
    titleVi: 'Tiếp cận hạ cánh & Tình huống khẩn nguy',
    priorityRuleVi: 'Tàu bay đang ở độ cao THẤP hơn trên đoạn tiếp cận cuối được ưu tiên hơn tàu bay ở cao hơn (nhưng không được cắt ngang trước tàu bay đang hạ cánh). Tàu bay KHẨN NGUY được ưu tiên tuyệt đối.',
    pilotActionVi: 'Nhường đường ngay cho tàu bay đang xả đà trên đường băng hoặc tàu bay đã phát Mayday hạ cánh khẩn.',
    legalBasis: 'ICAO Annex 2 · Mục 3.2.2.5',
  },
  {
    id: 'aircraft-hierarchy',
    titleVi: 'Thứ tự ưu tiên theo chủng loại tàu bay',
    priorityRuleVi: 'Khí cầu (Balloons) > Tàu lượn (Gliders) > Khí cầu điều khiển (Airships) > Tàu bay đang kéo vật thể/tàu lượn > Tàu bay có động cơ.',
    pilotActionVi: 'Tàu bay phản lực/cánh quạt có động cơ luôn phải nhường đường cho tàu lượn, khí cầu và tàu bay đang kéo băng rôn/tàu lượn.',
    legalBasis: 'ICAO Annex 2 · Mục 3.2.2.3 (a)–(d)',
  },
];

export function filterAviationLawModules(
  modules: AviationLawModule[],
  category: AviationLawCategory | 'ALL',
  search: string
): AviationLawModule[] {
  const q = search.trim().toLowerCase();
  return modules.filter((mod) => {
    if (category !== 'ALL' && mod.category !== category) return false;
    if (!q) return true;
    const text = [
      mod.code,
      mod.legalSource,
      mod.titleVi,
      mod.summaryVi,
      ...mod.keyProvisionsVi,
      ...mod.pilotComplianceVi,
      mod.legalNoteVi,
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  });
}
