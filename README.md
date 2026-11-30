# Login Page

A clean, accessible login page built with HTML, CSS, and JavaScript — no build step required.

## Features

- **🎨 Theme Toggle**: Switch between light and dark modes with persistent preference storage
- **🔐 SSO Integration**: Single Sign-On support for seamless authentication
- **📊 Dashboard**: Post-login dashboard interface
- **♿ Accessible**: Built with accessibility best practices
- **📱 Responsive**: Works seamlessly across desktop, tablet, and mobile devices
- **⚡ Zero Dependencies**: Pure HTML/CSS/JS with no build process

## Project Structure

```
login-page/
├── index.html          # Main login page
├── dashboard.html      # Post-login dashboard
├── css/
│   ├── styles.css      # Main styles
│   ├── theme-light.css # Light theme
│   └── theme-dark.css  # Dark theme
├── js/
│   ├── auth.js         # Authentication logic
│   ├── theme.js        # Theme toggle functionality
│   └── sso.js          # SSO integration
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohammed-afzal-cirruslabs/login-page.git
   cd login-page
   ```

2. **Open in browser**
   
   Simply open `index.html` in your browser, or use a local server:
   
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Navigate to the page**
   
   Open your browser and go to `http://localhost:8000`

## Usage

### Basic Login

1. Enter your credentials on the login page
2. Click "Sign In" to authenticate
3. Upon successful login, you'll be redirected to the dashboard

### Theme Toggle

- Click the theme toggle button (sun/moon icon) in the top-right corner
- Your preference is saved in localStorage and persists across sessions

### SSO Login

- Click the "Sign in with SSO" button
- Follow your organization's SSO flow
- You'll be redirected back to the dashboard upon successful authentication

## Configuration

### SSO Setup

To configure SSO integration, update the SSO settings in `js/sso.js`:

```javascript
const SSO_CONFIG = {
  provider: 'your-sso-provider',
  clientId: 'your-client-id',
  redirectUri: 'http://localhost:8000/dashboard.html',
  scope: 'openid profile email'
};
```

### Theme Customization

Customize colors and styles by editing the CSS variables in:
- `css/theme-light.css` for light mode
- `css/theme-dark.css` for dark mode

```css
:root {
  --primary-color: #007bff;
  --background-color: #ffffff;
  --text-color: #333333;
  /* Add more custom properties */
}
```

## Development

### Code Style

- Use semantic HTML5 elements
- Follow BEM naming convention for CSS classes
- Keep JavaScript modular and well-commented
- Ensure accessibility with proper ARIA labels

### Testing

Test the login page across different:
- Browsers (Chrome, Firefox, Safari, Edge)
- Screen sizes (mobile, tablet, desktop)
- Theme modes (light and dark)
- Accessibility tools (screen readers, keyboard navigation)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security Considerations

- Never store passwords in localStorage or sessionStorage
- Use HTTPS in production
- Implement CSRF protection
- Validate all inputs on both client and server side
- Use secure, httpOnly cookies for session management

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Mohammed Afzal - [@mohammed-afzal-cirruslabs](https://github.com/mohammed-afzal-cirruslabs)

Project Link: [https://github.com/mohammed-afzal-cirruslabs/login-page](https://github.com/mohammed-afzal-cirruslabs/login-page)

## Acknowledgments

- Built with accessibility in mind
- Inspired by modern authentication UX patterns
- No frameworks required — keeping it simple and fast
