/* các câu nói cố định của trò chơi mới và góc học, dùng để thu giọng */
const VO=`Xin chào! Mình sẽ đọc câu hỏi cho bạn nhé!
Bạn thích giọng đọc nào?
Chạy và nhảy qua chướng ngại vật nhé!
Nhảy vào ô có đáp án đúng!
Lái xe vào cổng có đáp án đúng!
Chạy đi, quái vật đang đuổi!
Nhảy lên thật cao nào!
Đứng vào ô đúng trước khi sàn sập!
Chạm để thả khối thật khớp!
Kéo mảnh ghép vào đúng chỗ nhé!
Tăng tốc!
Về đích rồi!
Hãy sút bóng vào ô có đáp án đúng nhé!
Bắn vào thiên thạch có đáp án đúng!
Đào xuống tìm kho báu nhé!
Cho rắn ăn quả có đáp án đúng!
Hứng viên có đáp án đúng nhé!
Trả lời nhanh để kéo dây về phía mình nhé!
Kỷ lục mới!
Bé chạm vào bong bóng nhé!
Bé giỏi quá!
Tô theo nét chữ, bắt đầu từ chấm xanh nhé!
Viết đẹp lắm!
Ghép các chữ để thành tiếng nhé!
Nghe rồi viết từ nhé!
Nghe rồi bấm lại đúng các nốt nhé!
Bấm phím khi nốt nhạc rơi xuống vạch nhé!
Gõ trống theo nhịp nhé!
Âm nào cao hơn?
Đây là nốt nào?
Vẽ theo nét đứt nhé!
Giờ mình tô màu nào!
Trộn hai màu để được màu này nhé!
Nốt đồ
Nốt rê
Nốt mi
Nốt pha
Nốt son
Nốt la
Nốt si
Nốt đố
Màu đỏ
Màu vàng
Màu xanh dương
Màu xanh lá
Màu cam
Màu tím
Màu hồng
Màu nâu
Màu xám
Màu xanh nhạt
Ú òa!
Bé chạm để tìm bạn nhé!
Bạn ấy đói rồi. Bé cho bạn ăn nhé!
Ngon quá!
Con chó kêu gâu gâu.
Con mèo kêu meo meo.
Con vịt kêu cạp cạp.
Con gà kêu cục tác.
Con bò kêu ụm bò.
Con lợn kêu ụt ịt.
Con chim kêu chíp chíp.
Con ếch kêu ộp ộp.
Bạn nào kêu gâu gâu?
Bạn nào kêu meo meo?
Bạn nào kêu cạp cạp?
Bạn nào kêu cục tác?
Bạn nào kêu ụm bò?
Bạn nào kêu ụt ịt?
Bạn nào kêu chíp chíp?
Bạn nào kêu ộp ộp?
Cái nào to?
Cái nào nhỏ?
Đúng rồi, cái này to!
Đúng rồi, cái này nhỏ!
Hình tròn
Hình vuông
Hình tam giác
Hình trái tim
Hình ngôi sao
Bé kéo hình vào đúng chỗ nhé!
Bạn bị lấm bẩn rồi. Bé xoa để tắm cho bạn nhé!
Sạch quá rồi!
Bé chạm để xếp tháp nhé!
Tháp cao quá!
Đổ rồi!
Bé mời các bạn lên tàu nhé!
Tu tu! Tàu chạy rồi!
Mắt đâu?
Mũi đâu?
Miệng đâu?
Tai đâu?
Tay đâu?
Chân đâu?
Tóc đâu?
Đây là mắt.
Đây là mũi.
Đây là miệng.
Đây là tai.
Đây là tay.
Đây là chân.
Đây là tóc.
Bé chạm để ru các bạn ngủ nhé!
Chúc ngủ ngon!
Tìm bạn giống thế này nhé!
Giống nhau rồi!
Bé đưa ô tô về nhà nhé!
Về đến nhà rồi!
Qua đường cẩn thận nhé!
Câu con cá có đáp án đúng nhé!
Đập vào bạn chuột có đáp án đúng nhé!
Kéo rồi thả tay để bắn nhé!
Bé nối với cái bóng nhé!
Bé nối hai màu giống nhau nhé!
Bé nối quả với miếng đã cắt nhé!
Chưa phải rồi, bé thử lại nhé!
Màu đen.
Quả cam.
Quả dưa hấu.
Quả ki uy.
Quả thanh long.
Đi tắm cần những gì nhỉ?
Ăn cơm cần những gì nhỉ?
Trời lạnh cần những gì nhỉ?
Đi ngủ cần những gì nhỉ?
Đi học cần những gì nhỉ?
Vòi sen.
Xà phòng.
Khăn tắm.
Cái thìa.
Cái bát.
Cái đĩa.
Khăn quàng.
Găng tay.
Áo ấm.
Cái giường.
Gấu bông.
Cặp sách.
Bút chì.
Quyển sách.
Bạn gái.
Bạn trai.
Bé nối với các bạn gái nhé!
Bé nối với các bạn trai nhé!
Bé nối với các con vật nhé!
Bé nối với các loại quả nhé!`.split('\n');
/* mọi câu tiếng Việt cần thu cho góc học */
const tvSays=()=>{const L=[...VO];for(const c of TVCHU)L.push(`Đâu là chữ ${ONS[c]}?`,`Chữ ${ONS[c]}.`);for(const x of[...TV1,...TV2])L.push(cap1(x.f)+'.');for(const x of TV1)L.push(cap1(danh(x.w))+'.');for(const x of TV_CAU)L.push(x.s.replace('___',x.a));L.push(...TV_SX);L.push('Chọn chữ hoa đi với chữ này','Chọn chữ thường đi với chữ này','Đọc từ rồi chọn hình đúng');return[...new Set(L)]};
