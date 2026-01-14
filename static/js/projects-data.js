// Project data for static portfolio
const projectsData = {
    "projects": [
        {
            "id": "refinitiv-worldcheck-integration-system",
            "title": "Full Stack Project of JSON Scripts + SQL (MongoDB + SQL Server)",
            "description": "Comprehensive financial compliance system integrating third-party screening API for automated background verification. Features real-time sanctions screening, multi-database architecture (MongoDB + SQL Server).",
            "detailed_description": "Professional financial compliance platform developed for background screening using third-party screening API with comprehensive database integration. The system performs real-time sanctions and watchlist screening for individuals and organizations, featuring advanced data matching algorithms (from the company), parallel processing capabilities, and multi-database architecture supporting both MongoDB and SQL Server. Successfully processed multiple organizations with high API success rate and reliable performance metrics.",
            "category": "Visualization",
            "role": "Work Project",
            "date": "June 2025",
            "team_size": "Two Interns with DS Director",
            "features": [
                "Third-party screening API integration with secure HMAC-SHA256 authentication",
                "Multi-database architecture supporting MongoDB and SQL Server",
                "Real-time sanctions and watchlist screening for individuals and organizations",
                "Advanced data matching algorithms with high accuracy performance",
                "Parallel processing capabilities for high-volume data operations",
                "Automated case creation and management system",
                "Comprehensive audit logging and error handling",
                "Cross-database data synchronization and matching",
                "Production-ready workflow with retry mechanisms and rate limiting",
                "Complete organization screening workflow with case tracking"
            ],
            "key_metrics": [
                { "label": "API Success Rate", "value": "High", "description": "Reliable case creation and processing workflow" },
                { "label": "Data Matching Performance", "value": "Optimized", "description": "Efficient similarity matching between database tables" },
                { "label": "System Scalability", "value": "Multi-org", "description": "Successfully handles multiple organization workflows" },
                { "label": "Processing Efficiency", "value": "Fast", "description": "Optimized processing time per record" }
            ],
            "github_url": "",
            "demo_url": "",
            "downloads": []
        },
        {
            "id": "gender-discrimination-lawsuit-analysis",
            "title": "Gender Discrimination Lawsuit Statistical Analysis",
            "description": "Comprehensive legal analytics project using R to analyze gender discrimination claims in academic medical institutions. Applied advanced statistical modeling, hypothesis testing, and machine learning techniques to examine salary and promotion patterns across 261 faculty records for court case evidence.",
            "detailed_description": "Real-world legal analytics project analyzing gender discrimination claims at Houston College of Medicine using comprehensive statistical methods in R. The analysis examined 261 faculty records across 6 departments, applying multiple statistical techniques including linear regression, logistic regression, ANOVA, t-tests, and machine learning feature importance analysis. Served as expert analytics consultant providing evidence-based conclusions for court proceedings, demonstrating practical application of statistical analysis in legal contexts.",
            "category": "Business Case Analysing",
            "role": "School Project",
            "date": "October 2024",
            "team_size": "Individual Project",
            "features": [
                "Analysis of 261 faculty records across 6 medical departments",
                "Multi-variable statistical modeling for salary and promotion patterns",
                "Advanced data visualization with ggplot2 for court presentation",
                "Hypothesis testing using t-tests and ANOVA for gender differences",
                "Linear and logistic regression with feature importance analysis",
                "Machine learning classification using caret package",
                "Statistical evidence preparation for legal proceedings",
                "Comprehensive correlation analysis and model diagnostics"
            ],
            "github_url": "",
            "demo_url": "",
            "downloads": [
                { "name": "R Analysis Script", "url": "static/downloads/lawsuit_analysis.R" },
                { "name": "Lawsuit Dataset", "url": "static/downloads/lawsuit_data.csv" }
            ]
        },
        {
            "id": "financial-services-ai-web-application",
            "title": "Financial Chatbot Services",
            "description": "Flask web application project built during coursework with AI integration for financial advice and market data visualization. Implemented basic user authentication and API connections as part of learning full-stack development.",
            "detailed_description": "School group project developing a Flask-based financial application with AI features. Learned to integrate Google Gemini AI API for basic financial advice responses and connected Alpha Vantage API for market data display. Implemented user login functionality and simple form validation. Project helped understand web development concepts including routing, templates, and API consumption during final semester coursework.",
            "category": "Artificial Intelligence",
            "role": "School Project",
            "date": "February 2025",
            "team_size": "4 people Group Project",
            "features": [
                "AI-powered financial advisory system with personalized investment recommendations",
                "Real-time stock market data visualization and financial news integration",
                "24/7 AI customer support chatbot with conversation history tracking",
                "Advanced user authentication system with rate limiting and session security",
                "Modular Flask blueprint architecture for scalable code organization",
                "Investment simulation tools with compound interest calculations",
                "Responsive web design with professional UI/UX implementation",
                "Enterprise-grade error handling and fallback data systems",
                "API integration with comprehensive timeout and retry mechanisms",
                "Professional deployment configuration with Gunicorn and Gevent"
            ],
            "github_url": "",
            "demo_url": "demos/financial-services.html",
            "downloads": [
                { "name": "Flask Application", "url": "static/downloads/financial_services_app.py" },
                { "name": "AI Engagement Module", "url": "static/downloads/ai_engagement_system.py" },
                { "name": "Customer Support System", "url": "static/downloads/ai_customer_support.py" }
            ]
        },
        {
            "id": "power-consumption-management-system",
            "title": "Power Consumption Management System - EMA Singapore",
            "description": "Enterprise-grade electricity management system built for Singapore's Energy Market Authority (EMA). Features RESTful APIs for real-time meter reading collection, automated data archiving, consumption analytics, and system recovery capabilities using FastAPI and advanced data structures.",
            "detailed_description": "Comprehensive power consumption management system developed for AN6007 Advanced Programming course, simulating Singapore's Energy Market Authority (EMA) electricity infrastructure. Built with FastAPI framework, the system handles half-hourly electricity meter readings from IoT devices, implements in-memory data structures with CSV archiving, and provides RESTful APIs for account management, consumption queries, and billing. Features include automated daily and monthly maintenance tasks, log-based system recovery, and multi-period consumption analytics (30-min, daily, weekly, monthly). Successfully demonstrated object-oriented programming principles, efficient data structure selection, and production-ready error handling with comprehensive logging.",
            "category": "API Development",
            "role": "School Project",
            "date": "January 2025",
            "team_size": "5-person Group Project (Group 11)",
            "technologies": ["Python", "FastAPI", "Pandas", "RESTful API", "CSV Data Processing", "Object-Oriented Programming", "Logging", "Data Structures", "Uvicorn"],
            "features": [
                "RESTful API system for electricity meter management and queries",
                "Real-time half-hourly meter reading collection from IoT devices",
                "Multi-period consumption analytics (last 30 min, today, week, month)",
                "Automated daily and monthly data archiving to CSV files",
                "Object-oriented account management with in-memory data structures",
                "Log-based system recovery for crash resilience",
                "Monthly billing calculation and historical data retrieval",
                "Comprehensive error handling and validation (timestamp, reading values)",
                "System maintenance mode with graceful shutdown/resume",
                "Batch processing for data archiving and memory optimization"
            ],
            "key_metrics": [
                { "label": "API Endpoints", "value": "10+", "description": "Registration, readings, consumption, billing, maintenance" },
                { "label": "Data Processing", "value": "Half-hourly", "description": "48 readings per meter per day" },
                { "label": "System Recovery", "value": "Log-based", "description": "Automatic restoration from archives and logs" },
                { "label": "Architecture", "value": "OOP", "description": "Object-oriented with efficient data structures" }
            ],
            "github_url": "",
            "demo_url": "",
            "downloads": [
                { "name": "API Implementation", "url": "static/downloads/power_consumption_apis.py" },
                { "name": "FastAPI Application", "url": "static/downloads/power_consumption_app.py" },
                { "name": "Data Recovery Module", "url": "static/downloads/power_consumption_restore.py" },
                { "name": "Project Documentation", "url": "static/downloads/power_consumption_readme.md" }
            ]
        },
        {
            "id": "bicycle-rental-management-system",
            "title": "Bicycle Rental Management System",
            "description": "Object-oriented bicycle rental management system built with Python for inventory tracking, rental transactions, and automated sales reporting. Features real-time availability checking, automated billing calculations, and comprehensive sales analytics with visual reports.",
            "detailed_description": "Professional bicycle rental management system developed using Python and Pandas for a bike rental business. Implements object-oriented programming with Bicycle and BicycleDA classes to manage 5 bicycle types (adult, kid, tandem, family, PGK) with real-time inventory tracking. Features automated rental fee calculations with different pricing models (hourly/half-hourly), contact management, estimated return time tracking, and comprehensive sales reporting. The system generates detailed daily sales reports including revenue analysis by bike type, popularity rankings, and hourly revenue patterns with visual ASCII charts. Demonstrates practical application of OOP principles, CSV database management, datetime operations, and business analytics.",
            "category": "Data Management",
            "role": "School Project",
            "date": "August 2024",
            "team_size": "Individual Project",
            "technologies": ["Python", "Pandas", "Object-Oriented Programming", "CSV Data Management", "DateTime", "Data Analytics", "Sales Reporting"],
            "features": [
                "Object-oriented design with Bicycle and BicycleDA classes",
                "Real-time inventory management for 5 bicycle types with CSV database",
                "Automated rental fee calculation with hourly and half-hourly pricing models",
                "Customer contact tracking and estimated return time management",
                "Daily sales reporting with revenue analysis and bike type breakdowns",
                "Popularity ranking system based on rental frequency",
                "Hourly revenue tracking with ASCII visualization charts",
                "Automated inventory reset for new business days",
                "Transaction logging for all rentals and returns",
                "Revenue proportion analysis with visual bar charts"
            ],
            "key_metrics": [
                { "label": "Bicycle Types", "value": "5", "description": "Adult, Kid, Tandem, Family, PGK bikes" },
                { "label": "Revenue Tracking", "value": "Hourly", "description": "24-hour revenue analysis with visualizations" },
                { "label": "Database", "value": "CSV", "description": "Inventory and sales transaction logging" },
                { "label": "Architecture", "value": "OOP", "description": "Object-oriented with Pandas integration" }
            ],
            "github_url": "",
            "demo_url": "",
            "downloads": [
                { "name": "Complete System Code", "url": "static/downloads/bicycle_rental_system.py" },
                { "name": "Bicycle Inventory Database", "url": "static/downloads/bicycle_inventory.csv" },
                { "name": "Sample Sales Report", "url": "static/downloads/bicycle_sales_report.txt" }
            ]
        }
    ]
};

// Export for use in portfolio.js
if (typeof window !== 'undefined') {
    window.projectsData = projectsData;
}
