const cropQuiz = [
 [
  ['Mở nhẹ một lá lúa bị cuốn, bạn thấy tơ mảnh, phân sâu và vệt bạc mới. Nguyên nhân nào phù hợp nhất?',
   ['Lá mất nước tạm thời lúc trưa','Sâu cuốn lá đang gây hại','Rễ bị vùi sâu khi cấy'],1,
   'Sâu dùng tơ kéo mép lá rồi ăn phần xanh, để lại lớp biểu bì trắng bạc. Nắng nóng cũng có thể làm lá cuộn nhưng không tạo tơ và phân sâu. Hãy kiểm tra thêm vài khóm để xác định phạm vi bị hại.'],
  ['Một góc ruộng ngập mạ trong khi gò bên cạnh vẫn khô. Trước vụ cấy tiếp theo, nên ưu tiên việc gì?',
   ['San lại mặt ruộng và kiểm tra bờ','Cấy sâu hơn ở cả hai vị trí','Tăng lượng nước cho toàn ruộng'],0,
   'Mặt ruộng chênh cao khiến cùng một mực nước tạo độ ngập khác nhau. San bằng giúp cấp nước đều. Nếu chỉ tăng nước để ngập gò, mạ ở chỗ trũng càng dễ bị ngập.'],
  ['Ruộng lúa vừa bước vào giai đoạn trổ. Vì sao cần đặc biệt tránh thiếu nước lúc này?',
   ['Để cây hình thành thêm nhiều nhánh mới','Để tất cả hạt trên bông chín cùng lúc','Để quá trình thụ phấn và hình thành hạt diễn ra thuận lợi'],2,
   'Ở giai đoạn trổ, hoa lúa đang nở và thụ phấn. Thiếu nước có thể làm tăng tỷ lệ hạt lép. Số nhánh hình thành chủ yếu ở giai đoạn trước đó.']
 ],
 [
  ['Một số đoạn trên hàng ngô không mọc sau mưa. Bạn nên kiểm tra gì trước khi gieo dặm?',
   ['Bới nhẹ vài điểm để xem hạt và lớp đất mặt','Tưới đẫm tất cả các đoạn trống','Gieo thêm hạt sâu hơn lớp hạt cũ'],0,
   'Hạt khô, hạt thối và mầm bị lớp váng cản trở đều có thể để lại khoảng trống. Kiểm tra trước giúp chọn đúng cách xử lý. Tưới thêm vào chỗ đã úng có thể làm hạt tiếp tục thối.'],
  ['Cờ ngô đã tung gần hết phấn thì râu mới ló sau đợt hạn. Bắp có nguy cơ gặp vấn đề gì?',
   ['Hạt mọc thêm thành nhiều hàng','Bắp khuyết hạt vì râu nhận được ít phấn','Rễ chống ngừng phát triển ngay khi râu xuất hiện'],1,
   'Mỗi sợi râu nối với một noãn. Khi râu xuất hiện muộn, thời gian trùng với lúc cờ tung phấn bị rút ngắn. Noãn không được thụ tinh sẽ không tạo hạt.'],
  ['Bạn thu ngô để ăn tươi. Dấu hiệu nào phù hợp nhất khi kiểm tra bắp?',
   ['Hạt cứng, chân hạt đã có lớp đen','Râu mới nhú, bắp còn nhỏ','Hạt căng, bấm nhẹ thấy dịch sữa'],2,
   'Ở giai đoạn sữa, hạt đã căng nhưng còn mềm, phù hợp để ăn tươi. Lớp đen ở chân hạt thường báo hiệu chín sinh lý, muộn hơn thời điểm thu ngô ăn tươi.']
 ],
 [
  ['Sau thu hoạch cà phê vối, nên ưu tiên giữ cành nào để chuẩn bị cho vụ sau?',
   ['Cành khô từng cho nhiều quả','Cành mọc chéo vào giữa tán rậm','Cành khỏe hướng ra khoảng trống, còn nhiều đốt mới'],2,
   'Những đốt mới chưa mang quả có thể hình thành hoa cho vụ sau. Giữ cành khỏe nhận đủ sáng giúp duy trì phần tán có khả năng cho quả.'],
  ['Đầu mùa khô, hai vườn cà phê cạnh nhau có mầm hoa phát triển khác nhau. Căn cứ nào hữu ích nhất để chọn thời điểm tưới đầu?',
   ['Ngày tưới của vườn bên cạnh','Độ phát triển của mầm hoa, độ ẩm đất và dự báo mưa','Số quả đã thu hoạch trong vụ trước'],1,
   'Khi mầm đã mẩy và chuyển trắng ngà, nước có thể kích thích hoa nở tập trung. Tưới khi nhiều mầm còn non dễ làm hoa nở nhiều đợt. Cần kết hợp tình trạng cây và đất để tránh kéo dài hạn quá mức.'],
  ['Tưới cà phê trên đất dốc, nước chảy xuống chân đồi trong khi đất dưới tán vẫn khô. Nên điều chỉnh thế nào?',
   ['Chia lượng nước thành các đợt ngắn, có thời gian cho nước thấm','Tăng lưu lượng để tưới xong nhanh hơn','Dồn nước vào sát thân cây'],0,
   'Khi tốc độ cấp nước vượt khả năng thấm của đất, nước chảy tràn. Chia đợt giúp nước thấm dần vào vùng rễ. Sau tưới, kiểm tra đất dưới lớp phủ ở vài điểm quanh tán.']
 ],
 [
  ['Sau nhiều ngày khô, một trận mưa lớn khiến quả cà chua nứt quanh cuống. Biện pháp nào giúp giảm tái diễn?',
   ['Chỉ tưới khi lá đã héo rõ','Giữ ẩm đều bằng lớp phủ và tưới chậm quanh rễ','Tỉa hết lá che các chùm quả'],1,
   'Sau thời gian khô, quả có thể hút nước và tăng kích thước nhanh hơn sức giãn của vỏ. Giữ ẩm ổn định làm giảm dao động này. Tỉa quá nhiều lá còn làm quả dễ cháy nắng.'],
  ['Quả non có vết lõm nâu đen ở đầu đối diện cuống dù đất có canxi. Nên kiểm tra gì trước?',
   ['Độ ẩm đất và tình trạng bộ rễ','Độ cao của cọc đỡ','Số lá đã che nắng cho quả'],0,
   'Vị trí tổn thương gợi ý thối đáy quả. Canxi di chuyển đến quả cùng dòng nước. Đất lúc khô lúc ướt hoặc rễ bị tổn thương có thể hạn chế quá trình này dù đất có canxi.'],
  ['Vì sao nên hạn chế tỉa mạnh chồi nách ở giống cà chua sinh trưởng hữu hạn?',
   ['Vì mọi chồi nách đều bảo vệ rễ','Vì giống này không cần ánh sáng trong tán','Vì có thể cắt mất cành mang hoa và làm giảm số chùm quả'],2,
   'Giống hữu hạn có số chùm hoa giới hạn trên các thân và cành. Tỉa mạnh có thể làm mất một phần năng suất. Ưu tiên loại lá bệnh và lá sát đất, giữ đủ lá khỏe che quả.']
 ],
 [
  ['Bắp cải bắt đầu cuốn. Vài lá ngoài còn xanh nhưng có lỗ nhỏ. Nên xử lý thế nào?',
   ['Cắt hết lá ngoài để dồn dinh dưỡng vào bắp','Buộc chặt toàn bộ lá quanh nõn','Giữ lá xanh, kiểm tra mặt dưới lá và vùng nõn'],2,
   'Lá ngoài quang hợp và cung cấp chất hữu cơ cho lá trong. Lỗ nhỏ chưa làm mất toàn bộ chức năng của lá. Kiểm tra nõn giúp phát hiện sớm sâu có thể làm hỏng đỉnh sinh trưởng.'],
  ['Sau một đợt khô, dự báo sắp mưa lớn. Bắp đã gần đạt độ chắc để thu. Nên làm gì?',
   ['Khơi rãnh thoát nước và thu những bắp đã đủ chắc','Chặn rãnh để giữ toàn bộ nước mưa','Bóc lớp lá bao để bắp khô nhanh hơn'],0,
   'Khi hút nhiều nước đột ngột, lá trong tăng trưởng nhanh có thể làm bắp nứt. Thoát nước tốt và thu đúng độ chắc giúp hạn chế thiệt hại.'],
  ['Dấu hiệu nào cho thấy bắp cải đã đủ chắc để cân nhắc thu hoạch?',
   ['Lá giữa mới bắt đầu cong vào trong','Bắp ít lún khi ấn nhẹ và đạt kích thước đặc trưng của giống','Lá ngoài vừa chạm vào cây bên cạnh'],1,
   'Lá giữa cong vào là dấu hiệu bắt đầu cuốn. Khi các lá trong đã xếp khít, bắp sẽ chắc hơn. Độ lớn của tán ngoài phụ thuộc cả khoảng cách trồng nên không đủ để xác định ngày thu.']
 ],
 [
  ['Muốn kiểm tra nốt sần của đậu tương khi bắt đầu ra hoa, bạn lấy mẫu thế nào?',
   ['Đào cả bầu đất rồi ngâm và rửa nhẹ quanh rễ','Nắm thân và nhổ nhanh khỏi đất','Cắt bỏ rễ bên trước khi quan sát'],0,
   'Nốt sần có thể nằm trên các rễ bên dễ đứt. Đào cả bầu rồi rửa nhẹ giúp giữ lại nhiều nốt hơn, tránh đánh giá thấp khả năng cộng sinh của cây.'],
  ['Khi bổ đôi vài nốt sần lớn, bạn thấy phần trong màu hồng. Điều này thường gợi ý gì?',
   ['Rễ đang thiếu nước nghiêm trọng','Nốt sần đang cố định đạm tích cực','Cây đã bước vào giai đoạn chín hạt'],1,
   'Sắc hồng thường do leghemoglobin, chất giúp điều hòa oxy trong nốt sần để vi khuẩn cố định đạm. Cần xem nhiều nốt trên nhiều cây vì nốt trắng có thể chỉ là nốt còn non.'],
  ['Sau mưa, đậu tương ở chỗ trũng vàng hơn cây trên gò. Đất vẫn đọng nước. Nên ưu tiên việc gì?',
   ['Gieo thêm hạt vào chỗ trũng ngay','Bón thêm đạm khi đất vẫn ngập','Khơi đường thoát nước rồi so sánh rễ và nốt sần ở hai vị trí'],2,
   'Đất ngập làm giảm oxy quanh rễ và cản trở hoạt động của nốt sần. Tháo nước xử lý nguyên nhân trước mắt. So sánh hai vị trí giúp kiểm tra giả thuyết trước khi quyết định bón phân.']
 ]
]
