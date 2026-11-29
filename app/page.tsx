import { ActivityDialog } from './activity-dialog';
import { BookingForm } from './booking-form';
import { GuestChat } from './guest-chat';
import { ImageLightbox } from './image-lightbox';
import { StoryDialog } from './story-dialog';
import { TourCarousel } from './tour-carousel';
import { TOUR_PRICE, TourDialog } from './tour-dialog';
import { VideoReels } from './video-reels';
import blog1Caption from '../src/blogs/blog1/blog1.txt?raw';
import blog2Caption from '../src/blogs/blog2/blog2.txt?raw';
import blog3Caption from '../src/blogs/blog3/blog3.txt?raw';
import blog4Caption from '../src/blogs/blog4/blog4.txt?raw';

const galleryImages = [
  ...Array.from({ length: 15 }, (_, index) => `new/${String(index + 1).padStart(2, '0')}.jpg`),
  'blogs/blog1/791738544_122135353383352085_6547678781794261905_n.jpg', 'blogs/blog1/791738544_122135354385352085_6679969267739404664_n.jpg', 'blogs/blog1/791890187_122135354067352085_2320784067566839605_n.jpg', 'blogs/blog1/791996883_122135354763352085_6835726384657420363_n.jpg', 'blogs/blog1/792091171_122135355099352085_5796572665175687647_n.jpg', 'blogs/blog1/792506782_122135354481352085_4656047890465365277_n.jpg', 'blogs/blog1/792506786_122135353341352085_8685687830757324677_n.jpg', 'blogs/blog1/792766687_122135353647352085_4780492960323049505_n.jpg', 'blogs/blog1/792915460_122135354019352085_4570101446555961538_n.jpg', 'blogs/blog1/793002147_122135353965352085_537530233104752117_n.jpg', 'blogs/blog1/793002160_122135354259352085_370011358849754404_n.jpg', 'blogs/blog1/793245570_122135353911352085_4462698375335025166_n.jpg', 'blogs/blog1/794096104_122135353293352085_3917906467708614974_n.jpg', 'blogs/blog1/796332340_122135353461352085_2630398348386934461_n.jpg',
  'blogs/blog2/792766684_122135591589352085_235097256750071410_n.jpg', 'blogs/blog2/792915448_122135591919352085_2151498709929845204_n.jpg', 'blogs/blog2/793002157_122135591319352085_5271370120441148065_n.jpg', 'blogs/blog2/793245567_122135591427352085_2080649044069938867_n.jpg', 'blogs/blog2/793245575_122135591835352085_778742561166222446_n.jpg', 'blogs/blog2/794144776_122135591373352085_1345928345854646588_n.jpg', 'blogs/blog2/798743939_122135591469352085_2855742433634961013_n.jpg',
  'blogs/blog3/792705582_122135975319352085_5755501330749458011_n.jpg', 'blogs/blog3/794725595_122135975499352085_2128921241564406758_n.jpg', 'blogs/blog3/795235453_122135975403352085_8943296675818765867_n.jpg', 'blogs/blog3/798080180_122135975673352085_3789682076064929711_n.jpg', 'blogs/blog3/798215738_122135975721352085_7348984584942084897_n.jpg', 'blogs/blog3/799085903_122135975361352085_7770822083023284784_n.jpg',
  'more_gallery/2aOboQxhIp1Hi7HLi2t4ZSpW9IPbuJDjdiKs20B6.jpg', 'more_gallery/2aOboQxhImHHDxKlhJdJsy4Nmc6VjN6vpBQAaWKe.jpg', 'more_gallery/2aOboQxhIlnNZrpu95bke7wy1Dk3LYh0Yup0Vx5s.jpg',
];

const roomTypes: { name: string; spec: string; description: string; details: string[]; image?: string }[] = [
  {
    name: 'Bungalow đồi chè',
    spec: '10 căn · 35m²',
    description: 'Mỗi căn là một tác phẩm từ vật liệu tái chế, nhìn thẳng ra những đồi chè bát úp.',
    details: ['5 căn 1 giường lớn 2m × 2,2m, cho cặp đôi hoặc gia đình nhỏ', '5 căn 2 giường 1,6m × 2m, cho nhóm bạn hoặc gia đình', 'Đệm và gối chuẩn khách sạn 5 sao'],
    image: '/images/gallery/new/04.jpg',
  },
  {
    name: 'Khu nhà sàn ao',
    spec: '250m² · tối đa 30 khách',
    description: 'Tầng 1 là quầy đón khách, nhà hàng và quán café. Tầng 2 là không gian ngủ tập thể cho đoàn trải nghiệm, phượt hoặc teambuilding.',
    details: ['Tính giá theo giường 1m hoặc 1,6m', 'Sức chứa tối đa 30 khách'],
    image: '/images/gallery/new/09.jpg',
  },
  {
    name: 'Bungalow giữa hồ',
    spec: '1 căn · 35m²',
    description: 'Căn nhà nằm giữa lòng hồ, mái kính trong suốt để ngắm trăng sao ngay trên giường.',
    details: ['Tầm nhìn bao quát mặt hồ', 'Có thể ngồi trên mái nhà hóng gió đêm', 'Tiêu chuẩn 2 khách'],
  },
  {
    name: 'Khu nhà cổ',
    spec: '2 căn · 2 giường 1,6m × 2m',
    description: 'Kiến trúc cổ truyền ấm cúng và hoài niệm, hợp với gia đình hoặc nhóm bạn 4–6 người.',
    details: ['Mỗi căn 2 giường lớn 1,6m × 2m', 'Tiêu chuẩn 4 khách'],
  },
  {
    name: 'Khu nhà sàn đồi',
    spec: 'Nguyên căn · 2 tầng · 120m²/tầng',
    description: 'Thuê trọn căn cho nhóm 10–12 khách, tầm nhìn cao thoáng và không gian sinh hoạt chung để ngắm sao đêm.',
    details: ['Thuê nguyên căn', 'Tiêu chuẩn 10 khách, tối đa 12 khách'],
  },
];

const reels = [
  {
    src: '/videos/sunrise-tea-hill.mp4',
    poster: '/videos/sunrise-poster.jpg',
    title: 'Bình minh trên đồi chè',
    caption: 'Mặt trời lên sau biển mây, ngay điểm dừng của tour sáng.',
    duration: '0:20',
  },
  {
    src: '/videos/hidden-gems-tour.mp4',
    poster: '/videos/hidden-gems-poster.jpg',
    title: 'Cung đường off-road và thác nước',
    caption: 'Xe điện 3 bánh băng qua đồi chè, ghé những góc ít người biết.',
    duration: '1:27',
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#noi-dung">
        Bỏ qua điều hướng
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Long Cốc Recycling Home">
          <span className="brand-logo" aria-hidden="true" />
          <span className="brand-name">Long Cốc<br />Recycling Home</span>
        </a>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          <a href="#cau-chuyen">Câu chuyện</a>
          <a href="#phong">Phòng</a>
          <a href="#trai-nghiem">Tour 2H</a>
          <a href="#video">Video</a>
          <a href="#am-thuc">Ẩm thực</a>
          <a href="#gia">Giá</a>
          <a href="#vi-tri">Vị trí</a>
          <a href="#gallery">Gallery</a>
        </nav>

        <a className="header-cta" href="#dat-phong">
          Đặt phòng <span aria-hidden="true">↗</span>
        </a>
      </header>

      <nav className="mobile-nav" aria-label="Điều hướng trên điện thoại">
        <a href="#cau-chuyen">Câu chuyện</a>
        <a href="#phong">Phòng</a>
        <a href="#trai-nghiem">Tour 2H</a>
        <a href="#video">Video</a>
        <a href="#am-thuc">Ẩm thực</a>
        <a href="#gia">Giá</a>
        <a href="#vi-tri">Vị trí</a>
        <a href="#gallery">Gallery</a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy" id="noi-dung">
          <p className="eyebrow"><span /> Homestay tái chế · Đồi chè Long Cốc</p>
            <h1>Ở giữa những<br />đồi chè<br /><em>đang thở.</em></h1>
          <p className="hero-lead">
            Một ngôi nhà nhỏ được tạo nên từ những vật liệu có vòng đời mới —
            để bạn nghỉ chậm, uống trà và thức dậy cùng màu xanh Long Cốc.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#phong">Khám phá không gian <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#dat-phong">Gửi yêu cầu đặt phòng <span aria-hidden="true">↗</span></a>
          </div>
          <dl className="hero-facts" aria-label="Điểm nổi bật">
            <div><dt>10.000m²</dt><dd>Đồi chè, cây xanh<br />và hồ tự nhiên</dd></div>
            <div><dt>Kỷ lục Guinness</dt><dd>Nhiều đồ tái chế<br />nhất Việt Nam</dd></div>
            <div><dt>5 khu</dt><dd>Bungalow, nhà cổ<br />và nhà sàn</dd></div>
          </dl>
        </div>

        <figure className="hero-visual">
          <div className="image-frame">
            <ImageLightbox className="hero-photo" src="/images/long-coc/section1.jpg" alt="Không gian nghỉ tại Long Cốc Recycling Home" />
          </div>
          <figcaption>
            <span>Long Cốc Recycling Home</span>
            <span>Đồi chè Long Cốc</span>
          </figcaption>
        </figure>
      </section>

      <section className="intro-strip" id="cau-chuyen" aria-label="Tinh thần của ngôi nhà">
        <p>Nhặt lại vật liệu</p><span aria-hidden="true">✦</span>
        <p>Giữ lại ký ức</p><span aria-hidden="true">✦</span>
        <p>Mở ra một nơi để nghỉ</p>
      </section>

      <section className="story-section section-pad" aria-labelledby="story-title">
        <p className="section-index">01 · Câu chuyện</p>
        <div className="story-grid">
          <h2 id="story-title">Một ngôi nhà có nhiều hơn một vòng đời.</h2>
          <div className="story-copy">
            <p className="story-lead">
              Một nơi để những vật liệu cũ được trao thêm công năng — và một chuyến đi được trao thêm nhiều khoảng thở.
            </p>
            <p>
              Giữa đồi chè Long Cốc, những chai lọ, cánh cửa cũ và mảng vật liệu từng bị bỏ quên được ghép lại thành một không gian có ký ức.
            </p>
            <p>Long Cốc Recycling Home được Kỷ lục Guinness Việt Nam ghi nhận là Khu nghỉ dưỡng xanh có nhiều đồ tái chế nhất Việt Nam.</p>
            <p className="story-note">Tái sử dụng · Sống chậm · Gần thiên nhiên</p>
          </div>
        </div>
      </section>

      <section className="rooms-section section-pad" id="phong" aria-labelledby="rooms-title">
        <div className="section-heading">
          <p className="section-index">02 · Không gian nghỉ</p>
          <h2 id="rooms-title">Mỗi căn phòng,<br /><em>một khoảng xanh riêng.</em></h2>
          <p className="section-intro">
            Năm khu lưu trú trên hơn 10.000m² đồi chè, cây xanh và hồ nước, cho cặp đôi, gia đình đến những đoàn đông người.
          </p>
        </div>
        <ul className="room-types" aria-label="Các khu lưu trú">
          {roomTypes.map((room) => (
            <li className="room-type" key={room.name}>
              {room.image && (
                <ImageLightbox className="room-type-image" src={room.image} alt={room.name} style={{ backgroundImage: `url("${room.image}")` }} />
              )}
              <div className="room-type-copy">
                <h3>{room.name}</h3>
                <p className="room-type-spec">{room.spec}</p>
                <p>{room.description}</p>
                <ul>
                  {room.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <div className="rooms-amenities">
          <div>
            <h3>Bể bơi sỏi tự nhiên</h3>
            <p>Lát hoàn toàn bằng sỏi mịn, nước xử lý bằng công nghệ điện phân muối an toàn cho da. Mở cửa 07:00 – 20:00.</p>
          </div>
          <div>
            <h3>Hồ nước giữa khu nghỉ</h3>
            <p>Chèo kayak, đạp vịt, dạo bè nổi và khu câu cá thư giãn cho các cần thủ.</p>
          </div>
          <div>
            <h3>Ăn sáng theo set</h3>
            <p>Đã gồm trong giá phòng. Nhà hàng phục vụ bữa trưa và tối với món Mường Long Cốc và món fusion (có thu phí).</p>
          </div>
          <a className="button button-primary" href="#gia">Xem bảng giá phòng <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="tour-section section-pad" id="trai-nghiem" aria-labelledby="tour-title">
        <div className="tour-heading">
          <div>
            <p className="section-index">03 · Tour trải nghiệm</p>
            <h2 id="tour-title">Long Cốc<br /><em>trong hai giờ.</em></h2>
          </div>
          <div className="tour-heading-copy">
            <p>Off-road đồi chè bằng xe điện 3 bánh, đón bình minh, hoàng hôn hoặc săn Ngân Hà.</p>
            <span>Xuất phát và kết thúc ngay tại Long Cốc Recycling Home, cùng hướng dẫn viên địa phương.</span>
          </div>
        </div>

        <div className="tour-showcase">
          <div className="tour-image-wrap">
            <TourCarousel
              images={[
                { src: '/images/tour/offroad-3.jpg', alt: 'Xe off-road chở khách qua đồi chè Long Cốc', label: 'Off-road' },
                { src: '/images/tour/sunrise.jpg', alt: 'Bình minh trên đồi chè Long Cốc', label: 'Bình minh' },
                { src: '/images/tour/sunset.jpg', alt: 'Hoàng hôn tại Long Cốc', label: 'Hoàng hôn' },
                { src: '/images/gallery/new/05.jpg', alt: 'Ngắm Dải Ngân Hà trên đồi Long Cốc', label: 'Dải Ngân Hà' },
                { src: '/images/tour/offroad-4.jpg', alt: 'Xe off-road giữa những luống chè', label: 'Đồi chè' },
              ]}
            />
            <dl className="tour-facts" aria-label="Thông tin chung của tour">
              <div><dt>Thời lượng</dt><dd>2 giờ</dd></div>
              <div><dt>Giá tour</dt><dd>{TOUR_PRICE}</dd></div>
              <div><dt>Phương tiện</dt><dd>Xe điện 3 bánh off-road</dd></div>
            </dl>
          </div>

          <div className="tour-options">
            <TourDialog
              eyebrow="Lựa chọn 01 · Bình minh"
              title="Ngắm bình minh & off-road đồi chè"
              time="05:30 – 07:30"
              note="Đẹp nhất vào mùa sương mây bồng bềnh."
              overview="Thức dậy sớm để ngắm đồi chè Long Cốc lúc bình minh. Chuyến đi ngắn đưa bạn qua những lối mòn giữa nương chè, đến các điểm ngắm cảnh đẹp và hòa mình vào khung cảnh làng quê."
              steps={[
                { time: '05:30', title: 'Tập trung tại Recycling Home', description: 'Gặp hướng dẫn viên địa phương và chuẩn bị cho hành trình săn bình minh.' },
                { time: '05:45', title: 'Off-road khám phá đồi chè', description: 'Vi vu trên xe điện 3 bánh len lỏi qua những nương chè, chinh phục các lối mòn mộc mạc và ngắm những đồi chè bát úp nhấp nhô.' },
                { time: '06:15', title: 'Đi bộ đón bình minh, chụp ảnh', description: 'Tản bộ lên điểm ngắm cảnh để đón những tia nắng đầu tiên xuyên qua lớp sương mờ trên thảm chè.' },
                { time: '06:45', title: 'Khám phá nương chè', description: 'Hít thở không khí trong lành của vùng núi cao và tìm hiểu công việc của người dân bản địa.' },
                { time: '07:15', title: 'Ăn sáng & thưởng trà', description: 'Trở về Recycling Home dùng bữa sáng mang hương vị bản địa và nhâm nhi tách trà Long Cốc.' },
                { time: '07:30', title: 'Kết thúc tour', description: 'Kết thúc hành trình tại Recycling Home.' },
              ]}
              highlights={[
                'Bình minh trên danh thắng đồi chè Long Cốc',
                'Off-road bằng xe điện 3 bánh thân thiện với môi trường',
                'Lối mòn ẩn hiện trong nương chè',
                'Ảnh đẹp vào khung giờ vàng',
                'Trà Long Cốc hái và pha tại chỗ',
              ]}
            />
            <TourDialog
              eyebrow="Lựa chọn 02 · Hoàng hôn"
              title="Ngắm hoàng hôn & off-road đồi chè"
              time="16:00 – 18:00"
              note="Giờ khởi hành có thể linh hoạt theo mùa và thời điểm mặt trời lặn."
              overview="Một buổi chiều thong thả trên đồi chè Long Cốc: off-road qua những đồi bát úp bằng xe điện 3 bánh, đi bộ giữa nương chè và khép lại bằng hoàng hôn giờ vàng. Không cần dậy sớm."
              steps={[
                { time: '16:00', title: 'Tập trung tại Recycling Home', description: 'Gặp hướng dẫn viên địa phương và bắt đầu hành trình buổi chiều.' },
                { time: '16:15', title: 'Off-road khám phá đồi chè', description: 'Băng qua nương chè và làng quê yên bình trên những cung đường off-road mộc mạc.' },
                { time: '16:45', title: 'Khám phá nương chè', description: 'Tản bộ giữa các đồi chè, ngắm toàn cảnh và tìm hiểu nhịp sống làm nông của người dân địa phương.' },
                { time: '17:15', title: 'Ngắm hoàng hôn & giờ vàng', description: 'Đến điểm ngắm cảnh đẹp để nhìn mặt trời khuất dần sau rặng núi chè, thời điểm đẹp nhất để chụp ảnh.' },
                { time: '17:45', title: 'Trở về Recycling Home', description: 'Chuyến xe thư thả quay về, ngắm đồi chè lúc chạng vạng.' },
                { time: '18:00', title: 'Kết thúc tour', description: 'Kết thúc hành trình tại Recycling Home.' },
              ]}
              highlights={[
                'Hoàng hôn trên đồi chè Long Cốc',
                'Không cần dậy sớm',
                'Off-road bằng xe điện 3 bánh thân thiện với môi trường',
                'Ảnh đẹp vào giờ vàng',
                'Cuộc sống làng quê và nét đẹp lao động của người bản địa',
              ]}
              brochure={{ src: '/images/tour/sunset-offroad-brochure.jpg', alt: 'Tờ giới thiệu tour hoàng hôn và off-road đồi chè Long Cốc' }}
            />
            <TourDialog
              eyebrow="Lựa chọn 03 · Ngân Hà"
              title="Tour săn Dải Ngân Hà"
              time="20:00 – 22:00"
              note="Tour phụ thuộc điều kiện trời trong, không trăng hoặc trăng mờ. Khả năng quan sát Dải Ngân Hà không được bảo đảm khi thời tiết thay đổi."
              steps={[
                { time: '20:00 – 20:20', title: 'Xuyên đêm lên đỉnh Long Cốc', description: 'Tập trung cùng hướng dẫn viên, nhận đèn pin và hướng dẫn an toàn trước khi di chuyển lên đồi.' },
                { time: '20:20 – 21:20', title: 'Chiêm ngưỡng bầu trời sao', description: 'Quan sát bầu trời đêm và, khi điều kiện thuận lợi, được hỗ trợ định vị, chụp ảnh hoặc quay phim phơi sáng Dải Ngân Hà.' },
                { time: '21:20 – 22:00', title: 'Đồ uống dưới ánh sao', description: 'Thưởng thức beer, cocktail hoặc mocktail, nghe chuyện về các chòm sao rồi di chuyển xuống đồi.' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="video-section section-pad" id="video" aria-labelledby="video-title">
        <div className="video-heading">
          <p className="section-index section-index-light">04 · Video</p>
          <h2 id="video-title">Xem Long Cốc<br /><em>trước khi đến.</em></h2>
          <p>Những thước phim quay tại đồi chè và trên cung đường tour. Bấm vào video để xem, video chỉ tải khi bạn bấm phát.</p>
        </div>
        <VideoReels reels={reels} />
      </section>

      <section className="food-section section-pad" id="am-thuc" aria-labelledby="food-title">
        <ImageLightbox className="food-main-image" src="/images/long-coc/meal.jpg" alt="Món ăn tại Long Cốc" />
        <div className="food-copy">
          <p className="section-index section-index-light">05 · Ẩm thực</p>
          <h2 id="food-title">Một bữa ăn,<br /><em>một chiều chậm.</em></h2>
          <p>
            Thực đơn tại Long Cốc là một phần của chuyến đi: những món ăn và đồ uống để bạn ngồi lâu hơn, trò chuyện nhiều hơn, ngắm màu chè đổi theo nắng.
          </p>
          <div className="food-gallery" aria-label="Một số món ăn tại Long Cốc">
            <ImageLightbox className="food-gallery-image food-gallery-image-two" src="/images/long-coc/meal-2.jpg" alt="Món ăn Long Cốc số 1" />
            <ImageLightbox className="food-gallery-image food-gallery-image-three" src="/images/long-coc/meal-3.jpg" alt="Món ăn Long Cốc số 2" />
            <ImageLightbox className="food-gallery-image food-gallery-image-four" src="/images/long-coc/meal-4.jpg" alt="Món ăn Long Cốc số 3" />
            <ImageLightbox className="food-gallery-image food-gallery-image-five" src="/images/long-coc/meal-5.jpg" alt="Món ăn Long Cốc số 4" />
            <ImageLightbox className="food-gallery-image food-gallery-image-six" src="/images/long-coc/meal-6.jpg" alt="Món ăn Long Cốc số 5" />
            <ImageLightbox className="food-gallery-image food-gallery-image-seven" src="/images/long-coc/meal-7.jpg" alt="Món ăn Long Cốc số 6" />
          </div>
          <div className="menu-previews" aria-label="Ảnh thực đơn Long Cốc">
            <ImageLightbox className="menu-preview menu-preview-one" src="/images/long-coc/menu-new-1.jpg" alt="Thực đơn: Set Việt, set chay và mẹt đồ nướng" />
            <ImageLightbox className="menu-preview menu-preview-two" src="/images/long-coc/menu-new-2.jpg" alt="Thực đơn: lẩu, tiềm, mâm cỗ Long Cốc và món lai rai" />
            <ImageLightbox className="menu-preview menu-preview-three" src="/images/long-coc/menu-new-3.jpg" alt="Thực đơn đồ uống" />
          </div>
          <ul className="food-prices" aria-label="Giá tham khảo">
            <li><span>Set Việt</span><b>200k – 250k / người</b></li>
            <li><span>Mẹt đồ nướng, lẩu Long Cốc</span><b>480k / 2 người · 850k / 4 người</b></li>
            <li><span>Mâm cỗ Long Cốc</span><b>1.500k / 6 người</b></li>
            <li><span>Cà phê, trà, sinh tố</span><b>từ 35k</b></li>
          </ul>
          <p className="food-note">Bấm vào từng trang để xem thực đơn đầy đủ, hoặc <a href="/menu-long-coc.pdf" target="_blank" rel="noreferrer">tải thực đơn PDF</a>.</p>
        </div>
      </section>

      <section className="pricing-section section-pad" id="gia" aria-labelledby="pricing-title">
        <div className="pricing-heading">
          <p className="section-index section-index-light">06 · Giá phòng</p>
          <h2 id="pricing-title">Rõ ràng trước<br />khi bạn lên đường.</h2>
        </div>
        <ul className="price-table" aria-label="Bảng giá phòng">
          <li className="price-row">
            <div><b>Khu nhà sàn Ao</b><span>250m² · tối đa 30 khách · tính giá theo giường</span></div>
            <div className="price-values"><strong>350.000đ / giường 1m</strong><strong>600.000đ / giường 1,6m (2 khách)</strong></div>
          </li>
          <li className="price-row">
            <div><b>Bungalow đồi chè · 1 giường</b><span>5 căn · 35m² · giường 2m × 2,2m · tiêu chuẩn 2 khách</span></div>
            <div className="price-values"><strong>1.500.000đ / 2 khách</strong></div>
          </li>
          <li className="price-row">
            <div><b>Bungalow đồi chè · 2 giường</b><span>5 căn · 35m² · 2 giường 1,6m × 2m · tiêu chuẩn 4 khách</span></div>
            <div className="price-values"><strong>2.100.000đ / 4 khách</strong></div>
          </li>
          <li className="price-row">
            <div><b>Khu nhà cổ</b><span>2 căn · 2 giường 1,6m × 2m · tiêu chuẩn 4 khách</span></div>
            <div className="price-values"><strong>1.650.000đ / 4 khách</strong></div>
          </li>
          <li className="price-row">
            <div><b>Bungalow giữa hồ</b><span>35m² · mái kính ngắm sao · tiêu chuẩn 2 khách</span></div>
            <div className="price-values"><strong>1.600.000đ / 2 khách</strong></div>
          </li>
          <li className="price-row">
            <div><b>Khu nhà sàn đồi</b><span>2 tầng · 120m² · tiêu chuẩn 10–12 khách</span></div>
            <div className="price-values"><strong>4.200.000đ / 10 khách</strong></div>
          </li>
          <li className="price-note">Giá niêm yết, đã bao gồm ăn sáng. Phụ thu Bungalow và Nhà cổ: 300.000đ / khách, tối đa 4 khách / phòng.</li>
        </ul>
      </section>

      <section className="location-section section-pad" id="vi-tri" aria-labelledby="location-title">
        <div className="location-copy">
          <p className="section-index">07 · Vị trí</p>
          <h2 id="location-title">Tìm về vùng đồi chè Long Cốc.</h2>
          <p>
            Mở bản đồ để nhận chỉ đường trực tiếp đến Long Cốc Recycling Home.
          </p>
          <a className="location-link" href="https://maps.app.goo.gl/QLFe5JZVfRAG4nDJ6?g_st=ac" target="_blank" rel="noreferrer">
            Mở chỉ đường trên Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="map-frame">
          <iframe
            title="Bản đồ Long Cốc Recycling Home"
            src="https://www.google.com/maps?q=Long+Coc+Recycling+Home,+B%C3%B4ng,+2,+Long+C%E1%BB%91c,+Ph%C3%BA+Th%E1%BB%8D+290000&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p>Điểm ghim Long Cốc Recycling Home.</p>
        </div>
      </section>

      <section className="booking-section section-pad" id="dat-phong" aria-labelledby="booking-title">
        <div className="booking-heading">
          <p className="section-index">08 · Đặt phòng</p>
          <h2 id="booking-title">Bạn chọn ngày.<br /><em>Chúng tôi chuẩn bị trà.</em></h2>
          <p>Gửi yêu cầu để Long Cốc kiểm tra phòng trống và chuẩn bị cho chuyến nghỉ của bạn.</p>
        </div>
        <BookingForm />
      </section>

      <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <p className="section-index">09 · Gallery</p>
          <h2 id="gallery-title">Những khoảnh khắc<br /><em>ở Long Cốc.</em></h2>
        </div>
        <details className="gallery-disclosure">
          <summary><span>Xem ảnh trong Gallery</span><b aria-hidden="true">+</b></summary>
          <div className="gallery-grid" aria-label="Thư viện ảnh blog Long Cốc">
            {galleryImages.map((image) => (
              <figure className="gallery-item" key={image}>
                <ImageLightbox className="gallery-image" src={`/images/gallery/${image}`} alt="Khoảnh khắc tại Long Cốc" style={{ backgroundImage: `url("/images/gallery/${image}")` }} />
              </figure>
            ))}
          </div>
        </details>
        <details className="journal-disclosure">
          <summary>
            <span><strong>Nhật ký Long Cốc</strong><small>Bốn câu chuyện nhỏ từ ngôi nhà và vùng đồi chè</small></span>
            <b aria-hidden="true">+</b>
          </summary>
          <div className="journal-grid">
            <article className="journal-card">
              <div className="journal-image experience-image-materials" aria-hidden="true" />
              <StoryDialog number="01" kicker="Vòng đời mới" title="Vẻ đẹp của những điều được làm lại." caption={blog1Caption} />
            </article>
            <article className="journal-card">
              <div className="journal-image experience-image-stream" aria-hidden="true" />
              <StoryDialog number="02" kicker="Giữa thiên nhiên" title="Dòng suối và bình yên." caption={blog2Caption} />
            </article>
            <article className="journal-card">
              <div className="journal-image experience-image-reborn" aria-hidden="true" />
              <StoryDialog number="03" kicker="Những bông hoa không héo" title="Câu chuyện sống lại của rác." caption={blog3Caption} />
            </article>
            <article className="journal-card">
              <div className="journal-image experience-image-symphony" aria-hidden="true" />
              <StoryDialog
                number="04"
                kicker="Reduce – Reuse – Recycle"
                title="Bản giao hưởng của tái chế và thiên nhiên mộc mạc."
                caption={blog4Caption}
                images={[
                  { src: '/images/gallery/blogs/blog4/family-meal.jpg', alt: 'Gia đình dùng bữa dưới mái hoa tái chế' },
                  { src: '/images/gallery/blogs/blog4/aerial.jpg', alt: 'Toàn cảnh bungalow và bể bơi giữa đồi chè' },
                ]}
              />
            </article>
          </div>
        </details>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand"><span className="footer-logo" aria-hidden="true" /><strong>Long Cốc<br />Recycling Home</strong></div>
          <p>© Long Cốc Recycling Home · Bản quyền web: <a href="https://eastbase.space/" target="_blank" rel="noreferrer">eastbase</a></p>
          <div className="footer-contact">
            <a href="https://www.facebook.com/profile.php?id=61590562556980" target="_blank" rel="noreferrer">Facebook Long Cốc</a>
            <a href="https://zalo.me/0388005474" target="_blank" rel="noreferrer">Zalo: 0388 005 474</a>
            <a href="tel:0388005474">Gọi: 0388 005 474</a>
          </div>
        </div>
      </footer>
      <ActivityDialog />
      <GuestChat />
    </main>
  );
}
