# ⚡ CHARGE BUDDY

A beautiful, interactive EV charging station finder built with React, TypeScript, and Tailwind CSS. Find nearby charging stations, get personalized charging predictions, and navigate with Google Maps integration.

![CHARGE BUDDY Preview](https://via.placeholder.com/800x400/0f0f23/00ff88?text=CHARGE+BUDDY+Preview)

## ✨ Features

### 🚗 **Smart Vehicle Selection**
- **6 Vehicle Models**: Tata Nexon EV, MG ZS EV, Hyundai i20 EV, Ola S1 Pro, Ather 450X, Bajaj Chetak
- **Color-coded Categories**: Cars, Scooters, Bikes
- **Real-time Battery Info**: Capacity and range display
- **Interactive Selection**: Click to choose your vehicle

### 🗺️ **Location & Navigation**
- **Auto-detected Location**: Mumbai, India (simulated)
- **GPS Coordinates**: Real-time display
- **Google Maps Integration**: One-click directions to stations

### ⚡ **Charging Stations**
- **4 Nearby Stations**: With real-time availability
- **Detailed Information**: Cost per kWh, power output, solar indicators
- **Availability Status**: Available/Busy indicators
- **Solar Power Badges**: 🌞 for eco-friendly stations

### 📊 **Smart Predictions**
- **Personalized Calculations**: Based on your selected vehicle
- **Charging Cost**: ₹ estimates for 80% battery charge
- **Charging Time**: Minutes to full charge
- **Energy Requirements**: kWh calculations

### 🎨 **Beautiful UI/UX**
- **Glassmorphism Design**: Modern backdrop blur effects
- **Smooth Animations**: Fade-ins, slide transitions, hover effects
- **Gradient Backgrounds**: Dynamic color schemes
- **Responsive Layout**: Works on all devices
- **Professional Transitions**: Slide-based navigation

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd charge-buddy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5174
   ```

## 📱 User Flow

### Step 1: Vehicle Selection
1. Choose vehicle type: **🚗 Car**, **🛵 Scooter**, or **🏍️ Bike**
2. Select your specific model from the colorful grid
3. View battery capacity and range information

### Step 2: Find Stations
1. Click **"🔍 Find Stations"** button (enabled after vehicle selection)
2. Experience smooth slide transition to stations page

### Step 3: Explore Stations
1. Browse 4 nearby charging stations
2. View personalized charging predictions
3. Click **"🚗 Get Directions"** for Google Maps navigation
4. Use **"← Back"** button to return to selection

## 🛠️ Tech Stack

### Frontend Framework
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Custom CSS** - Advanced animations and effects
- **Glassmorphism** - Modern design techniques

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📁 Project Structure

```
charge-buddy/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── LocationDisplay.tsx
│   │   ├── StationCard.tsx
│   │   └── VehicleSelector.tsx
│   ├── App.tsx              # Main application component
│   ├── data.ts              # Mock data and calculations
│   ├── index.css            # Global styles & Tailwind
│   └── main.tsx             # Application entry point
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md               # This file
```

## 🎨 Design System

### Color Palette
- **Primary Green**: `#00ff88` (Electric charging theme)
- **Secondary Blue**: `#00d4ff` (Tech accent)
- **Accent Red**: `#ff6b6b` (Warnings/Errors)
- **Background**: Gradient from dark blue to purple
- **Vehicle Colors**: Unique colors for each vehicle model

### Typography
- **Font Family**: Inter (system font stack)
- **Sizes**: Responsive scaling from mobile to desktop
- **Weights**: 400, 600, 700, 800 for hierarchy

### Animations
- **Fade-ins**: Elements appear smoothly
- **Slide Transitions**: Professional page navigation
- **Hover Effects**: Interactive feedback
- **Particle Animation**: Floating background elements

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking (via TypeScript)
npm run build
```

## 📱 Mobile Responsiveness

- **Breakpoint**: Responsive grid layouts
- **Touch Interactions**: Optimized for mobile tapping
- **Scrollable Content**: Smooth scrolling on all devices
- **Hidden Scrollbars**: Clean, app-like appearance

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Static Hosting
The built files in `dist/` can be deployed to:
- **Vercel**
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**
- Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Icons**: Emoji and custom SVG icons
- **Colors**: Inspired by electric vehicle themes
- **Design**: Glassmorphism and modern UI trends
- **Animations**: Smooth CSS transitions and transforms

## 📞 Support

If you have any questions or issues:
- Open an issue on GitHub
- Check the development server logs for errors
- Ensure Node.js v16+ is installed

---

**Made with ❤️ for electric vehicle enthusiasts**

⚡ **CHARGE BUDDY** - Your electric journey companion ⚡