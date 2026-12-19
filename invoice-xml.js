const KEY_TTRUONG = [
 "Fkey","Matracuu","MTCuu","MTCHDon","Mã TC","Mã tra cứu","Mã tra cứu HĐ","Mã tra cứu hóa đơn","Mã nhận hóa đơn",
 "Mã số bí mật","Mã bảo mật","Số bảo mật","QuanLy_SoBaoMat",
 "Mã Kiểm tra","KeySearch","SearchKey","Hilo-SearchKey","reservationCode","TransactionId","SecureKey",
 "InvoiceId","InvoiceCode","chungTuLienQuan","Dbo","MNHDon"
];

const LINK_TTRUONG = [
 "DLink","ĐCTC","DCTC","DC TC","PortalLink","Website tra cứu HĐ","Đường dẫn tra cứu","Link tra cứu","Trangtracuu"
];

/* =========================================================
   DANH SÁCH TCGP
   Có thể nhập MST hoặc tên ngắn để tìm
   ========================================================= */

const TCGP_LIST = [
    {mst:"VNPT_BACK", name:"VNPT (mặc định)", keywords:"vnpt back"},

    {mst:"0101243150", name:"MISA", keywords:"misa meinvoice"},
    {mst:"0101360697", name:"BKAV", keywords:"bkav ehoadon"},
    {mst:"0100684378", name:"VNPT", keywords:"vnpt invoice"},
    {mst:"0108212803", name:"VNPT 2", keywords:"vnpt invoice"},
    {mst:"0100109106", name:"Viettel", keywords:"viettel sinvoice vinvoice"},
    {mst:"0100686209", name:"MobiFone", keywords:"mobi mobifone invoice"},
    {mst:"0101300842", name:"Thái Sơn", keywords:"thai son einvoice"},
    {mst:"0105987432", name:"EasyInvoice", keywords:"easy easyinvoice"},
    {mst:"0315298333", name:"TCT", keywords:"tctinvoice"},

    {mst:"0311622035", name:"EVAT", keywords:"evat"},
    {mst:"0315194912", name:"EVAT", keywords:"evat"},
    {mst:"0303211948", name:"EVAT", keywords:"evat"},
    {mst:"0315191291", name:"EVAT", keywords:"evat"},
    {mst:"0316642395", name:"EVAT", keywords:"evat"},
    {mst:"0307633556", name:"EVAT", keywords:"evat"},

    {mst:"0306731335", name:"Thế Giới Di Động", keywords:"tgdd thegioididong"},
    {mst:"0314420012", name:"Bách Hóa Xanh", keywords:"bhx bach hoa xanh tgdd"},

    {mst:"0105232093", name:"CyberBill", keywords:"cyber cyberbill"},
    {mst:"0314743623", name:"Vĩnh Hy", keywords:"vinh hy"},
    {mst:"0314209362", name:"Minh Khang", keywords:"minh khang"},
    {mst:"0311942758", name:"Ngô Gia Phát", keywords:"ngo gia phat"},
    {mst:"0306784030", name:"CNKN", keywords:"cnkn ehoadon"},

    {mst:"0106026495", name:"Minvoice", keywords:"minvoice"},
    {mst:"0106026495-001", name:"Minvoice", keywords:"minvoice"},
    {mst:"0100687474", name:"Minvoice", keywords:"minvoice"},

    {mst:"0108971656", name:"MSInvoice", keywords:"msinvoice myinvoice"},
    {mst:"0109282176", name:"VINInvoice", keywords:"vininvoice"},
    {mst:"0105937449", name:"NewInvoice", keywords:"newinvoice"},
    {mst:"0312303803", name:"Wintech", keywords:"wintech wininvoice"},
    {mst:"0310768095", name:"AVSE", keywords:"avse"},
    {mst:"0309612872", name:"SmartSign", keywords:"smartsign smartvas"},
    {mst:"0309478306", name:"TS24", keywords:"ts24 xuathoadon"},

    {mst:"0107500414", name:"VETC", keywords:"vetc"},
    {mst:"0106858609", name:"VETC", keywords:"vetc"},
    {mst:"0107732197", name:"VETC", keywords:"vetc"},

    {mst:"0304789925", name:"Cấp nước Bến Thành", keywords:"cap nuoc ben thanh cnbt"},
    {mst:"0101010702", name:"Thăng Long", keywords:"thang long"},
    {mst:"0300555450", name:"Xăng dầu Petrolimex", keywords:"petrolimex xang dau xdii"},
    {mst:"0305795054", name:"PVOil", keywords:"pvoil"},
    {mst:"0100100079-010", name:"EVN", keywords:"evn điện lực"},

    {mst:"0100727825", name:"FAST", keywords:"fast einvoice"},
    {mst:"0101162173", name:"Asia", keywords:"asia asiainvoice"},
    {mst:"0313963672", name:"KKVAT", keywords:"kkvat"},
    {mst:"0104128565", name:"FPT", keywords:"fpt"},
    {mst:"0100931299", name:"BIDV", keywords:"bidv"},
    {mst:"0103930279", name:"Nacencomm", keywords:"nacencomm naen"},
    {mst:"0311928954", name:"Vietinfo", keywords:"vietinfo"},
    {mst:"0313906508", name:"Nguyễn Minh", keywords:"nguyen minh"},
    {mst:"0401486901", name:"Visnam", keywords:"visnam"},
    {mst:"0102519041", name:"EFY", keywords:"efy ihoadon"},
    {mst:"0315638251", name:"HT", keywords:"htinvoice"},
    {mst:"0106713804", name:"Hilo", keywords:"hilo"},
    {mst:"0312662961", name:"Haravan", keywords:"haravan"},
    {mst:"0104789847", name:"Ipos", keywords:"ipos"},
    {mst:"0105844836", name:"Mega", keywords:"mega vinvoice"},
    {mst:"0314185087", name:"Vi Na", keywords:"vina onlinevina"},
    {mst:"0101352495", name:"VNIS", keywords:"vnis"},
    {mst:"0103019524", name:"Vietnam Airlines", keywords:"vietnam airlines airline vnairline"},
    {mst:"0102325399", name:"Vietjet", keywords:"vietjet"},
    {mst:"0101289966", name:"Nhân Hòa", keywords:"nhan hoa e-hoadon"},
    {mst:"0302712571", name:"Mắt Bão", keywords:"mat bao matbao"},
    {mst:"0101925883", name:"CMC", keywords:"cmc cinvoice"},
    {mst:"0102331762", name:"VNISC", keywords:"vnisc abcsys"},
    {mst:"0302431595", name:"P.A Việt Nam", keywords:"pa vietnam pavietnam"},
    {mst:"0315382923", name:"SES", keywords:"ses"},
    {mst:"0305142231", name:"Rosy", keywords:"rosy rosysoft"},
    {mst:"0108516079", name:"3A", keywords:"3a 3asoft"},
    {mst:"0301448733", name:"Lạc Việt", keywords:"lac viet accnet"},
    {mst:"0104908371", name:"ACMAN", keywords:"acman"},
    {mst:"0104614692", name:"IDOC", keywords:"idoc hoadontvan"},
    {mst:"0105958921", name:"ITT", keywords:"itt invoice cloudinvoice"},
    {mst:"0106777621", name:"NDTV", keywords:"ndtv hoadontvan"},
    {mst:"0106870211", name:"ICORP", keywords:"icorp vietinvoice"},
    {mst:"0303549303", name:"Kim Tự Tháp", keywords:"kim tu thap einvoices"},
    {mst:"0314058603", name:"Viễn Đông SG", keywords:"vien dong vdsg"},
    {mst:"0312270160", name:"NC9", keywords:"nc9 ameinvoice"},
    {mst:"0313253288", name:"Tadu", keywords:"tadu autoinvoice"},
    {mst:"0103243195", name:"Sapo", keywords:"sapo"},
    {mst:"0104359717", name:"KiotViet", keywords:"kiot viet kiotviet"}
];


/* ===== TT32 SUPPORT ===== */
// TT32 lấy text node đầu tiên theo danh sách tag
function getFirst(xml, tags){
  for(const t of tags){
    const el = xml.getElementsByTagName(t)[0];
    if(el && el.textContent){
      const v = el.textContent.trim();
      if(v) return v;
    }
  }
  return "";
}

// lấy MST và tên người bán ưu tiên trong node người bán
function getSellerInfoTT32(xml){
  const sellerSelectors = [
    "NBan",
    "Seller",
    "seller",
    "inv:Seller"
  ];
  const MSTNBan_TT32 = [
    "MST","NBMST","MaSoThueNguoiBan","ma_thue","MSTTinh","ComTaxCode","sellerTaxCode","inv:sellerTaxCode",
    "Taxcode","SellerTaxCode","CompanyTaxCode","Tax_File_Number","sellerVATID"  ];
  const TenNBan_TT32 = [
    "Ten","TenNguoiBan","don_vi","tenDVi","ComName","sellerLegalName","inv:sellerLegalName","CompanyName","SellerName",
    "inv:SellerName","CustomerName","Pr_Detail_Name","sellerCompanyName"  ];
  let result = {
    tax: "",
    name: ""
  };

// ưu tiên lấy trong node người bán
  for(const s of sellerSelectors){
    const node = xml.getElementsByTagName(s)[0];
    if(node){
      // ===== MST NGƯỜI BÁN =====
      if(!result.tax){
        result.tax = getFirst(node.ownerDocument || xml, MSTNBan_TT32);
      }
      // ===== TÊN NGƯỜI BÁN =====
      if(!result.name){
        result.name = getFirst(node.ownerDocument || xml, TenNBan_TT32);
      }
    }
    if(result.tax && result.name) break;
  }
// fallback toàn file nếu thiếu
  if(!result.tax){
    result.tax = getFirst(xml, MSTNBan_TT32);
  }
  if(!result.name){
    result.name = getFirst(xml, TenNBan_TT32);
  }
  return result;
}

function getCDATA(xml, tagName) {
  const nodes = xml.getElementsByTagName("inv:userDefines");
  if (!nodes.length) return "";

  const text = nodes[0].textContent || "";

  const match = text.match(
    new RegExp(`<${tagName}>\\s*([^<]+)\\s*<\\/${tagName}>`, "i")
  );

  return match ? match[1].trim() : "";
}

function detectProviderByContent(xml, rawText){

  const g = t =>
    xml.getElementsByTagName(t)[0]?.textContent?.trim() || "";

  const systemCode = g("inv:systemCode") || g("systemCode");

  if(systemCode === "LHD_MISA"){ // MISA
    return "0101243150";
  }

  if(systemCode === "LHD_EFY"){ // EFY
    return "0102519041";
  }

  if(g("inv:invoiceAppRecordId") || g("inv:invoiceAppRecordID")){ // BKAV
    return "0101360697";
  }

  if(g("chungTuLienQuan") || g("ChungTuLienQuan")){ // TGDD
    return "0306731335";
  }

  if(g("Hilo-SearchKey") || g("Hilo-Searchkey")){ // Hilo
    return "0106713804";
  }

  // ===== Detect theo cấu trúc XML (không phụ thuộc xuống dòng) =====
  // Viettel: chỉ Viettel có block <DLieu>...</DLieu><KDLieu>...</KDLieu><TTruong>Mã số bí mật</TTruong>
  if (/<DLieu\b[\s\S]*?<\/DLieu>\s*<KDLieu\b[\s\S]*?<\/KDLieu>\s*<TTruong>\s*Mã\s*số\s*bí\s*mật\s*<\/TTruong>/i.test(rawText))
    return "0100109106";

  const txt = rawText.toLowerCase();

  if(txt.includes("meinvoice.vn")){ // MISA
   return "0101243150";
  }

  if(txt.includes("ehoadon.vn")){ // BKAV
   return "0101360697";
  }

  if(txt.includes("vnpt-invoice.com.vn")){ // VNPT
    return "0100684378";
  }

  if(txt.includes("sinvoice.viettel.vn") ||txt.includes("vinvoice.viettel.vn")){ // Viettel
   return "0100109106";
  }

  if(txt.includes("einvoice.vn") ||txt.includes("einvoice.com.vn")){ // THÁI SƠN
    return "0101300842";
  }

  if(txt.includes("easyinvoice.vn") ||txt.includes("easyinvoice.com.vn")){ // EASY
    return "0105987432";
  }

  if(txt.includes("minvoice.com.vn")){ // Minvoice
   return "0106026495";
  }

  if(txt.includes("smartvas.vn")){ // SMARTSIGN
    return "0309612872";
  }

  if(txt.includes("xuathoadon.vn")){ // TS24
   return "0309478306";
  }

  if(txt.includes("einvoice.fast.com.vn")){ // FAST
   return "0100727825";
  }

  if(txt.includes("ihoadon.vn")){ // EFY
   return "0102519041";
  }

  if(txt.includes("hilo-searchkey")){ // Hilo
   return "0106713804";
  }

  if(txt.includes("cinvoice.vn")){ // CMC
   return "0101925883";
  }

  return "";
}

/* ===== END TT32 SUPPORT ===== */


document.getElementById("xmlFiles").addEventListener("change",e=>{
 document.getElementById("result").innerHTML="";
 [...e.target.files].forEach(f=>{
  const r=new FileReader();
  r.onload=()=>parseXML(r.result,f.name);
  r.readAsText(f);
 });
});

function parseXML(txt, name, editMSTTCGP = null, editMaTCHdon = null, replaceBlock = null, mstWasEdited = false, matcWasEdited = false){
 const xml=new DOMParser().parseFromString(txt,"text/xml");
 const g=t=>xml.getElementsByTagName(t)[0]?.textContent.trim()||"";
 const c=(p,t)=>p?.getElementsByTagName(t)[0]?.textContent.trim()||"";

 const KHMSHDon_TT78=g("KHMSHDon"),KHHDon_TT78=g("KHHDon"),SHDon_TT78=g("SHDon");
 // const SHDonV=SHDon_TT78.replace(/^0+/,"");
 const NLap_TT78=g("NLap"),MHSo=g("MHSo");
 const MCCQT=g("MCCQT"),MTDTChieu=g("MTDTChieu"),TgTTTBSo=g("TgTTTBSo");
 
 /* ===== TT32 FALLBACK ===== */
 // nếu TT78 không có thì đọc theo TT32 -> Gán TT32 fallback nếu TT78 rỗng
 const KHMSHDon_TT32 = getFirst(xml,["KHMSHDon","MSHDon","MauSo","mau_sovat","mauHDon","InvoicePattern","templateCode",
 "inv:templateCode","TemptCode","InvoiceForm","Prints_Id"]);
 const KHHDon_TT32 = getFirst(xml,["KHHDon","Kyhieu","seri_vat","kyHieuHDon","SerialNo","invoiceSeries","inv:invoiceSeries",
 "Symbol", "InvoiceSerial","Vat_Tran_Serie" ]);
 const SHDon_TT32 = getFirst(xml,["SHDon","SoHoaDon","so_hoadon","soHDon","InvoiceNo","invoiceNo","invoiceNumber","InvoiceNumber",
 "inv:invoiceNumber","Vat_Tran_No" ]);
 const NLap_TT32 = getFirst(xml,["TDLap","NgayHoaDon","ngay_hdon","ngayHDon","ArisingDate","invoiceDate","invoiceIssuedDate",
 "inv:invoiceIssuedDate","DateofInvoice","InvoiceDate","Vat_Tran_Date"]);

 const KHMSHDon  = KHMSHDon_TT78 || KHMSHDon_TT32;
 const KHMSHDonV = KHMSHDon.replace(/\//g, "");
 const KHHDon    = KHHDon_TT78   || KHHDon_TT32;
 const KHHDonV   = KHHDon.replace(/\//g, "");
 const SHDon     = SHDon_TT78    || SHDon_TT32;
 const SHDonV    = SHDon.replace(/^0+/,"");
 const NLap      = NLap_TT78     || NLap_TT32;
 /* ===== END TT32 FALLBACK ===== */

 let MSTTCGP = g("MSTTCGP") || g("MSTDVCCHDDTu");
 if(!MSTTCGP){
  MSTTCGP = detectProviderByContent(xml, txt);
 }

 if (!MSTTCGP) { // Hóa đơn không có thẻ MSTTCGP thì đưa vào nhóm VNPT
  MSTTCGP = "VNPT_BACK";
 }

 if (editMSTTCGP !== null) { // Cho phép chọn lại MSTTCGP để áp dụng lại kết quả đọc XML
  MSTTCGP = editMSTTCGP;
 }

 const NBan=xml.querySelector("NDHDon > NBan");
 const TenNBan_TT78=c(NBan,"Ten"),MSTNBan_TT78=c(NBan,"MST");

/* ===== TT32 MST FALLBACK ===== */
 const sellerInfo = getSellerInfoTT32(xml);
 const TenNBan = TenNBan_TT78 || sellerInfo.name; 
 const MSTNBan = MSTNBan_TT78 || sellerInfo.tax;
/* ===== END TT32 MST FALLBACK ===== */

 const TenNBanGoiNho = ((typeof TENNBANGOINHO!=="undefined" && TENNBANGOINHO[MSTNBan])
 ? TENNBANGOINHO[MSTNBan]
 : TenNBan)
  .replace(/\b(công ty|cổ phần|tnhh|một thành viên|mtv|hộ kinh doanh)\b/gi, "")
  .replace(/\s+/g, " ")
  .trim();

 const NMua=xml.querySelector("NDHDon > NMua");
 const TenNMua=c(NMua,"Ten"),MSTNMua=c(NMua,"MST");

 const DSCKS=xml.querySelector("DSCKS");
 const NKyNBan=c(DSCKS?.querySelector("NBan"),"SigningTime");
 const NKyNMua=c(DSCKS?.querySelector("NMua"),"SigningTime");
 const NKyCQT=c(DSCKS?.querySelector("CQT"),"SigningTime");

 const DLHDon=xml.querySelector("DLHDon");
 const IDHDon1=DLHDon?.getAttribute("Id")||"";
 const IDHDon2=IDHDon1.includes("-")?IDHDon1.split("-").pop():"";
 const IDHDon3=IDHDon1.includes("_")?IDHDon1.split("_").pop():"";
 let IDHDon4="";
 if(IDHDon1.length>=10){
  let p=IDHDon1.length-10;
  IDHDon4=IDHDon1.slice(0,p)+"_"+IDHDon1.slice(p);
 }
 const IDHDon5=IDHDon4.replace(/\D/g,"")
  ?(BigInt(IDHDon4.replace(/\D/g,""))+1n).toString():"";

 const DigestValue=xml.getElementsByTagName("DigestValue")[0]?.textContent.trim()||"";

 const formatDate = d => {
  if (!d) return "";
  const dt = new Date(d.includes("/") ? d.split("/").reverse().join("-") : d);
  if (isNaN(dt)) return d;
  const y = dt.getFullYear();
  const m = String(dt.getMonth()+1).padStart(2,"0");
  const day = String(dt.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;

};

 let MaTCHdon=g("MaTC")||g("Fkey")||getCDATA(xml, "TransactionID");

 if (!MaTCHdon) { // fallback TT32 nếu TT78 không có kết quả
    MaTCHdon = getFirst(xml, ["sobaomat","SoBaoMat","SOBAOMAT", "invoice_id","InvoiceId","InvoiceID",
    "Key","key", "publicCode","PublicCode", "TransactionID","TransactionId","transactionId",
    "InvoiceCode","Invoicecode","invoiceCode","chungTuLienQuan","inv:invoiceAppRecordId"
    ]);
 }

 let LinkTCHdon=g("Link")||g("LinkTC");

 xml.querySelectorAll("TTin").forEach(t=>{
  const key=c(t,"TTruong");
  const val=c(t,"DLieu");
  if(!MaTCHdon && KEY_TTRUONG.includes(key)) MaTCHdon=val;
  if(!LinkTCHdon && LINK_TTRUONG.includes(key)) LinkTCHdon=val;
 });

 if (editMaTCHdon !== null) { // Cho phép điền mã tra cứu mới để hiển thị lại kết quả đọc XML
  MaTCHdon = editMaTCHdon;
 }

 const links=[];
 const add=l=>links.push(l);

if (MSTTCGP === "0101243150") { // Misa
  add(`- Mã tra cứu: ${IDHDon1 || MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://www.meinvoice.vn/tra-cuu/?sc=${IDHDon1 || MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://www.meinvoice.vn/tra-cuu/DownloadHandler.ashx?Type=pdf&Code=${IDHDon1 || MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://www.meinvoice.vn/tra-cuu/DownloadHandler.ashx?Type=xml&Code=${IDHDon1 || MaTCHdon}`);add(`<br>`);
} 

else if (MSTTCGP === "0101360697") { // BKAV
  add(`- `);add(`https://van.ehoadon.vn/Lookup?InvoiceGUID=${IDHDon1 || MaTCHdon}`);add(`<br>`);
} 

else if (MSTTCGP === "VNPT_BACK" ||["0100684378","0108212803"].includes(MSTTCGP)) { // VNPT
  // VNPT xăng dầu
  if (typeof VNPT_XANGDAU !== "undefined" &&
  VNPT_XANGDAU.includes(MSTNBan)) {
    add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
    add(`- `);add(`https://hoadon.petrolimex.com.vn/?strFkey=${MaTCHdon}`);add(`<br>`);
  } else {
    // VNPT thay đổi tên gợi nhớ
    const sub = (typeof VNPT_SUBDOMAIN !== "undefined" && VNPT_SUBDOMAIN[MSTNBan])
      ? VNPT_SUBDOMAIN[MSTNBan]
      : MSTNBan;
    add(`- Mã tra cứu: ${MaTCHdon || MCCQT}`);add(`<br>`);
    add(`- `);add(`https://${sub}-tt78.vnpt-invoice.com.vn?strFkey=${MCCQT|| MaTCHdon}`);add(`<br>`);
  }
} 

else if(MSTTCGP==="0100109106"){ // Viettel
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://vinvoice.viettel.vn/utilities/invoice-search?masothue=${MSTNBan}&matracuu=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://sinvoice.viettel.vn/tracuuhoadon/?sup=${MSTNBan}&reserv=${MaTCHdon}`);add(`<br>`);
 }
else if(MSTTCGP==="0100686209") { // Mobi
  add(`- `);add(`http://tracuuhoadon.mobifoneinvoice.vn/?txtMST=${MSTNBan}&txtSobaomat=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101300842") { // Thái Sơn
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://einvoice.vn/tra-cuu?MaDV=${MSTNBan}&MaNhanHoaDon=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuutvan.einvoice.com.vn/?MaDV=${MSTNBan}&matracuu=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/?MaDV=${MSTNBan}&matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0105987432") { // Easy
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/Search/?Fkey=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.easyinvoice.vn/Search/?TaxCode=${MSTNBan}&Fkey=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0315298333") { // TCT
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://www.tctinvoice.com/?matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(["0311622035","0315194912","0303211948","0315191291","0316642395","0307633556"].includes(MSTTCGP)) { // EVAT
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- Mã công ty: ${MSTNBan}`);add(`<br>`);
  add(`- `);add(`http://tracuu.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://tvl.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://ttl.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://vlc.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://hoadonsovn.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://phuongnam.evat.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  }

else if(["0306731335","0314420012"].includes(MSTTCGP)) { // TGDD
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hddt.thegioididong.com/?billNum=${SHDonV}&phone=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hddt.bachhoaxanh.com/?billNum=${SHDonV}&phone=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0105232093") { // Cyber
  add(`- Mã tra cứu: ${IDHDon2}`);add(`<br>`);
  add(`- `);add(`http://tracuu.cyberbill.vn/#/tracuuhoadon/thongtinchung?mstdoanhnghiep=${MSTNBan}&masobimat=${IDHDon2}&loaitracuu=1`);add(`<br>`);
  add(`- `);add(`http://tracuuhoadon.cyberbill.vn/#/tracuuhoadon/thongtinchung?mstdoanhnghiep=${MSTNBan}&masobimat=${IDHDon2}&loaitracuu=1`);add(`<br>`);
  add(`- `);add(`http://tracuu.lienson.vn/#/tracuuhoadon/thongtinchung?mstdoanhnghiep=${MSTNBan}&masobimat=${IDHDon2}&loaitracuu=1`);add(`<br>`);
  add(`- `);add(`http://tracuu.hoadondientuvn.info/#/tracuuhoadon/thongtinchung?mstdoanhnghiep=${MSTNBan}&masobimat=${IDHDon2}&loaitracuu=1`);add(`<br>`);
  }

else if(["0314743623","0314209362"].includes(MSTTCGP)) { // Vĩnh Hy, Minh khang
  add(`- Mã tra cứu: xem file pdf`);add(`<br>`);
  add(`- `);add(`https://ehoadondientu.com/Account/GenerateFile.aspx?r=ct_${IDHDon4}&type=pdf`);add(`<br>`);
  add(`- `);add(`https://hoadondientuvat.com/Account/GenerateFile.aspx?r=ct_${IDHDon4}&type=pdf`);add(`<br>`);
  }

else if(MSTTCGP==="0311942758") { // Ngô Gia Phát 
  add(`- Mã tra cứu: xem file pdf`);add(`<br>`);
  add(`- `);add(`https://tracuuonline78.ngogiaphat.vn/InovicePdf.aspx?id=${IDHDon2}`);add(`<br>`);
  }

else if(MSTTCGP==="0306784030") { // CNKN 
  add(`- Mã tra cứu: xem file pdf`);add(`<br>`);
  add(`- Truy cập `);add(`https://${MSTNBan}.ehoadon.net/look-up-invoice`);add(` sử dụng file XML để tra cứu<br>`);
  add(`- `);add(`https://${MSTNBan}.ehoadon.net/look-up-invoice?code=${MaTCHdon}`);add(`<br>`);
  }

else if(["0106026495","0106026495-001","0100687474"].includes(MSTTCGP)) { // Minvoice 
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.minvoice.com.vn/tra-cuu-hoa-don?masothue=${MSTNBan}&sobaomat=${MaTCHdon}&type=PDF&inchuyendoi=false`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.minvoice.com.vn/api/Search/SearchInvoice?masothue=${MSTNBan}&sobaomat=${MaTCHdon}&type=PDF&inchuyendoi=false`);add(`<br>`);
  }

else if(MSTTCGP==="0108971656") { // MSinvoice
  add(`- Mã tra cứu: ${MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.myinvoice.vn/erp/rest/s1//iam-entry/invoices/${MCCQT}/pdf`);add(`<br>`);
  }

else if(MSTTCGP==="0109282176") { // VINinvoice
  add(`- Mã tra cứu: ${MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.vininvoice.vn/erp/rest/s1/iam-entry/invoices/${MCCQT}/pdf?v=0`);add(`<br>`);
  }

else if(MSTTCGP==="0105937449") { // Newinvoice
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://newinvoice.com.vn/tra-cuu/?search_id=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0312303803") { // Wintech
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.wininvoice.vn/bill?cmpn_key=${MSTNBan}&private_code=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0310768095") { // AVSE
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://hoadondientu.link/TraCuuTT78?ma_so_thue=${MSTNBan}&ma_tra_cuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0309612872") { // Smartsign
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhd.smartsign.com.vn/HDDT/?code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.smartvas.vn/NEWHDDT/?code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/NEWHDDT/?code=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0309478306") { // TS24
  add(`- Mã tra cứu: ${MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.xuathoadon.vn/invoice/1/${MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.xuathoadon.vn/invoice/1/${MaTCHdon}`);add(`<br>`);
  }

else if(["0107500414","0106858609","0107732197"].includes(MSTTCGP)) { // VETC
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.vetc.com.vn/p/${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.vetc.com.vn/download/${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadondientu.vetc.com.vn/p/${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadondientu.vetc.com.vn/download/${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0304789925") { // CNBT
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://hoadon.capnuocbenthanh.com/?Dbo=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101010702") { // Thăng Long
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/?matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0300555450") { // XDII
  add(`- `);add(`https://hoadon.petrolimex.com.vn/?strFkey=${MCCQT}`);add(`<br>`);
  add(`- `);add(`https://hoadon.petrolimex.com.vn/?strFkey=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0305795054") { // PVOil
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon.pvoil.vn/?TT78=true&key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0100100079-010") { // EVN
  add(`- `);add(`https://tracuuhddt.evn.com.vn/?matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0100727825") { // Fast
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://einvoice.fast.com.vn/?c=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101162173") { // Asia
  add(`- `);add(`https://tt78.asiainvoice.vn/EinvoiceView/SearchByIDDoiTac?tax=${MSTNBan}&id=&MTDiep=${MTDTChieu}`);add(`<br>`);
  }

else if(MSTTCGP==="0313963672") { // KKVat
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.kkvat.com.vn/?lg_username=${MSTNMua}&lg_secure=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0104128565") { // FPT
  add(`- Mã tra cứu: ${MaTCHdon} Không tồn tại mã tra cứu trong file XML`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.fpt.com.vn/search.html?mst=${MSTNBan}&sec=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0100931299") { // BIDV
  add(`- `);add(`https://hoadon.bic.vn/Invoice/InvoicePrint.aspx?format_type=pdf&invoice_number=${SHDonV}&security_code=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon.bic.vn/Invoice/InvoicePrint.aspx?format_type=xml&invoice_number=${SHDonV}&security_code=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0103930279") { // Naen
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon78.nacencomm.vn/tracuuhd.aspx?chuoixacthuc=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon78.nacencomm.vn/view.aspx?madv=${MSTNBan}&id=${IDHDon3}&type=2`);add(`<br>`);
  }

else if(MSTTCGP==="0311928954") { // Vietinfo
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.vietinfo.tech/?MaTraCuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0313906508") { // Nguyen Minh
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://www.nguyenminhvat.vn/?matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0401486901") { // Visnam
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.vin-hoadon.com/tracuuhoadon/thongtinchung?mstdoanhnghiep=${MSTNBan}&masobimat=${MaTCHdon}&loaitracuu=1`);add(`<br>`);
  }

else if(MSTTCGP==="0102519041") { // EFY
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://ihoadon.vn/kiem-tra`);add(`<br>`);
  add(`- `);add(`http://ihoadon.vn/kiem-tra/?shd=${SHDonV}&mtc=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0315638251") { // HT
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://laphoadon.htinvoice.vn/TraCuu?txtMaTraCuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0106713804") { // Hilo
  if (MSTNBan.startsWith("0110269067")) {
    add(`- Mã tra cứu: ${MaTCHdon}`); add(`<br>`);
    add(`- `);add(`https://gsm-einvoice.hilo.com.vn/?Madv=${MSTNBan}&key=${MaTCHdon}`); add(`<br>`);
  }
  else if (MSTNBan === "0313506115") {
    add(`- Mã tra cứu: ${MaTCHdon}`); add(`<br>`);
    add(`- `);add(`https://hoadon.ahamove.com/Invoice/Search?taxcode=${MSTNBan}&key=${MaTCHdon}`); add(`<br>`);
  }
  else {
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhddt78.hilo.com.vn/Invoice/Search?taxcode=${MSTNBan}&key=${MaTCHdon}`);add(`<br>`);
  }
  }

else if(MSTTCGP==="0312662961") { // Haravan
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://e-invoices.haravan.app/Invoice/Search?taxcode=${MSTNBan}&key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0104789847") { // Ipos
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.ipos.vn/Invoice/Search?taxcode=${MSTNBan}&key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0105844836") { // Mega
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.vinvoice.vn/Invoice/SearchTaxInv?key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0314185087") { // Vi Na
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon.onlinevina.com.vn/invoice?keyCode=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101352495") { // VNIS
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.v50.vninvoice.vn/?mst=${MSTNBan}&key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0103019524") { // VNAirline
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://einvoice.vietnamairlines.com/?mst=${MSTNBan}&key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0102325399") { // Vietjet
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://einvoice.vietjetair.com/Invoice/Search?code=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101289966") { // Nhan hoa
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.e-hoadon.cloud/?BenBanMaDonVi=${MSTNBan}&MaTraCuuHoaDon=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0302712571") { // Mat Bao
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://matbao.in/tra-cuu-hoa-don/?ma-tra-cuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0101925883") { // CMC
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://tracuu.cinvoice.vn/?soC=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0102331762") { // VNISC
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://invoice.abcsys.vn/Invoice/Search/?txtSoHoaDon=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://invoice.abcsys.vn/Invoice/ViewPDF?InvoiceNumber=${MHSo}`);add(`<br>`);
  add(`- `);add(`https://invoice.abcsys.vn/Invoice/DownloadXML?InvoiceNumber=${MHSo}`);add(`<br>`);
  }

else if(MSTTCGP==="0302431595") { // P.A
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadon.pavietnam.vn/?OrderID=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.hoadon30s.vn/?matracuu=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0315382923") { // SES
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://hoadon78.sesgroup.vn/hddt/tracuuhd?kh-mst=${MSTNMua}&shdon=${SHDonV}&secure-key=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/hddt/tracuuhd?kh-mst=${MSTNMua}&shdon=${SHDonV}&secure-key=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0305142231") { // Rosy
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://einv.rosysoft.vn:8386/RSeInvoiceDetail/ViewHtml?taxcode=${MSTNBan}&id=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://einv.rosysoft.vn:8386/RSeInvoiceSearch?TaxCode=${MSTNBan}`);add(`<br>`);
  add(`- `);add(`https://einv.rosysoft.vn:8386/RSeInvoiceSearch?TaxCode=${MSTNBan}&InvSerial=${KHMSHDon}${KHHDon}&InvNo=${SHDonV}&Total=${TgTTTBSo}`);add(`<br>`);
  }

else if(MSTTCGP==="0108516079") { // 3A
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`http://hddt.3asoft.vn/Home/Search?mst=${MSTNBan}&shd=${SHDonV}&mtk=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0301448733") { // Lac Viet
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://accnet.vn/hoa-don-dien-tu?Code=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0104908371") { // ACMAN
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://www.hoadondientu.acman.vn/tra-cuu/hoa-don.html?MaDonViPhatHanh=${MSTNBan}&?MaTraCuuHoaDon=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0104614692") { // IDOC
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadontvan.com/TraCuu?invoiceCode=${MaTCHdon}`);add(`<br>`);
  }

else if (MSTTCGP === "0105958921") { // ITT
  // ITT thay đổi tên gợi nhớ
  const sub = (typeof ITT_SUBDOMAIN !== "undefined" && ITT_SUBDOMAIN[MSTNBan])
    ? ITT_SUBDOMAIN[MSTNBan]
    : MSTNBan;
  add(`- Mã tra cứu: ${MaTCHdon || MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.cloudinvoice.vn/?invoiceCode=${MaTCHdon|| MCCQT}`);add(`<br>`);
  add(`- `);add(`https://${sub}.cloudinvoice.vn/?invoiceCode=${MaTCHdon|| MCCQT}`);add(`<br>`);
}

else if(MSTTCGP==="0106777621") { // NDTV
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://hoadontvan.com/TraCuu?invoiceCode=${MaTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0106870211") { // ICORP
  add(`- Mã tra cứu: ${MaTCHdon || MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.vietinvoice.vn/?lookupCode=${MaTCHdon || MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.vietinvoice.vn/?lookupCode=${MaTCHdon || MCCQT}`);add(`<br>`);
  add(`- `);add(`https://tracuu.vietinvoice.vn/erp/rest/s1//iam-entry/invoices/${MaTCHdon || MCCQT}/pdf`);add(`<br>`);
  }

else if (MSTTCGP === "0303549303") { // Kim Tự Tháp
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://e-invoices.vn/User/Search?CurrSecretCodeSearchStr=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://pscform.azurewebsites.net/api/fileServices/${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://pscform.azurewebsites.net/api/fileServices/${MaTCHdon}/xml`);add(`<br>`);
  } 

else if (MSTTCGP === "0314058603") { // Viễn Đông SG
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://portal.vdsg-invoice.vn/invoice/download/${MaTCHdon}?type=pdf`);add(`<br>`);
  add(`- `);add(`https://portal.vdsg-invoice.vn/invoice/download/${MaTCHdon}?type=xml`);add(`<br>`);
  } 

else if(MSTTCGP==="0312270160") { // NC9
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://ameinvoice.vn/einvoice/?key_receive=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}`);add(`<br>`);
  }

else if(MSTTCGP==="0313253288") { // Tadu
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.autoinvoice.vn/?token=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuu.autoinvoice.vn/taihd.zul?seen=true&id=${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`${LinkTCHdon}/taihd.zul?seen=true&id=${MaTCHdon}`);add(`<br>`);
  }

else if (MSTTCGP === "0103243195") { // Sapo
  add(`- Mã tra cứu: ${IDHDon1}`);add(`<br>`);
  add(`- `);add(`https://www.sapo.vn/tra-cuu-sapo-invoice.html?reference_code=${IDHDon1}`);add(`<br>`);
  } 

else if (MSTTCGP === "0104359717") { // Kiot Viet
  add(`- Mã tra cứu: ${MaTCHdon}`);add(`<br>`);
  add(`- `);add(`https://tracuuhoadon.kiotviet.vn/?mtc=${IDHDon1}`);add(`<br>`);
  } 

 let html=`<div class="block" data-xml="${encodeURIComponent(txt)}"
data-filename="${encodeURIComponent(name)}" data-mst-edited="${mstWasEdited ? "1" : "0"}"
data-matc-edited="${matcWasEdited ? "1" : "0"}"><b>File:</b> ${name}<br><br>
Mẫu số - ký kiệu - số hóa đơn: ${KHMSHDon} - ${KHHDon} - ${SHDon}<br>
MST - Tên người bán: ${MSTNBan} - ${TenNBan}<br>
Ngày hóa đơn: ${NLap}<br>
Ngày ký hóa đơn: ${NKyNBan}<br>
Ngày CQT ký hóa đơn: ${NKyCQT}<br>
Mã CQT: ${MCCQT}<br>
MST TCCCGP: <span class="mst-tcgp">${MSTTCGP}</span>
<button class="edit-btn" onclick="editMSTTCGP(this)">&#x270F;&#xFE0F</button>
${mstWasEdited
  ? `<button class="mst-reset-btn" onclick="resetMSTTCGP(this)">&#x1F504</button>`
  : ""
}
<br><br>

<b>Thông tin tra cứu hóa đơn:</b><br>
- Mã tra cứu:
<span class="ma-tra-cuu">${MaTCHdon || ""}</span>
<button class="edit-btn" onclick="editMaTCHdon(this)">&#x270F;&#xFE0F</button>
${matcWasEdited
  ? `<button class="matc-reset-btn" onclick="resetMaTCHdon(this)">&#x1F504</button>`
  : ""
}
<br>`;

 if(!links.length){
  html+=`Chưa có thông tin tra cứu hóa đơn của nhà cung cấp mã số thuế ${MSTTCGP}`;
  if(MSTTCGP && !MaTCHdon) html+=`<br>Không tồn tại mã tra cứu trong file XML`;
 } else {
  links.forEach(l => {
  if (l.startsWith("http")) {
    html += `<a href="${l}" target="_blank">${l}</a>`;
  } else {
    html += `${l}`;
  }
 });
  if(!MaTCHdon && !["0101243150","0101360697"].includes(MSTTCGP))
  html+=`<br>Không tồn tại mã tra cứu trong file XML`;
 }

 html+=`<br>Tên file: <span class="file-name">${formatDate(NLap)} ${MSTNBan} ${KHMSHDonV} ${KHHDonV} ${SHDonV} ${TenNBanGoiNho}</span>
  <button class="copy-btn" onclick="copyText(this)">Copy</button>`;
 html+=`</div>`;
 if (replaceBlock) {
  replaceBlock.outerHTML = html;
 } else {
 document.getElementById("result").innerHTML+=html;
 }
}

function copyText(btn){
  const text = btn.parentElement.querySelector('.file-name').innerText;
  navigator.clipboard.writeText(text).then(()=>{
    btn.innerText = "Đã copy";
    setTimeout(()=>btn.innerText="Copy",1500);
  });
}

document.addEventListener("click", e=>{
  if(e.target.classList.contains("file-name")){
    navigator.clipboard.writeText(e.target.innerText);
  }
});
   
function editMSTTCGP(btn) {
  const block = btn.closest(".block");
  const span = block.querySelector(".mst-tcgp");
  // Đang sửa thì không tạo lại
  if (span.querySelector("input")) return;
  const current = span.innerText.trim();
  // Tạo ô nhập trực tiếp tại vị trí MST
  span.innerHTML = `
    <span class="mst-edit-wrap">
      <input
        type="text"
        class="mst-tcgp-input"
        value="${current === "VNPT_BACK" ? "" : current}"
        autocomplete="off"
      >
    <button
      type="button"
      class="mst-dropdown-btn"
      title="Hiển thị danh sách"
    >▼</button>
    <div class="mst-suggest"></div>
  </span>
`;
  const input = span.querySelector(".mst-tcgp-input");
  const suggest = span.querySelector(".mst-suggest");
  const dropdownBtn = span.querySelector(".mst-dropdown-btn");
  input.focus();
  input.select();
  dropdownBtn.addEventListener("mousedown", e => {
  e.preventDefault();
  if (suggest.style.display === "block") {
    suggest.style.display = "none";
  } else {
    showSuggestions();
  }
});

  /* =========================
     HIỂN THỊ GỢI Ý
     ========================= */

function showSuggestions() {
  const keyword =
    input.value.trim().toLowerCase();
  suggest.innerHTML = "";
  const results = TCGP_LIST.filter(x => {
    return (
      !keyword ||
      x.mst.toLowerCase().includes(keyword) ||
      x.name.toLowerCase().includes(keyword) ||
      (x.keywords || "")
        .toLowerCase()
        .includes(keyword)
    );
  });
  if (!results.length) {
    suggest.style.display = "none";
    return;
  }
  results.forEach(x => {
    const item =
      document.createElement("div");
    item.className =
      "mst-suggest-item";
    item.innerHTML =
      `<b>${x.mst}</b> - ${x.name}`;
    item.addEventListener("mousedown", e => {
      e.preventDefault();
      input.value = x.mst;
      suggest.innerHTML = "";
      suggest.style.display = "none";
      saveMSTTCGP();
    });
    suggest.appendChild(item);
  });
  suggest.style.display = "block";
}

  /* =========================
     LƯU MST
     ========================= */

  function saveMSTTCGP() {
    const value = input.value.trim();
    if (!value) {
      span.innerText = current;
      return;
    }
    const keyword = value.toLowerCase();
    const found = TCGP_LIST.find(x =>
        x.mst.toLowerCase() === keyword ||
        x.name.toLowerCase() === keyword
      );
    const newMSTTCGP = found ? found.mst : value;
    const xml = decodeURIComponent(block.dataset.xml);
    const name = decodeURIComponent(block.dataset.filename);
    const matcEdited = block.dataset.matcEdited === "1";
    const currentMATC = block.querySelector(".ma-tra-cuu")
      .innerText
      .trim();
    parseXML(
      xml,
      name,
      newMSTTCGP,
      matcEdited ? currentMATC : null,
      block,
      true,
      matcEdited
    );
  }

  /* =========================
     SỰ KIỆN INPUT
     ========================= */
  input.addEventListener("input", () => {
    showSuggestions();
  });
  input.addEventListener("keydown", e => {
    // Enter lưu
    if (e.key === "Enter") {
      e.preventDefault();
      saveMSTTCGP();
    }
    // Esc hủy sửa
    if (e.key === "Escape") {
      span.innerText = current;
    }
  });

  // Click ra ngoài thì đóng danh sách
  input.addEventListener("blur", () => {
    setTimeout(() => {
      suggest.style.display = "none";
    }, 150);
  });

  // Nếu đang có giá trị hiện tại thì tìm luôn
  showSuggestions();
}

function resetMSTTCGP(btn) {
  const block = btn.closest(".block");
  const xml = decodeURIComponent(block.dataset.xml);
  const name = decodeURIComponent(block.dataset.filename);
  const matcEdited = block.dataset.matcEdited === "1";
  const currentMATC =
    block.querySelector(".ma-tra-cuu")
      .innerText
      .trim();
  parseXML(
    xml,
    name,
    null,
    matcEdited ? currentMATC : null,
    block,
    false,
    matcEdited
  );
}

function editMaTCHdon(btn) {
  const block = btn.closest(".block");
  const span = block.querySelector(".ma-tra-cuu");
  if (span.querySelector("input")) return;
  const current = span.innerText.trim();
  span.innerHTML = `
    <span class="matc-edit-wrap">
      <input
        type="text"
        class="matc-input"
        value="${current}"
        autocomplete="off"
      >
    </span>
  `;
  const input = span.querySelector(".matc-input");
  input.focus();
  input.select();

  function saveMaTCHdon() {
    const value = input.value.trim();
    if (!value) {
      span.innerText = current;
      return;
    }
    const xml =
      decodeURIComponent(block.dataset.xml);
    const name =
      decodeURIComponent(block.dataset.filename);
    const mstEdited = block.dataset.mstEdited === "1";
    const currentMST =
      block.querySelector(".mst-tcgp").innerText.trim();
    parseXML(
      xml,
      name,
      mstEdited ? currentMST : null,
      value,
      block,
      mstEdited,
      true
    );
  }
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveMaTCHdon();
    }
    if (e.key === "Escape") {
      span.innerText = current;
    }
  });
  input.addEventListener("blur", () => {
    setTimeout(() => {
      if (span.contains(input)) {
        saveMaTCHdon();
      }
    }, 150);
  });
}

function resetMaTCHdon(btn) {
  const block = btn.closest(".block");
  const xml = decodeURIComponent(block.dataset.xml);
  const name = decodeURIComponent(block.dataset.filename);
  const mstEdited = block.dataset.mstEdited === "1";
  const currentMST  =
    block.querySelector(".mst-tcgp").innerText.trim();
  parseXML(
    xml,
    name,
    mstEdited ? currentMST : null,
    null,
    block,
    mstEdited,
    false
  );
}


/* ===DASHBOARD TAB ACTIVE=== */
(function(){
  const tabs = document.querySelectorAll('.tab');
  const params = new URLSearchParams(window.location.search);

  // Mặc định tab hóa đơn
  let activeTab = 'lookup';

  // Nếu sau này bạn muốn phân tab theo param
  if(params.get('page')){
    activeTab = params.get('page');
  }

  tabs.forEach(t=>{
    if(t.dataset.tab === activeTab){
      t.classList.add('active');
    }
  });
})();
/* ===END DASHBOARD TAB ACTIVE=== */

/* ===== FOOTER ===== */
(function () {
    const footer = document.createElement("footer");
    footer.className = "page-footer";
    footer.innerHTML = `
    Chương trình hổ trợ đọc và tra cứu hóa đơn XML TT78. Để thêm đơn vị mới, cập nhật tra cứu, liên hệ điện thoại/zalo: 0973886963, facebook: https://fb.com/ngocloi156
    `;
    document.body.appendChild(footer);
})();
/* ===== END FOOTER ===== */
