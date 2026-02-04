# YouTube Comment Sentiment Analyzer

## Project Overview
This project is a **Chrome Extension** that extracts comments from the currently playing
YouTube video, performs **sentiment analysis** using a Natural Language Processing (NLP) model,
and displays **analytical insights with visualizations**.

The comments are classified into:
- Positive
- Negative
- Neutral

Based on the dominant sentiment, the extension also provides a simple **motivational feedback message**.

---

## Technology Stack

### Frontend (Chrome Extension)
- HTML
- CSS
- JavaScript
- Chrome Extension APIs
- Chart.js (for visualizations)

### Backend
- Python
- Flask

### NLP / Machine Learning
- Hugging Face Transformers
- Pre-trained **DistilBERT** sentiment analysis model

---

## Sentiment Analysis Approach
The sentiment analysis is performed using a **pre-trained transformer-based NLP model**
(`distilbert-base-uncased-finetuned-sst-2-english`).

Each YouTube comment is:
1. Sent from the Chrome extension to a Flask backend
2. Converted into numerical representations by the NLP model
3. Classified as **Positive**, **Negative**, or **Neutral** based on the highest confidence score

After classification, a **rule-based logic** compares the number of positive and negative comments
to generate a feedback message:
- If positive comments are higher → *“Good, keep going 👍”*
- If negative comments are higher → *“You can definitely do better 💪”*

---






\## Setup and Installation
## Setup and Installation Instructions

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend

1\. Clone the repository

2\. Install dependencies
pip install -r requirements.txt


3\. Run the backend sentiment analyzer
python app.py




\## Steps to Run the Chrome Extension

1\. Open Chrome

2\. Go to `chrome://extensions`

3\. Enable Developer Mode

4\. Click "Load unpacked"

5\. Select the extension folder



\## Demo Video

https://drive.google.com/file/d/1bO-_IQGqdBaGl3BI2cnbHbLGbIwp0i4K/view?usp=drivesdk







