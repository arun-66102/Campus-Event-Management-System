# 🎓 Campus Event Management System

A modern, responsive web application for managing campus events, built with HTML, CSS, and JavaScript.

## ✨ Features

- **User Authentication**
  - Login/Logout functionality
  - Role-based access control (Admin/User)
  - Secure session management

- **Event Management**
  - Create, view, update, and delete events
  - Event registration and attendance tracking
  - Event categories and tags
  - Search and filter events

- **Admin Dashboard**
  - Manage all events
  - User management
  - Analytics and reporting

- **Responsive Design**
  - Works on desktop, tablet, and mobile devices
  - Modern UI with smooth animations
  - Dark mode support

## 🚀 Demo

**Demo Credentials:**
- **Admin:** admin@campus.com / admin123
- **User:** user@campus.com / user123

## 🛠️ Technologies Used

- **Frontend:**
  - HTML5, CSS3, JavaScript (ES6+)
  - [Tailwind CSS](https://tailwindcss.com/) for styling
  - [Font Awesome](https://fontawesome.com/) for icons
  - [Google Fonts](https://fonts.google.com/) (Poppins)

- **Browser Storage:**
  - LocalStorage for data persistence

## 📁 Project Structure

```
.
├── index.html          # Main HTML file
├── style.css          # Custom styles
├── script.js          # Application logic
└── README.md          # Project documentation
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/campus-events.git
   cd campus-events
   ```

2. **Open in browser**
   - Simply open `index.html` in your preferred web browser
   - No build step or dependencies required

## 🎨 Customization

### Colors
Edit the primary color scheme in `index.html`:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        'primary-dark': '#6d28d9',
      }
    }
  }
}
```

### Fonts
Change the font in `index.html` by updating the Google Fonts link and CSS variables.

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)

---

<div align="center">
  Made with ❤️ for better campus event management
</div>
