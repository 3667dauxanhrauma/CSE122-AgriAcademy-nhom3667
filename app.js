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
let state = loadState();
function saveState(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function resetState(){ state = normalizeState(structuredClone(seed)); saveState(); render(); toast('Đã đặt lại dữ liệu mẫu.'); }

function currentUser(){
  if(state.session && state.session.userId){
    const u = state.users.find(x=>x.id===state.session.userId);
    if(u && u.status !== 'locked') return u;
  }
  return {id:'guest', role:'guest', name:'Khách tham quan', email:'', avatar:'K', status:'active'};
}
function isAuthed(){ return !!(state.session && state.session.userId) && !!state.users.find(x=>x.id===state.session.userId && x.status!=='locked'); }
function requireRole(role){ return isAuthed() && currentUser().role === role; }
function logout(){ state.session=null; state.role='guest'; saveState(); toast('Đã đăng xuất.'); setRoute('login'); }
window.logout = logout;

function loginWithPassword(email, password){
  const e=(email||'').trim().toLowerCase();
  const p=(password||'').trim();
  const u = state.users.find(x=>(x.email||'').toLowerCase()===e);
  if(!u || String(u.password||'') !== p) return {ok:false, msg:'Email hoặc mật khẩu không đúng.'};
  if(u.status === 'locked') return {ok:false, msg:'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.'};
  state.session = {userId:u.id, at: new Date().toISOString()};
  state.role = u.role;
  saveState();
  return {ok:true, user:u};
}
const ROUTES = {
  guest: [
    {id:'home', label:'Trang chủ', icon:'home'},
    {id:'library', label:'Thư viện cây trồng', icon:'leaf'},
    {id:'guide', label:'Hướng dẫn lịch mùa vụ', icon:'calendar'},
    {id:'login', label:'Đăng nhập', icon:'users'},
  ],
  student: [
    {id:'s-dashboard', label:'Bảng điều khiển', icon:'home'},
    {id:'s-calendar', label:'Lịch mùa vụ', icon:'calendar'},
    {id:'s-journal', label:'Nhật ký canh tác', icon:'book'},
    {id:'s-diagnose', label:'Chẩn đoán sâu bệnh', icon:'bug'},
    {id:'s-exercises', label:'Bài tập & luyện tập', icon:'check'},
  ],
  teacher: [
    {id:'t-dashboard', label:'Bảng điều khiển', icon:'home'},
    {id:'t-crops', label:'Quản lý cây trồng', icon:'leaf'},
    {id:'t-lessons', label:'Bài giảng & học liệu', icon:'book'},
    {id:'t-grading', label:'Chấm bài & phản hồi', icon:'check'},
    {id:'t-reports', label:'Báo cáo lớp học', icon:'chart'},
  ],
  admin: [
    {id:'a-dashboard', label:'Bảng điều khiển', icon:'home'},
    {id:'a-users', label:'Quản lý người dùng', icon:'users'},
    {id:'a-pests', label:'Thư viện sâu bệnh', icon:'bug'},
    {id:'a-config', label:'Cấu hình hệ thống', icon:'settings'},
  ],
};

const ROLE_LABEL = {guest:'Khách', student:'Sinh viên', teacher:'Giảng viên', admin:'Quản trị viên'};
const ROLE_DEFAULT = {guest:'home', student:'s-dashboard', teacher:'t-dashboard', admin:'a-dashboard'};
const ROUTE_ROLE = {home:'guest',library:'guest',guide:'guest',login:'guest','403':'guest','404':'guest','s-dashboard':'student','s-calendar':'student','s-journal':'student','s-diagnose':'student','s-exercises':'student','t-dashboard':'teacher','t-crops':'teacher','t-lessons':'teacher','t-grading':'teacher','t-reports':'teacher','a-dashboard':'admin','a-users':'admin','a-pests':'admin','a-config':'admin'};
function uid(p='id'){ return p + '_' + Math.random().toString(36).slice(2,9); }
function fmtDate(iso){ if(!iso) return ''; const d=new Date(iso+'T00:00:00'); return d.toLocaleDateString('vi-VN'); }
function monthName(d){ return 'Tháng ' + (d.getMonth()+1) + '/' + d.getFullYear(); }
function daysBetween(a,b){ return Math.round((new Date(b)-new Date(a))/86400000); }
function clamp(n,a,b){ return Math.max(a,Math.min(b,n)); }
function esc(s=''){ return String(s).replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

/* Search metadata is baked into each result node once, then filters only toggle
   `hidden`. This keeps input focus, caret position, images and card nodes intact. */
function searchBlob(parts){ return esc(parts.filter(v=>v!==undefined&&v!==null).join(' ').toLowerCase()); }
function applyVisibility(boxId, predicate){
  const box = document.getElementById(boxId);
  if(!box) return {shown:0,total:0};
  const nodes = Array.from(box.querySelectorAll('[data-result]'));
  let shown = 0;
  nodes.forEach(node=>{
    const visible = !!predicate(node);
    node.hidden = !visible;
    if(visible) shown++;
  });
  const empty = box.querySelector('.filter-empty');
  if(empty) empty.hidden = shown !== 0;
  const grid = box.querySelector('.crop-grid');
  if(grid) grid.hidden = shown === 0;
  return {shown,total:nodes.length};
}

/* Reusable row/card renderers: used by full render and by targeted filter refreshes
   so typing in a search box never replaces the focused input. */
function journalCardHTML(j){
  return `<article class="card journal-card" data-result data-search="${searchBlob([j.crop,j.stage,j.action,j.note,j.issue,j.author])}" data-season="${esc(j.seasonId)}">
    <img class="journal-img" src="${esc(j.photo || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop')}" alt="${esc(j.action)}" loading="lazy"/>
    <div class="journal-body">
      <div class="journal-top">
        <div><span class="pill green">${esc(j.crop)}</span> <span class="pill gray">${esc(j.stage)}</span></div>
        <span class="journal-date">${fmtDate(j.date)}</span>
      </div>
      <h3 class="journal-title">${esc(j.action)}</h3>
      <p class="journal-note">${esc(j.note)}</p>
      <div class="journal-meta">
        <span class="pill ${j.issue && j.issue!=='Không'?'red':'green'}">${j.issue && j.issue!=='Không' ? '⚠ '+esc(j.issue) : '✓ Bình thường'}</span>
        <span class="muted">Người ghi: ${esc(j.author)}</span>
      </div>
      <div class="journal-actions">
        <button class="btn btn-secondary btn-sm" onclick="openJournalModal('${j.id}')">${icon('edit')} Sửa</button>
        <button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deleteJournal('${j.id}')">${icon('trash')} Xóa</button>
      </div>
    </div>
  </article>`;
}
function pestListItemHTML(p){
  return `<div class="pest-item" data-result data-search="${searchBlob([p.name,p.crop,p.harmLevel,...p.symptoms,...p.signs,...p.remedy])}" data-crop="${esc(p.cropId)}" onclick="openPest('${p.id}')">
    <img class="pest-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"/>
    <div class="pest-main">
      <div class="pest-top"><div class="pest-name">${esc(p.name)}</div><span class="pill ${p.harmLevel==='Rất cao'?'red':p.harmLevel==='Cao'?'gold':'gray'}">${esc(p.harmLevel)}</span></div>
      <div class="pest-crop">${esc(p.crop)}</div>
      <div class="pest-sym">Triệu chứng: ${esc(p.symptoms.slice(0,3).join(', '))}</div>
    </div>
  </div>`;
}
function cropRowHTML(c){
  return `<tr data-result data-search="${searchBlob([c.name,c.latin,c.region,c.season,...(c.tags||[]),c.note,c.status,c.rejectReason])}">
    <td><div style="display:flex;align-items:center;gap:12px"><img src="${esc(c.image)}" style="width:46px;height:46px;border-radius:12px;object-fit:cover"/><div><div class="table-title">${esc(c.name)}</div><div class="table-sub">${esc(c.latin||'')}</div></div></div></td>
    <td>${esc(c.region)}</td><td><span class="pill green">${esc(c.season)}</span></td><td>${esc(c.duration||'-')}</td><td>${statusPill(c.status||'approved')}</td><td>${esc(c.water||'-')}</td>
    <td><div style="display:flex;gap:6px;flex-wrap:wrap">
      ${(c.status||'approved')!=='approved'?`<button class="btn btn-primary btn-sm" onclick="approveCrop('${c.id}')">Duyệt</button>`:''}
      ${(c.status||'approved')!=='rejected'?`<button class="btn btn-secondary btn-sm" onclick="rejectCrop('${c.id}')">Từ chối</button>`:''}
      <button class="btn btn-secondary btn-sm" onclick="openCropModal('${c.id}')">Sửa</button>
      <button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deleteCrop('${c.id}')">Xóa</button>
    </div></td>
  </tr>`;
}
function pestRowHTML(p){
  return `<tr data-result data-search="${searchBlob([p.name,p.crop,p.harmLevel,...p.symptoms,...p.signs,...p.remedy])}">
    <td><div style="display:flex;align-items:center;gap:12px"><img src="${esc(p.image)}" style="width:46px;height:46px;border-radius:12px;object-fit:cover"/><div class="table-title">${esc(p.name)}</div></div></td>
    <td>${esc(p.crop)}</td><td><span class="pill ${p.harmLevel==='Rất cao'?'red':p.harmLevel==='Cao'?'gold':'gray'}">${esc(p.harmLevel)}</span></td>
    <td style="max-width:300px;color:#5f6f63">${esc(p.symptoms.slice(0,3).join(', '))}</td>
    <td><div style="display:flex;gap:6px"><button class="btn btn-secondary btn-sm" onclick="openPestModal('${p.id}')">Sửa</button><button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deletePest('${p.id}')">Xóa</button></div></td>
  </tr>`;
}
function toast(msg, type='ok'){
  let box = document.querySelector('.toast-box');
  if(!box){ box=document.createElement('div'); box.className='toast-box'; document.body.appendChild(box); }
  const el=document.createElement('div'); el.className='toast '+type; el.textContent=msg; box.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(8px)'; setTimeout(()=>el.remove(),250); }, 2200);
}
function getRoute(){
  const raw = location.hash.replace('#/','').replace(/^\/+/, '');
  const path = raw.split('?')[0];
  return path || ROLE_DEFAULT[state.role||'guest'];
}
function getRouteQuery(){
  const raw = location.hash.replace('#/','');
  const q = raw.split('?')[1] || '';
  return Object.fromEntries(new URLSearchParams(q).entries());
}
function setRoute(r){ location.hash = '#/' + r; }

window.addEventListener('hashchange', render);

function icon(name){
  const icons = {
    home:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    leaf:'<svg viewBox="0 0 24 24"><path d="M12 2C7 7 4 11 4 14.5A8 8 0 0 0 20 14.5C20 11 17 7 12 2Z"/><path d="M12 8v10"/></svg>',
    calendar:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    book:'<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5V21A2.5 2.5 0 0 1 6.5 18.5H20"/></svg>',
    bug:'<svg viewBox="0 0 24 24"><path d="M9 9a3 3 0 1 1 6 0"/><path d="M8 9h8l1 3v4a5 5 0 0 1-10 0v-4z"/><path d="M6 13H4M20 13h-2M6 9H4M20 9h-2M9 4 7 2M15 4l2-2M8 19l-2 2M16 19l2 2"/></svg>',
    check:'<svg viewBox="0 0 24 24"><path d="M9 11l2 2 4-5"/><path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/></svg>',
    users:'<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1l-.3-2.6h-4l-.3 2.6a7 7 0 0 0-1.7 1l-2.4-1-2 3.4L5.1 11a7 7 0 0 0 0 2l-2.1 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.3 2.6h4l.3-2.6a7 7 0 0 0 1.7-1l2.4 1 2-3.4L18.9 13a7 7 0 0 0 .1-1Z"/></svg>',
    chart:'<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/></svg>',
    search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    bell:'<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 7H3s3 0 3-7"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
    plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    logout:'<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
    arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    download:'<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 19h16"/></svg>',
    edit:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M7 6l1 14h8l1-14"/></svg>',
    eye:'<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    map:'<svg viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/></svg>',
    spark:'<svg viewBox="0 0 24 24"><path d="M12 2l1.8 4.7L18.5 8.5l-4.7 1.8L12 15l-1.8-4.7L5.5 8.5l4.7-1.8Z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"/></svg>',
  };
  return icons[name] || icons.leaf;
}
function shell(content, pageTitle, breadcrumb){
  const role = state.role || 'guest';
  const route = getRoute();
  const nav = ROUTES[role] || ROUTES.guest;
  const user = currentUser();
  const notifCount = state.notifications.length;
  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand" onclick="setRoute('${ROLE_DEFAULT.guest}')" style="cursor:pointer">
        <div class="brand-mark">${icon('leaf')}</div>
        <div>
          <div class="brand-name">AgriAcademy</div>
          <div class="brand-tag">Nông nghiệp thông minh. Dễ áp dụng.</div>
        </div>
      </div>

      <div class="role-switch">
        <span class="role-switch-label">Trải nghiệm theo vai trò</span>
        <div class="role-pills">
          ${['guest','student','teacher','admin'].map(r=>`<button class="role-pill ${role===r?'active':''}" onclick="switchRole('${r}')">${ROLE_LABEL[r]}</button>`).join('')}
        </div>
      </div>

      <nav class="nav-group">
        <div class="nav-group-title">Điều hướng</div>
        ${nav.map(item=>`
          <a class="nav-item ${route===item.id?'active':''}" href="#/${item.id}">
            <span class="nav-icon">${icon(item.icon)}</span>
            <span>${item.label}</span>
            ${item.id==='s-diagnose'?`<span class="nav-badge warn">${state.pestReports.filter(p=>p.status!=='Đã xử lý').length}</span>`:''}
            ${item.id==='t-grading'?`<span class="nav-badge warn">${state.submissions.filter(s=>s.status==='Chờ chấm').length}</span>`:''}
            ${item.id==='a-pests'?`<span class="nav-badge">${state.pests.length}</span>`:''}
          </a>`).join('')}
      </nav>

      <div class="side-foot">
        <div class="side-foot-title">Ứng dụng thực tế cho môn Nông nghiệp</div>
        <p>Lịch mùa vụ, nhật ký canh tác, chẩn đoán sâu bệnh và học liệu — gọn gàng, trực quan, dùng được ngay.</p>
        <button class="mini-btn" onclick="resetState()">↺ Đặt lại dữ liệu mẫu</button>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="topbar-left">
          <div class="page-breadcrumb">AgriAcademy / <strong>${esc(breadcrumb||pageTitle||'')}</strong></div>
          <label class="search" style="min-width:300px">
            ${icon('search')}
            <input id="globalSearch" placeholder="Tìm cây trồng, sâu bệnh, bài học..." oninput="handleGlobalSearch(this.value)" value="${esc(state.q||'')}" />
          </label>
        </div>
        <div class="topbar-right">
          <button class="icon-btn" title="Thông báo" onclick="setRoute(role==='guest'?'home':(role==='student'?'s-dashboard':role==='teacher'?'t-dashboard':'a-dashboard')); openNotifPanel()">
            ${icon('bell')}
            ${notifCount?'<span class="dot"></span>':''}
          </button>
          <div class="user-menu">
            <div class="user-meta">
              <div class="user-name">${esc(user.name)}</div>
              <div class="user-role">${ROLE_LABEL[role]}</div>
            </div>
            <div class="avatar" title="${esc(user.name)}">${esc(user.avatar||'U')}</div>
            ${isAuthed() ? `<button class="btn btn-secondary btn-sm" onclick="logout()" title="Đăng xuất">Đăng xuất</button>` : `<button class="btn btn-primary btn-sm" onclick="setRoute('login')">Đăng nhập</button>`}
          </div>
        </div>
      </header>
      <main class="content">
        ${content}
      </main>
    </div>
  </div>
  <div id="modal-root"></div>
  <div id="notif-panel" class="notif-panel" aria-hidden="true"></div>
  `;
}

function switchRole(role){
  if(role === 'guest'){ state.role='guest'; state.q=''; saveState(); setRoute(ROLE_DEFAULT[role]); return; }
  if(isAuthed() && currentUser().role === role){ state.role = role; state.q=''; saveState(); setRoute(ROLE_DEFAULT[role]); return; }
  state.role = 'guest'; state.q=''; state.pendingRole = role; saveState();
  setRoute('login?role=' + encodeURIComponent(role));
}
window.switchRole = switchRole;
function handleGlobalSearch(v){
  state.q = v;
  // Update only the result list so the search input keeps focus and caret.
  refreshResults();
}

/* Targeted refresh: updates just the filtered list on the current page.
   This replaces the old pattern `oninput="...; render()"`, which rebuilt the
   entire shell on every keystroke and caused the visible cell/input flicker. */
function refreshResults(){
  const r = getRoute();
  const q = (state.q||'').toLowerCase().trim();
  const matchesQ = node => !q || (node.dataset.search||'').includes(q);
  if(r==='library'){
    const region = state.filterRegion||'all';
    const season = state.filterSeason||'all';
    const {shown} = applyVisibility('library-results', node =>
      matchesQ(node) && (region==='all'||node.dataset.region===region) && (season==='all'||node.dataset.season===season));
    const cnt = document.getElementById('library-count'); if(cnt) cnt.textContent = `${shown} cây trồng`;
    return;
  }
  if(r==='s-journal'){
    const season = state.filterJournalSeason||'all';
    applyVisibility('journal-results', node => matchesQ(node) && (season==='all'||node.dataset.season===season));
    return;
  }
  if(r==='s-diagnose'){
    const crop = state.diagCrop||'all';
    applyVisibility('pest-library-results', node => matchesQ(node) && (crop==='all'||node.dataset.crop===crop));
    return;
  }
  if(r==='t-crops'){
    applyVisibility('t-crops-results', matchesQ);
    return;
  }
  if(r==='a-pests'){
    applyVisibility('a-pests-results', matchesQ);
  }
}

function openNotifPanel(){
  const panel = document.getElementById('notif-panel');
  const items = state.notifications;
  panel.innerHTML = `
    <div class="notif-head"><div><div class="notif-title">Thông báo</div><div class="notif-sub">${items.length} cập nhật mới</div></div><button class="icon-btn" onclick="closeNotifPanel()">✕</button></div>
    <div class="notif-list">
      ${items.map(n=>`
        <div class="notif-item ${n.type}">
          <div class="notif-dot"></div>
          <div><div class="notif-item-title">${esc(n.title)}</div><div class="notif-item-text">${esc(n.text)}</div><div class="notif-item-time">${esc(n.time)}</div></div>
        </div>`).join('')}
    </div>`;
  panel.classList.add('open');
  panel.onclick = (e)=>{ if(e.target===panel) closeNotifPanel(); };
}
function closeNotifPanel(){ const p=document.getElementById('notif-panel'); if(p) p.classList.remove('open'); }
window.switchRole=switchRole; window.handleGlobalSearch=handleGlobalSearch; window.refreshResults=refreshResults; window.openNotifPanel=openNotifPanel; window.closeNotifPanel=closeNotifPanel; window.setRoute=setRoute; window.resetState=resetState; window.getState=function(){ return state; };

function exportJournalsCSV(){
  const rows = [['Ngay','Cay','Giai doan','Cong viec','Van de','Ghi chu','Nguoi ghi']];
  state.cropJournals.forEach(j=> rows.push([j.date,j.crop,j.stage,j.action,j.issue,j.note,j.author]));
  const csv = rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');
  const blob = new Blob(['\uFEFF'+csv], {type:'text/csv;charset=utf-8;'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'nhat-ky-canh-tac.csv'; a.click();
  URL.revokeObjectURL(a.href); toast('Đã xuất nhật ký canh tác (CSV).');
}
window.exportJournalsCSV = exportJournalsCSV;

function exportAdminReportCSV(){
  const rows = [['Nhom','Doi tuong','Chi tiet','Trang thai','Ngay']];
  (state.users||[]).forEach(u=>rows.push(['Nguoi dung', u.name||u.id, `${u.email||''} · ${ROLE_LABEL[u.role]||u.role}`, u.status==='locked'?'Bi khoa':'Hoat dong', '']));
  (state.crops||[]).forEach(c=>rows.push(['Cay trong', c.name||c.id, `${c.region||''} · ${c.season||''}`, c.status||'approved', '']));
  (state.pests||[]).forEach(p=>rows.push(['Thu vien sau benh', p.name||p.id, p.crop||'', p.status||'approved', '']));
  (state.pestReports||[]).forEach(p=>rows.push(['Bao cao chan doan', p.reporter||p.id, `${p.crop||''} · ${p.result||''}`, p.status||'pending', fmtDate(p.created)]));
  const csv = rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');
  const blob = new Blob(['\uFEFF'+csv], {type:'text/csv;charset=utf-8;'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bao-cao-quan-tri-agriacademy.csv'; a.click();
  URL.revokeObjectURL(a.href); toast('Đã xuất báo cáo quản trị (CSV).');
}
window.exportAdminReportCSV = exportAdminReportCSV;
/* ---------- PAGES ---------- */

function pageGuestHome(){
  const crops = state.crops.slice(0,4);
  return `
  <section class="hero">
    <div class="card hero-main">
      <div>
        <div class="hero-eyebrow">${icon('spark')} AgriAcademy · Môn Nông nghiệp</div>
        <h1 class="hero-title">Nông nghiệp.<br/>Hiểu sâu. Làm đúng.</h1>
        <p class="hero-desc">Một không gian học tập trực quan giúp sinh viên lập lịch mùa vụ, ghi nhật ký canh tác, chẩn đoán sâu bệnh từ triệu chứng và luyện bài tập tình huống. Gọn gàng cho lớp học, đủ thực tế để áp dụng ngoài đồng ruộng.</p>
        <div class="hero-actions">
          <button class="btn btn-light" onclick="setRoute('library')">Khám phá thư viện cây trồng ${icon('arrow')}</button>
          <button class="btn btn-outline-light" onclick="setRoute('guide')">Xem lịch mùa vụ mẫu</button>
        </div>
      </div>
      <div class="hero-stats">
        <div><div class="hero-stat-value">${state.crops.length}</div><div class="hero-stat-label">Cây trồng có hồ sơ</div></div>
        <div><div class="hero-stat-value">${state.pests.length}</div><div class="hero-stat-label">Sâu bệnh có thể tra cứu</div></div>
        <div><div class="hero-stat-value">${state.lessons.length}</div><div class="hero-stat-label">Học liệu giảng dạy</div></div>
        <div><div class="hero-stat-value">4</div><div class="hero-stat-label">Vai trò trên một hệ thống</div></div>
      </div>
    </div>
    <div class="card hero-visual">
      <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&q=82&auto=format&fit=crop" alt="Cánh đồng lúa xanh minh họa nông nghiệp" />
      <div class="hero-visual-overlay">
        <div class="hero-visual-title">Từ lớp học đến ruộng đồng.</div>
        <div class="hero-visual-text">Theo dõi từng giai đoạn sinh trưởng, ghi nhận công việc hằng ngày và xử lý sâu bệnh dựa trên triệu chứng thực tế.</div>
      </div>
    </div>
  </section>

  <section class="grid-4">
    ${kpi('leaf','green','Cây trồng trong thư viện', state.crops.length, 'Hồ sơ kỹ thuật & quy trình chăm sóc', 'Sẵn sàng tra cứu')}
    ${kpi('calendar','gold','Lịch mùa vụ đang theo dõi', state.seasons.length, 'Cá nhân hóa theo vùng và cây trồng', 'Đang hoạt động')}
    ${kpi('bug','terra','Ca chẩn đoán sâu bệnh', state.pestReports.length, 'Khớp triệu chứng từ thư viện', 'Hỗ trợ nhanh')}
    ${kpi('check','blue','Bài tập tình huống', state.exercises.length, 'Có lời giải và phản hồi', 'Luyện tập')}
  </section>

  <section class="grid-2">
    <div class="card card-pad">
      <div class="card-header">
        <div><h2 class="card-title">Thư viện cây trồng.</h2><p class="card-sub">Rõ ràng, trực quan, đủ thông tin để bắt đầu một vụ mùa đúng cách.</p></div>
        <button class="btn btn-secondary btn-sm" onclick="setRoute('library')">Xem tất cả</button>
      </div>
      <div class="crop-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        ${crops.map(c=>cropCard(c)).join('')}
      </div>
    </div>
    <div class="card card-pad">
      <div class="card-header">
        <div><h2 class="card-title">Một quy trình. Bốn vai trò.</h2><p class="card-sub">Mọi hoạt động học và quản lý môn Nông nghiệp được kết nối liền mạch.</p></div>
      </div>
      <div class="journey">
        ${journeyStep(1,'Khám phá','Sinh viên và khách tra cứu cây trồng, vùng canh tác, quy trình và lịch mùa vụ mẫu.',true)}
        ${journeyStep(2,'Thực hành','Lập lịch vụ, ghi nhật ký hằng ngày, chẩn đoán sâu bệnh và làm bài tập tình huống.')}
        ${journeyStep(3,'Phản hồi','Giảng viên chấm bài, nhận xét và cập nhật học liệu theo nhu cầu lớp học.')}
        ${journeyStep(4,'Vận hành','Quản trị viên quản lý người dùng, thư viện sâu bệnh và cấu hình hệ thống.')}
      </div>
      <div class="note-box" style="margin-top:18px">
        <div class="note-box-title">Tính ứng dụng cao</div>
        <div class="note-box-text">Dùng được ngay cho lớp học Nông nghiệp: lịch vụ theo giai đoạn, nhật ký đồng ruộng, chẩn đoán triệu chứng, bài tập có lời giải — giảm giấy tờ, dễ theo dõi, dễ trình bày và có thể mở rộng cho HTX/nhà nông.</div>
      </div>
    </div>
  </section>

  <section class="grid-3">
    <div class="card card-pad info-card">
      <div class="info-card-icon green">${icon('calendar')}</div>
      <h3>Lịch mùa vụ trực quan</h3>
      <p>Biến kế hoạch canh tác thành lịch rõ ràng theo từng giai đoạn. Sinh viên biết hôm nay cần làm gì, vụ mùa đang ở đâu.</p>
    </div>
    <div class="card card-pad info-card">
      <div class="info-card-icon gold">${icon('bug')}</div>
      <h3>Chẩn đoán nhanh từ triệu chứng</h3>
      <p>Nhập dấu hiệu quan sát ngoài ruộng để nhận gợi ý sâu bệnh, mức hại và hướng xử lý an toàn, có cơ sở.</p>
    </div>
    <div class="card card-pad info-card">
      <div class="info-card-icon terra">${icon('check')}</div>
      <h3>Học đi đôi với thực hành</h3>
      <p>Bài tập tình huống có lời giải từng bước giúp sinh viên hiểu đúng nguyên nhân, ngưỡng xử lý và biện pháp IPM.</p>
    </div>
  </section>`;
}
function kpi(ic, color, label, value, meta, trend){
  return `<div class="card kpi">
    <div class="kpi-icon ${color}">${icon(ic)}</div>
    <div>
      <div class="kpi-label">${esc(label)}</div>
      <div class="kpi-value">${esc(value)}</div>
      <div class="kpi-meta"><span class="trend">${esc(trend)}</span><span>${esc(meta)}</span></div>
    </div>
  </div>`;
}
function cropCard(c){
  return `<div class="card crop-card" data-result data-search="${searchBlob([c.name,c.latin,c.region,c.season,c.note,...c.tags])}" data-region="${esc(c.region)}" data-season="${esc(c.season)}" onclick="openCrop('${c.id}')">
    <img class="crop-img" src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" />
    <div class="crop-body">
      <div class="crop-top">
        <div><h3 class="crop-name">${esc(c.name)}</h3><div class="crop-latin">${esc(c.latin)}</div></div>
        <span class="pill green">${esc(c.season)}</span>
      </div>
      <div class="crop-meta">
        <span>${iconMini('map')} ${esc(c.region)}</span>
        <span>${iconMini('clock')} ${esc(c.duration)}</span>
      </div>
      <div class="tag-row">${c.tags.map(t=>`<span class="pill gray">${esc(t)}</span>`).join('')}</div>
    </div>
  </div>`;
}
function iconMini(name){ return `<span class="mini-ic">${icon(name)}</span>`; }
function journeyStep(n,title,text,active){
  return `<div class="journey-step ${active?'active':''}">
    <div class="journey-num">${n}</div>
    <div><div class="journey-title">${esc(title)}</div><div class="journey-text">${esc(text)}</div></div>
  </div>`;
}
window.openCrop = function(id){
  const c = state.crops.find(x=>x.id===id); if(!c) return;
  openModal(`
    <div class="modal-head">
      <div><div class="modal-eyebrow">Hồ sơ cây trồng</div><h3 class="modal-title">${esc(c.name)}</h3><div class="modal-sub">${esc(c.latin)} · ${esc(c.region)}</div></div>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-split">
        <img class="modal-img" src="${esc(c.image)}" alt="${esc(c.name)}" />
        <div>
          <div class="tag-row" style="margin-top:0;margin-bottom:12px">${c.tags.map(t=>`<span class="pill green">${esc(t)}</span>`).join('')}<span class="pill gold">${esc(c.difficulty)}</span></div>
          <p style="margin:0 0 14px;color:#4e6154;line-height:1.75">${esc(c.note)}</p>
          <div class="info-grid">
            <div class="info-item"><div class="info-label">Vùng phù hợp</div><div class="info-value">${esc(c.region)}</div></div>
            <div class="info-item"><div class="info-label">Vụ/mùa</div><div class="info-value">${esc(c.season)}</div></div>
            <div class="info-item"><div class="info-label">Thời gian</div><div class="info-value">${esc(c.duration)}</div></div>
            <div class="info-item"><div class="info-label">Nhu cầu nước</div><div class="info-value">${esc(c.water)}</div></div>
          </div>
        </div>
      </div>
      <div style="margin-top:20px">
        <div class="section-label">Quy trình chăm sóc gợi ý</div>
        <div class="steps">
          ${c.careSteps.map((s,i)=>`<div class="step"><div class="step-n">${i+1}</div><div class="step-t">${esc(s)}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="closeModal()">Đóng</button>
      <button class="btn btn-primary" onclick="closeModal(); switchRole('student'); setRoute('s-calendar');">Lập lịch mùa vụ cho cây này</button>
    </div>
  `);
};
function pageLibrary(){
  const region = state.filterRegion || 'all';
  const season = state.filterSeason || 'all';
  const regions = ['all', ...new Set(state.crops.map(c=>c.region))];
  const seasons = ['all', ...new Set(state.crops.map(c=>c.season))];
  // Render every crop once; refreshResults() hides non-matching cards without
  // rebuilding images or replacing the focused search input.
  const list = state.crops;
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Thư viện cây trồng</h1>
        <p class="page-sub">Tra cứu hồ sơ cây trồng, vùng canh tác, mùa vụ và quy trình chăm sóc. Dữ liệu được hiển thị từ mock API (LocalStorage) để mô phỏng hệ thống thực.</p>
      </div>
      <div class="header-actions">
        <span class="pill green" id="library-count">${list.length} cây trồng</span>
      </div>
    </div>

    <div class="card card-pad">
      <div class="filters">
        <label class="field" style="flex:1;min-width:240px">
          <span>Tìm kiếm cây trồng</span>
          <input class="input" placeholder="Nhập tên cây, vùng, mùa vụ..." value="${esc(state.q||'')}" oninput="state.q=this.value; refreshResults()" />
        </label>
        <label class="field" style="min-width:220px">
          <span>Vùng trồng</span>
          <select class="input" onchange="state.filterRegion=this.value; refreshResults()">
            ${regions.map(r=>`<option value="${esc(r)}" ${region===r?'selected':''}>${r==='all'?'Tất cả vùng':esc(r)}</option>`).join('')}
          </select>
        </label>
        <label class="field" style="min-width:180px">
          <span>Mùa vụ</span>
          <select class="input" onchange="state.filterSeason=this.value; refreshResults()">
            ${seasons.map(s=>`<option value="${esc(s)}" ${season===s?'selected':''}>${s==='all'?'Tất cả mùa vụ':esc(s)}</option>`).join('')}
          </select>
        </label>
      </div>
    </div>

    <div id="library-results">
      <div class="crop-grid">${list.map(c=>cropCard(c)).join('')}</div>
      <div class="filter-empty" hidden>${emptyState('Không tìm thấy cây trồng phù hợp','Thử đổi từ khóa hoặc bộ lọc vùng/mùa vụ.')}</div>
    </div>
  `;
}

function pageGuide(){
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Hướng dẫn lịch mùa vụ</h1>
        <p class="page-sub">Hiểu cách lập kế hoạch mùa vụ theo vùng và loại cây trồng: từ chọn giống, gieo trồng, chăm sóc đến thu hoạch. Nội dung công khai cho khách tham quan.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" onclick="switchRole('student'); setRoute('s-calendar')">Mở lịch mùa vụ mẫu ${icon('arrow')}</button>
      </div>
    </div>

    <div class="hero" style="grid-template-columns:1fr 1fr;">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Quy trình lập lịch mùa vụ 5 bước</h2><p class="card-sub">Áp dụng cho sinh viên khi tạo lịch vụ cá nhân hóa.</p></div></div>
        <div class="journey">
          ${journeyStep(1,'Chọn cây trồng & vùng canh tác','Xác định cây phù hợp điều kiện đất, khí hậu, nguồn nước.',true)}
          ${journeyStep(2,'Xác định mốc thời gian','Chọn ngày bắt đầu vụ, dự kiến các giai đoạn chính.')}
          ${journeyStep(3,'Chia giai đoạn sinh trưởng','Gieo/ươm, chăm sóc, bón phân, phòng trừ, thu hoạch.')}
          ${journeyStep(4,'Theo dõi bằng nhật ký','Ghi nhận hoạt động hằng ngày, ảnh, sự cố sâu bệnh.')}
          ${journeyStep(5,'Đánh giá & rút kinh nghiệm','So sánh kế hoạch và thực tế để tối ưu vụ sau.')}
        </div>
      </div>
      <div class="card" style="overflow:hidden;min-height:360px;position:relative">
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400&q=80&auto=format&fit=crop" alt="Nông dân chăm sóc cây trồng" style="width:100%;height:100%;object-fit:cover;min-height:360px"/>
        <div class="hero-visual-overlay">
          <div class="hero-visual-title">Ví dụ: Lúa vụ Xuân (ĐBSH)</div>
          <div class="hero-visual-text">Gieo mạ cuối tháng 1 → Cấy tháng 2 → Đẻ nhánh tháng 3 → Làm đòng trỗ bông tháng 4 → Thu hoạch tháng 5.</div>
        </div>
      </div>
    </div>

    <div class="card card-pad">
      <div class="card-header"><div><h2 class="card-title">Mẫu giai đoạn mùa vụ (Lúa nước)</h2><p class="card-sub">Minh họa cách hệ thống tô màu giai đoạn theo thời gian.</p></div><span class="pill lime">Minh họa trực quan</span></div>
      <div class="timeline-demo">
        ${state.seasons[0].phases.map(p=>`
          <div class="timeline-row">
            <div class="timeline-label"><div class="timeline-name">${esc(p.name)}</div><div class="timeline-date">${fmtDate(p.from)} - ${fmtDate(p.to)}</div></div>
            <div class="timeline-bar-wrap"><div class="timeline-bar ${p.color}" style="width:${Math.max(10, (daysBetween(p.from,p.to)/120)*100)}%;margin-left:${(daysBetween('2026-01-15',p.from)/120)*100}%"><span>${p.progress}%</span></div></div>
          </div>`).join('')}
      </div>
    </div>

    <div class="grid-3">
      <div class="card card-pad info-card">
        <div class="info-card-icon green">${icon('calendar')}</div>
        <h3>Lịch vụ theo giai đoạn</h3>
        <p>Chia nhỏ mùa vụ thành các giai đoạn rõ ràng, có mốc thời gian bắt đầu/kết thúc để sinh viên dễ theo dõi.</p>
      </div>
      <div class="card card-pad info-card">
        <div class="info-card-icon gold">${icon('book')}</div>
        <h3>Nhật ký canh tác</h3>
        <p>Ghi lại việc đã làm mỗi ngày (bón phân, tưới, phun thuốc, thăm đồng) kèm ghi chú và hình ảnh.</p>
      </div>
      <div class="card card-pad info-card">
        <div class="info-card-icon terra">${icon('bug')}</div>
        <h3>Liên kết chẩn đoán sâu bệnh</h3>
        <p>Khi phát hiện dấu hiệu bất thường, sinh viên có thể tra cứu và chẩn đoán nhanh ngay trong hệ thống.</p>
      </div>
    </div>
  `;
}
/* ---------- STUDENT PAGES ---------- */
function pageStudentDashboard(){
  const u = currentUser();
  const mySeason = state.seasons[0];
  const upcoming = mySeason.phases.find(p=>p.progress < 100) || mySeason.phases[mySeason.phases.length-1];
  const done = mySeason.phases.filter(p=>p.progress===100).length;
  const pct = Math.round(mySeason.phases.reduce((a,p)=>a+p.progress,0)/mySeason.phases.length);
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Chào ${esc(u.name.split(' ').slice(-1)[0])}, hôm nay chăm ruộng thế nào? 🌱</h1>
        <p class="page-sub">Theo dõi tiến độ mùa vụ, bài tập cần làm và cảnh báo sâu bệnh trong khu vực của bạn.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" onclick="setRoute('s-journal')">${icon('book')} Ghi nhật ký</button>
        <button class="btn btn-primary" onclick="setRoute('s-diagnose')">${icon('bug')} Chẩn đoán sâu bệnh</button>
      </div>
    </div>

    <section class="grid-4">
      ${kpi('calendar','green','Tiến độ mùa vụ', pct+'%', mySeason.crop+' · '+mySeason.region, done+'/'+mySeason.phases.length+' giai đoạn')}
      ${kpi('book','gold','Nhật ký đã ghi', state.cropJournals.length, 'Bản ghi canh tác theo ngày', 'Tuần này +2')}
      ${kpi('bug','terra','Cảnh báo sâu bệnh', 1, 'Sâu cuốn lá nghi ngờ (lúa)', 'Cần theo dõi')}
      ${kpi('check','blue','Bài tập cần làm', state.exercises.filter(e=>e.status==='Đang mở').length, 'Có bài chờ nộp/đang mở', 'Đúng hạn')}
    </section>

    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header">
          <div><h2 class="card-title">Lịch mùa vụ hiện tại: ${esc(mySeason.crop)}</h2><p class="card-sub">${esc(mySeason.region)} · Bắt đầu ${fmtDate(mySeason.start)}</p></div>
          <button class="btn btn-secondary btn-sm" onclick="setRoute('s-calendar')">Mở lịch vụ</button>
        </div>
        <div class="phase-list">
          ${mySeason.phases.map(p=>`
            <div class="phase-item">
              <div class="phase-dot ${p.color}"></div>
              <div class="phase-main">
                <div class="phase-top"><span class="phase-name">${esc(p.name)}</span><span class="phase-pct">${p.progress}%</span></div>
                <div class="phase-date">${fmtDate(p.from)} – ${fmtDate(p.to)}</div>
                <div class="progress ${p.progress===0?'':p.progress<50?'warn':''}" style="margin-top:8px"><span style="width:${p.progress}%"></span></div>
              </div>
              <span class="pill ${p.progress===100?'green':p.progress>0?'gold':'gray'}">${p.progress===100?'Hoàn thành':p.progress>0?'Đang làm':'Chưa tới'}</span>
            </div>`).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px">
        <div class="card card-pad">
          <div class="card-header"><div><h2 class="card-title">Việc cần làm</h2><p class="card-sub">Ưu tiên theo mùa vụ và hạn bài tập.</p></div></div>
          <div class="list">
            <div class="list-item">
              <div class="list-icon red">🐛</div>
              <div><div class="list-title">Theo dõi sâu cuốn lá trên lúa</div><div class="list-text">Nhật ký 18/03 ghi nhận vết cuốn lá tỷ lệ < 5%. Cần thăm đồng lại sau 2-3 ngày.</div></div>
              <div class="list-meta">Hôm nay</div>
            </div>
            <div class="list-item">
              <div class="list-icon gold">📝</div>
              <div><div class="list-title">Nộp bài: Chẩn đoán sâu hại lúa vụ Xuân</div><div class="list-text">Bài tập tình huống 5 câu, có lời giải từng bước.</div></div>
              <div class="list-meta">Hạn 28/03</div>
            </div>
            <div class="list-item">
              <div class="list-icon green">🌿</div>
              <div><div class="list-title">Giai đoạn sắp tới: Làm đòng - trỗ bông</div><div class="list-text">Chuẩn bị kế hoạch bón phân đợt làm đòng cho lúa.</div></div>
              <div class="list-meta">26/03</div>
            </div>
          </div>
        </div>

        <div class="card card-pad" style="background:linear-gradient(135deg,#f6fbf3,#edf7ea)">
          <div class="card-header" style="margin-bottom:10px"><div><h2 class="card-title">Gợi ý học nhanh</h2><p class="card-sub">Dựa trên mùa vụ bạn đang theo dõi.</p></div><span class="pill lime">Nông nghiệp</span></div>
          <div class="recommend">
            <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=600&q=80&auto=format&fit=crop" alt="Ruộng lúa"/>
            <div>
              <div class="recommend-title">Nhận biết rầy nâu và cháy rầy</div>
              <div class="recommend-text">Bài học liên quan trực tiếp đến giai đoạn đẻ nhánh của lúa. Có hình ảnh triệu chứng và biện pháp IPM.</div>
              <button class="mini-btn" onclick="setRoute('s-exercises')" style="margin-top:8px">Xem bài tập liên quan →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
function pageStudentCalendar(){
  const season = state.seasons[state.activeSeasonIndex || 0] || state.seasons[0];
  const month = state.calMonth || 2; // March (0-based)
  const year = state.calYear || 2026;
  const monthDate = new Date(year, month, 1);
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const startDay = (monthDate.getDay()+6)%7; // Monday start
  const cells = [];
  for(let i=0;i<startDay;i++) cells.push(null);
  for(let d=1; d<=daysInMonth; d++) cells.push(d);

  function phasesForDay(day){
    const iso = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    return season.phases.filter(p=> iso >= p.from && iso <= p.to);
  }

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Lịch mùa vụ</h1>
        <p class="page-sub">Lập và theo dõi lịch mùa vụ theo giai đoạn. Nhấn vào một giai đoạn để xem chi tiết và cập nhật tiến độ (mô phỏng kéo/điều chỉnh bằng form).</p>
      </div>
      <div class="header-actions">
        <select class="input" style="width:auto" onchange="state.activeSeasonIndex=this.selectedIndex; render()">
          ${state.seasons.map((s,i)=>`<option ${ (state.activeSeasonIndex||0)===i?'selected':''}>${esc(s.crop)} — ${esc(s.region)}</option>`).join('')}
        </select>
        <button class="btn btn-primary" onclick="openAddPhaseModal()">${icon('plus')} Thêm giai đoạn</button>
      </div>
    </div>

    <div class="grid-4">
      ${kpi('map','green','Cây trồng', season.crop, season.region, 'Đang theo dõi')}
      ${kpi('calendar','gold','Ngày bắt đầu vụ', fmtDate(season.start), 'Kế hoạch cá nhân hóa', 'Vụ hiện tại')}
      ${kpi('clock','blue','Số giai đoạn', season.phases.length, 'Từ gieo đến thu hoạch', 'Đủ chu kỳ')}
      ${kpi('check','terra','Hoàn thành', Math.round(season.phases.reduce((a,p)=>a+p.progress,0)/season.phases.length)+'%', 'Tiến độ trung bình', 'Cập nhật')}
    </div>

    <div class="calendar-layout">
      <div class="card card-pad">
        <div class="card-header">
          <div><h2 class="card-title">${monthName(monthDate)}</h2><p class="card-sub">Lưới tháng hiển thị giai đoạn mùa vụ được tô màu theo thời gian.</p></div>
          <div class="header-actions">
            <button class="btn btn-secondary btn-sm" onclick="changeMonth(-1)">← Tháng trước</button>
            <button class="btn btn-secondary btn-sm" onclick="changeMonth(1)">Tháng sau →</button>
          </div>
        </div>
        <div class="cal-weekdays">${['T2','T3','T4','T5','T6','T7','CN'].map(d=>`<div class="cal-wd">${d}</div>`).join('')}</div>
        <div class="cal-grid">
          ${cells.map((d,idx)=>{
            if(!d) return `<div class="cal-cell empty"></div>`;
            const ps = phasesForDay(d);
            const iso = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
            const isToday = iso === todayISO();
            return `<div class="cal-cell ${isToday?'today':''}" onclick="openDayModal('${iso}')">
              <div class="cal-day">${d}</div>
              <div class="cal-events">
                ${ps.slice(0,2).map(p=>`<div class="cal-event ${p.color}" title="${esc(p.name)}">${esc(p.name)}</div>`).join('')}
                ${ps.length>2?`<div class="cal-more">+${ps.length-2} giai đoạn</div>`:''}
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Giai đoạn mùa vụ</h2><p class="card-sub">Chỉnh sửa tiến độ hoặc kéo mốc thời gian bằng cách cập nhật.</p></div></div>
        <div class="phase-list">
          ${season.phases.map(p=>`
            <div class="phase-item clickable" onclick="openEditPhaseModal('${p.id}')">
              <div class="phase-dot ${p.color}"></div>
              <div class="phase-main">
                <div class="phase-top"><span class="phase-name">${esc(p.name)}</span><span class="phase-pct">${p.progress}%</span></div>
                <div class="phase-date">${fmtDate(p.from)} – ${fmtDate(p.to)}</div>
                <div class="progress ${p.progress===0?'':p.progress<50?'warn':''}" style="margin-top:8px"><span style="width:${p.progress}%"></span></div>
              </div>
              <button class="icon-btn" style="width:36px;height:36px" onclick="event.stopPropagation(); openEditPhaseModal('${p.id}')" title="Sửa">${icon('edit')}</button>
            </div>`).join('')}
        </div>
        <div class="note-box" style="margin-top:16px">
          <div class="note-box-title">Mẹo canh tác</div>
          <div class="note-box-text">Với lúa, theo dõi sát giai đoạn đẻ nhánh (bón thúc đợt 1, giữ nước 3-5cm) và làm đòng (bón đợt 2 trước trỗ 10-15 ngày).</div>
        </div>
      </div>
    </div>
  `;
}

window.changeMonth = function(delta){
  let m = (state.calMonth ?? 2) + delta;
  let y = state.calYear ?? 2026;
  if(m<0){m=11;y--;} if(m>11){m=0;y++;}
  state.calMonth=m; state.calYear=y; render();
}
window.openDayModal = function(iso){
  const season = state.seasons[state.activeSeasonIndex||0];
  const ps = season.phases.filter(p=> iso>=p.from && iso<=p.to);
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Ngày trong mùa vụ</div><h3 class="modal-title">${fmtDate(iso)}</h3><div class="modal-sub">${esc(season.crop)} · ${esc(season.region)}</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      ${ps.length ? `<div class="list">${ps.map(p=>`<div class="list-item"><div class="phase-dot ${p.color}" style="margin-top:6px"></div><div><div class="list-title">${esc(p.name)}</div><div class="list-text">${fmtDate(p.from)} – ${fmtDate(p.to)} · Tiến độ ${p.progress}%</div></div></div>`).join('')}</div>` : emptyState('Chưa có giai đoạn trong ngày này','Bạn có thể thêm giai đoạn mùa vụ hoặc chọn ngày khác.')}
    </div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Đóng</button><button class="btn btn-primary" onclick="closeModal(); openAddPhaseModal('${iso}')">Thêm giai đoạn</button></div>
  `);
}
window.openAddPhaseModal = function(date){
  const season = state.seasons[state.activeSeasonIndex||0];
  const d = date || todayISO();
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Lịch mùa vụ</div><h3 class="modal-title">Thêm giai đoạn</h3><div class="modal-sub">${esc(season.crop)} · ${esc(season.region)}</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <label class="field full"><span>Tên giai đoạn *</span><input class="input" id="phName" placeholder="VD: Bón phân đợt 1" /></label>
        <label class="field"><span>Từ ngày *</span><input class="input" id="phFrom" type="date" value="${d}"/></label>
        <label class="field"><span>Đến ngày *</span><input class="input" id="phTo" type="date" value="${d}"/></label>
        <label class="field"><span>Màu giai đoạn</span><select class="input" id="phColor"><option value="green">Xanh lá</option><option value="lime">Xanh nõn</option><option value="gold">Vàng</option><option value="teal">Xanh ngọc</option><option value="soil">Nâu đất</option><option value="orange">Cam</option></select></label>
        <label class="field"><span>Tiến độ (%)</span><input class="input" id="phProg" type="number" min="0" max="100" value="0"/></label>
      </div>
      <div id="phErr" class="form-error" style="display:none"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="savePhase()">Lưu giai đoạn</button></div>
  `);
}
window.savePhase = function(editId){
  const season = state.seasons[state.activeSeasonIndex||0];
  const name = document.getElementById('phName').value.trim();
  const from = document.getElementById('phFrom').value;
  const to = document.getElementById('phTo').value;
  const color = document.getElementById('phColor').value;
  const progress = clamp(parseInt(document.getElementById('phProg').value||'0',10),0,100);
  const err = document.getElementById('phErr');
  if(!name || !from || !to){ err.style.display='block'; err.textContent='Vui lòng nhập tên giai đoạn và thời gian bắt đầu/kết thúc.'; return; }
  if(to < from){ err.style.display='block'; err.textContent='Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.'; return; }
  if(editId){
    const p = season.phases.find(x=>x.id===editId); Object.assign(p,{name,from,to,color,progress});
    toast('Đã cập nhật giai đoạn.');
  } else {
    season.phases.push({id:uid('p'),name,from,to,color,progress});
    toast('Đã thêm giai đoạn mùa vụ.');
  }
  saveState(); closeModal(); render();
}
window.openEditPhaseModal = function(id){
  const season = state.seasons[state.activeSeasonIndex||0];
  const p = season.phases.find(x=>x.id===id); if(!p) return;
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Cập nhật giai đoạn</div><h3 class="modal-title">${esc(p.name)}</h3><div class="modal-sub">${esc(season.crop)}</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <label class="field full"><span>Tên giai đoạn *</span><input class="input" id="phName" value="${esc(p.name)}" /></label>
        <label class="field"><span>Từ ngày *</span><input class="input" id="phFrom" type="date" value="${p.from}"/></label>
        <label class="field"><span>Đến ngày *</span><input class="input" id="phTo" type="date" value="${p.to}"/></label>
        <label class="field"><span>Màu giai đoạn</span><select class="input" id="phColor">${['green','lime','gold','teal','soil','orange'].map(c=>`<option value="${c}" ${p.color===c?'selected':''}>${c}</option>`).join('')}</select></label>
        <label class="field"><span>Tiến độ (%)</span><input class="input" id="phProg" type="number" min="0" max="100" value="${p.progress}"/></label>
      </div>
      <div id="phErr" class="form-error" style="display:none"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-danger" onclick="deletePhase('${p.id}')">Xóa</button><div style="flex:1"></div><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="savePhase('${p.id}')">Lưu thay đổi</button></div>
  `);
}
window.deletePhase = function(id){
  const season = state.seasons[state.activeSeasonIndex||0];
  season.phases = season.phases.filter(p=>p.id!==id);
  saveState(); closeModal(); render(); toast('Đã xóa giai đoạn.');
}
function pageStudentJournal(){
  const season = state.filterJournalSeason || 'all';
  // All journal cards are created once; filters toggle visibility only.
  const list = state.cropJournals;
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Nhật ký canh tác</h1>
        <p class="page-sub">Ghi lại hoạt động hằng ngày theo từng vụ mùa: công việc, ghi chú, vấn đề phát sinh và hình ảnh minh họa. Hỗ trợ CRUD (thêm/xem/sửa/xóa).</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" onclick="exportJournalsCSV()">${icon('arrow')} Xuất CSV</button>
        <button class="btn btn-primary" onclick="openJournalModal()">${icon('plus')} Thêm nhật ký</button>
      </div>
    </div>
    <div class="grid-4">
      ${kpi('book','green','Tổng bản ghi', state.cropJournals.length, 'Nhật ký theo ngày', 'Đã lưu')}
      ${kpi('leaf','gold','Vụ đang theo dõi', state.seasons.length, 'Lúa nước, Cà chua', 'Hoạt động')}
      ${kpi('bug','terra','Ghi nhận vấn đề', state.cropJournals.filter(j=>j.issue && j.issue!=='Không').length, 'Có dấu hiệu sâu bệnh/cỏ dại', 'Cần xem')}
      ${kpi('clock','blue','Cập nhật gần nhất', fmtDate(state.cropJournals[state.cropJournals.length-1]?.date), 'Bản ghi mới nhất', 'Liên tục')}
    </div>
    <div class="card card-pad">
      <div class="filters">
        <label class="field" style="flex:1;min-width:240px"><span>Tìm nhật ký</span><input class="input" placeholder="Tìm theo cây, công việc, vấn đề..." value="${esc(state.q||'')}" oninput="state.q=this.value; refreshResults()" /></label>
        <label class="field" style="min-width:220px"><span>Lọc theo mùa vụ</span>
          <select class="input" onchange="state.filterJournalSeason=this.value; refreshResults()">
            <option value="all">Tất cả mùa vụ</option>
            ${state.seasons.map(s=>`<option value="${s.id}" ${(state.filterJournalSeason||'all')===s.id?'selected':''}>${esc(s.crop)} (${esc(s.region)})</option>`).join('')}
          </select>
        </label>
      </div>
    </div>
    <div class="journal-grid" id="journal-results">
      ${list.slice().reverse().map(j=>journalCardHTML(j)).join('')}
      <div class="filter-empty" hidden>${emptyState('Chưa có nhật ký nào','Bấm "Thêm nhật ký" để ghi nhận hoạt động canh tác đầu tiên.')}</div>
    </div>
  `;
}
window.openJournalModal = function(id){
  const j = state.cropJournals.find(x=>x.id===id);
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Nhật ký canh tác</div><h3 class="modal-title">${j?'Cập nhật nhật ký':'Thêm nhật ký mới'}</h3><div class="modal-sub">Ghi nhận hoạt động theo ngày để theo dõi tiến trình mùa vụ.</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="form-grid">
        <label class="field"><span>Mùa vụ / cây trồng *</span>
          <select class="input" id="jSeason">${state.seasons.map(s=>`<option value="${s.id}" ${(j?j.seasonId:s.id)===s.id?'selected':''}>${esc(s.crop)} — ${esc(s.region)}</option>`).join('')}</select>
        </label>
        <label class="field"><span>Ngày *</span><input class="input" id="jDate" type="date" value="${j?j.date:todayISO()}" /></label>
        <label class="field"><span>Giai đoạn *</span><input class="input" id="jStage" placeholder="VD: Đẻ nhánh" value="${esc(j?.stage||'')}" /></label>
        <label class="field"><span>Vấn đề phát sinh</span><input class="input" id="jIssue" placeholder="Không / Cỏ dại / Sâu bệnh..." value="${esc(j?.issue||'Không')}" /></label>
        <label class="field full"><span>Công việc đã làm *</span><input class="input" id="jAction" placeholder="VD: Bón thúc đợt 1..." value="${esc(j?.action||'')}" /></label>
        <label class="field full"><span>Ghi chú</span><textarea class="input" id="jNote" rows="3" placeholder="Mô tả chi tiết tình trạng ruộng/cây...">${esc(j?.note||'')}</textarea></label>
        <label class="field full"><span>URL hình ảnh (tùy chọn)</span><input class="input" id="jPhoto" placeholder="https://..." value="${esc(j?.photo||'')}" /></label>
      </div>
      <div id="jErr" class="form-error" style="display:none"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="saveJournal('${j?.id||''}')">Lưu nhật ký</button></div>
  `);
}
window.saveJournal = function(id){
  const seasonId = document.getElementById('jSeason').value;
  const season = state.seasons.find(s=>s.id===seasonId);
  const date = document.getElementById('jDate').value;
  const stage = document.getElementById('jStage').value.trim();
  const issue = document.getElementById('jIssue').value.trim() || 'Không';
  const action = document.getElementById('jAction').value.trim();
  const note = document.getElementById('jNote').value.trim();
  const photo = document.getElementById('jPhoto').value.trim();
  const err = document.getElementById('jErr');
  if(!date || !stage || !action){ err.style.display='block'; err.textContent='Vui lòng nhập ngày, giai đoạn và công việc đã làm.'; return; }
  if(id){
    const j = state.cropJournals.find(x=>x.id===id);
    Object.assign(j,{seasonId,crop:season?.crop||j.crop,date,stage,issue,action,note,photo});
    toast('Đã cập nhật nhật ký.');
  } else {
    state.cropJournals.push({id:uid('j'),seasonId,crop:season?.crop||'',date,stage,issue,action,note,photo,author:currentUser().name});
    toast('Đã thêm nhật ký canh tác.');
  }
  saveState(); closeModal(); render();
}
window.deleteJournal = function(id){
  if(!confirm('Xóa bản ghi nhật ký này?')) return;
  state.cropJournals = state.cropJournals.filter(j=>j.id!==id);
  saveState(); render(); toast('Đã xóa nhật ký.');
}
function pageStudentDiagnose(){
  const crops = state.crops.filter(c=>(c.status||'approved')==='approved');
  const symptomsInput = state.diagSymptoms || '';
  const selectedCrop = state.diagCropSel || '';
  const results = diagnosePests(selectedCrop, symptomsInput);
  // Library items are rendered once; the search/crop filters hide them in place.
  const filteredPests = state.pests;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Chẩn đoán sâu bệnh</h1>
        <p class="page-sub">Chọn cây trồng và mô tả triệu chứng (lá vàng, đốm lá, đục thân...). Hệ thống khớp với thư viện sâu bệnh để đưa ra kết luận sơ bộ và biện pháp phòng trị.</p>
      </div>
      <div class="header-actions"><span class="pill red">${state.pests.length} hồ sơ sâu bệnh</span></div>
    </div>

    <div class="diagnose-layout">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Mô tả triệu chứng</h2><p class="card-sub">Nhập thông tin để hệ thống gợi ý sâu bệnh có khả năng.</p></div><span class="pill lime">Rule-based AI mô phỏng</span></div>
        <div class="form-grid">
          <label class="field full"><span>Cây trồng đang gặp vấn đề</span>
            <select class="input" id="diagCropSel">
              <option value="">-- Chọn cây trồng --</option>
              ${crops.map(c=>`<option value="${c.id}" ${selectedCrop===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
            </select>
          </label>
          <label class="field full"><span>Triệu chứng quan sát được *</span>
            <textarea class="input" id="diagSymptoms" rows="4" placeholder="VD: lá quăn dọc gân, có sâu non trong lá, lá bị khô mép...">${esc(symptomsInput)}</textarea>
          </label>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="runDiagnose()">${icon('bug')} Chẩn đoán</button>
          <button class="btn btn-secondary" onclick="clearDiagnose()">Xóa</button>
        </div>
        <div class="hint-box">
          <div class="hint-title">Gợi ý triệu chứng nhanh</div>
          <div class="tag-row">
            ${['lá vàng úa','lá quăn dọc gân','đốm nâu trên lá','héo cả cây nhanh','đục nón lá','cháy rầy từng đám'].map(s=>`<button class="pill gray clickable-pill" onclick="appendSymptom('${esc(s)}')">${esc(s)}</button>`).join('')}
          </div>
        </div>

        <div style="margin-top:22px">
          <div class="section-label">Kết quả chẩn đoán sơ bộ</div>
          ${symptomsInput.trim() ? (
            results.length ? `<div class="result-list">${results.map((r,idx)=>`
              <div class="result-item ${idx===0?'top':''}">
                <div class="result-rank">${idx===0?'Khớp cao':r.score+' điểm'}</div>
                <div class="result-main">
                  <div class="result-name">${esc(r.pest.name)} <span class="pill ${r.pest.harmLevel==='Rất cao'?'red':r.pest.harmLevel==='Cao'?'gold':'gray'}">Mức hại: ${esc(r.pest.harmLevel)}</span></div>
                  <div class="result-crop">Cây: ${esc(r.pest.crop)} · Khớp: ${r.matched.join(', ')}</div>
                  <div class="result-text"><strong>Dấu hiệu:</strong> ${esc(r.pest.signs)}</div>
                  <div class="result-text"><strong>Biện pháp:</strong> ${esc(r.pest.remedy)}</div>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="saveDiagnosisReport('${r.pest.id}')">Lưu báo cáo</button>
              </div>`).join('')}</div>
              <div class="note-box" style="margin-top:14px"><div class="note-box-title">Lưu ý an toàn</div><div class="note-box-text">Kết quả chỉ là gợi ý sơ bộ dựa trên khớp triệu chứng. Cần quan sát thực địa, tham khảo giảng viên/ cán bộ BVTV trước khi dùng thuốc.</div></div>`
            : `<div class="empty-inline"><strong>Chưa đủ dữ liệu khớp.</strong> Hãy mô tả cụ thể hơn (màu lá, vị trí hại, có sâu/nhựa không...) hoặc chọn đúng cây trồng.</div>`
          ) : `<div class="empty-inline">Nhập triệu chứng và bấm <strong>Chẩn đoán</strong> để xem gợi ý.</div>`}
        </div>
      </div>

      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Thư viện sâu bệnh</h2><p class="card-sub">Tra cứu nhanh hồ sơ sâu bệnh theo cây trồng.</p></div></div>
        <div class="filters" style="margin-bottom:14px">
          <label class="field" style="flex:1"><span>Tìm kiếm</span><input class="input" placeholder="Tên sâu bệnh, triệu chứng..." value="${esc(state.q||'')}" oninput="state.q=this.value; refreshResults()" /></label>
          <label class="field" style="min-width:170px"><span>Cây trồng</span>
            <select class="input" onchange="state.diagCrop=this.value; refreshResults()">
              <option value="all">Tất cả</option>
              ${crops.map(c=>`<option value="${c.id}" ${(state.diagCrop||'all')===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="pest-list" id="pest-library-results">
          ${filteredPests.map(p=>pestListItemHTML(p)).join('')}
          <div class="filter-empty" hidden>${emptyState('Không tìm thấy hồ sơ sâu bệnh','Thử đổi từ khóa hoặc chọn lại cây trồng.')}</div>
        </div>
      </div>
    </div>
  `;
}

function diagnosePests(cropId, text){
  const q = (text||'').toLowerCase().trim();
  if(!q) return [];
  const words = q.split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean);
  const tokens = q.split(/\s+/).filter(Boolean);
  const pool = state.pests.filter(p => !cropId || p.cropId===cropId);
  const scored = pool.map(p=>{
    let score = 0; const matched = [];
    p.symptoms.forEach(sym=>{
      const s = sym.toLowerCase();
      if(q.includes(s) || words.some(w=>s.includes(w) || w.includes(s))) { score += 3; matched.push(sym); }
      else { const hit = s.split(/\s+/).filter(t=>t.length>2 && tokens.includes(t)); if(hit.length>=2){ score += 1; matched.push(sym); } }
    });
    if(q.includes(p.name.toLowerCase())) score += 2;
    return {pest:p, score, matched:[...new Set(matched)]};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
  return scored.slice(0,3);
}
window.runDiagnose = function(){
  state.diagCropSel = document.getElementById('diagCropSel').value;
  state.diagSymptoms = document.getElementById('diagSymptoms').value;
  saveState(); render();
  setTimeout(()=>{
    const el = document.querySelector('.result-list, .empty-inline');
    if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
  }, 100);
}
window.clearDiagnose = function(){ state.diagSymptoms=''; state.diagCropSel=''; render(); }
window.appendSymptom = function(s){
  const t = document.getElementById('diagSymptoms');
  if(!t) return;
  const v = t.value.trim();
  t.value = v ? (v + (v.endsWith(',')?' ':', ') + s) : s;
}
window.saveDiagnosisReport = function(pestId){
  const pest = state.pests.find(p=>p.id===pestId); if(!pest) return;
  const sym = (document.getElementById('diagSymptoms')?.value || state.diagSymptoms || '').trim();
  state.pestReports.unshift({id:uid('pr'), reporter:currentUser().name, crop:pest.crop, symptom:sym || pest.symptoms[0], status:'Chờ duyệt', created:todayISO(), result:pest.name});
  saveState(); render(); toast('Đã lưu báo cáo chẩn đoán (chờ giảng viên/quản trị xem).');
}
window.openPest = function(id){
  const p = state.pests.find(x=>x.id===id); if(!p) return;
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Hồ sơ sâu bệnh</div><h3 class="modal-title">${esc(p.name)}</h3><div class="modal-sub">${esc(p.crop)} · Mức hại: ${esc(p.harmLevel)}</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="modal-split">
        <img class="modal-img" src="${esc(p.image)}" alt="${esc(p.name)}" />
        <div>
          <div class="section-label">Triệu chứng nhận biết</div>
          <div class="tag-row" style="margin-bottom:14px">${p.symptoms.map(s=>`<span class="pill red">${esc(s)}</span>`).join('')}</div>
          <div class="info-block"><div class="info-label">Dấu hiệu trên đồng ruộng</div><div class="info-value" style="font-weight:500;line-height:1.7">${esc(p.signs)}</div></div>
          <div class="info-block"><div class="info-label">Biện pháp xử lý</div><div class="info-value" style="font-weight:500;line-height:1.7">${esc(p.remedy)}</div></div>
          <div class="info-block"><div class="info-label">Phòng ngừa</div><div class="info-value" style="font-weight:500;line-height:1.7">${esc(p.prevention)}</div></div>
        </div>
      </div>
    </div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Đóng</button></div>
  `);
}
function pageStudentExercises(){
  const ex = state.exercises;
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Bài tập & luyện tập</h1>
        <p class="page-sub">Làm bài tập tình huống nông nghiệp, chẩn đoán sâu bệnh và nhận phản hồi từ giảng viên. Có lời giải từng bước để củng cố kiến thức.</p>
      </div>
    </div>
    <div class="grid-4">
      ${kpi('check','green','Bài đang mở', ex.filter(e=>e.status==='Đang mở').length, 'Có thể làm ngay', 'Cần hoàn thành')}
      ${kpi('book','gold','Tổng bài tập', ex.length, 'Tình huống & chẩn đoán', 'Theo học phần')}
      ${kpi('chart','blue','Bài đã nộp', state.submissions.filter(s=>s.userId===currentUser().id).length, 'Lịch sử bài làm', 'Của bạn')}
      ${kpi('clock','terra','Chờ chấm', state.submissions.filter(s=>s.userId===currentUser().id && s.status==='Chờ chấm').length, 'Đang chờ giảng viên', 'Theo dõi')}
    </div>
    <div class="card card-pad">
      <div class="card-header"><div><h2 class="card-title">Danh sách bài tập</h2><p class="card-sub">Chọn bài để làm. Bài chẩn đoán có lời giải sau khi nộp.</p></div></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Bài tập</th><th>Cây trồng</th><th>Loại</th><th>Số câu</th><th>Hạn nộp</th><th>Đã nộp</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          ${ex.map(e=>`<tr>
            <td><div class="table-title">${esc(e.title)}</div><div class="table-sub">Môn Nông nghiệp</div></td>
            <td>${esc(e.crop)}</td>
            <td><span class="pill gray">${esc(e.type)}</span></td>
            <td>${e.questions}</td>
            <td>${fmtDate(e.due)}</td>
            <td>${e.submissions}</td>
            <td><span class="pill ${e.status==='Đang mở'?'green':e.status==='Sắp mở'?'gold':'gray'}">${esc(e.status)}</span></td>
            <td>${e.status==='Đang mở'?`<button class="btn btn-primary btn-sm" onclick="openExercise('${e.id}')">Làm bài</button>`:`<button class="btn btn-secondary btn-sm" disabled>Chưa mở</button>`}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    </div>

    <div class="card card-pad">
      <div class="card-header"><div><h2 class="card-title">Bài nộp của tôi</h2><p class="card-sub">Theo dõi điểm và phản hồi từ giảng viên.</p></div></div>
      ${renderMySubmissions()}
    </div>
  `;
}
function renderMySubmissions(){
  const mine = state.submissions.filter(s=>s.userId===currentUser().id);
  if(!mine.length) return emptyState('Bạn chưa nộp bài nào','Hãy chọn một bài tập đang mở để bắt đầu.');
  return `<div class="table-wrap"><table>
    <thead><tr><th>Bài tập</th><th>Ngày nộp</th><th>Trạng thái</th><th>Điểm</th><th>Phản hồi</th></tr></thead>
    <tbody>${mine.map(s=>`<tr>
      <td class="table-title">${esc(s.exercise)}</td><td>${fmtDate(s.submittedAt)}</td>
      <td><span class="pill ${s.status==='Đã chấm'?'green':'gold'}">${esc(s.status)}</span></td>
      <td><strong>${s.score ?? '—'}</strong></td>
      <td style="max-width:320px;color:#5e6f63">${esc(s.feedback||'Chờ giảng viên phản hồi')}</td>
    </tr>`).join('')}</tbody></table></div>`;
}

window.openExercise = function(exId){
  const ex = state.exercises.find(x=>x.id===exId);
  const qs = state.exerciseQuestions.filter(q=>q.ex===exId);
  if(!ex) return;
  state._answers = {};
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Bài tập tình huống</div><h3 class="modal-title">${esc(ex.title)}</h3><div class="modal-sub">${esc(ex.crop)} · ${qs.length} câu · Có lời giải từng bước</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body" id="exerciseBody">
      ${qs.map((q,i)=>`
        <div class="question" id="q-${q.id}">
          <div class="q-head"><span class="q-num">Câu ${i+1}</span><span class="pill gray">Chẩn đoán</span></div>
          <div class="q-situation"><strong>Tình huống:</strong> ${esc(q.situation)}</div>
          <div class="q-text">${esc(q.question)}</div>
          <div class="q-options">
            ${q.options.map((opt,oi)=>`<label class="q-option"><input type="radio" name="q_${q.id}" value="${oi}" onchange="state._answers['${q.id}']=${oi}"><span class="q-option-mark"></span><span>${esc(opt)}</span></label>`).join('')}
          </div>
          <div class="q-explain" id="exp-${q.id}" style="display:none"></div>
        </div>`).join('')}
      <div id="exResult" style="display:none;margin-top:8px"></div>
    </div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Đóng</button><button class="btn btn-primary" id="submitExBtn" onclick="submitExercise('${exId}')">Nộp bài & xem lời giải</button></div>
  `, 'modal-wide');
}
window.submitExercise = function(exId){
  const qs = state.exerciseQuestions.filter(q=>q.ex===exId);
  const answers = state._answers || {};
  let correct = 0;
  qs.forEach(q=>{
    const chosen = answers[q.id];
    const exp = document.getElementById('exp-'+q.id);
    const box = document.getElementById('q-'+q.id);
    const ok = Number(chosen) === q.answer;
    if(ok) correct++;
    if(exp){
      exp.style.display='block';
      exp.className = 'q-explain ' + (ok?'ok':'bad');
      exp.innerHTML = `<strong>${ok?'Đúng.':'Chưa đúng.'}</strong> ${esc(q.explain)} ${chosen===undefined?'<br/><em>Bạn chưa chọn đáp án.</em>':''}`;
    }
    if(box) box.classList.add(ok?'is-correct':'is-wrong');
  });
  const score = Math.round((correct/qs.length)*100)/10;
  const res = document.getElementById('exResult');
  res.style.display='block';
  res.innerHTML = `<div class="score-box"><div class="score-num">${score}</div><div><div class="score-title">Kết quả: ${correct}/${qs.length} câu đúng</div><div class="score-sub">Bạn đã xem lời giải từng bước. Hãy ôn lại các câu sai để nắm chắc cách chẩn đoán.</div></div></div>`;
  // save submission
  const ex = state.exercises.find(x=>x.id===exId);
  const existing = state.submissions.find(s=>s.userId===currentUser().id && s.exerciseId===exId);
  const payload = {id: existing?.id || uid('sub'), userId:currentUser().id, userName:currentUser().name, exerciseId:exId, exercise:ex.title, answer:'Đã làm bài trắc nghiệm trên hệ thống', score:score, status:'Đã chấm', feedback: score>=8?'Làm tốt, nắm vững triệu chứng và biện pháp IPM.':'Cần xem lại các câu sai, chú ý ngưỡng xử lý và biện pháp IPM.', submittedAt:todayISO()};
  if(existing) Object.assign(existing,payload); else state.submissions.unshift(payload);
  ex.submissions = (ex.submissions||0) + (existing?0:1);
  saveState();
  const btn = document.getElementById('submitExBtn'); if(btn){ btn.textContent='Đã nộp'; btn.disabled=true; }
}
/* ---------- TEACHER PAGES ---------- */
function pageTeacherDashboard(){
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Bảng điều khiển giảng viên</h1>
        <p class="page-sub">Tổng quan lớp học, học liệu, bài tập và hoạt động của sinh viên trong môn Nông nghiệp.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" onclick="setRoute('t-lessons')">${icon('book')} Quản lý bài giảng</button>
        <button class="btn btn-primary" onclick="setRoute('t-grading')">${icon('check')} Chấm bài (${state.submissions.filter(s=>s.status==='Chờ chấm').length})</button>
      </div>
    </div>
    <div class="grid-4">
      ${kpi('users','green','Sinh viên theo học', 42, 'Lớp 67ANM1 + 67ANM2', 'Hoạt động')}
      ${kpi('leaf','gold','Hồ sơ cây trồng', state.crops.length, 'Đã có trong thư viện', 'Quản lý')}
      ${kpi('book','blue','Bài giảng', state.lessons.length, state.lessons.filter(l=>l.status==='Đã xuất bản').length+' đã xuất bản', 'Học liệu')}
      ${kpi('check','terra','Bài chờ chấm', state.submissions.filter(s=>s.status==='Chờ chấm').length, 'Cần phản hồi', 'Ưu tiên')}
    </div>
    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Bài nộp gần đây</h2><p class="card-sub">Sinh viên nộp bài tập chẩn đoán/tình huống.</p></div><button class="btn btn-secondary btn-sm" onclick="setRoute('t-grading')">Xem tất cả</button></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Sinh viên</th><th>Bài tập</th><th>Ngày nộp</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>${state.submissions.slice(0,5).map(s=>`<tr>
            <td><div class="table-title">${esc(s.userName)}</div></td>
            <td style="max-width:260px">${esc(s.exercise)}</td>
            <td>${fmtDate(s.submittedAt)}</td>
            <td><span class="pill ${s.status==='Đã chấm'?'green':'gold'}">${esc(s.status)}</span></td>
            <td>${s.status==='Chờ chấm'?`<button class="btn btn-primary btn-sm" onclick="openGradeModal('${s.id}')">Chấm</button>`:`<span style="font-weight:700;color:#2f7a4f">${s.score}</span>`}</td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div>
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Tiến độ học liệu theo cây trồng</h2><p class="card-sub">Mức độ hoàn thiện nội dung giảng dạy.</p></div></div>
        <div class="list">
          ${[
            {name:'Lúa nước', val:85, color:''},
            {name:'Cà chua', val:70, color:''},
            {name:'Ngô (Bắp)', val:45, color:'warn'},
            {name:'Sầu riêng', val:25, color:'danger'},
            {name:'Rau xà lách', val:60, color:'warn'},
          ].map(r=>`<div class="list-item" style="align-items:center">
            <div style="width:140px"><div class="list-title" style="margin:0">${esc(r.name)}</div></div>
            <div style="flex:1"><div class="progress ${r.color}"><span style="width:${r.val}%"></span></div></div>
            <div style="width:48px;text-align:right;font-weight:700;color:#3f5a46;font-size:13px">${r.val}%</div>
          </div>`).join('')}
        </div>
        <div class="note-box" style="margin-top:16px"><div class="note-box-title">Gợi ý</div><div class="note-box-text">"Sầu riêng" và "Ngô" còn thiếu học liệu thực hành. Ưu tiên bổ sung bài giảng phòng trừ sâu bệnh theo mùa.</div></div>
      </div>
    </div>
  `;
}

function pageTeacherCrops(){
  // All rows are rendered once; refreshResults() hides non-matching rows.
  const list = state.crops.filter(c=> (isAuthed() && (currentUser().role==='admin'||currentUser().role==='teacher')) ? true : (c.status||'approved')==='approved');
  return `
    <div class="page-header">
      <div><h1 class="page-title">Quản lý cây trồng</h1><p class="page-sub">Tạo/sửa/xóa hồ sơ cây trồng, quy trình chăm sóc, vùng trồng và mùa vụ. Dữ liệu phục vụ thư viện và lịch mùa vụ của sinh viên.</p></div>
      <div class="header-actions"><button class="btn btn-primary" onclick="openCropModal()">${icon('plus')} Thêm cây trồng</button></div>
    </div>
    <div class="card card-pad">
      <div class="filters"><label class="field" style="flex:1;min-width:240px"><span>Tìm cây trồng</span><input class="input" placeholder="Tên cây, vùng, mùa vụ..." value="${esc(state.q||'')}" oninput="state.q=this.value; refreshResults()"/></label></div>
    </div>
    <div class="card card-pad">
      <div class="table-wrap"><table>
        <thead><tr><th>Cây trồng</th><th>Vùng</th><th>Mùa vụ</th><th>Thời gian</th><th>Trạng thái</th><th>Nước</th><th>Thao tác</th></tr></thead>
        <tbody id="t-crops-results">
          ${list.map(c=>cropRowHTML(c)).join('')}
          <tr class="filter-empty" hidden><td colspan="7">${emptyState('Không tìm thấy cây trồng','Thử đổi từ khóa tìm kiếm.')}</td></tr>
        </tbody>
      </table></div>
    </div>`;
}
window.openCropModal = function(id){
  const c = state.crops.find(x=>x.id===id);
  openModal(`
    <div class="modal-head"><div><div class="modal-eyebrow">Quản lý cây trồng</div><h3 class="modal-title">${c?'Cập nhật hồ sơ cây':'Thêm cây trồng mới'}</h3><div class="modal-sub">Thông tin phục vụ thư viện và lập lịch mùa vụ.</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
    <div class="modal-body"><div class="form-grid">
      <label class="field"><span>Tên cây trồng *</span><input class="input" id="cName" value="${esc(c?.name||'')}" placeholder="VD: Lúa nước"/></label>
      <label class="field"><span>Tên khoa học</span><input class="input" id="cLatin" value="${esc(c?.latin||'')}" placeholder="Oryza sativa"/></label>
      <label class="field"><span>Vùng trồng *</span><input class="input" id="cRegion" value="${esc(c?.region||'')}" placeholder="Đồng bằng sông Hồng"/></label>
      <label class="field"><span>Mùa vụ *</span><input class="input" id="cSeason" value="${esc(c?.season||'')}" placeholder="Vụ Xuân"/></label>
      <label class="field"><span>Thời gian sinh trưởng</span><input class="input" id="cDuration" value="${esc(c?.duration||'')}" placeholder="90-120 ngày"/></label>
      <label class="field"><span>Nhu cầu nước</span><select class="input" id="cWater">${['Thấp','Trung bình','Cao'].map(v=>`<option ${c?.water===v?'selected':''}>${v}</option>`).join('')}</select></label>
      <label class="field"><span>Độ khó</span><select class="input" id="cDiff">${['Dễ','Trung bình','Khó'].map(v=>`<option ${c?.difficulty===v?'selected':''}>${v}</option>`).join('')}</select></label>
      <label class="field"><span>URL ảnh</span><input class="input" id="cImage" value="${esc(c?.image||'')}" placeholder="https://..."/></label>
      <label class="field full"><span>Mô tả / ghi chú kỹ thuật *</span><textarea class="input" id="cNote" rows="3">${esc(c?.note||'')}</textarea></label>
      <label class="field full"><span>Quy trình chăm sóc (mỗi dòng 1 bước)</span><textarea class="input" id="cSteps" rows="4" placeholder="Gieo mạ&#10;Cấy&#10;Chăm sóc...">${esc((c?.careSteps||[]).join('\n'))}</textarea></label>
    </div><div id="cErr" class="form-error" style="display:none"></div></div>
    <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="saveCrop('${c?.id||''}')">Lưu cây trồng</button></div>
  `);
}
window.saveCrop = function(id){
  const name=document.getElementById('cName').value.trim();
  const latin=document.getElementById('cLatin').value.trim();
  const region=document.getElementById('cRegion').value.trim();
  const season=document.getElementById('cSeason').value.trim();
  const duration=document.getElementById('cDuration').value.trim();
  const water=document.getElementById('cWater').value;
  const difficulty=document.getElementById('cDiff').value;
  const image=document.getElementById('cImage').value.trim() || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80&auto=format&fit=crop';
  const note=document.getElementById('cNote').value.trim();
  const careSteps=document.getElementById('cSteps').value.split('\n').map(s=>s.trim()).filter(Boolean);
  const err=document.getElementById('cErr');
  if(!name||!region||!season||!note){ err.style.display='block'; err.textContent='Vui lòng nhập tên, vùng, mùa vụ và mô tả.'; return; }
  if(id){
    const cur = state.crops.find(x=>x.id===id);
    Object.assign(cur,{name,latin,region,season,duration,water,difficulty,image,note,careSteps});
    toast('Đã cập nhật hồ sơ cây trồng.');
  } else {
    state.crops.unshift({id:uid('c'),name,latin,region,season,duration,water,difficulty,image,note,careSteps,tags:['Mới thêm'],status:'pending',rejectReason:''});
    toast('Đã thêm cây trồng (chờ quản trị duyệt).');
  }
  saveState(); closeModal(); render();
}
window.deleteCrop = function(id){ if(!confirm('Xóa hồ sơ cây trồng này?')) return; state.crops=state.crops.filter(c=>c.id!==id); saveState(); render(); toast('Đã xóa cây trồng.'); }
function pageTeacherLessons(){
  return `
    <div class="page-header"><div><h1 class="page-title">Bài giảng & học liệu</h1><p class="page-sub">Dựng và quản lý bài giảng kỹ thuật trồng trọt/chăn nuôi, video, slide và tài liệu cho sinh viên.</p></div>
      <div class="header-actions"><button class="btn btn-primary" onclick="openLessonModal()">${icon('plus')} Tạo bài giảng</button></div></div>
    <div class="card card-pad"><div class="table-wrap"><table>
      <thead><tr><th>Bài giảng</th><th>Cây trồng</th><th>Loại</th><th>Thời lượng</th><th>Cập nhật</th><th>Lượt xem</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>${state.lessons.map(l=>`<tr>
        <td><div class="table-title">${esc(l.title)}</div><div class="table-sub">${esc(l.author)}</div></td>
        <td>${esc(l.crop)}</td><td><span class="pill gray">${esc(l.type)}</span></td><td>${esc(l.duration)}</td><td>${fmtDate(l.updated)}</td><td>${l.views}</td>
        <td><span class="pill ${l.status==='Đã xuất bản'?'green':'gold'}">${esc(l.status)}</span></td>
        <td><div style="display:flex;gap:6px"><button class="btn btn-secondary btn-sm" onclick="openLessonModal('${l.id}')">Sửa</button><button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deleteLesson('${l.id}')">Xóa</button></div></td>
      </tr>`).join('')}</tbody></table></div></div>`;
}
window.openLessonModal=function(id){
  const l=state.lessons.find(x=>x.id===id);
  openModal(`<div class="modal-head"><div><div class="modal-eyebrow">Bài giảng</div><h3 class="modal-title">${l?'Cập nhật bài giảng':'Tạo bài giảng mới'}</h3></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
  <div class="modal-body"><div class="form-grid">
    <label class="field full"><span>Tiêu đề *</span><input class="input" id="lTitle" value="${esc(l?.title||'')}"/></label>
    <label class="field"><span>Cây trồng/chủ đề</span><input class="input" id="lCrop" value="${esc(l?.crop||'')}"/></label>
    <label class="field"><span>Loại</span><select class="input" id="lType">${['Bài giảng','Video + Slide','Tài liệu'].map(v=>`<option ${l?.type===v?'selected':''}>${v}</option>`).join('')}</select></label>
    <label class="field"><span>Thời lượng</span><input class="input" id="lDuration" value="${esc(l?.duration||'45 phút')}"/></label>
    <label class="field"><span>Trạng thái</span><select class="input" id="lStatus">${['Bản nháp','Đã xuất bản'].map(v=>`<option ${l?.status===v?'selected':''}>${v}</option>`).join('')}</select></label>
  </div><div id="lErr" class="form-error" style="display:none"></div></div>
  <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="saveLesson('${l?.id||''}')">Lưu</button></div>`);
}
window.saveLesson=function(id){
  const title=document.getElementById('lTitle').value.trim(); const crop=document.getElementById('lCrop').value.trim();
  const type=document.getElementById('lType').value; const duration=document.getElementById('lDuration').value.trim();
  const status=document.getElementById('lStatus').value; const err=document.getElementById('lErr');
  if(!title){err.style.display='block'; err.textContent='Vui lòng nhập tiêu đề.'; return;}
  if(id){ Object.assign(state.lessons.find(x=>x.id===id),{title,crop,type,duration,status,updated:todayISO()}); toast('Đã cập nhật bài giảng.'); }
  else { state.lessons.unshift({id:uid('l'),title,crop,type,duration,status,updated:todayISO(),views:0,author:currentUser().name}); toast('Đã tạo bài giảng.'); }
  saveState(); closeModal(); render();
}
window.deleteLesson=function(id){ if(!confirm('Xóa bài giảng này?')) return; state.lessons=state.lessons.filter(x=>x.id!==id); saveState(); render(); toast('Đã xóa.'); }

function pageTeacherGrading(){
  return `
    <div class="page-header"><div><h1 class="page-title">Chấm bài & phản hồi</h1><p class="page-sub">Xem bài nộp của sinh viên, chấm điểm và gửi phản hồi để sinh viên cải thiện kỹ thuật canh tác/chẩn đoán.</p></div></div>
    <div class="card card-pad"><div class="table-wrap"><table>
      <thead><tr><th>Sinh viên</th><th>Bài tập</th><th>Ngày nộp</th><th>Nội dung</th><th>Điểm</th><th>Trạng thái</th><th></th></tr></thead>
      <tbody>${state.submissions.map(s=>`<tr>
        <td class="table-title">${esc(s.userName)}</td>
        <td style="max-width:220px">${esc(s.exercise)}</td>
        <td>${fmtDate(s.submittedAt)}</td>
        <td style="max-width:260px;color:#5e6f63">${esc((s.answer||'').slice(0,70))}${(s.answer||'').length>70?'...':''}</td>
        <td><strong>${s.score ?? '—'}</strong></td>
        <td><span class="pill ${s.status==='Đã chấm'?'green':'gold'}">${esc(s.status)}</span></td>
        <td><button class="btn ${s.status==='Chờ chấm'?'btn-primary':'btn-secondary'} btn-sm" onclick="openGradeModal('${s.id}')">${s.status==='Chờ chấm'?'Chấm':'Xem/Sửa'}</button></td>
      </tr>`).join('')}</tbody>
    </table></div></div>`;
}
window.openGradeModal=function(id){
  const s=state.submissions.find(x=>x.id===id); if(!s) return;
  openModal(`<div class="modal-head"><div><div class="modal-eyebrow">Chấm bài</div><h3 class="modal-title">${esc(s.userName)}</h3><div class="modal-sub">${esc(s.exercise)} · Nộp ${fmtDate(s.submittedAt)}</div></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
  <div class="modal-body">
    <div class="info-block"><div class="info-label">Bài làm của sinh viên</div><div class="answer-box">${esc(s.answer||'(Không có nội dung)')}</div></div>
    <div class="form-grid" style="margin-top:16px">
      <label class="field"><span>Điểm (0-10) *</span><input class="input" id="gScore" type="number" min="0" max="10" step="0.5" value="${s.score ?? ''}" /></label>
      <label class="field"><span>Trạng thái</span><select class="input" id="gStatus"><option ${s.status==='Đã chấm'?'selected':''}>Đã chấm</option><option ${s.status==='Chờ chấm'?'selected':''}>Chờ chấm</option></select></label>
      <label class="field full"><span>Phản hồi</span><textarea class="input" id="gFb" rows="4" placeholder="Nhận xét, gợi ý cải thiện...">${esc(s.feedback||'')}</textarea></label>
    </div>
    <div id="gErr" class="form-error" style="display:none"></div>
  </div>
  <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="saveGrade('${s.id}')">Lưu điểm & phản hồi</button></div>`);
}
window.saveGrade=function(id){
  const s=state.submissions.find(x=>x.id===id); const score=parseFloat(document.getElementById('gScore').value);
  const status=document.getElementById('gStatus').value; const feedback=document.getElementById('gFb').value.trim();
  const err=document.getElementById('gErr'); if(isNaN(score)||score<0||score>10){err.style.display='block'; err.textContent='Điểm phải từ 0 đến 10.'; return;}
  Object.assign(s,{score,status,feedback}); saveState(); closeModal(); render(); toast('Đã lưu chấm điểm.');
}

function pageTeacherReports(){
  const total = state.submissions.length;
  const graded = state.submissions.filter(s=>s.status==='Đã chấm');
  const avg = graded.length ? (graded.reduce((a,s)=>a+Number(s.score||0),0)/graded.length).toFixed(1) : '—';
  return `
    <div class="page-header"><div><h1 class="page-title">Báo cáo lớp học</h1><p class="page-sub">Tổng hợp kết quả học tập, tỷ lệ nộp bài và tình hình xử lý sâu bệnh của sinh viên.</p></div></div>
    <div class="grid-4">
      ${kpi('users','green','Sinh viên hoạt động', 42, 'Có nhật ký/làm bài', 'Tốt')}
      ${kpi('check','blue','Tỷ lệ nộp bài', Math.round((total/ (state.exercises.length*42||1))*100)+'%', total+' lượt nộp', 'Tổng quan')}
      ${kpi('chart','gold','Điểm trung bình', avg, graded.length+' bài đã chấm', 'Ổn định')}
      ${kpi('bug','terra','Báo cáo sâu bệnh', state.pestReports.length, state.pestReports.filter(p=>p.status==='Chờ duyệt').length+' chờ duyệt', 'Theo dõi')}
    </div>
    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Báo cáo chẩn đoán sâu bệnh từ sinh viên</h2><p class="card-sub">Các ca sinh viên ghi nhận qua công cụ chẩn đoán.</p></div></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Người báo cáo</th><th>Cây</th><th>Triệu chứng</th><th>Kết quả gợi ý</th><th>Ngày</th><th>Trạng thái</th></tr></thead>
          <tbody>${state.pestReports.map(p=>`<tr>
            <td class="table-title">${esc(p.reporter)}</td><td>${esc(p.crop)}</td><td style="max-width:220px">${esc(p.symptom)}</td><td>${esc(p.result)}</td><td>${fmtDate(p.created)}</td>
            <td><span class="pill ${p.status==='Đã xử lý'?'green':'gold'}">${esc(p.status)}</span></td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div>
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Phân bố kết quả bài tập</h2><p class="card-sub">Tổng hợp điểm các bài đã chấm (mô phỏng).</p></div></div>
        ${[['8.5 - 10 (Giỏi)',35,'green'],['7.0 - 8.4 (Khá)',45,''],['5.5 - 6.9 (TB)',15,'warn'],['< 5.5 (Yếu)',5,'danger']].map(r=>`
          <div style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span style="font-weight:600;color:#3b4d40">${r[0]}</span><span style="color:#6a786d">${r[1]}%</span></div>
            <div class="progress ${r[2]}"><span style="width:${r[1]}%"></span></div>
          </div>`).join('')}
        <div class="note-box" style="margin-top:16px"><div class="note-box-title">Nhận xét</div><div class="note-box-text">Đa số sinh viên nhận diện đúng triệu chứng, nhưng còn yếu ở phần chọn ngưỡng xử lý và biện pháp IPM. Nên bổ sung bài tập tình huống "bón phân/ngưỡng phun thuốc".</div></div>
      </div>
    </div>`;
}
/* ---------- ADMIN PAGES ---------- */
function statusPill(status){
  const map = {approved:['green','Đã duyệt'], pending:['gold','Chờ duyệt'], rejected:['red','Bị từ chối'], archived:['gray','Lưu trữ'], active:['green','Hoạt động'], locked:['red','Bị khóa']};
  const m = map[status] || ['gray', status || '—'];
  return `<span class="pill ${m[0]}">${m[1]}</span>`;
}

function pageAdminDashboard(){
  const users = state.users || [];
  const crops = state.crops || [];
  const pests = state.pests || [];
  const reports = state.pestReports || [];
  const pendingCrops = crops.filter(c=>(c.status||'approved')==='pending');
  const pendingPests = pests.filter(p=>(p.status||'approved')==='pending');
  const pendingReports = reports.filter(p=>(p.status||'pending')==='pending');
  const byRole = {
    student: users.filter(u=>u.role==='student').length,
    teacher: users.filter(u=>u.role==='teacher').length,
    admin: users.filter(u=>u.role==='admin').length,
  };
  return `
    <div class="page-header"><div><h1 class="page-title">Bảng điều khiển quản trị</h1><p class="page-sub">Theo dõi người dùng theo vai trò, duyệt cây trồng từ giảng viên (M11 → M02) và duyệt hồ sơ/báo cáo sâu bệnh (M16 → M08).</p></div>
      <div class="header-actions"><button class="btn btn-secondary" onclick="exportAdminReportCSV()">${icon('download')} Xuất báo cáo CSV</button><button class="btn btn-primary" onclick="setRoute('a-users')">${icon('users')} Quản lý người dùng</button></div></div>
    <div class="grid-4">
      ${kpi('users','green','Tổng người dùng', users.length, `SV ${byRole.student} · GV ${byRole.teacher} · QT ${byRole.admin}`, 'Theo vai trò')}
      ${kpi('leaf','gold','Cây chờ duyệt', pendingCrops.length, `${crops.filter(c=>(c.status||'approved')==='approved').length} đã duyệt / ${crops.length} tổng`, pendingCrops.length?'Cần xử lý':'Ổn định')}
      ${kpi('bug','terra','Hồ sơ sâu bệnh chờ duyệt', pendingPests.length, `${pests.filter(p=>(p.status||'approved')==='approved').length} hồ sơ đã duyệt`, pendingPests.length?'Cần xem':'Ổn định')}
      ${kpi('chart','blue','Báo cáo chẩn đoán', pendingReports.length, `${reports.length} báo cáo tổng`, pendingReports.length?'Chờ duyệt':'Đã xử lý')}
    </div>

    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Hàng chờ duyệt cây trồng (M14)</h2><p class="card-sub">Cây do giảng viên gửi lên. Duyệt để sinh viên thấy ở M02/M08; từ chối phải có lý do.</p></div><span class="pill ${pendingCrops.length?'gold':'green'}">${pendingCrops.length} chờ duyệt</span></div>
        <div class="table-wrap"><table><thead><tr><th>Cây trồng</th><th>Vùng/Mùa vụ</th><th>Trạng thái</th><th>Lý do từ chối</th><th>Thao tác</th></tr></thead>
        <tbody>${crops.map(c=>`<tr>
          <td><div class="table-title">${esc(c.name)}</div><div class="table-sub">${esc(c.latin||'')}</div></td>
          <td>${esc(c.region||'-')}<div class="table-sub">${esc(c.season||'')}</div></td>
          <td>${statusPill(c.status||'approved')}</td>
          <td style="max-width:220px">${esc(c.rejectReason||'-')}</td>
          <td><div style="display:flex;gap:6px;flex-wrap:wrap">
            ${(c.status||'approved')!=='approved'?`<button class="btn btn-primary btn-sm" onclick="approveCrop('${c.id}')">Duyệt</button>`:''}
            ${(c.status||'approved')!=='rejected'?`<button class="btn btn-secondary btn-sm" onclick="rejectCrop('${c.id}')">Từ chối</button>`:''}
          </div></td>
        </tr>`).join('')}</tbody></table></div>
      </div>

      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Thống kê theo vai trò</h2><p class="card-sub">Dữ liệu lấy từ danh sách người dùng thực tế.</p></div><button class="btn btn-secondary btn-sm" onclick="setRoute('a-users')">Mở M15</button></div>
        <div class="list">
          ${[['Sinh viên',byRole.student,'green','Tài khoản học tập, làm bài, nhật ký'],['Giảng viên',byRole.teacher,'gold','Soạn bài, quản lý cây/lịch, chấm bài'],['Quản trị viên',byRole.admin,'terra','Phân quyền, duyệt nội dung, cấu hình']].map(r=>`
            <div class="list-item"><div class="list-icon ${r[2]}">${icon('users')}</div><div style="flex:1"><div class="list-title">${r[0]}</div><div class="list-text">${r[3]}</div></div><span class="pill ${r[2]}">${r[1]}</span></div>`).join('')}
        </div>
        <div class="note-box" style="margin-top:14px"><div class="note-box-title">Luồng cần demo (SV3)</div><div class="note-box-text">Tạo tài khoản → duyệt hồ sơ sâu bệnh/cây → kiểm tra kết quả tra cứu (M08/M02) → thử đăng nhập tài khoản bị khóa/từ chối.</div></div>
      </div>
    </div>

    <div class="card card-pad">
      <div class="card-header"><div><h2 class="card-title">Báo cáo chẩn đoán sâu bệnh từ sinh viên</h2><p class="card-sub">Duyệt để xác nhận xử lý; có thể từ chối khi thiếu thông tin.</p></div><button class="btn btn-secondary btn-sm" onclick="setRoute('a-pests')">Mở M16</button></div>
      <div class="table-wrap"><table><thead><tr><th>Người gửi</th><th>Cây</th><th>Triệu chứng/Kết quả</th><th>Ngày</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>${reports.map(p=>`<tr>
        <td class="table-title">${esc(p.reporter||'-')}</td>
        <td>${esc(p.crop||'-')}</td>
        <td><div class="table-title">${esc(p.result||'-')}</div><div class="table-sub">${esc(p.symptom||'')}</div></td>
        <td>${fmtDate(p.created)}</td>
        <td>${statusPill(p.status||'pending')}</td>
        <td><div style="display:flex;gap:6px;flex-wrap:wrap">
          ${(p.status||'pending')!=='approved'?`<button class="btn btn-primary btn-sm" onclick="setReportStatus('${p.id}','approved')">Duyệt</button>`:''}
          ${(p.status||'pending')!=='rejected'?`<button class="btn btn-secondary btn-sm" onclick="setReportStatus('${p.id}','rejected')">Từ chối</button>`:''}
        </div></td>
      </tr>`).join('') || `<tr><td colspan="6">${emptyState('Chưa có báo cáo','Báo cáo từ M08 sẽ hiện ở đây.')}</td></tr>`}</tbody></table></div>
    </div>`;
}
window.approveCrop=function(id){ const c=state.crops.find(x=>x.id===id); if(!c) return; c.status='approved'; c.rejectReason=''; saveState(); render(); toast('Đã duyệt cây trồng.'); }
window.rejectCrop=function(id){ const c=state.crops.find(x=>x.id===id); if(!c) return; const reason=prompt('Nhập lý do từ chối cây trồng:', c.rejectReason||'Thiếu thông tin quy trình/nguồn gốc.'); if(reason===null) return; c.status='rejected'; c.rejectReason=reason.trim()||'Bị từ chối'; saveState(); render(); toast('Đã từ chối cây trồng.'); }
window.setReportStatus=function(id,status){ const p=state.pestReports.find(x=>x.id===id); if(!p) return; if(status==='rejected'){ const reason=prompt('Lý do từ chối báo cáo (có thể để trống):', p.rejectReason||''); if(reason===null) return; p.rejectReason=(reason||'').trim(); } p.status=status; saveState(); render(); toast(status==='approved'?'Đã duyệt báo cáo.':'Đã từ chối báo cáo.'); }

function pageAdminUsers(){
  const q=(state.userQ||'').toLowerCase().trim();
  const roleFilter=state.userRoleFilter||'all';
  const statusFilter=state.userStatusFilter||'all';
  const list=(state.users||[]).filter(u=>{
    const hay=`${u.name||''} ${u.email||''} ${u.class||''} ${u.dept||''}`.toLowerCase();
    return (!q || hay.includes(q)) && (roleFilter==='all'||u.role===roleFilter) && (statusFilter==='all'||(u.status||'active')===statusFilter);
  });
  return `
    <div class="page-header"><div><h1 class="page-title">Quản lý người dùng</h1><p class="page-sub">Tạo, sửa, đổi vai trò, khóa/mở khóa tài khoản. Kiểm tra email trùng và tài khoản bị khóa không đăng nhập được.</p></div>
      <div class="header-actions"><button class="btn btn-primary" onclick="openUserModal()">${icon('plus')} Thêm người dùng</button></div></div>
    <div class="card card-pad">
      <div class="filters">
        <label class="field" style="flex:1;min-width:220px"><span>Tìm kiếm</span><input class="input" value="${esc(state.userQ||'')}" oninput="state.userQ=this.value; render()" placeholder="Tên, email, lớp/đơn vị..."/></label>
        <label class="field" style="min-width:180px"><span>Vai trò</span><select class="input" onchange="state.userRoleFilter=this.value; render()"><option value="all">Tất cả</option>${['student','teacher','admin'].map(r=>`<option value="${r}" ${roleFilter===r?'selected':''}>${ROLE_LABEL[r]}</option>`).join('')}</select></label>
        <label class="field" style="min-width:180px"><span>Trạng thái</span><select class="input" onchange="state.userStatusFilter=this.value; render()"><option value="all">Tất cả</option><option value="active" ${statusFilter==='active'?'selected':''}>Hoạt động</option><option value="locked" ${statusFilter==='locked'?'selected':''}>Bị khóa</option></select></label>
      </div>
    </div>
    <div class="card card-pad"><div class="table-wrap"><table>
      <thead><tr><th>Người dùng</th><th>Email</th><th>Vai trò</th><th>Đơn vị/Lớp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>${list.map(u=>`<tr>
        <td><div style="display:flex;align-items:center;gap:12px"><div class="avatar" style="width:38px;height:38px;font-size:13px">${esc(u.avatar||u.name?.[0]||'U')}</div><div><div class="table-title">${esc(u.name)}</div><div class="table-sub">ID: ${esc(u.id)}</div></div></div></td>
        <td>${esc(u.email)}</td>
        <td><span class="pill ${u.role==='admin'?'red':u.role==='teacher'?'blue':u.role==='student'?'green':'gray'}">${ROLE_LABEL[u.role]||u.role}</span></td>
        <td>${esc(u.class||u.dept||'-')}</td>
        <td>${statusPill(u.status||'active')}</td>
        <td><div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn-secondary btn-sm" onclick="openUserModal('${u.id}')">Sửa</button>
          <button class="btn btn-secondary btn-sm" onclick="toggleUserLock('${u.id}')">${(u.status||'active')==='locked'?'Mở khóa':'Khóa'}</button>
          <button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deleteUser('${u.id}')">Xóa</button>
        </div></td>
      </tr>`).join('') || `<tr><td colspan="6">${emptyState('Không có người dùng phù hợp','Thử đổi bộ lọc hoặc từ khóa.')}</td></tr>`}</tbody>
    </table></div></div>`;
}
window.openUserModal=function(id){
  const u=(state.users||[]).find(x=>x.id===id);
  openModal(`<div class="modal-head"><div><div class="modal-eyebrow">Người dùng</div><h3 class="modal-title">${u?'Cập nhật người dùng':'Thêm người dùng'}</h3></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
  <div class="modal-body"><div class="form-grid">
    <label class="field"><span>Họ tên *</span><input class="input" id="uName" value="${esc(u?.name||'')}"/></label>
    <label class="field"><span>Email *</span><input class="input" id="uEmail" type="email" value="${esc(u?.email||'')}"/></label>
    <label class="field"><span>Vai trò</span><select class="input" id="uRole">${['student','teacher','admin'].map(r=>`<option value="${r}" ${u?.role===r?'selected':''}>${ROLE_LABEL[r]}</option>`).join('')}</select></label>
    <label class="field"><span>Lớp / Đơn vị</span><input class="input" id="uUnit" value="${esc(u?.class||u?.dept||'')}"/></label>
    <label class="field"><span>Trạng thái</span><select class="input" id="uStatus"><option value="active" ${(u?.status||'active')==='active'?'selected':''}>Hoạt động</option><option value="locked" ${u?.status==='locked'?'selected':''}>Bị khóa</option></select></label>
    <label class="field"><span>Mật khẩu ${u?'(để trống nếu giữ nguyên)':'*'}</span><input class="input" id="uPass" type="text" value="${esc(u?.password||'123456')}"/></label>
  </div><div id="uErr" class="form-error" style="display:none"></div></div>
  <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="saveUser('${u?.id||''}')">Lưu</button></div>`);
}
window.saveUser=function(id){
  const name=document.getElementById('uName').value.trim();
  const email=document.getElementById('uEmail').value.trim().toLowerCase();
  const role=document.getElementById('uRole').value;
  const unit=document.getElementById('uUnit').value.trim();
  const status=document.getElementById('uStatus').value;
  const password=document.getElementById('uPass').value.trim();
  const err=document.getElementById('uErr');
  const show=(m)=>{ err.style.display='block'; err.textContent=m; };
  if(!name||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ show('Vui lòng nhập họ tên và email hợp lệ.'); return; }
  const dup = state.users.find(x=>(x.email||'').toLowerCase()===email && x.id!==id);
  if(dup){ show('Email đã tồn tại trong hệ thống. Vui lòng dùng email khác.'); return; }
  if(!id && !password){ show('Vui lòng nhập mật khẩu cho tài khoản mới.'); return; }
  if(id){
    const u=state.users.find(x=>x.id===id); if(!u) return;
    Object.assign(u,{name,email,role,status,avatar:name.trim().charAt(0).toUpperCase()});
    if(password) u.password=password;
    if(role==='student'){u.class=unit; delete u.dept;} else {u.dept=unit; delete u.class;}
    if(u.status==='locked' && state.session && state.session.userId===u.id){ state.session=null; }
    toast('Đã cập nhật người dùng.');
  } else {
    const u={id:uid('u'),name,email,role,status,password:password||'123456',avatar:name.trim().charAt(0).toUpperCase()};
    if(role==='student') u.class=unit; else u.dept=unit;
    state.users.unshift(u); toast('Đã thêm người dùng.');
  }
  saveState(); closeModal(); render();
}
window.toggleUserLock=function(id){
  const u=state.users.find(x=>x.id===id); if(!u) return;
  if(u.id===currentUser().id){ toast('Không thể tự khóa tài khoản đang đăng nhập.', 'warn'); return; }
  u.status = (u.status||'active')==='locked' ? 'active' : 'locked';
  if(u.status==='locked' && state.session && state.session.userId===u.id) state.session=null;
  saveState(); render(); toast(u.status==='locked'?'Đã khóa tài khoản.':'Đã mở khóa tài khoản.');
}
window.deleteUser=function(id){
  const u=state.users.find(x=>x.id===id); if(!u) return;
  if(u.id===currentUser().id){ toast('Không thể xóa tài khoản đang đăng nhập.', 'warn'); return; }
  if(!confirm(`Xóa người dùng "${u.name}"?`)) return;
  state.users = state.users.filter(x=>x.id!==id); saveState(); render(); toast('Đã xóa người dùng.');
}

function pageAdminPests(){
  const q=(state.pestQ ?? state.q ?? '').toLowerCase().trim();
  const statusFilter=state.pestStatusFilter||'all';
  const list=(state.pests||[]).filter(p=>{
    const hay=`${p.name||''} ${p.crop||''} ${(p.symptoms||[]).join(' ')} ${p.signs||''}`.toLowerCase();
    return (!q || hay.includes(q)) && (statusFilter==='all' || (p.status||'approved')===statusFilter);
  });
  return `
    <div class="page-header"><div><h1 class="page-title">Quản lý thư viện sâu bệnh</h1><p class="page-sub">CRUD hồ sơ sâu bệnh. Chỉ hồ sơ <b>Đã duyệt</b> mới được dùng ở màn hình chẩn đoán M08.</p></div>
      <div class="header-actions"><button class="btn btn-primary" onclick="openPestModal()">${icon('plus')} Thêm hồ sơ sâu bệnh</button></div></div>
    <div class="card card-pad"><div class="filters">
      <label class="field" style="flex:1;min-width:240px"><span>Tìm sâu bệnh</span><input class="input" value="${esc(state.pestQ ?? state.q ?? '')}" oninput="state.pestQ=this.value; state.q=this.value; render()" placeholder="Tên, triệu chứng, cây trồng..."/></label>
      <label class="field" style="min-width:190px"><span>Trạng thái</span><select class="input" onchange="state.pestStatusFilter=this.value; render()">
        <option value="all">Tất cả</option>
        <option value="pending" ${statusFilter==='pending'?'selected':''}>Chờ duyệt</option>
        <option value="approved" ${statusFilter==='approved'?'selected':''}>Đã duyệt</option>
        <option value="rejected" ${statusFilter==='rejected'?'selected':''}>Bị từ chối</option>
        <option value="archived" ${statusFilter==='archived'?'selected':''}>Lưu trữ</option>
      </select></label>
    </div></div>
    <div class="card card-pad"><div class="table-wrap"><table>
      <thead><tr><th>Sâu bệnh</th><th>Cây trồng</th><th>Mức hại</th><th>Triệu chứng chính</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>
        ${list.map(p=>`<tr>
          <td><div class="table-title">${esc(p.name)}</div><div class="table-sub">${esc((p.signs||'')).slice(0,70)}</div></td>
          <td>${esc(p.crop||'-')}</td>
          <td><span class="pill ${p.harmLevel==='Rất cao'?'red':p.harmLevel==='Cao'?'gold':'gray'}">${esc(p.harmLevel||'-')}</span></td>
          <td style="max-width:260px">${(p.symptoms||[]).slice(0,3).map(s=>`<span class="pill gray" style="margin:2px 4px 2px 0">${esc(s)}</span>`).join('')}</td>
          <td>${statusPill(p.status||'approved')} ${p.rejectReason?`<div class="table-sub">Lý do: ${esc(p.rejectReason)}</div>`:''}</td>
          <td><div style="display:flex;gap:6px;flex-wrap:wrap">
            ${(p.status||'approved')!=='approved'?`<button class="btn btn-primary btn-sm" onclick="setPestStatus('${p.id}','approved')">Duyệt</button>`:''}
            ${(p.status||'approved')!=='rejected'?`<button class="btn btn-secondary btn-sm" onclick="setPestStatus('${p.id}','rejected')">Từ chối</button>`:''}
            ${(p.status||'approved')!=='archived'?`<button class="btn btn-secondary btn-sm" onclick="setPestStatus('${p.id}','archived')">Lưu trữ</button>`:''}
            <button class="btn btn-secondary btn-sm" onclick="openPestModal('${p.id}')">Sửa</button>
            <button class="btn btn-ghost btn-sm" style="color:#c75f50" onclick="deletePest('${p.id}')">Xóa</button>
          </div></td>
        </tr>`).join('') || `<tr><td colspan="6">${emptyState('Không có hồ sơ phù hợp','Thử đổi bộ lọc hoặc thêm hồ sơ mới.')}</td></tr>`}
      </tbody>
    </table></div></div>`;
}
window.setPestStatus=function(id,status){
  const p=state.pests.find(x=>x.id===id); if(!p) return;
  if(status==='rejected'){
    const reason=prompt('Nhập lý do từ chối hồ sơ sâu bệnh:', p.rejectReason||'Thiếu ảnh minh họa/nguồn khuyến cáo.');
    if(reason===null) return;
    p.rejectReason = reason.trim() || 'Bị từ chối';
  } else if(status==='approved') {
    p.rejectReason='';
  }
  p.status=status; saveState(); render();
  toast(status==='approved'?'Đã duyệt hồ sơ sâu bệnh.':status==='rejected'?'Đã từ chối hồ sơ.':'Đã lưu trữ hồ sơ.');
}
window.openPestModal=function(id){
  const p=state.pests.find(x=>x.id===id);
  openModal(`<div class="modal-head"><div><div class="modal-eyebrow">Sâu bệnh</div><h3 class="modal-title">${p?'Cập nhật hồ sơ':'Thêm hồ sơ sâu bệnh'}</h3></div><button class="icon-btn" onclick="closeModal()">✕</button></div>
  <div class="modal-body"><div class="form-grid">
    <label class="field"><span>Tên sâu bệnh *</span><input class="input" id="pName" value="${esc(p?.name||'')}"/></label>
    <label class="field"><span>Cây trồng</span><select class="input" id="pCrop">${state.crops.map(c=>`<option value="${c.id}" ${p?.cropId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label class="field"><span>Mức hại</span><select class="input" id="pHarm">${['Thấp','Trung bình','Cao','Rất cao'].map(v=>`<option ${p?.harmLevel===v?'selected':''}>${v}</option>`).join('')}</select></label>
    <label class="field"><span>Trạng thái</span><select class="input" id="pStatus">${[['pending','Chờ duyệt'],['approved','Đã duyệt'],['rejected','Bị từ chối'],['archived','Lưu trữ']].map(([v,l])=>`<option value="${v}" ${(p?.status||'pending')===v?'selected':''}>${l}</option>`).join('')}</select></label>
    <label class="field full"><span>URL ảnh</span><input class="input" id="pImg" value="${esc(p?.image||'')}"/></label>
    <label class="field full"><span>Triệu chứng (phân tách bằng dấu phẩy) *</span><input class="input" id="pSym" value="${esc((p?.symptoms||[]).join(', '))}" placeholder="lá vàng, đốm nâu..."/></label>
    <label class="field full"><span>Dấu hiệu</span><textarea class="input" id="pSigns" rows="2">${esc(p?.signs||'')}</textarea></label>
    <label class="field full"><span>Biện pháp xử lý</span><textarea class="input" id="pRemedy" rows="2">${esc(p?.remedy||'')}</textarea></label>
    <label class="field full"><span>Phòng ngừa</span><textarea class="input" id="pPrev" rows="2">${esc(p?.prevention||'')}</textarea></label>
    <label class="field full"><span>Lý do từ chối (nếu có)</span><input class="input" id="pReason" value="${esc(p?.rejectReason||'')}" placeholder="Nhập lý do khi từ chối"/></label>
  </div><div id="pErr" class="form-error" style="display:none"></div></div>
  <div class="modal-foot"><button class="btn btn-secondary" onclick="closeModal()">Hủy</button><button class="btn btn-primary" onclick="savePest('${p?.id||''}')">Lưu</button></div>`);
}
window.savePest=function(id){
  const name=document.getElementById('pName').value.trim(); const cropId=document.getElementById('pCrop').value;
  const crop=state.crops.find(c=>c.id===cropId); const harmLevel=document.getElementById('pHarm').value;
  const status=document.getElementById('pStatus').value;
  const image=document.getElementById('pImg').value.trim() || 'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=900&q=80&auto=format&fit=crop';
  const symptoms=document.getElementById('pSym').value.split(',').map(s=>s.trim()).filter(Boolean);
  const signs=document.getElementById('pSigns').value.trim(); const remedy=document.getElementById('pRemedy').value.trim(); const prevention=document.getElementById('pPrev').value.trim();
  const rejectReason=document.getElementById('pReason').value.trim();
  const err=document.getElementById('pErr'); if(!name||symptoms.length===0){err.style.display='block'; err.textContent='Nhập tên và ít nhất 1 triệu chứng.'; return;}
  if(status==='rejected' && !rejectReason){ err.style.display='block'; err.textContent='Khi từ chối cần nhập lý do.'; return; }
  const payload={name,cropId,crop:crop?.name||'',harmLevel,status,image,symptoms,signs,remedy,prevention,rejectReason: status==='rejected'?rejectReason:''};
  if(id){ Object.assign(state.pests.find(x=>x.id===id), payload); toast('Đã cập nhật hồ sơ sâu bệnh.'); }
  else { state.pests.unshift({id:uid('pe'), ...payload}); toast('Đã thêm hồ sơ sâu bệnh.'); }
  saveState(); closeModal(); render();
}
window.deletePest=function(id){ if(!confirm('Xóa hồ sơ sâu bệnh này?')) return; state.pests=state.pests.filter(x=>x.id!==id); saveState(); render(); toast('Đã xóa.'); }

function pageAdminConfig(){
  const s=state.settings;
  return `
    <div class="page-header"><div><h1 class="page-title">Cấu hình hệ thống</h1><p class="page-sub">Cấu hình năm học, học kỳ, đăng ký và các tuỳ chọn vận hành AgriAcademy.</p></div></div>
    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Cấu hình chung</h2><p class="card-sub">Áp dụng cho toàn hệ thống (mô phỏng lưu LocalStorage).</p></div></div>
        <div class="form-grid">
          <label class="field"><span>Năm học</span><input class="input" id="cfgYear" value="${esc(s.schoolYear)}"/></label>
          <label class="field"><span>Học kỳ</span><input class="input" id="cfgSem" value="${esc(s.semester)}"/></label>
          <label class="field full toggle-row"><div><div class="field-label">Cho phép đăng ký đề tài/nhóm</div><div class="field-hint">Sinh viên có thể đăng ký và cập nhật nhóm.</div></div><input type="checkbox" id="cfgReg" ${s.allowRegister?'checked':''} class="toggle"/></label>
          <label class="field full toggle-row"><div><div class="field-label">Bật hỗ trợ AI chẩn đoán</div><div class="field-hint">Gợi ý sâu bệnh theo triệu chứng (rule-based, có thể thay bằng LLM).</div></div><input type="checkbox" id="cfgAI" ${s.aiAssist?'checked':''} class="toggle"/></label>
        </div>
        <div style="margin-top:16px;display:flex;gap:10px"><button class="btn btn-primary" onclick="saveConfig()">Lưu cấu hình</button><button class="btn btn-secondary" onclick="resetState()">Đặt lại dữ liệu mẫu</button></div>
      </div>
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Thông tin đề tài (bám sát BTL-31)</h2><p class="card-sub">Tóm tắt phạm vi sản phẩm.</p></div></div>
        <div class="list">
          <div class="list-item"><div class="list-icon green">🎯</div><div><div class="list-title">Mục tiêu</div><div class="list-text">Cổng học nông nghiệp trực quan: lịch mùa vụ, nhật ký canh tác, chẩn đoán sâu bệnh, quản lý học liệu.</div></div></div>
          <div class="list-item"><div class="list-icon gold">👥</div><div><div class="list-title">4 vai trò</div><div class="list-text">Khách (xem thư viện/hướng dẫn) · Sinh viên (lịch vụ, nhật ký, chẩn đoán, bài tập) · Giảng viên (học liệu, cây trồng, chấm bài) · Quản trị (người dùng, sâu bệnh, cấu hình).</div></div></div>
          <div class="list-item"><div class="list-icon blue">🧩</div><div><div class="list-title">Thực thể dữ liệu</div><div class="list-text">users, lessons, crops, seasons, cropJournals, pests, exercises, submissions (mock LocalStorage / db.json).</div></div></div>
          <div class="list-item"><div class="list-icon red">✨</div><div><div class="list-title">Điểm nhấn truyền đạt kiến thức</div><div class="list-text">Lịch mùa vụ theo giai đoạn · Nhật ký canh tác theo ngày · Chẩn đoán sâu bệnh từ mô tả · Bài tập tình huống có lời giải.</div></div></div>
        </div>
      </div>
    </div>`;
}
window.saveConfig=function(){
  state.settings.schoolYear=document.getElementById('cfgYear').value.trim();
  state.settings.semester=document.getElementById('cfgSem').value.trim();
  state.settings.allowRegister=document.getElementById('cfgReg').checked;
  state.settings.aiAssist=document.getElementById('cfgAI').checked;
  saveState(); render(); toast('Đã lưu cấu hình.');
}
function emptyState(title, text){ return `<div class="empty-state"><div class="empty-icon">🌿</div><div class="empty-title">${esc(title)}</div><div class="empty-text">${esc(text)}</div></div>`; }

function openModal(html, cls=''){
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-overlay open" onclick="if(event.target===this)closeModal()"><div class="modal ${cls}">${html}</div></div>`;
  document.body.style.overflow='hidden';
}
function closeModal(){ const root=document.getElementById('modal-root'); if(root) root.innerHTML=''; document.body.style.overflow=''; }
window.openModal=openModal; window.closeModal=closeModal;

function pageLogin(){
  const q = getRouteQuery();
  const samples = [
    {role:'student', email:'an.thd@sv.edu.vn', pass:'123456', label:'Sinh viên (An)'},
    {role:'teacher', email:'hang.pt@agri.edu.vn', pass:'123456', label:'Giảng viên'},
    {role:'admin', email:'admin@agriacademy.vn', pass:'123456', label:'Quản trị viên'},
    {role:'student', email:'tuan.pm@sv.edu.vn', pass:'123456', label:'SV bị khóa (test)'},
  ];
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Đăng nhập hệ thống</h1>
        <p class="page-sub">Chọn tài khoản mẫu hoặc nhập email/mật khẩu. Tài khoản bị khóa sẽ bị từ chối và không thể vào hệ thống.</p>
      </div>
      <div class="header-actions"><span class="pill blue">Mật khẩu mẫu: 123456</span></div>
    </div>
    <div class="grid-2">
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Đăng nhập</h2><p class="card-sub">Dành cho Sinh viên / Giảng viên / Quản trị.</p></div></div>
        <div class="form-grid">
          <label class="field full"><span>Email *</span><input class="input" id="loginEmail" type="email" placeholder="vd: admin@agriacademy.vn" value="${esc(q.email||'')}"/></label>
          <label class="field full"><span>Mật khẩu *</span><input class="input" id="loginPass" type="password" placeholder="Nhập mật khẩu" value="123456"/></label>
        </div>
        <div id="loginErr" class="form-error" style="display:none;margin-top:10px"></div>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="submitLogin()">${icon('users')} Đăng nhập</button>
          <button class="btn btn-secondary" onclick="setRoute('home')">Về trang chủ</button>
        </div>
        <div class="note-box" style="margin-top:16px"><div class="note-box-title">Phân quyền</div><div class="note-box-text">Sau khi đăng nhập, hệ thống tự chuyển đúng bảng điều khiển theo vai trò. Tài khoản bị khóa sẽ thấy thông báo từ chối.</div></div>
      </div>
      <div class="card card-pad">
        <div class="card-header"><div><h2 class="card-title">Tài khoản mẫu</h2><p class="card-sub">Bấm để điền nhanh.</p></div></div>
        <div class="list">
          ${samples.map(s=>`
            <div class="list-item" style="cursor:pointer" onclick="fillLogin('${esc(s.email)}','${esc(s.pass)}')">
              <div class="list-icon ${s.role==='admin'?'terra':s.role==='teacher'?'gold':'green'}">${s.role==='admin'?'Q':s.role==='teacher'?'GV':'SV'}</div>
              <div style="flex:1">
                <div class="list-title">${esc(s.label)}</div>
                <div class="list-text">${esc(s.email)} / ${esc(s.pass)}</div>
              </div>
              <span class="pill ${s.email==='tuan.pm@sv.edu.vn'?'red':'gray'}">${s.email==='tuan.pm@sv.edu.vn'?'Bị khóa':'Hoạt động'}</span>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}
window.fillLogin=function(email, pass){ const e=document.getElementById('loginEmail'); const p=document.getElementById('loginPass'); if(e) e.value=email; if(p) p.value=pass; }
window.submitLogin=function(){
  const email=(document.getElementById('loginEmail')?.value||'').trim();
  const pass=(document.getElementById('loginPass')?.value||'').trim();
  const err=document.getElementById('loginErr');
  if(!email || !pass){ err.style.display='block'; err.textContent='Vui lòng nhập email và mật khẩu.'; return; }
  const r = loginWithPassword(email, pass);
  if(!r.ok){ err.style.display='block'; err.textContent=r.msg; return; }
  toast('Đăng nhập thành công: ' + r.user.name);
  setRoute(ROLE_DEFAULT[r.user.role] || 'home');
}

function page403(){
  return `<div class="card card-pad" style="max-width:760px;margin:30px auto;text-align:center">
    <div style="font-size:48px;margin-bottom:10px">🔒</div>
    <h1 class="page-title" style="margin-bottom:8px">403 - Không có quyền truy cập</h1>
    <p class="page-sub" style="margin-bottom:18px">Bạn cần đăng nhập đúng vai trò để xem trang này.</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary" onclick="setRoute('login')">Đăng nhập</button>
      <button class="btn btn-secondary" onclick="setRoute('home')">Về trang chủ</button>
    </div>
  </div>`;
}
function page404(){
  return `<div class="card card-pad" style="max-width:760px;margin:30px auto;text-align:center">
    <div style="font-size:48px;margin-bottom:10px">🌿</div>
    <h1 class="page-title" style="margin-bottom:8px">404 - Không tìm thấy trang</h1>
    <p class="page-sub" style="margin-bottom:18px">Đường dẫn không tồn tại trong AgriAcademy.</p>
    <button class="btn btn-primary" onclick="setRoute('home')">Về trang chủ</button>
  </div>`;
}

function render(){
  if(!state.role) state.role='guest';
  closeModal(); closeNotifPanel();
  const route = getRoute();
  const roleNeeded = ROUTE_ROLE[route];
  let r = route;
  let forced = null;

  if(!roleNeeded && route !== ''){
    forced = {content:page404(), title:'404 - Không tìm thấy trang', bc:'Không tìm thấy trang'};
  } else if(roleNeeded && roleNeeded !== 'guest'){
    if(!isAuthed() || currentUser().role !== roleNeeded){
      forced = {content:page403(), title:'403 - Không có quyền truy cập', bc:'Không có quyền truy cập'};
      if(!isAuthed()) { state.pendingRole = roleNeeded; }
    } else {
      state.role = roleNeeded;
    }
  } else {
    if(isAuthed()) state.role = currentUser().role;
    else state.role = 'guest';
  }

  let content='', title='', bc='';
  if(forced){ content = forced.content; title = forced.title; bc = forced.bc; }
  else switch(r){
    case '403': title='403 - Không có quyền truy cập'; bc='Không có quyền truy cập'; content=page403(); break;
    case '404': title='404 - Không tìm thấy trang'; bc='Không tìm thấy trang'; content=page404(); break;
    case 'home': title='Trang chủ'; bc='Trang chủ'; content=pageGuestHome(); break;
    case 'library': title='Thư viện cây trồng'; bc='Thư viện cây trồng'; content=pageLibrary(); break;
    case 'guide': title='Hướng dẫn lịch mùa vụ'; bc='Hướng dẫn lịch mùa vụ'; content=pageGuide(); break;
    case 'login': title='Đăng nhập'; bc='Đăng nhập'; content=pageLogin(); break;
    case 's-dashboard': title='Bảng điều khiển'; bc='Sinh viên / Bảng điều khiển'; content=pageStudentDashboard(); break;
    case 's-calendar': title='Lịch mùa vụ'; bc='Sinh viên / Lịch mùa vụ'; content=pageStudentCalendar(); break;
    case 's-journal': title='Nhật ký canh tác'; bc='Sinh viên / Nhật ký canh tác'; content=pageStudentJournal(); break;
    case 's-diagnose': title='Chẩn đoán sâu bệnh'; bc='Sinh viên / Chẩn đoán sâu bệnh'; content=pageStudentDiagnose(); break;
    case 's-exercises': title='Bài tập'; bc='Sinh viên / Bài tập & luyện tập'; content=pageStudentExercises(); break;
    case 't-dashboard': title='Bảng điều khiển GV'; bc='Giảng viên / Bảng điều khiển'; content=pageTeacherDashboard(); break;
    case 't-crops': title='Quản lý cây trồng'; bc='Giảng viên / Quản lý cây trồng'; content=pageTeacherCrops(); break;
    case 't-lessons': title='Bài giảng'; bc='Giảng viên / Bài giảng & học liệu'; content=pageTeacherLessons(); break;
    case 't-grading': title='Chấm bài'; bc='Giảng viên / Chấm bài & phản hồi'; content=pageTeacherGrading(); break;
    case 't-reports': title='Báo cáo'; bc='Giảng viên / Báo cáo lớp học'; content=pageTeacherReports(); break;
    case 'a-dashboard': title='Quản trị'; bc='Quản trị / Bảng điều khiển'; content=pageAdminDashboard(); break;
    case 'a-users': title='Người dùng'; bc='Quản trị / Quản lý người dùng'; content=pageAdminUsers(); break;
    case 'a-pests': title='Sâu bệnh'; bc='Quản trị / Thư viện sâu bệnh'; content=pageAdminPests(); break;
    case 'a-config': title='Cấu hình'; bc='Quản trị / Cấu hình hệ thống'; content=pageAdminConfig(); break;
    default: content=page404(); title='404'; bc='Không tìm thấy trang';
  }
  document.getElementById('app').innerHTML = shell(content, title, bc);
  document.title = title ? (title + ' - AgriAcademy') : 'AgriAcademy';
  refreshResults();
  window.scrollTo(0, 0);
}

window.render = render;

// init
if(!location.hash) {
  const def = (window.__AGRI_DEFAULT_ROUTE__ || ROLE_DEFAULT[state.role||'guest']);
  location.hash = '#/' + def;
}
render();
