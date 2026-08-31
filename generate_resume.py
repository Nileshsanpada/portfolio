import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.pdfgen import canvas

class PageCountCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.page_count = 0

    def showPage(self):
        self.page_count += 1
        super().showPage()

    def save(self):
        print(f"[{self._filename}] Total pages generated: {self.page_count}")
        super().save()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=28,
        rightMargin=28,
        topMargin=18,
        bottomMargin=18,
        canvasmaker=PageCountCanvas
    )

    styles = getSampleStyleSheet()
    
    name_style = ParagraphStyle(
        'NameStyle',
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=20,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#0F172A')
    )

    contact_style = ParagraphStyle(
        'ContactStyle',
        fontName='Helvetica',
        fontSize=8.8,
        leading=11.5,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#334155')
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        fontName='Helvetica-Bold',
        fontSize=9.8,
        leading=11.5,
        textColor=colors.HexColor('#0F172A'),
        spaceAfter=1,
        spaceBefore=2
    )

    body_style = ParagraphStyle(
        'BodyStyle',
        fontName='Helvetica',
        fontSize=8.0,
        leading=10.0,
        textColor=colors.HexColor('#1E293B')
    )

    bullet_style = ParagraphStyle(
        'BulletStyle',
        fontName='Helvetica',
        fontSize=7.8,
        leading=9.8,
        textColor=colors.HexColor('#334155'),
        leftIndent=10,
        firstLineIndent=-6,
        spaceAfter=1
    )

    proj_title_left = ParagraphStyle(
        'ProjTitleLeft',
        fontName='Helvetica-Bold',
        fontSize=8.8,
        leading=10.5,
        textColor=colors.HexColor('#0F172A')
    )

    proj_title_right = ParagraphStyle(
        'ProjTitleRight',
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=10.5,
        alignment=TA_RIGHT,
        textColor=colors.HexColor('#2563EB')
    )

    tech_stack_style = ParagraphStyle(
        'TechStackStyle',
        fontName='Helvetica-Oblique',
        fontSize=7.8,
        leading=9.5,
        textColor=colors.HexColor('#475569'),
        spaceAfter=1.5
    )

    story = []

    # Name Header
    story.append(Paragraph("NILESH SANPADA", name_style))
    story.append(Spacer(1, 1))
    
    # Contact Row
    contact_text = (
        'Bengaluru, India &nbsp;—&nbsp; '
        '<a href="mailto:nileshsanpada@gmail.com"><font color="#2563EB"><u>nileshsanpada@gmail.com</u></font></a> &nbsp;—&nbsp; '
        '+91-8827256350<br/>'
        '<a href="https://linkedin.com/in/nilesh-sanpada"><font color="#2563EB"><u>LinkedIn</u></font></a> &nbsp;—&nbsp; '
        '<a href="https://github.com/Nileshsanpada"><font color="#2563EB"><u>GitHub</u></font></a> &nbsp;—&nbsp; '
        '<a href="https://mern-stack-project-khe7.vercel.app/"><font color="#2563EB"><u>Portfolio / Projects</u></font></a>'
    )
    story.append(Paragraph(contact_text, contact_style))
    story.append(Spacer(1, 1))

    def add_section_header(title):
        story.append(Paragraph(title.upper(), section_heading))
        story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#94A3B8'), spaceBefore=1, spaceAfter=2))

    # SUMMARY
    add_section_header("Summary")
    summary_text = (
        "Computer Science graduate with hands-on experience building full-stack and backend applications using Java, Spring Boot, "
        "React.js, REST APIs, MySQL, and MongoDB. Strong foundation in Object-Oriented Programming, Data Structures and Algorithms, DBMS, "
        "API development, and software engineering fundamentals. Experienced in developing frontend-backend integrations, implementing business logic, "
        "working with databases, debugging application issues, and using Git-based development workflows. Strong problem-solving skills with a focus on "
        "building reliable and maintainable software."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 1))

    # EDUCATION
    add_section_header("Education")
    edu_table_data = [
        [
            Paragraph("<b>Medi-Caps University, Indore</b>", proj_title_left),
            Paragraph("2025", ParagraphStyle('RightText', parent=proj_title_left, alignment=TA_RIGHT))
        ],
        [
            Paragraph("Bachelor of Technology (B.Tech) in Computer Science and Engineering", body_style),
            Paragraph("<b>CGPA: 8.0/10</b>", ParagraphStyle('RightTextBody', parent=body_style, alignment=TA_RIGHT))
        ]
    ]
    edu_table = Table(edu_table_data, colWidths=[390, 166])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(edu_table)
    story.append(Spacer(1, 1))

    # PROJECTS
    add_section_header("Projects")

    # Project 1: School Management System
    p1_data = [
        [
            Paragraph("School Management System", proj_title_left),
            Paragraph('<a href="https://school-management-system-n8pj.vercel.app/login"><font color="#2563EB"><u>Live Demo</u></font></a>', proj_title_right)
        ]
    ]
    t1 = Table(p1_data, colWidths=[410, 146])
    t1.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t1)
    story.append(Paragraph("React.js, Java, Spring Boot, Spring Security, REST APIs, MySQL, JWT", tech_stack_style))
    p1_bullets = [
        "Developed a full-stack School Management System using React.js and Spring Boot to manage admissions, students, teachers, attendance, examinations, results, and fee payments.",
        "Implemented JWT-based authentication and role-based access control for Admin, Teacher, and Parent users using Spring Security.",
        "Designed a layered Controller-Service-Repository architecture with Spring Data JPA and MySQL for maintainable backend services and structured data management.",
        "Built REST APIs and integrated them with the React.js frontend using Axios, implementing validation, exception handling, attendance tracking, result management, and fee status calculation."
    ]
    for b in p1_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 1))

    # Project 2: Opportunex
    p2_data = [
        [
            Paragraph("Opportunex – Job Portal Application", proj_title_left),
            Paragraph('<a href="https://mern-stack-project-khe7.vercel.app/"><font color="#2563EB"><u>Live Demo</u></font></a>', proj_title_right)
        ]
    ]
    t2 = Table(p2_data, colWidths=[410, 146])
    t2.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t2)
    story.append(Paragraph("MongoDB, Express.js, React.js, Node.js", tech_stack_style))
    p2_bullets = [
        "Developed a full-stack job portal using the MERN stack to connect students seeking job opportunities with recruiters.",
        "Built a responsive React.js interface with reusable components, form handling, and API integration to improve job discovery and user experience.",
        "Developed REST APIs and backend services using Node.js and Express.js with MongoDB for user, job, and application data management.",
        "Used Git and GitHub for version control and implemented database operations and frontend-backend integration."
    ]
    for b in p2_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 1))

    # TECHNICAL SKILLS
    add_section_header("Technical Skills")
    skills_text = (
        "<b>Programming Languages:</b> Java, JavaScript, SQL, Python, C, C++<br/>"
        "<b>Backend:</b> Spring Boot, Spring Data JPA, REST APIs, JDBC, Node.js, Express.js<br/>"
        "<b>Frontend:</b> React.js, HTML5, CSS3<br/>"
        "<b>Databases:</b> MySQL, MongoDB<br/>"
        "<b>Core Concepts:</b> Object-Oriented Programming, Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering<br/>"
        "<b>Tools:</b> Git, GitHub, Maven, npm, MySQL Workbench, VS Code<br/>"
        "<b>DevOps:</b> Linux, Docker, Jenkins, CI/CD, AWS"
    )
    story.append(Paragraph(skills_text, body_style))
    story.append(Spacer(1, 1))

    # RELEVANT COURSEWORK
    add_section_header("Relevant Coursework")
    coursework_text = "Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Software Engineering"
    story.append(Paragraph(coursework_text, body_style))
    story.append(Spacer(1, 1))

    # ADDITIONAL
    add_section_header("Additional")
    add_bullets = [
        "Strong interest in backend engineering, REST API development, full-stack development, and scalable software systems.",
        "Comfortable learning new technologies, debugging applications, understanding existing codebases, and solving technical problems independently.",
        "Open to entry-level Software Engineering, Java Developer, Backend Developer, and Full-Stack Developer opportunities in Bengaluru."
    ]
    for b in add_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))

    doc.build(story)

if __name__ == "__main__":
    os.makedirs("d:/portfolio/portfolio/public", exist_ok=True)
    os.makedirs("d:/portfolio/portfolio/dist", exist_ok=True)
    build_pdf("d:/portfolio/portfolio/public/resume.pdf")
    build_pdf("d:/portfolio/portfolio/dist/resume.pdf")
