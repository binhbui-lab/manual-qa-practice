/*
Lập trình Robot tự động xử lý đơn hàng 
Bối cảnh thực tế
Bạn là lập trình viên cho một công ty thương mại điện tử. Để tăng tốc độ xử lý, công ty muốn tạo một robot (một kịch bản automation) để tự động sàng lọc và thực hiện các hành động ban đầu đối với mỗi đơn hàng mới. Robot này cần phải đưa ra quyết định dựa trên nhiều yếu tố: thông tin đơn hàng, tình trạng khách hàng, và lượng hàng tồn kho.
Logic (Yêu cầu): 
Viết một chương trình mô phỏng con robot này. Dựa vào bộ dữ liệu đầu vào, robot sẽ xử lý và đưa ra một quyết định cuối cùng theo quy trình sau:
1. Kiểm tra điều kiện tiên quyết: Robot chỉ hoạt động nếu hệ thống không trong giờ bảo trì (!dangBaoTri). Nếu đang bảo trì, robot sẽ báo lại và dừng ngay lập tức.
2. Kiểm tra tồn kho:
- Nếu số lượng sản phẩm khách đặt (soLuongDat) lớn hơn số lượng trong kho (tonKho), robot sẽ thông báo "Hủy đơn hàng do hết tồn kho" và dừng lại.
- Nếu còn hàng, robot sẽ tạm thời "giữ" sản phẩm cho khách bằng cách giảm số lượng tồn kho đi 1 (sử dụng toán tử giảm).
3. Phân tích rủi ro (Cần xác minh thủ công):
 Sau khi đã trừ kho, robot sẽ kiểm tra xem đơn hàng có cần người thật xác minh hay không. Đơn hàng sẽ bị gắn cờ "Cần xác minh" nếu thỏa mãn BẤT KỲ điều kiện nào sau đây:
a. Giá trị đơn hàng lớn hơn $1000 VÀ khách hàng này mới mua dưới 3 lần.
b. Khách hàng không phải là thành viên VIP (!laThanhVienVip) VÀ đơn hàng yêu cầu giao hàng quốc tế.
4. Xử lý tự động:
- Nếu đơn hàng vượt qua tất cả các bước kiểm tra trên, nó sẽ được xử lý tự động. Robot sẽ thông báo "Đơn hàng được tự động xử lý và gửi đến bộ phận đóng gói".
- Sau khi xử lý thành công, robot sẽ tăng biến đếm tổng số đơn hàng đã xử lý trong ngày (donHangDaXuLyTrongNgay) lên 1.
Tình huống 1: Đơn hàng lý tưởng (Happy Path) 
Mục tiêu: Kiểm tra luồng xử lý tự động thành công.
*/

let dangBaoTri = false;
let tonKho = 20;
let soLuongDat = 1;
let giaTriDonHang = 500;
let yeuCauGiaoQuocTe = false;
let laThanhVienVip = true;
let lichSuMuaHang = 10;
let donHangDaXuLyTrongNgay = 152;


console.log(` Bai_3.1`)
if(dangBaoTri != true)
{
    if(tonKho > 20 && tonKho <= 1 || soLuongDat >= tonKho)
    {
        console.log(`Đơn hàng bị huỷ do hết hàng`)
    }
    else
    {
        tonKho -= 1
        if(lichSuMuaHang < 3 && giaTriDonHang > 1000 || laThanhVienVip == false && yeuCauGiaoQuocTe == true)
        {
            console.log(`Cần xác minh`)
        }
        else
        {
            console.log(`Đơn hàng được tự động xử lý và gửi đến bộ phận đóng gói`)
            donHangDaXuLyTrongNgay += 1
        }
    }
console.log(` Kho: ${tonKho} \n`,
        `Đơn đã xử lí trong ngày: ${donHangDaXuLyTrongNgay}`)
}
else
{
    console.log(` Hệ thống đang bảo trì`)
    console.log(` Kho: ${tonKho} \n`,
        `Đơn đã xử lí trong ngày: ${donHangDaXuLyTrongNgay}`)
}
 // passed hết r nha thầy

/*
Bạn được giao nhiệm vụ lập trình cho bộ điều khiển trung tâm của một nhà kính thông minh. Mục tiêu là tự động duy trì môi trường lý tưởng cho cây trồng, đồng thời sử dụng tài nguyên (nước, thuốc trừ sâu) một cách hiệu quả và gửi cảnh báo khi cần thiết.
Logic (Yêu cầu)
Robot điều khiển sẽ đọc dữ liệu từ các cảm biến mỗi giờ và ra quyết định theo quy trình sau:
1. Kiểm tra trạng thái hệ thống: Robot chỉ hoạt động nếu hệ thống không bị vô hiệu hóa thủ công (!heThongBiVoHieuHoa). Nếu bị vô hiệu hóa, nó sẽ không làm gì cả.
2 . Ưu tiên hàng đầu - Xử lý khẩn cấp:
Nếu nhiệt độ (nhietDo) vượt quá 40°C, đây là tình huống nguy hiểm. Robot phải bỏ qua mọi việc khác, bật ngay lập tức hệ thống làm mát và phun sương, đồng thời gửi cảnh báo khẩn cấp.
Logic tưới tiêu (khi không có tình huống khẩn cấp):
Robot sẽ bật máy bơm nước nếu CẢ HAI điều kiện sau được thỏa mãn:
a. Độ ẩm đất (doAmDat) dưới 30%.
b. Lượng nước trong bình chứa (binhNuoc_Lit) vẫn còn trên 5 lít.
Khi bật máy bơm, lượng nước trong bình sẽ giảm đi 10 lít và biến đếm số lần tưới trong ngày (soLanTuoiTrongNgay) sẽ tăng lên 1.
Logic phòng trừ sâu bệnh (chỉ chạy khi không tưới nước):
Robot sẽ phun thuốc trừ sâu nếu MỘT TRONG HAI kịch bản sau xảy ra:
a. Cảm biến phát hiện có sâu bệnh (phatHienSauBenh là true).
b. Độ ẩm không khí (doAmKhongKhi) lớn hơn 80% VÀ nhiệt độ trên 28°C (môi trường lý tưởng cho nấm mốc phát triển).
Khi phun thuốc, lượng thuốc trong bình (binhThuocTruSau_mL) sẽ giảm đi 50mL. Nếu bình đã hết thuốc, robot phải gửi cảnh báo.
Trạng thái bình thường:
Nếu không có hành động nào ở trên được thực hiện, robot sẽ báo cáo "Mọi chỉ số đều ổn định".
*/

let heThongBiVoHieuHoa = false
let binhNuoc_Lit = 100
let binhThuocTruSau_mL = 200
let soLanTuoiTrongNgay = 2
let nhietDo = 25
let doAmDat = 50
let doAmKhongKhi = 70
let phatHienSauBenh = false

console.log(`Bai_3.2`)
if(heThongBiVoHieuHoa == true)
{
    console.log(`System off`)
}
else
{
    if(nhietDo >= 40)
    {
        console.log(`Nhiệt độ cao`)
    }
    else 
    {    
        if( doAmDat < 30)
        {
            if(binhNuoc_Lit >= 10)
            {    
            binhNuoc_Lit -= 10
            soLanTuoiTrongNgay += 1
            console.log(` Bắt đầu tưới nước  \n`,
                `Thể tích bình nước: ` + binhNuoc_Lit + `\n`,
                `Số lần tưới trong ngày: `+ soLanTuoiTrongNgay)
            }
            else{
                console.log(`Độ ẩm thấp, cần tưới nhưng bình cạn`)
            } 
        }  
        else if( phatHienSauBenh == true || doAmKhongKhi >= 80 && nhietDo >= 28)
        {
            if(binhThuocTruSau_mL == 0)
            {
                console.log(`Cần phun thuốc trừ sâu, bình đã cạn`)
            }
            else
            {
                binhThuocTruSau_mL -= 50
                console.log(` Phun thuốc trừ sâu \n`,
                    `Thể tích bình thuốc: ` + binhThuocTruSau_mL)
            }
        
        }
        else
        {
            console.log(`Mọi chỉ số đều ổn định`)
        }
    }
}