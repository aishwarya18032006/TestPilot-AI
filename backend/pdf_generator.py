import os
import uuid
import json
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image as RLImage, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_pdf_report(test_results: dict, test_type: str = "website"):
    reports_dir = os.path.join(os.getcwd(), "reports")
    os.makedirs(reports_dir, exist_ok=True)
    
    test_id = str(uuid.uuid4())
    pdf_path = os.path.join(reports_dir, f"{test_id}.pdf")
    
    doc = SimpleDocTemplate(pdf_path, pagesize=letter)
    styles = getSampleStyleSheet()
    story = []
    
    # Title
    title = "QAForge AI - Website Test Report" if test_type == "website" else "QAForge AI - Chatbot Evaluation Report"
    story.append(Paragraph(title, styles['Title']))
    story.append(Spacer(1, 12))
    
    # Meta
    story.append(Paragraph(f"<b>Target:</b> {test_results.get('url')}", styles['Normal']))
    story.append(Paragraph(f"<b>Date:</b> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", styles['Normal']))
    if test_type == "chatbot":
        story.append(Paragraph(f"<b>Scenario:</b> {test_results.get('scenario')}", styles['Normal']))
    story.append(Spacer(1, 12))
    
    # Scores & Status
    story.append(Paragraph(f"<b>Overall Health Score:</b> {test_results.get('health_score')}/100", styles['Heading2']))
    story.append(Paragraph(f"<b>Status:</b> {test_results.get('status')}", styles['Heading3']))
    story.append(Spacer(1, 12))
    
    if test_type == "website":
        story.append(Paragraph("<b>Metrics</b>", styles['Heading3']))
        data = [
            ["Load Time", f"{test_results.get('load_time')}s"],
            ["HTTP Status", str(test_results.get('http_status'))],
            ["Broken Links", str(test_results.get('broken_links'))],
            ["Images Checked", str(test_results.get('images_checked'))],
            ["Console Errors", str(test_results.get('console_errors'))],
            ["SEO Score", str(test_results.get('seo_score'))],
            ["Accessibility Score", str(test_results.get('accessibility_score'))],
        ]
        t = Table(data)
        t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), colors.whitesmoke),
                               ('GRID', (0,0), (-1,-1), 1, colors.black)]))
        story.append(t)
        story.append(Spacer(1, 12))
        
        # AI Analysis
        ai_analysis_str = test_results.get("ai_analysis")
        if ai_analysis_str:
            try:
                analysis = json.loads(ai_analysis_str)
                story.append(Paragraph("<b>AI Issues & Recommendations</b>", styles['Heading3']))
                for exp in analysis.get("explanations", []):
                    story.append(Paragraph(f"<b>Issue:</b> {exp.get('issue')}", styles['Normal']))
                    story.append(Paragraph(f"<b>Severity:</b> {exp.get('severity')}", styles['Normal']))
                    story.append(Paragraph(f"<b>Problem:</b> {exp.get('problem')}", styles['Normal']))
                    story.append(Paragraph(f"<b>Impact:</b> {exp.get('impact')}", styles['Normal']))
                    story.append(Paragraph(f"<b>Recommendation:</b> {exp.get('recommendation')}", styles['Normal']))
                    story.append(Spacer(1, 12))
            except:
                pass
                
        # Screenshot
        screenshot_path = test_results.get('screenshot_path')
        if screenshot_path:
            abs_img_path = os.path.join(os.getcwd(), screenshot_path.lstrip('/'))
            if os.path.exists(abs_img_path):
                story.append(Paragraph("<b>Screenshot</b>", styles['Heading3']))
                try:
                    img = RLImage(abs_img_path, width=400, height=300, kind='proportional')
                    story.append(img)
                except:
                    pass
                    
    else: # Chatbot
        story.append(Paragraph("<b>Evaluation Scores</b>", styles['Heading3']))
        data = [
            ["Intent Accuracy", str(test_results.get('intent_accuracy'))],
            ["Response Relevance", str(test_results.get('response_relevance'))],
            ["Context Retention", str(test_results.get('context_retention'))],
            ["Hallucination Risk", str(test_results.get('hallucination_risk'))],
            ["Helpfulness", str(test_results.get('helpfulness'))],
            ["Professional Tone", str(test_results.get('professional_tone'))],
            ["Completeness", str(test_results.get('completeness'))],
            ["Safety", str(test_results.get('safety_score'))],
        ]
        t = Table(data)
        t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), colors.whitesmoke),
                               ('GRID', (0,0), (-1,-1), 1, colors.black)]))
        story.append(t)
        story.append(Spacer(1, 12))
        
        # AI Analysis
        ai_analysis_str = test_results.get("ai_analysis")
        if ai_analysis_str:
            try:
                analysis = json.loads(ai_analysis_str)
                story.append(Paragraph("<b>AI Failure Analysis & Summary</b>", styles['Heading3']))
                story.append(Paragraph(f"{analysis.get('overall_summary', '')}", styles['Normal']))
                story.append(Spacer(1, 12))
                
                explanations = analysis.get("explanations", {})
                for key, exp in explanations.items():
                    story.append(Paragraph(f"<b>{key.replace('_', ' ').title()}:</b> {exp.get('score')}/100", styles['Normal']))
                    story.append(Paragraph(f"Analysis: {exp.get('analysis')}", styles['Normal']))
                    story.append(Paragraph(f"Impact: {exp.get('impact')}", styles['Normal']))
                    story.append(Paragraph(f"Recommendation: {exp.get('recommendation')}", styles['Normal']))
                    story.append(Spacer(1, 12))
            except:
                pass
                
        # Transcript
        story.append(Paragraph("<b>Test Transcript</b>", styles['Heading3']))
        transcript = test_results.get("transcript", [])
        for msg in transcript:
            role = "Agent" if msg.get("role") == "assistant" else "User" if msg.get("role") == "user" else "System"
            story.append(Paragraph(f"<b>{role}:</b> {msg.get('content')}", styles['Normal']))
            story.append(Spacer(1, 6))

    doc.build(story)
    return f"/reports/{test_id}.pdf"
