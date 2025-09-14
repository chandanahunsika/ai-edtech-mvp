# AI Professor - Complete 3D AI-Powered EdTech Platform

A comprehensive learning platform featuring 3D AI Professors that teach courses with realistic animations, text-to-speech, lip-sync, whiteboard functionality, and progress tracking.

## 🚀 Features

### 🎓 **Complete Learning Platform**
- **Course Management**: Browse, search, and enroll in courses
- **User Authentication**: Secure login/signup with Firebase Auth
- **Progress Tracking**: Real-time progress tracking and analytics
- **User Dashboard**: Comprehensive dashboard with learning statistics

### 🤖 **3D AI Professor System**
- **Multiple Mentors**: Choose from different 3D professor avatars
- **Unique Voices**: Each mentor has distinct voice characteristics
- **Advanced Animations**: Lip-sync, gestures, and teaching animations
- **Whiteboard Integration**: Interactive whiteboard for visual teaching
- **Real-time Teaching**: Dynamic content delivery with TTS

### 📚 **Course Content**
- **Real Course Data**: JavaScript, Python, React, Java, and more
- **Structured Modules**: Organized course structure with lessons
- **Interactive Lessons**: Video, text, and interactive content types
- **Resource Management**: PDFs, links, and additional materials

### 🎨 **Modern UI/UX**
- **Responsive Design**: Works on desktop and mobile devices
- **Search & Filter**: Advanced course search and filtering
- **Live Captions**: Real-time captions with word highlighting
- **Progress Visualization**: Visual progress bars and statistics

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Styling**: Tailwind CSS
- **Database**: Firebase Firestore
- **TTS**: Browser SpeechSynthesis API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-edtech-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (Optional - for Firebase)
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### 1. Landing Page
- Choose your preferred 3D AI Professor avatar
- Select voice and language preferences
- Enter the topic you want to learn about
- Click "Start Learning" to begin

### 2. Lesson Page
- Watch your 3D Professor teach the lesson
- Use controls to play, pause, stop, and adjust speed
- View live captions with word highlighting
- Track your progress in real-time
- Navigate between lesson sections

## 🎨 Avatar Setup

The platform supports GLB/GLTF 3D models. Place your avatar files in the `public/` directory:

- `public/male.glb` - Male professor avatar
- `public/female.glb` - Female professor avatar
- `public/avatars/girl.glb` - Girl professor avatar
- `public/avatars/man.glb` - Man professor avatar

### Avatar Requirements
- GLB/GLTF format
- Include morph targets for lip-sync (e.g., `JawOpen`, `mouthOpen`, `viseme_aa`)
- Optimized for web (under 10MB recommended)
- Properly rigged for animations

## 🔧 Customization

### Adding New Avatars
1. Add your GLB file to the `public/` directory
2. Update the `avatars` array in `src/app/page.tsx`
3. Add the corresponding case in `src/components/Professor3D.tsx`

### Adding New Voices
1. Update the `voices` array in `src/app/page.tsx`
2. Ensure the voice is available in the browser's SpeechSynthesis API

### Customizing Lesson Content
Modify the `generateLessonContent` function in `src/app/lesson/page.tsx` to:
- Connect to your content API
- Generate dynamic lesson structures
- Add more interactive elements

## 🗄️ Firebase Setup (Optional)

1. **Create a Firebase project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Firestore Database
   - Enable Anonymous Authentication

2. **Get your Firebase config**
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Add a web app and copy the config

3. **Update environment variables**
   - Add the Firebase config to your `.env.local` file

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

**Note**: SpeechSynthesis API support varies by browser and operating system.

## 🐛 Troubleshooting

### 3D Models Not Loading
- Ensure GLB files are in the correct directory
- Check browser console for loading errors
- Verify file paths in the code

### Speech Not Working
- Check if SpeechSynthesis is supported in your browser
- Try different voice options
- Ensure audio is not muted

### Firebase Connection Issues
- Verify environment variables are set correctly
- Check Firebase project configuration
- Ensure Firestore rules allow read/write access

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Three.js community for 3D graphics
- React Three Fiber for React integration
- Firebase for backend services
- Next.js team for the amazing framework

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy Learning with AI Professor! 🎓🤖**