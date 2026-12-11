export const ROOM_CATEGORIES = [
  {
    id: 'sinh-hoat-chung',
    name: 'Khu vực sinh hoạt chung',
    rooms: ['Phòng khách', 'Phòng sinh hoạt chung', 'Phòng ăn', 'Bếp', 'Phòng giải trí'],
  },
  {
    id: 'nghi-ngoi',
    name: 'Khu vực nghỉ ngơi',
    rooms: ['Phòng ngủ master', 'Phòng ngủ thường', 'Phòng ngủ trẻ em', 'Phòng ngủ khách', 'Phòng thay đồ'],
  },
  {
    id: 'phu-tro',
    name: 'Khu vực phụ trợ',
    rooms: ['WC', 'Phòng tắm', 'Kho', 'Phòng giặt', 'Phòng phơi', 'Phòng kỹ thuật'],
  },
  {
    id: 'tam-linh',
    name: 'Khu vực tâm linh',
    rooms: ['Phòng thờ', 'Không gian thờ cúng'],
  },
  {
    id: 'giao-thong',
    name: 'Khu vực giao thông',
    rooms: ['Cầu thang', 'Thang máy', 'Hành lang', 'Sảnh', 'Giếng trời'],
  },
  {
    id: 'ngoai-nha',
    name: 'Không gian ngoài nhà',
    rooms: ['Sân trước', 'Sân sau', 'Sân vườn', 'Gara ô tô', 'Chỗ để xe máy', 'Ban công', 'Sân thượng', 'Hồ nước', 'Tiểu cảnh'],
  },
];

export const BUILDING_TYPES = [
  { value: 'nha-pho', label: 'Nhà phố' },
  { value: 'nha-cap-4', label: 'Nhà cấp 4' },
  { value: 'nha-gac-lung', label: 'Nhà có gác lửng' },
  { value: 'nha-ong', label: 'Nhà ống' },
  { value: 'biet-thu', label: 'Biệt thự' },
  { value: 'nha-vuon', label: 'Nhà vườn' },
  { value: 'nha-nghi-duong', label: 'Nhà nghỉ dưỡng' },
  { value: 'nha-ket-hop-kinh-doanh', label: 'Nhà ở kết hợp kinh doanh' },
  { value: 'nha-ket-hop-van-phong', label: 'Nhà ở kết hợp văn phòng' },
  { value: 'van-phong', label: 'Văn phòng làm việc' },
  { value: 'truong-hoc', label: 'Trường học' },
  { value: 'cong-trinh-cong-cong', label: 'Công trình công cộng' },
  { value: 'nha-xuong', label: 'Nhà xưởng' },
  { value: 'khac', label: 'Công trình khác' },
];

export const LAND_SHAPES = [
  { value: 'chu-nhat', label: 'Hình chữ nhật' },
  { value: 'vuong', label: 'Hình vuông' },
  { value: 'chu-l', label: 'Hình chữ L' },
  { value: 'thang', label: 'Hình thang' },
  { value: 'meo', label: 'Đất méo / không vuông góc' },
  { value: 'tu-do', label: 'Hình dạng tự do' },
];

export const ORIENTATIONS = [
  'Đông', 'Tây', 'Nam', 'Bắc', 'Đông Nam', 'Đông Bắc', 'Tây Nam', 'Tây Bắc',
];

export const ARCHITECTURE_STYLES = [
  'Hiện đại', 'Tối giản', 'Indochine', 'Cổ điển', 'Nhà vườn nhiệt đới', 'Nhà phố hiện đại', 'Biệt thự Châu Âu', 'Khác',
];
