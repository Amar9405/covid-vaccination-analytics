# COVID-19 Vaccination Analytics Dashboard

A modern, responsive web-based analytics dashboard for tracking COVID-19 vaccination data across Indian states. Built with Flask, Chart.js, and a clean, intuitive user interface.

![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Flask](https://img.shields.io/badge/Flask-2.0+-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Features

### 📊 Interactive Visualizations
- **Top 10 First Dose Chart**: Bar chart showing states with highest first dose vaccinations
- **Top 10 Second Dose Chart**: Bar chart showing states with highest second dose vaccinations
- **Gender Distribution**: Doughnut chart displaying vaccination breakdown by gender (Male, Female, Transgender)
- **Switchable Views**: Toggle between all three visualizations on any page
- **Real-time Data**: Charts update instantly based on selected view

### 📱 Responsive Design
- **Mobile-First Approach**: Fully optimized for all screen sizes
  - Phones: < 480px
  - Tablets: 480px - 1024px
  - Desktops: 1024px+
- **Adaptive Layouts**: Grids and spacing adjust per device
- **Touch-Friendly**: Optimized for mobile and tablet interactions
- **Smooth Responsiveness**: Charts redraw intelligently on window resize

### 📈 Data Analysis
- **State-Level Metrics**: Compare vaccination data across all Indian states
- **Comprehensive Tables**: Sort and filter state vaccination data
- **Gender Breakdown**: Analyze vaccination distribution by gender categories
- **Searchable Data**: Quick search to find specific states
- **Export Functionality**: Download filtered data as CSV

### 🎨 Modern UI/UX
- **Clean Design**: Minimalist interface with smooth animations
- **Color-Coded Views**: Different color schemes for dose types and gender
- **Intuitive Navigation**: Easy access to all dashboard sections
- **Loading Indicators**: Visual feedback during page transitions
- **Accessible**: WCAG compliant design with good color contrast

## Project Structure

```
covid_analytics/
├── app.py                          # Flask application & routes
├── covid_vaccine_statewise.csv     # COVID-19 vaccination data
├── README.md                       # Project documentation
├── static/
│   ├── app.js                      # Client-side JavaScript
│   └── style.css                   # Responsive stylesheet
└── templates/
    ├── base.html                   # Base template with navigation
    ├── home.html                   # Dashboard home page
    ├── description.html            # Dataset description page
    ├── first_dose.html             # First dose analysis page
    ├── second_dose.html            # Second dose analysis page
    └── gender.html                 # Gender distribution page
```

## Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Step 1: Clone or Download the Project
```bash
cd covid_analytics
```

### Step 2: Install Dependencies
```bash
pip install flask pandas
```

### Step 3: Prepare Data
Ensure `covid_vaccine_statewise.csv` is in the project root directory. The CSV should contain:
- `State` - State/UT name
- `Updated_On` - Date of update
- `Total_Doses_Administered` - Total vaccine doses
- `First_Dose_Administered` - First dose count
- `Second_Dose_Administered` - Second dose count
- `Male_Doses_Administered` - Male doses
- `Female_Doses_Administered` - Female doses
- `Transgender_Doses_Administered` - Transgender doses

### Step 4: Run the Application
```bash
python app.py
```

The application will start at `http://127.0.0.1:5000`

## Usage

### Dashboard Home
- View overall vaccination statistics
- See top and bottom 5 states
- Access quick insights
- Switch between visualization views

### First Dose Page
- Interactive bar chart of top 10 states by first dose
- Switch to second dose or gender views
- Searchable and sortable data table
- Export filtered data to CSV

### Second Dose Page
- Interactive bar chart of top 10 states by second dose
- Compare with first dose and gender distribution
- Full table with sorting capabilities

### Gender Distribution Page
- Stat cards showing gender-wise breakdown
- Doughnut chart visualization
- Toggle to first/second dose bar charts
- Gender category analysis

### Dataset Page
- View complete dataset information
- Column descriptions
- Data statistics

## Navigation

The main navigation bar includes:
- **Dashboard** - Home with overview and statistics
- **Dataset** - Data description and information
- **First Dose** - First dose vaccination analysis
- **Second Dose** - Second dose vaccination analysis
- **Gender** - Gender-wise distribution analysis

## Key Technologies

### Backend
- **Flask** - Lightweight Python web framework
- **Pandas** - Data manipulation and analysis
- **Python** - Core programming language

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern responsive styling
- **JavaScript** - Interactive functionality
- **Chart.js** - Beautiful data visualizations
- **Google Fonts (Inter)** - Typography

## Data Processing

The application automatically:
1. Loads COVID vaccination data from CSV
2. Cleans column names (removes special characters, spaces)
3. Converts data types (dates, numeric values)
4. Aggregates state-level data
5. Calculates top/bottom performers
6. Computes gender distribution totals

## API Routes

### Primary Routes
- `GET /` - Main dashboard
- `GET /description` - Dataset information
- `GET /first-dose` - First dose analysis page
- `GET /second-dose` - Second dose analysis page
- `GET /male-female` - Gender distribution page
- `GET /export-csv/<view>` - Export CSV (all, first-dose, second-dose, gender)

## Responsive Breakpoints

| Breakpoint | Device Type | Width |
|-----------|------------|-------|
| XS | Mobile Phone | < 480px |
| SM | Large Phone | 480-639px |
| MD | Tablet Portrait | 640-767px |
| LG | Tablet Landscape | 768-1023px |
| XL | Desktop | 1024-1439px |
| 2XL | Large Desktop | 1440px+ |

## Chart Features

### Responsive Charts
- Auto-scale fonts based on screen size
- Adjust bar thickness for mobile
- Rotate labels on smaller screens
- Touch-friendly interactions
- Smooth animations on view change

### Interactive Features
- Hover tooltips with formatted numbers
- Legend toggling (for pie/doughnut charts)
- Zoom and pan capabilities
- Export chart as image (via Chart.js)

## CSS Architecture

The stylesheet uses a mobile-first approach with:
- CSS Grid for layouts
- Flexbox for components
- CSS variables for theming
- Clamp() for fluid typography
- Media queries for breakpoints

## JavaScript Features

- **Chart Management**: Create, update, destroy charts dynamically
- **Table Interactions**: Search, sort, and filter functionality
- **Data Export**: Generate and download CSV files
- **Responsive Charts**: Adapt to window resize events
- **Performance**: Efficient DOM manipulation and event handling

## File Size
- Total CSS: ~20KB (minified would be ~14KB)
- Total JavaScript: ~8KB (minified would be ~5KB)
- HTML Templates: ~5KB combined

## Performance Optimizations

✅ **Lazy Loading**: Charts load on demand  
✅ **Debounced Resize**: Window resize events throttled  
✅ **Efficient Search**: Real-time filtering with debounce  
✅ **Minimal Dependencies**: Only essential libraries  
✅ **Optimized Assets**: Served from CDN (Chart.js, Fonts)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

1. Data is loaded fresh on each page request (no caching)
2. CSV data must be manually updated (no automatic refresh)
3. Export limited to visible/filtered data
4. No user authentication (suitable for internal dashboards)

## Future Enhancements

- [ ] Date range filtering
- [ ] State-wise trend analysis
- [ ] Time-series visualizations
- [ ] Database integration (SQLite/PostgreSQL)
- [ ] User authentication & authorization
- [ ] Data caching for performance
- [ ] API endpoints for external integration
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Advanced analytics (regression, forecasting)

## Troubleshooting

### Flask Won't Start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# If in use, change port in app.py:
# app.run(debug=True, port=5001)
```

### CSV File Not Found
- Ensure `covid_vaccine_statewise.csv` is in project root
- Check file name spelling and case
- Verify CSV format matches expected columns

### Charts Not Displaying
- Open browser console (F12) for errors
- Check Chart.js is loading from CDN
- Verify JavaScript is enabled
- Clear browser cache

### Data Shows "N/A"
- Verify CSV contains required columns
- Check for null/empty values in data
- Ensure date format is correct (DD/MM/YYYY)

## Performance Tips

1. **Faster Page Load**: Use browser cache for static assets
2. **Smooth Scrolling**: Modern CSS prevents jank
3. **Efficient Search**: Real-time filtering is instant
4. **Chart Rendering**: Charts render in < 500ms

## Security Considerations

⚠️ **Development Only**: This is a development application  
⚠️ **No Authentication**: Add security for production use  
⚠️ **CSRF Protection**: Implement for form submissions  
⚠️ **Data Validation**: Sanitize user inputs in production

## Data Sources

COVID-19 vaccination data sourced from official Indian government health databases and state health departments. Data structure designed for state-level analysis.

## Contributors

- **Amar Vendant** - Project Lead
- **Gaurav** - Development

## License

This project is open source and available under the MIT License. See LICENSE file for details.

## Support

For issues, questions, or suggestions:
1. Check existing documentation
2. Review troubleshooting section
3. Examine browser console for errors
4. Verify data format and CSV structure

## Changelog

### Version 1.0.0 (Current)
- Initial release
- Dashboard with overview statistics
- First dose analysis page
- Second dose analysis page
- Gender distribution analysis
- Responsive design for all devices
- CSV export functionality
- Interactive charts and tables

---

**Last Updated**: April 17, 2026  
**Version**: 1.0.0  
**Status**: Active Development
