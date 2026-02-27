# LAB-REPORT-INTELLIGENCE-AGENT
SV Coders 

Problem Overview :

Many patients find it difficult to understand their medical lab reports because they contain complex medical terms and numerical values. People often cannot identify whether their results are normal, high, or low. Language barriers also make it harder for non-English speakers to understand their reports. There is a need for a simple system that explains medical reports clearly and provides basic health guidance.

Solution Overview :

This project is a web-based application that simplifies medical lab reports. It allows users to upload their lab report PDF, analyzes the medical values, compares them with standard benchmark ranges, and displays whether each value is Low, Normal, or High. The system also detects possible health conditions and provides simple Do’s and Don’ts suggestions.

Tools and languages Used : 

HTML, CSS, JavaScript (Frontend)

Python and Flask (Backend)

pdfplumber (PDF text extraction)

GitHub for version control


How the Website Works : 

The website starts with a login or signup page where the user securely accesses the system. After logging in, the user is redirected to the main dashboard.

On the dashboard, the user first selects their preferred language. Once selected, the interface updates dynamically so that headings, buttons, and instructions appear in the chosen language.

Next, the user uploads their lab report in PDF format. The file is sent to the backend server, where the system extracts medical test names and patient values from the document.

The extracted values are then compared with predefined medical benchmark ranges stored in the system. Based on this comparison, each test result is classified as Low, Normal, or High.

After classification, the system generates a simple summary explaining the overall health status. If any abnormal condition is detected, a health advice button appears. When clicked, the system displays Do’s and Don’ts such as recommended exercises, diet suggestions, and lifestyle improvements.

This process helps users clearly understand their medical reports in a simple and accessible way.

Conclusion : 

The Lab Report Intelligence Agent simplifies complex medical lab reports into clear and understandable information. It helps users identify whether their test results are low, normal, or high by comparing them with standard medical benchmark ranges. The system also supports multiple languages, making it accessible to a wider audience. By providing easy summaries and basic health suggestions, the website reduces confusion and improves awareness about personal health. Overall, this project demonstrates how technology can make healthcare information more understandable and user-friendly.
