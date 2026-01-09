# 🎬 Movie Search App / Film Arama Uygulaması

[English](#english) | [Türkçe](#turkish)

---

<a name="english"></a>
## 🇬🇧 English

### 📖 About The Project

A modern movie search application built with React and Vite. Search for movies, view trending films, explore detailed information, cast members, and user reviews. This project uses the TMDB (The Movie Database) API to fetch real-time movie data.

### ✨ Features

- 🔥 **Trending Movies** - View today's most popular movies
- 🔍 **Movie Search** - Search for movies by title
- 🎯 **Movie Details** - Detailed information including ratings, genres, and runtime
- 👥 **Cast Information** - View cast members with photos
- 💬 **User Reviews** - Read movie reviews from other users
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎨 **Modern UI** - Beautiful gradient designs and smooth animations
- 🌐 **Lazy Loading** - Optimized code splitting for better performance

### 🛠️ Technologies Used

- **React 18** - UI library
- **React Router v6** - Routing and navigation
- **Vite** - Build tool and development server
- **Axios** - HTTP client for API requests
- **CSS Modules** - Scoped styling
- **TMDB API** - Movie data source

### 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Egemen-Yilmaz/goit-react-hw-05.git
cd goit-react-hw-05
```

2. Install dependencies:
```bash
npm install
```

3. Get your TMDB API key:
   - Create an account at [TMDB](https://www.themoviedb.org/)
   - Go to Settings → API
   - Copy your "API Read Access Token"

4. Add your API token to `src/services/tmdb-api.js`:
```javascript
const API_TOKEN = 'YOUR_API_TOKEN_HERE';
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and visit `http://localhost:5173`

### 🚀 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── App/            # Main app component
│   ├── Navigation/     # Navigation menu
│   ├── MovieList/      # Movie list with cards
│   ├── MovieCast/      # Cast information
│   ├── MovieReviews/   # User reviews
│   ├── Loader/         # Loading spinner
│   └── ErrorMessage/   # Error display
├── pages/              # Page components
│   ├── HomePage/       # Trending movies page
│   ├── MoviesPage/     # Search page
│   ├── MovieDetailsPage/ # Movie details
│   └── NotFoundPage/   # 404 page
├── services/           # API services
│   └── tmdb-api.js     # TMDB API functions
├── index.css           # Global styles
└── main.jsx            # App entry point
```

### 🎨 Design Features

- **Color Palette**: Purple-blue gradient theme
- **Responsive Grid**: Auto-adjusting movie cards
- **Smooth Animations**: Hover effects and transitions
- **Modern Typography**: Clean and readable fonts
- **Accessible**: Focus states and semantic HTML

### 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### 🌐 Demo

[Live Demo](https://your-demo-link.vercel.app) *(Add your deployment link)*

### 📄 License

This project is open source and available under the MIT License.

### 👤 Author

**Egemen Yılmaz**
- GitHub: [@Egemen-Yilmaz](https://github.com/Egemen-Yilmaz)

### 🙏 Acknowledgments

- Movie data provided by [TMDB](https://www.themoviedb.org/)
- Icons and emojis for enhanced UI
- React community for excellent documentation

---

<a name="turkish"></a>
## 🇹🇷 Türkçe

### 📖 Proje Hakkında

React ve Vite ile geliştirilmiş modern bir film arama uygulaması. Film arayın, trend filmleri görüntüleyin, detaylı bilgiler, oyuncu kadrosu ve kullanıcı yorumlarını keşfedin. Bu proje, gerçek zamanlı film verilerini almak için TMDB (The Movie Database) API'sini kullanır.

### ✨ Özellikler

- 🔥 **Trend Filmler** - Günün en popüler filmlerini görüntüleyin
- 🔍 **Film Arama** - Başlığa göre film arayın
- 🎯 **Film Detayları** - Puanlar, türler ve süre dahil detaylı bilgiler
- 👥 **Oyuncu Bilgileri** - Fotoğraflarıyla birlikte oyuncu kadrosunu görün
- 💬 **Kullanıcı Yorumları** - Diğer kullanıcıların film yorumlarını okuyun
- 📱 **Responsive Tasarım** - Tüm cihazlarda mükemmel çalışır
- ⚡ **Hızlı Performans** - Vite ile ultra hızlı geliştirme
- 🎨 **Modern Arayüz** - Güzel gradient tasarımlar ve akıcı animasyonlar
- 🌐 **Lazy Loading** - Daha iyi performans için optimize edilmiş kod bölme

### 🛠️ Kullanılan Teknolojiler

- **React 18** - UI kütüphanesi
- **React Router v6** - Yönlendirme ve navigasyon
- **Vite** - Build aracı ve geliştirme sunucusu
- **Axios** - API istekleri için HTTP istemcisi
- **CSS Modules** - Kapsamlı stil yönetimi
- **TMDB API** - Film veri kaynağı

### 📦 Kurulum

1. Repoyu klonlayın:
```bash
git clone https://github.com/Egemen-Yilmaz/goit-react-hw-05.git
cd goit-react-hw-05
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. TMDB API anahtarınızı alın:
   - [TMDB](https://www.themoviedb.org/) sitesinde hesap oluşturun
   - Ayarlar → API bölümüne gidin
   - "API Read Access Token" değerini kopyalayın

4. API token'ınızı `src/services/tmdb-api.js` dosyasına ekleyin:
```javascript
const API_TOKEN = 'BURAYA_API_TOKEN_EKLEYIN';
```

5. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

6. Tarayıcınızı açın ve `http://localhost:5173` adresine gidin

### 🚀 Production için Build

```bash
npm run build
```

Production için hazır dosyalar `dist` klasöründe olacaktır.

### 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
│   ├── App/            # Ana uygulama bileşeni
│   ├── Navigation/     # Navigasyon menüsü
│   ├── MovieList/      # Kartlar ile film listesi
│   ├── MovieCast/      # Oyuncu bilgileri
│   ├── MovieReviews/   # Kullanıcı yorumları
│   ├── Loader/         # Yükleme göstergesi
│   └── ErrorMessage/   # Hata gösterimi
├── pages/              # Sayfa bileşenleri
│   ├── HomePage/       # Trend filmler sayfası
│   ├── MoviesPage/     # Arama sayfası
│   ├── MovieDetailsPage/ # Film detayları
│   └── NotFoundPage/   # 404 sayfası
├── services/           # API servisleri
│   └── tmdb-api.js     # TMDB API fonksiyonları
├── index.css           # Global stiller
└── main.jsx            # Uygulama giriş noktası
```

### 🎨 Tasarım Özellikleri

- **Renk Paleti**: Mor-mavi gradient tema
- **Responsive Grid**: Otomatik ayarlanan film kartları
- **Akıcı Animasyonlar**: Hover efektleri ve geçişler
- **Modern Tipografi**: Temiz ve okunabilir fontlar
- **Erişilebilir**: Focus durumları ve semantik HTML

### 📝 Kullanılabilir Scriptler

- `npm run dev` - Geliştirme sunucusunu başlat
- `npm run build` - Production için build al
- `npm run preview` - Production build önizleme
- `npm run lint` - ESLint çalıştır

### 🌐 Demo

[Canlı Demo](https://your-demo-link.vercel.app) *(Deployment linkinizi ekleyin)*

### 📄 Lisans

Bu proje açık kaynaklıdır ve MIT Lisansı altında mevcuttur.

### 👤 Yazar

**Egemen Yılmaz**
- GitHub: [@Egemen-Yilmaz](https://github.com/Egemen-Yilmaz)

### 🙏 Teşekkürler

- Film verileri [TMDB](https://www.themoviedb.org/) tarafından sağlanmaktadır
- Geliştirilmiş UI için ikonlar ve emojiler
- Mükemmel dokümantasyon için React topluluğu

---

## 📸 Screenshots / Ekran Görüntüleri

### Home Page / Ana Sayfa
![Home Page](screenshots/home.png)

### Search Page / Arama Sayfası
![Search](screenshots/search.png)

### Movie Details / Film Detayları
![Details](screenshots/details.png)

---

## 🤝 Contributing / Katkıda Bulunma

Contributions, issues, and feature requests are welcome!

Katkılar, sorunlar ve özellik istekleri memnuniyetle karşılanır!

---

Made with ❤️ and React
