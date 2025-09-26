/*
Viết một chương trình nhận vào globalConfig và duLieuGiaoThong, sau đó trả về một mảng lenhDieuKhien mới. Chương trình sẽ xử lý từng giao lộ trong mảng duLieuGiaoThong theo quy trình sau:
Bước 1: Phân tích và Quyết định cho từng Giao lộ (Sử dụng .map())
Với mỗi object giaoLo, bạn cần tạo ra một object lenh tương ứng, chứa các quyết định được suy ra từ logic phức tạp dưới đây.
Bước 2: Logic xử lý bên trong .map() cho mỗi giao lộ
a. Xác định thời gian đèn xanh cơ bản:
Dựa vào globalConfig.thoiDiem, dùng if/else để đặt thoiGianDenCoBan:
'giờ cao điểm': 30 giây
'ban đêm': 90 giây
'bình thường': 60 giây
b. Tính điểm ưu tiên (Priority Score):
Khởi tạo diemUuTien = 0.
Cộng điểm dựa trên các điều kiện sau:
+50 điểm nếu giaoLo.coXeCuuThuong là true.
+20 điểm nếu giaoLo.luongXe là 'cao' VÀ đang trong globalConfig.thoiDiem là 'giờ cao điểm'.
+10 điểm nếu giaoLo.coNguoiDiBoCho là true.
+15 điểm nếu globalConfig.coSuKienDacBiet là true VÀ id của giao lộ nằm trong mảng tuyenDuongChinh.
c. Đưa ra hành động cuối cùng:
Sử dụng if/else với các điều kiện logic phức tạp để xác định chuỗi hanhDong:
ƯU TIÊN CAO NHẤT: Nếu giaoLo.coXeCuuThuong là true, hanhDong phải là "ƯU TIÊN TUYỆT ĐỐI: MỞ LÀN KHẨN CẤP". Các kiểm tra khác không cần xét.
Nếu không có xe cứu thương:
Nếu diemUuTien tính được ở trên lớn hơn 30, hanhDong là "Tăng thời lượng đèn xanh".
Nếu không, hanhDong mặc định là "Vận hành theo chu kỳ cơ bản".
Kiểm tra thời tiết (điều kiện độc lập): Nếu globalConfig.mucDoCanhBaoThoiTiet là 'nguy hiểm', nối thêm chuỗi " & CẢNH BÁO TRƠN TRƯỢT" vào hanhDong đã có.
d. Lấy thông tin bảo trì (Sử dụng fallback với ||):
Tạo một thuộc tính ghiChuBaoTri. Giá trị của nó được lấy từ giaoLo.camBienPhu.ghiChu.
Nếu giaoLo.camBienPhu.ghiChu không tồn tại (undefined), fallback về giá trị mặc định là 'Không có'.
Bước 3: Lọc danh sách cần chú ý đặc biệt (Sử dụng .filter())
Sau khi đã có mảng lenhDieuKhien hoàn chỉnh, tạo một mảng mới tên là danhSachNong chỉ chứa các lệnh điều khiển của những giao lộ có xe cứu thương HOẶC có điểm ưu tiên lớn hơn 0.
*/
// Dữ liệu đầu vào
// --- Object cấu hình toàn cục ---
const globalConfig = {
    thoiDiem: "giờ cao điểm", // 'bình thường', 'ban đêm'
    coSuKienDacBiet: true,
    mucDoCanhBaoThoiTiet: "bình thường" // 'xấu', 'nguy hiểm'
};

// --- Mảng các tuyến đường chính cho sự kiện ---
const tuyenDuongChinh = ["GL01", "GL03"];

// --- Array of Objects: Dữ liệu thời gian thực từ các giao lộ ---
const duLieuGiaoThong = [
    { id: "GL01", luongXe: "cao", coNguoiDiBoCho: true, coXeCuuThuong: false, camBienPhu: { ghiChu: "Cảm biến A cần hiệu chỉnh." } },
    { id: "GL02", luongXe: "trung bình", coNguoiDiBoCho: false, coXeCuuThuong: true, camBienPhu: {} },
    { id: "GL03", luongXe: "thấp", coNguoiDiBoCho: true, coXeCuuThuong: false, camBienPhu: {} },
    { id: "GL04", luongXe: "cao", coNguoiDiBoCho: false, coXeCuuThuong: false, camBienPhu: { ghiChu: "Hoạt động ổn định." } }
];

const lenhDieuKhien = duLieuGiaoThong.map( giaoLo =>
{
    const thoiGianDenCoBan = 
    {
    giờ_cao_điểm : 30 + 'giây',
    ban_đêm : 90 + 'giây',
    bình_thường: 60 + 'giây'
    }
}
)
console.log(giaolo)







)