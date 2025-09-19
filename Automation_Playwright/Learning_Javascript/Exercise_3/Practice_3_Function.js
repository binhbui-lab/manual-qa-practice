function Automation_Robot(Input)
{
    if(Input.dangBaoTri)
    {
        console.log(`System busy, try again later`)
    return
    }
    else
    {
        if(Input.soLuongDat > Input.tonKho)
        {
            console.log(`The order is cancel due to out of stock`)
            return;
        }
        else
        {
            Input.tonKho--
            console.log(`Product reserved. Remaining stock: ${Input.tonKho}`)
            // Manual identify
            if(Input.giaTriDonHang > 1000 && Input.lichSuMuaHang < 3 || !Input.laThanhVienVip && Input.yeuCauGiaoQuocTe)
            {
                console.log(`Need manual verification`)
                console.log(`Total orders processed today: ${Input.donHangDaXuLyTrongNgay}`)
                
                return;
            }
        }
        console.log(`The order is being processed automatically`) 
        Input.donHangDaXuLyTrongNgay++
        console.log(`Total orders processed today: ${Input.donHangDaXuLyTrongNgay}`)
        return;
    }
}

// Execute test cases:
const Input = 
[
{
  dangBaoTri: false,
  tonKho: 20,
  soLuongDat: 1,
  giaTriDonHang: 500,
  yeuCauGiaoQuocTe: false,
  laThanhVienVip: true,
  lichSuMuaHang: 10,
  donHangDaXuLyTrongNgay: 152
},
{
  dangBaoTri: false,
  tonKho: 1,
  soLuongDat: 2,
  giaTriDonHang: 500,
  yeuCauGiaoQuocTe: false,
  laThanhVienVip: true,
  lichSuMuaHang: 10,
  donHangDaXuLyTrongNgay: 152
},
{
  dangBaoTri: false,
  tonKho: 20,
  soLuongDat: 1,
  giaTriDonHang: 1500,
  yeuCauGiaoQuocTe: false,
  laThanhVienVip: true,
  lichSuMuaHang: 2,
  donHangDaXuLyTrongNgay: 152
},
{
  dangBaoTri: false,
  tonKho: 20,
  soLuongDat: 1,
  giaTriDonHang: 300,
  yeuCauGiaoQuocTe: true,
  laThanhVienVip: false,
  lichSuMuaHang: 10,
  donHangDaXuLyTrongNgay: 152
},
{
  dangBaoTri: true,
  tonKho: 20,
  soLuongDat: 1,
  giaTriDonHang: 500,
  yeuCauGiaoQuocTe: false,
  laThanhVienVip: true,
  lichSuMuaHang: 10,
  donHangDaXuLyTrongNgay: 152
},
{
  dangBaoTri: false,
  tonKho: 20,
  soLuongDat: 1,
  giaTriDonHang: 1000,
  yeuCauGiaoQuocTe: false,
  laThanhVienVip: true,
  lichSuMuaHang: 3,
  donHangDaXuLyTrongNgay: 152
}
]
let number = 1
console.log(`Bai3.1: `)
for (const element of Input) {
  console.log(` test case: ${number}`)
  number +=1
  Automation_Robot(element)
  console.log("— — — — — — — — — — — — —")}


//
//
//
//
//
//
console.log("— — — — — — — — — — — — — — — — — — — — — — — — — —")
console.log("— — — — — — — — — — — — — — — — — — — — — — — — — —")
console.log("— — — — — — — — — — — — — — — — — — — — — — — — — —")
console.log("— — — — — — — — — — — — — — — — — — — — — — — — — —")
console.log("— — — — — — — — — — — — — — — — — — — — — — — — — —")
function smartfarm(Input2)
{
if(Input2.heThongBiVoHieuHoa == true)
{
    console.log(`System busy, try again later`)
}
else
{
    if(Input2.nhietDo >= 40)
    {
        console.log(`High temperature, turn on the cooling and misting system`)
    }
    else 
    {    
        if( Input2.doAmDat < 30)
        {
            if(Input2.binhNuoc_Lit >= 5) 
            {    
            Input2.binhNuoc_Lit -= 10
            Input2.soLanTuoiTrongNgay += 1  
            console.log(`Start watering:`)  
            console.log(`The tank volume: ${Input2.binhNuoc_Lit}`)
            console.log(`Total number water daily: ${Input2.soLanTuoiTrongNgay}`)  
            }
            else{
                console.log(`Low humidity, need water but the tank is empty`)
            } 
        }  
        else if(Input2.phatHienSauBenh || Input2.doAmKhongKhi >= 80 && Input2.nhietDo >= 28)
        {
            if(Input2.binhThuocTruSau_mL <= 50)
            {
                console.log(`Need to spray pesticide, the tank is empty`)
            }
            else
            {
                Input2.binhThuocTruSau_mL -= 50 
                console.log(`Start spray pesticide`)
                console.log(`The water tank volume: ${Input2.binhThuocTruSau_mL}`)
            }
        
        }
        else
        {
            console.log(`All indicators are stable`)
        }
    }
}
}
const Input2 =
[
{
 heThongBiVoHieuHoa : false,
 binhNuoc_Lit : 100,
 binhThuocTruSau_mL : 200,
 soLanTuoiTrongNgay : 2,
 nhietDo : 25,
 doAmDat : 50,
 doAmKhongKhi : 70,
 phatHienSauBenh : false
},
{
 heThongBiVoHieuHoa : false,
 binhNuoc_Lit : 100,
 binhThuocTruSau_mL : 200,
 soLanTuoiTrongNgay : 2,
 nhietDo : 25,
 doAmDat : 25,
 doAmKhongKhi : 70,
 phatHienSauBenh : false
},
{
 heThongBiVoHieuHoa : false,
 binhNuoc_Lit : 100,
 binhThuocTruSau_mL : 200,
 soLanTuoiTrongNgay : 2,
 nhietDo : 29,
 doAmDat : 50,
 doAmKhongKhi : 85,
 phatHienSauBenh : false
},
{
 heThongBiVoHieuHoa : false,
 binhNuoc_Lit : 100,
 binhThuocTruSau_mL : 200,
 soLanTuoiTrongNgay : 2,
 nhietDo : 25,
 doAmDat : 50,
 doAmKhongKhi : 70,
 phatHienSauBenh : true
},
{
  heThongBiVoHieuHoa : false,
  binhNuoc_Lit : 100,
  binhThuocTruSau_mL : 200,
  soLanTuoiTrongNgay : 2,
  nhietDo : 42,
  doAmDat : 20,
  doAmKhongKhi : 70,
  phatHienSauBenh : false
},
{
  heThongBiVoHieuHoa : false,
  binhNuoc_Lit : 4,
  binhThuocTruSau_mL : 200,
  soLanTuoiTrongNgay : 2,
  nhietDo : 25,
  doAmDat : 25,
  doAmKhongKhi : 70,
  phatHienSauBenh : false
},
{
  heThongBiVoHieuHoa : true,
  binhNuoc_Lit : 100,
  binhThuocTruSau_mL : 200,
  soLanTuoiTrongNgay : 2,
  nhietDo : 25,
  doAmDat : 50,
  doAmKhongKhi : 70,
  phatHienSauBenh : false
}
]
let number1 = 1
console.log(`Bai3.2: `)
for (const element of Input2) {
  console.log(` test case: ${number1}`)
  number1 +=1
  smartfarm(element)
  console.log("— — — — — — — — — — — — —")}