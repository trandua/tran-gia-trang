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
Kỷ lục mới!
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
Màu xanh nhạt`.split('\n');
/* mọi câu tiếng Việt cần thu cho góc học */
const tvSays=()=>{const L=[...VO];for(const c of TVCHU)L.push(`Đâu là chữ ${ONS[c]}?`,`Chữ ${ONS[c]}.`);for(const x of[...TV1,...TV2])L.push(cap1(x.f)+'.');for(const x of TV1)L.push(cap1(danh(x.w))+'.');for(const x of TV_CAU)L.push(x.s.replace('___',x.a));L.push(...TV_SX);L.push('Chọn chữ hoa đi với chữ này','Chọn chữ thường đi với chữ này','Đọc từ rồi chọn hình đúng');return[...new Set(L)]};
