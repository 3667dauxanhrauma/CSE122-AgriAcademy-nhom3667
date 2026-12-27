// AgriAcademy Interactive Prototype
// Roles: guest, student, teacher, admin
const STORE_KEY = 'agriacademy_v2';
const todayISO = () => new Date().toISOString().slice(0,10);

const seed = {
  users: [
    {id:'u1', role:'student', name:'Lưu Hồng Đức', email:'duc.lh@sv.edu.vn', class:'67ANM1', avatar:'D', status:'active', password:'123456'},
    {id:'u2', role:'student', name:'Nguyễn Đình Sang', email:'sang.nd@sv.edu.vn', class:'67ANM1', avatar:'S', status:'active', password:'123456'},
    {id:'u3', role:'student', name:'Trần Huy Đức An', email:'an.thd@sv.edu.vn', class:'67ANM1', avatar:'A', status:'active', password:'123456'},
    {id:'u4', role:'teacher', name:'ThS. Phạm Thu Hằng', email:'hang.pt@agri.edu.vn', dept:'Khoa Trồng trọt', avatar:'H', status:'active', password:'123456'},
    {id:'u5', role:'admin', name:'Quản trị hệ thống', email:'admin@agriacademy.vn', dept:'TT CNTT', avatar:'Q', status:'active', password:'123456'},
    {id:'u6', role:'student', name:'Phạm Minh Tuấn', email:'tuan.pm@sv.edu.vn', class:'67ANM2', avatar:'T', status:'locked', password:'123456'},
  ],
  crops: [
    {id:'c1', name:'Lúa nước', latin:'Oryza sativa', region:'Đồng bằng sông Hồng', season:'Vụ Xuân', duration:'120-135 ngày', water:'Cao', difficulty:'Trung bình', status:'approved', rejectReason:'', image:'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=1200&q=80&auto=format&fit=crop', tags:['Lương thực','Thủy canh'], careSteps:['Làm đất & ngâm ủ giống','Gieo mạ','Cấy','Đẻ nhánh & làm cỏ','Làm đòng - trỗ bông','Thu hoạch'], note:'Cây lương thực chủ lực, cần quản lý nước theo từng giai đoạn và theo dõi sâu cuốn lá, rầy nâu.'},
    {id:'c2', name:'Cà chua', latin:'Solanum lycopersicum', region:'Lâm Đồng / Ngoại thành', season:'Đông Xuân', duration:'90-120 ngày', water:'Trung bình', difficulty:'Trung bình', status:'approved', rejectReason:'', image:'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=1200&q=80&auto=format&fit=crop', tags:['Rau ăn quả','Nhà lưới'], careSteps:['Ươm giống','Trồng & bắc giàn','Tỉa cành - buộc dây','Ra hoa đậu quả','Thu hoạch'], note:'Nhạy cảm với bệnh héo xanh, sương mai; cần tỉa cành và thoát nước tốt.'},
    {id:'c3', name:'Ngô (Bắp)', latin:'Zea mays', region:'Tây Nguyên', season:'Hè Thu', duration:'95-110 ngày', water:'Trung bình', difficulty:'Dễ', status:'approved', rejectReason:'', image:'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=1200&q=80&auto=format&fit=crop', tags:['Cây hàng năm','Ngũ cốc'], careSteps:['Làm đất & gieo hạt','Chăm sóc cây con','Bón thúc & vun xới','Trỗ cờ - phun râu','Thu hoạch'], note:'Cần đất tơi xốp, đủ ánh sáng; theo dõi sâu keo mùa thu giai đoạn lá.'},
    {id:'c4', name:'Sầu riêng', latin:'Durio zibethinus', region:'Tây Nguyên / Miền Tây', season:'Vụ nghịch', duration:'5-7 năm cho trái', water:'Trung bình', difficulty:'Khó', status:'pending', rejectReason:'', image:'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1200&q=80&auto=format&fit=crop', tags:['Cây ăn quả','Lâu năm'], careSteps:['Chọn giống & trồng','Tạo tán','Nuôi bông','Bao trái & chăm sóc','Thu hoạch'], note:'Giá trị kinh tế cao, cần quản lý bộ rễ, thoát nước và phòng nấm Phytophthora.'},
    {id:'c5', name:'Rau xà lách', latin:'Lactuca sativa', region:'Đà Lạt / Đồng bằng', season:'Quanh năm', duration:'45-55 ngày', water:'Trung bình', difficulty:'Dễ', status:'approved', rejectReason:'', image:'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=1200&q=80&auto=format&fit=crop', tags:['Rau ăn lá','Thủy canh'], careSteps:['Ươm hạt','Trồng','Chăm sóc dinh dưỡng','Thu hoạch'], note:'Chu kỳ ngắn, phù hợp mô hình thủy canh/nhà màng; cần kiểm soát sâu ăn lá.'},
    {id:'c6', name:'Cà phê Robusta', latin:'Coffea canephora', region:'Tây Nguyên', season:'Vụ chính', duration:'3 năm cho trái', water:'Trung bình', difficulty:'Trung bình', status:'rejected', rejectReason:'Thiếu quy trình chăm sóc chi tiết theo giai đoạn ra hoa/kết trái.', image:'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=80&auto=format&fit=crop', tags:['Cây công nghiệp','Lâu năm'], careSteps:['Trồng & che bóng','Tỉa cành tạo tán','Quản lý nước/tưới','Thu hoạch & sơ chế'], note:'Cần phân bón cân đối, tưới đúng kỳ; theo dõi rệp sáp và nấm gỉ sắt.'},
  ],
  seasons: [
    {id:'s1', cropId:'c1', crop:'Lúa nước', region:'Đồng bằng sông Hồng', start:'2026-01-15', owner:'u1', phases:[
      {id:'p1', name:'Làm đất & ngâm giống', from:'2026-01-15', to:'2026-01-28', color:'soil', progress:100},
      {id:'p2', name:'Gieo mạ', from:'2026-01-29', to:'2026-02-10', color:'lime', progress:100},
      {id:'p3', name:'Cấy', from:'2026-02-11', to:'2026-02-25', color:'green', progress:85},
      {id:'p4', name:'Đẻ nhánh & làm cỏ', from:'2026-02-26', to:'2026-03-25', color:'teal', progress:45},
      {id:'p5', name:'Làm đòng - trỗ bông', from:'2026-03-26', to:'2026-04-20', color:'gold', progress:0},
      {id:'p6', name:'Thu hoạch', from:'2026-04-21', to:'2026-05-05', color:'orange', progress:0},
    ]},
    {id:'s2', cropId:'c2', crop:'Cà chua', region:'Lâm Đồng', start:'2026-02-01', owner:'u1', phases:[
      {id:'p7', name:'Ươm giống', from:'2026-02-01', to:'2026-02-15', color:'lime', progress:100},
      {id:'p8', name:'Trồng & bắc giàn', from:'2026-02-16', to:'2026-02-28', color:'green', progress:70},
      {id:'p9', name:'Tỉa cành - buộc dây', from:'2026-03-01', to:'2026-03-20', color:'teal', progress:20},
      {id:'p10', name:'Ra hoa đậu quả', from:'2026-03-21', to:'2026-04-20', color:'gold', progress:0},
      {id:'p11', name:'Thu hoạch', from:'2026-04-21', to:'2026-05-15', color:'orange', progress:0},
    ]},
  ],
  cropJournals: [
    {id:'j1', seasonId:'s1', crop:'Lúa nước', date:'2026-02-20', stage:'Cấy', action:'Cấy máy mật độ 35 khóm/m2', note:'Đất đủ ẩm, mạ 18 ngày tuổi. Thời tiết mát.', issue:'Không', photo:'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80&auto=format&fit=crop', author:'Lưu Hồng Đức'},
    {id:'j2', seasonId:'s1', crop:'Lúa nước', date:'2026-03-05', stage:'Đẻ nhánh', action:'Bón thúc đợt 1 (NPK 16-16-8)', note:'Bón khi ruộng khô ráo mặt, sau đó giữ nước 3-5cm.', issue:'Cỏ dại nhẹ', photo:'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=900&q=80&auto=format&fit=crop', author:'Lưu Hồng Đức'},
    {id:'j3', seasonId:'s1', crop:'Lúa nước', date:'2026-03-18', stage:'Đẻ nhánh', action:'Thăm đồng phát hiện vết cuốn lá', note:'Xuất hiện vài lá bị cuốn dọc gân, tỷ lệ < 5%.', issue:'Sâu cuốn lá (nghi ngờ)', photo:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop', author:'Lưu Hồng Đức'},
    {id:'j4', seasonId:'s2', crop:'Cà chua', date:'2026-02-25', stage:'Trồng & bắc giàn', action:'Trồng cây con, bắc cọc tre', note:'Mật độ 25.000 cây/ha, phủ màng giữ ẩm.', issue:'Không', photo:'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=900&q=80&auto=format&fit=crop', author:'Lưu Hồng Đức'},
  ],
  pests: [
    {id:'pe1', name:'Sâu cuốn lá lúa', cropId:'c1', crop:'Lúa nước', harmLevel:'Cao', status:'approved', rejectReason:'', symptoms:['lá quăn dọc gân','lá có vệt trắng','sâu non trong lá cuốn','lá bị khô mép'], signs:'Lá non bị cuốn lại thành ống, bên trong có sâu non màu xanh nhạt.', remedy:'Giữ ruộng sạch cỏ, bảo tồn thiên địch; phun thuốc khi mật độ vượt ngưỡng (20% lá bị hại). Không phun sớm khi lúa còn nhỏ.', prevention:'Gieo sạ tập trung, bón N cân đối, không bón thừa đạm.', image:'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=900&q=80&auto=format&fit=crop'},
    {id:'pe2', name:'Rầy nâu', cropId:'c1', crop:'Lúa nước', harmLevel:'Rất cao', status:'approved', rejectReason:'', symptoms:['lá vàng úa','cháy rầy từng đám','cây héo khô','rầy tập trung gốc lúa'], signs:'Rầy hút nhựa ở gốc làm lúa vàng, khô từng đám (cháy rầy).', remedy:'Vét rầy kết hợp nước, dùng giống kháng rầy, phun thuốc đặc hiệu khi mật độ cao; không phun tràn lan.', prevention:'Không gieo sạ dày, bón N hợp lý, thăm đồng thường xuyên.', image:'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80&auto=format&fit=crop'},
    {id:'pe3', name:'Bệnh héo xanh vi khuẩn', cropId:'c2', crop:'Cà chua', harmLevel:'Cao', status:'approved', rejectReason:'', symptoms:['héo cả cây nhanh','lá xanh nhưng héo','thân cắt ra có nhựa trắng','ruột thân nâu'], signs:'Cây héo rũ nhanh vào trưa nắng dù đất đủ ẩm; cắt thân thấy dịch nhầy.', remedy:'Nhổ bỏ cây bệnh, xử lý đất bằng vôi; luân canh với cây họ khác; dùng giống kháng.', prevention:'Trồng trên luống cao, thoát nước tốt, không tưới úng.', image:'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=900&q=80&auto=format&fit=crop'},
    {id:'pe4', name:'Sâu keo mùa thu', cropId:'c3', crop:'Ngô (Bắp)', harmLevel:'Cao', status:'pending', rejectReason:'', symptoms:['lá bị thủng','đục nón lá','phân sâu dạng mùn','lá non rách vụn'], signs:'Sâu ăn phá nón lá, để lại phân giống mùn cưa; lá bị thủng hàng loạt.', remedy:'Thăm đồng sớm (giai đoạn 3-5 lá), bắt sâu thủ công; phun sinh học/hoá học khi vượt ngưỡng.', prevention:'Gieo tập trung, vệ sinh tàn dư, bảo tồn ong ký sinh.', image:'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=900&q=80&auto=format&fit=crop'},
    {id:'pe5', name:'Bệnh đốm lá', cropId:'c2', crop:'Cà chua', harmLevel:'Trung bình', status:'rejected', rejectReason:'Cần bổ sung ảnh thực địa và nguồn khuyến cáo BVTV địa phương.', symptoms:['đốm nâu trên lá','lá vàng rụng','đốm có viền đậm','lan từ lá dưới lên'], signs:'Đốm tròn nâu có vòng đồng tâm trên lá già, sau lan lên lá trên.', remedy:'Tỉa lá bệnh, tăng thông thoáng; phun thuốc gốc đồng/mancozeb theo khuyến cáo.', prevention:'Không tưới phun lên lá, luân canh, dùng giống sạch bệnh.', image:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&auto=format&fit=crop'},
  ],
  lessons: [
    {id:'l1', title:'Tổng quan về cây lúa và vụ mùa', crop:'Lúa nước', type:'Bài giảng', duration:'45 phút', status:'Đã xuất bản', updated:'2026-03-10', views:128, author:'ThS. Phạm Thu Hằng'},
    {id:'l2', title:'Kỹ thuật gieo mạ và cấy lúa vụ Xuân', crop:'Lúa nước', type:'Video + Slide', duration:'35 phút', status:'Đã xuất bản', updated:'2026-03-15', views:96, author:'ThS. Phạm Thu Hằng'},
    {id:'l3', title:'Nhận biết và phòng trừ sâu bệnh hại lúa', crop:'Lúa nước', type:'Bài giảng', duration:'50 phút', status:'Bản nháp', updated:'2026-03-20', views:0, author:'ThS. Phạm Thu Hằng'},
    {id:'l4', title:'Quy trình trồng cà chua nhà lưới', crop:'Cà chua', type:'Video + Slide', duration:'40 phút', status:'Đã xuất bản', updated:'2026-03-12', views:74, author:'ThS. Phạm Thu Hằng'},
  ],
  exercises: [
    {id:'ex1', title:'Chẩn đoán sâu hại lúa vụ Xuân', crop:'Lúa nước', type:'Chẩn đoán', questions:5, due:'2026-03-28', status:'Đang mở', submissions:24},
    {id:'ex2', title:'Lập kế hoạch bón phân cho lúa Đông Xuân', crop:'Lúa nước', type:'Tình huống', questions:4, due:'2026-04-02', status:'Đang mở', submissions:18},
    {id:'ex3', title:'Nhận biết bệnh trên cây cà chua', crop:'Cà chua', type:'Chẩn đoán', questions:5, due:'2026-04-05', status:'Sắp mở', submissions:0},
  ],
  submissions: [
    {id:'sub1', userId:'u1', userName:'Lưu Hồng Đức', exerciseId:'ex1', exercise:'Chẩn đoán sâu hại lúa vụ Xuân', answer:'Chọn sâu cuốn lá do có triệu chứng lá quăn dọc gân...', score:8.5, status:'Đã chấm', feedback:'Nhận diện đúng triệu chứng, cần nêu rõ ngưỡng xử lý.', submittedAt:'2026-03-22'},
    {id:'sub2', userId:'u2', userName:'Nguyễn Đình Sang', exerciseId:'ex1', exercise:'Chẩn đoán sâu hại lúa vụ Xuân', answer:'Nghi ngờ rầy nâu vì lá vàng...', score:null, status:'Chờ chấm', feedback:'', submittedAt:'2026-03-23'},
    {id:'sub3', userId:'u3', userName:'Trần Huy Đức An', exerciseId:'ex1', exercise:'Chẩn đoán sâu hại lúa vụ Xuân', answer:'Sâu cuốn lá, xử lý bằng thuốc...', score:7.0, status:'Đã chấm', feedback:'Đúng bệnh nhưng thiếu biện pháp IPM và ngưỡng phun.', submittedAt:'2026-03-23'},
    {id:'sub4', userId:'u2', userName:'Nguyễn Đình Sang', exerciseId:'ex2', exercise:'Lập kế hoạch bón phân cho lúa Đông Xuân', answer:'Bón 3 đợt...', score:null, status:'Chờ chấm', feedback:'', submittedAt:'2026-03-24'},
  ],
  exerciseQuestions: [
    {id:'q1', ex:'ex1', situation:'Ruộng lúa 35 ngày tuổi xuất hiện lá non cuốn thành ống, bên trong có ấu trùng nhỏ màu xanh nhạt. Tỷ lệ lá hại khoảng 12%.', question:'Đây khả năng cao là đối tượng nào?', options:['Rầy nâu','Sâu cuốn lá lúa','Bệnh đạo ôn','Sâu đục thân'], answer:1, explain:'Triệu chứng lá cuốn thành ống có ấu trùng bên trong là đặc trưng của sâu cuốn lá. Chưa đạt ngưỡng cần phun ồ ạt (thường theo dõi khi >20% lá bị hại ở giai đoạn này).'},
    {id:'q2', ex:'ex1', situation:'Lúa đang đẻ nhánh, ruộng có đám vàng úa lan nhanh ở gốc. Quan sát thấy nhiều côn trùng nhỏ nâu bám ở gốc.', question:'Biện pháp ưu tiên ĐÚNG nhất là gì?', options:['Bón thêm đạm để lúa xanh lại','Vét rầy kết hợp nước, theo dõi ngưỡng và dùng thuốc chọn lọc','Phun thuốc tràn lan ngay','Rút nước hoàn toàn lâu ngày'], answer:1, explain:'Đây là dấu hiệu cháy rầy. Cần quản lý tổng hợp (IPM): vét rầy, điều chỉnh nước, bón N hợp lý, chỉ phun thuốc chọn lọc khi vượt ngưỡng.'},
    {id:'q3', ex:'ex1', situation:'Cây cà chua héo rũ nhanh giữa trưa dù đất còn ẩm. Cắt ngang thân thấy tiết dịch nhầy.', question:'Chẩn đoán phù hợp là?', options:['Thiếu nước','Bệnh héo xanh vi khuẩn','Sâu ăn lá','Thiếu kali'], answer:1, explain:'Héo nhanh nhưng đất không thiếu nước, cắt thân có dịch nhầy là dấu hiệu điển hình của héo xanh vi khuẩn.'},
    {id:'q4', ex:'ex1', situation:'Ngô giai đoạn 4 lá, nón lá bị rách vụn, có nhiều mùn cưa. Lá non có lỗ thủng hàng.', question:'Đối tượng gây hại là?', options:['Sâu keo mùa thu','Rệp sáp','Bệnh khô vằn','Chuột'], answer:0, explain:'Sâu keo mùa thu gây hại đặc trưng ở nón lá: rách vụn, thủng lỗ và có phân dạng mùn cưa.'},
    {id:'q5', ex:'ex1', situation:'Lúa sắp trỗ bông, bạn phát hiện sâu cuốn lá với tỷ lệ 15% lá bị hại, thời tiết mưa phù hợp sâu phát triển.', question:'Hướng xử lý hợp lý nhất?', options:['Phun thuốc ngay lập tức bất kỳ loại nào','Không làm gì','Thăm đồng tiếp, bảo tồn thiên địch, chỉ phun khi vượt ngưỡng khuyến cáo','Tăng bón đạm mạnh'], answer:2, explain:'Ở mức 15% cần theo dõi sát và áp dụng IPM; không lạm dụng thuốc, không tăng đạm vì đạm thừa làm sâu phát triển mạnh hơn.'},
  ],
  notifications: [
    {id:'n1', type:'warn', title:'Sâu cuốn lá có dấu hiệu tăng', text:'Ruộng lúa Đông Xuân (s1) ghi nhận lá cuốn 12% ngày 18/03. Cần theo dõi ngưỡng.', time:'2 giờ trước'},
    {id:'n2', type:'ok', title:'Bài nộp mới', text:'Nguyễn Đình Sang vừa nộp bài "Chẩn đoán sâu hại lúa vụ Xuân".', time:'Hôm nay'},
    {id:'n3', type:'info', title:'Lịch mùa vụ đến giai đoạn mới', text:'Cà chua chuyển sang giai đoạn "Tỉa cành - buộc dây".', time:'Hôm qua'},
  ],
  pestReports: [
    {id:'pr1', reporter:'Lưu Hồng Đức', crop:'Lúa nước', symptom:'Lá quăn dọc gân, có sâu non trong lá', status:'Đã xử lý', created:'2026-03-18', result:'Sâu cuốn lá lúa'},
    {id:'pr2', reporter:'Nguyễn Đình Sang', crop:'Cà chua', symptom:'Lá có đốm nâu, vàng dần', status:'Chờ duyệt', created:'2026-03-24', result:'Nghi bệnh đốm lá'},
  ],
  settings: { schoolYear:'2025-2026', semester:'HK2', allowRegister:true, aiAssist:true },
};

function normalizeState(s){
  const d = structuredClone(seed);
  if(!s || typeof s !== 'object') return d;
  const merged = Object.assign(d, s);
  merged.users = (merged.users && merged.users.length ? merged.users : d.users).map(u=>({
    status:'active', password:'123456', avatar:(u.name||'U').trim().charAt(0).toUpperCase() || 'U', ...u,
    email:(u.email||'').toLowerCase(),
  }));
  merged.crops = (merged.crops && merged.crops.length ? merged.crops : d.crops).map(c=>({status:'approved', rejectReason:'', tags:c.tags||['Cây trồng'], careSteps:c.careSteps||[], ...c}));
  merged.pests = (merged.pests && merged.pests.length ? merged.pests : d.pests).map(p=>({status:'approved', rejectReason:'', symptoms:p.symptoms||[], ...p}));
  merged.pestReports = (merged.pestReports || d.pestReports).map(p=>({status: p.status || 'pending', ...p}));
  merged.settings = Object.assign({}, d.settings, merged.settings||{});
  if(!merged.session) merged.session = null;
  if(Array.isArray(merged._allUsers) && merged._allUsers.length){
    merged._allUsers.forEach(u=>{
      const nu = {status:'active', password:'123456', avatar:(u.name||'U').trim().charAt(0).toUpperCase()||'U', ...u, email:(u.email||'').toLowerCase()};
      if(!merged.users.find(x=>x.id===nu.id || (x.email && x.email===nu.email))) merged.users.push(nu);
    });
    delete merged._allUsers;
  }
  return merged;
}
function loadState(){
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    if (raw && typeof raw === 'object') return normalizeState(raw);
  } catch(e){}
  try {
    const old = JSON.parse(localStorage.getItem('agriacademy_v1'));
    if(old && old.crops) { const m=normalizeState(old); localStorage.setItem(STORE_KEY, JSON.stringify(m)); return m; }
  } catch(e){}
  return normalizeState(structuredClone(seed));
}
