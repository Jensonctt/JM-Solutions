Project Overview

Build a Sentiment Analysis Dashboard that allows users to upload review data, trigger automated sentiment analysis using UiPath RPA workflows, and visualize results in a structured and interactive format.

The system focuses on transforming unstructured text (reviews) into actionable insights such as sentiment classification and summary analytics.

🔹 Navigation Structure
Top Navigation Tabs
Dashboard (default)
Upload Data
Results
Analytics
Reports
Header Elements
Application title: Sentiment Analyzer
Theme toggle (Light/Dark)
Notifications (optional)
User profile (optional)
🔹 Dashboard Page
Key Metrics Section (4 Cards)

Card 1: Total Reviews

Total number of processed reviews

Card 2: Positive Reviews

Count of positive sentiments

Card 3: Negative Reviews

Count of negative sentiments

Card 4: Neutral Reviews

Count of neutral sentiments
Sentiment Distribution Chart
Pie / Donut chart
Categories:
Positive
Negative
Neutral
Display percentage distribution
Recent Results Table
Columns:
Review Text
Sentiment
Confidence Score (optional)
Show last 5–10 records
🔹 Upload Data Page
Features
Upload file (CSV / Excel)
Supported formats: .csv, .xlsx
Display selected file name
“Analyze” button
Workflow
User uploads file → stored locally → triggers UiPath workflow
🔹 Results Page
Display
Full table of analyzed data
Columns
Review Text
Predicted Sentiment
Confidence Score
Features
Search reviews
Filter by sentiment:
Positive
Negative
Neutral
🔹 Analytics Page
Sentiment Trends
Bar chart showing sentiment counts
Category Breakdown
Pie chart showing sentiment distribution
Insights Section
Display:
Most common sentiment
Percentage of positive feedback
🔹 Reports Page
Summary Report
Total reviews analyzed
Positive / Negative / Neutral breakdown
Export Options
Export results as CSV
Export report as PDF
🔹 Core Functionalities
File Upload
Upload dataset (reviews)
Validate file format
Data Processing
Trigger UiPath RPA workflow (external)
Display processing status:
Processing...
Completed
Result Visualization
Show sentiment classification results
Display charts and tables
Filtering & Search
Filter by sentiment
Search by keywords
🔹 Data Model
Review Data
{
  "id": "string",
  "reviewText": "string",
  "sentiment": "positive | negative | neutral",
  "confidence": "number"
}
🔹 Technical Requirements
Data Handling
Use local storage or static JSON
Simulate backend if needed
UI/UX
Clean dashboard layout
Responsive design (mobile + desktop)
Fast loading
Charts
Interactive charts (hover tooltips)
Responsive resizing
Forms
Input validation (file upload)
Error messages for invalid files