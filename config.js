/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Thu Quỳnh ",
  brideName: "Anh Tuấn ",

  weddingDate: "11/28/2025  16:30:00",
  location: "Tổ 8, phường Bình Thuận, tỉnh Tuyên Quang ",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/PLgNzsATPzr9uJkV8",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d1335.8953640825648!2d105.21988821690394!3d21.72598538930148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1zVOG7lSA4LCBwaMaw4budbmcgQsOsbmggVGh14bqtbiwgdOG7iW5oIFR1ecOqbiBRdWFuZyA!5e1!3m2!1svi!2s!4v1762971883622!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/F1rHsOmPOAs",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Anh Tuấn",
      parents: "Bố: Vũ Nam Phương<br>Mẹ: Phạm Thị Bình",
      address: "Địa chỉ: tổ 7 phường Minh Xuân, Tỉnh Tuyên Quang	"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Thu Quỳnh ",
      parents: "Bố: Lưu Văn Đá<br>Mẹ: Hoàng Thị Nga",
      address: "Địa chỉ:Tổ 8, phường Bình Thuận, tỉnh Tuyên Quang  "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "VU ANH TUAN ", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "LUU THI QUYNH", info: "Chân thành cảm ơn"}
  ],
};
