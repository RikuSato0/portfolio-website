# Dynamic Portfolio Website

A fully customizable portfolio website that loads all content from JSON data, making it easy to update and maintain without touching the code.

## Features

- **JSON-Driven Content**: All portfolio data is stored in a single JSON file
- **Dynamic Rendering**: Content is loaded and rendered dynamically using JavaScript
- **Easy Customization**: Update content by simply editing the JSON file
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Project Filtering**: Filter projects by category
- **Contact Form**: Integrated contact form with validation
- **SEO Optimized**: Proper meta tags and structured data

## File Structure

```
portfolio-website/
├── data/
│   └── portfolio.json          # Main data file
├── js/
│   ├── portfolio-manager.js    # Core functionality
│   ├── portfolio-config.js     # Configuration settings
│   └── scripts.js             # Original scripts
├── css/                        # Stylesheets
├── images/                     # Images and assets
├── index-dynamic.html         # Dynamic template
└── README.md                   # This file
```

## Quick Start

1. **Update Your Information**: Edit `data/portfolio.json` with your personal information
2. **Add Your Images**: Replace placeholder images in the `images/` folder
3. **Open the Website**: Open `index-dynamic.html` in your browser
4. **Customize**: Modify `js/portfolio-config.js` for advanced settings

## Data Structure

The `portfolio.json` file contains all your portfolio information:

### Personal Information
```json
{
  "personalInfo": {
    "name": "Your Name",
    "title": "Your Title",
    "subtitle": "Your Subtitle",
    "description": "Your bio description",
    "profileImage": "path/to/your/image.jpg",
    "location": "Your Location",
    "email": "your@email.com",
    "freelance": "Available",
    "cvUrl": "https://link-to-your-cv.pdf",
    "socialLinks": {
      "github": "https://github.com/yourusername",
      "linkedin": "https://linkedin.com/in/yourusername"
    }
  }
}
```

### Projects
```json
{
  "projects": [
    {
      "id": "project-1",
      "title": "Project Title",
      "category": "web", // web, mobile, design, etc.
      "image": "images/project1.jpg",
      "detailImage": "images/project1-detail.jpg",
      "description": "Project description",
      "contribution": "Your contribution",
      "techStack": {
        "frontend": "React, TypeScript",
        "backend": "Node.js, Express",
        "database": "MongoDB"
      },
      "url": "https://project-url.com"
    }
  ]
}
```

### Skills
```json
{
  "skills": {
    "technical": [
      { "name": "React", "level": 95 },
      { "name": "JavaScript", "level": 90 }
    ],
    "knowledge": [
      "Web Development",
      "Mobile Development"
    ]
  }
}
```

## Customization

### Adding New Projects

1. Add your project images to the `images/works/` folder
2. Add a new project object to the `projects` array in `portfolio.json`
3. The website will automatically display the new project

### Adding New Skills

1. Add technical skills to the `skills.technical` array with a proficiency level (0-100)
2. Add knowledge areas to the `skills.knowledge` array
3. Skills will be automatically rendered with progress bars

### Changing Colors and Styling

1. Edit the CSS files in the `css/` folder
2. Modify `css/demos/demo-1-colors.css` for color schemes
3. Update `css/new-skin/new-skin.css` for overall styling

### Adding New Sections

1. Add new data to `portfolio.json`
2. Extend the `PortfolioRenderer` class in `portfolio-manager.js`
3. Add corresponding HTML templates

## Configuration Options

Edit `js/portfolio-config.js` to customize:

- **Loading behavior**: Preloader settings, fallback content
- **Animations**: Typing effects, scroll animations, hover effects
- **Project filtering**: Isotope settings, default filters
- **Contact form**: Validation, success messages
- **Social links**: Display options, link behavior
- **Skills display**: Progress bars, animations
- **Testimonials**: Carousel settings, autoplay
- **Performance**: Lazy loading, caching, image optimization

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance Features

- **Lazy Loading**: Images load only when needed
- **Caching**: Data is cached to improve performance
- **Image Optimization**: Automatic image optimization
- **Minimal Dependencies**: Uses only essential libraries

## SEO Features

- **Dynamic Meta Tags**: Automatically updates page title and description
- **Structured Data**: Proper HTML structure for search engines
- **Responsive Images**: Optimized images for different screen sizes
- **Fast Loading**: Optimized for Core Web Vitals

## Troubleshooting

### Content Not Loading
- Check that `data/portfolio.json` exists and is valid JSON
- Open browser console for error messages
- Ensure all image paths are correct

### Styling Issues
- Check that all CSS files are properly linked
- Verify image paths in the JSON file
- Clear browser cache

### Contact Form Not Working
- Update the form action URL in `portfolio.json`
- Check that the form service (like Formspree) is configured
- Verify form validation settings

## Advanced Usage

### Custom Data Sources
You can modify `portfolio-manager.js` to load data from:
- External APIs
- Headless CMS
- Database
- Multiple JSON files

### Adding New Features
1. Extend the `PortfolioDataManager` class for new data types
2. Add new rendering methods to `PortfolioRenderer`
3. Update the HTML template with new sections

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
1. Check the browser console for error messages
2. Verify your JSON file is valid
3. Ensure all file paths are correct
4. Check that all required files are present

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
