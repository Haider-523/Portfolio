#!/usr/bin/env python3
"""Build HZ-Resume.docx — same content as HZ-Resume.pdf (built by
build_resume.py). Word version for recruiters who ask for .docx.
Source of truth: portfolio.ts + Haider's confirmations.
"""
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

GREEN = RGBColor(0x0F, 0x3D, 0x2E)
ACCENT = RGBColor(0x04, 0x78, 0x57)
MUTED = RGBColor(0x4B, 0x55, 0x63)
DARK = RGBColor(0x11, 0x18, 0x27)

doc = Document()
st = doc.styles["Normal"]
st.font.name = "Calibri"
st.font.size = Pt(10.5)
st.paragraph_format.space_after = Pt(2)
st.paragraph_format.line_spacing = 1.15
for section in doc.sections:
    section.top_margin = Inches(0.6)
    section.bottom_margin = Inches(0.55)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)


def heading(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(12)
    p.paragraph_format.space_after = Pt(4)
    r = p.add_run(text.upper())
    r.bold = True
    r.font.size = Pt(11)
    r.font.color.rgb = GREEN
    r.font.name = "Calibri"
    # underline rule via bottom border
    pPr = p._p.get_or_add_pPr()
    pBdr = pPr.makeelement(
        "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}pBdr", {})
    bottom = pBdr.makeelement(
        "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}bottom",
        {"{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val": "single",
         "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}sz": "6",
         "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}space": "2",
         "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}color": "DCEAD9"})
    pBdr.append(bottom)
    pPr.append(pBdr)
    return p


def entry_head(left, right):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(1)
    r = p.add_run(left)
    r.bold = True
    r.font.size = Pt(10.5)
    r.font.color.rgb = DARK
    r2 = p.add_run("\t" + right)
    r2.font.size = Pt(9.5)
    r2.font.color.rgb = MUTED
    p.paragraph_format.tab_stops.add_tab_stop(Inches(7.0))
    return p


def sub(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(text)
    r.font.size = Pt(9.5)
    r.font.color.rgb = MUTED
    return p


def bullets(items):
    for it in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(1)
        p.paragraph_format.left_indent = Inches(0.25)
        r = p.add_run(it)
        r.font.size = Pt(10)
        r.font.color.rgb = DARK
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


# ---------- Header ----------
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(1)
r = p.add_run("Haider Zaman")
r.bold = True
r.font.size = Pt(24)
r.font.color.rgb = GREEN

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(4)
r = p.add_run("Junior .NET Backend Developer")
r.bold = True
r.font.size = Pt(11.5)
r.font.color.rgb = ACCENT

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(6)
r = p.add_run(
    "Multan, Pakistan  ·  +92370-1403149  ·  haiderzaman.dev@gmail.com  ·  "
    "linkedin.com/in/haiderzaman-dev  ·  github.com/Haider-523")
r.font.size = Pt(9.5)
r.font.color.rgb = MUTED

# ---------- Summary ----------
heading("Summary")
p = doc.add_paragraph()
r = p.add_run(
    "BS Computer Science student at MNSUAM and junior .NET backend developer. I build real, tested "
    "backend systems \u2014 a salon management system for a real client (64/64 tests passing) and a social "
    "platform on ASP.NET Core with SQL Server. I teach programming to 20+ students and compete in ICPC, "
    "where my team took Silver and 5th in Pakistan. Seeking junior .NET backend roles where I can ship "
    "production code.")
r.font.size = Pt(10.5)

# ---------- Education ----------
heading("Education")
entry_head("Muhammad Nawaz Shareef University of Agriculture, Multan", "2024 \u2013 2028")
sub("BS Computer Science  \u00b7  CGPA: 3.44 / 4.00  \u00b7  2nd Position \u2014 University Programming Contest (Dec 2024)")
sub("Relevant coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Systems "
    "(SQL Server), .NET (Core, Web API, MVC), Python Programming, Programming Fundamentals")

# ---------- Experience ----------
heading("Experience")
entry_head("Software Programming Instructor \u2014 Maktab e Qulaab", "Sep 2024 \u2013 Present")
sub("Multan, Pakistan")
bullets([
    "Teaching programming fundamentals, OOP, data structures and basic Python to 20+ students across "
    "online and in-person sessions.",
    "Designed structured lesson plans in C, C++ and Python with introductory machine learning; mentoring "
    "in competitive programming, GitHub portfolio building and real-world project development.",
])
entry_head(".NET Developer (Internship) \u2014 CodeAlpha", "Aug \u2013 Sep 2026")
sub("Remote \u00b7 Multan, Pakistan")
bullets([
    "Built SocialApp, a social media platform with ASP.NET Core MVC and C# \u2014 user authentication, "
    "posts and image uploads; database management and responsive web design.",
])

# ---------- Projects ----------
heading("Projects")


def project(name, stack, year, items):
    entry_head(name, f"{stack}   {year}")
    bullets(items)


project("Stylish Hair Salon Management System", "C# \u00b7 .NET 10 \u00b7 WPF \u00b7 SQLite \u00b7 EF Core", "2026", [
    "Real client project \u2014 a complete desktop system for running a hair salon: appointments, walk-in "
    "queue, stations, billing, payments, inventory and financial reports.",
    "Full solution builds with 0 errors; 64/64 xUnit tests pass, covering business rules, security, "
    "migrations and backup.",
])
project("SocialApp \u2014 Social Media Platform", "ASP.NET Core MVC \u00b7 .NET 10 \u00b7 SQL Server \u00b7 Identity", "2026", [
    "Social media platform with user authentication, posts and image uploads; database management and "
    "responsive web design. Public GitHub repo.",
])
project("UniGuide \u2014 Smart University & Career Guidance Platform", "ASP.NET Core MVC \u00b7 C# \u00b7 SQL Server \u00b7 EF Core", "2026", [
    "Full-stack web application to assist intermediate students in selecting universities and career paths.",
])
project("AI-Based Personality Assessment (MBTI Quiz)", "HTML \u00b7 CSS \u00b7 JavaScript", "2025", [
    "Personality classification system developed during a 24-hour AI competition.",
])
project("Dynamic Quiz & Evaluation System", "HTML \u00b7 CSS \u00b7 JavaScript", "2025", [
    "Interactive quiz platform for C/C++ practice with customizable difficulty and question count; "
    "real-time evaluation showing correct, incorrect and final score.",
])
project("Encryption & Decryption System", "C", "2024", [
    "XOR-based symmetric encryption with cyclic key and ASCII offset; demonstrates bitwise operations "
    "and security basics.",
])
project("Classroom Attendance Tracker", "C++", "2025", [
    "Struct-based tracker with binary input validation and ANSI color-coded output showing per-student "
    "attendance summary.",
])
project("Unique Word Counter", "C", "2024", [
    "Sliding-window search algorithm using custom string functions without string.h to count word "
    "occurrences in input.",
])

# ---------- Technical Skills ----------
heading("Technical Skills")
skills = [
    ("Languages:", "C#, C, C++, Python, HTML, CSS, JavaScript"),
    ("Backend & Frameworks:", "ASP.NET Core (MVC, Web API), .NET 10, Entity Framework Core, WPF, MVVM"),
    ("Databases:", "SQL Server, SQLite"),
    ("Developer Tools:", "Visual Studio, VS Code, Git, GitHub"),
    ("Core Concepts:", "Data Structures & Algorithms, OOP, REST APIs, Competitive Programming"),
]
for label, val in skills:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(1)
    r = p.add_run(label + " ")
    r.bold = True
    r.font.size = Pt(10)
    r.font.color.rgb = GREEN
    r2 = p.add_run(val)
    r2.font.size = Pt(10)
    r2.font.color.rgb = DARK

# ---------- Competitions & Activities ----------
heading("Competitions & Activities")
entry_head("Competitive Programming", "Dec 2024 \u2013 Feb 2026")
sub("300+ problems solved across LeetCode, Codeforces and CodeChef  \u00b7  "
    "leetcode.com/u/Haider5123  \u00b7  codeforces.com/profile/Haider5123")
bullets([
    "ICPC (Dec 2025 & Feb 2026) \u2014 Silver Medal, 5th in Pakistan (online preliminary); qualified for "
    "the ICPC Asia West Continental Round.",
    "MIT Programming Contest (Nov 2025) \u00b7 Calico Coding Contest (May 2025) \u00b7 Ignite International "
    "Competition (May 2025) \u00b7 Veiro Mind AI Competition (Oct 2025) \u00b7 COMSATS Programming Contest "
    "(Dec 2025) \u00b7 PIT \u2014 Punjab IT Board (Nov 2025) \u00b7 Maktab e Qulaab Contest (Nov 2025) \u00b7 "
    "University Programming Contest (Dec 2024) \u2014 2nd Position.",
])
entry_head("Competitive Programming Team \u2014 Team Leader", "2025 \u2013 Present")
sub("MNSUAM, Multan")
bullets([
    "Led a 3-member team in 9 national and international contests, coordinating practice sessions and "
    "contest strategy; organized weekly problem-solving sessions.",
])

out = "/home/hatch/workspace/goals/haider-zaman-multan-search-ranking/files/portfolio-next/public/documents/HZ-Resume.docx"
doc.save(out)
print("wrote", out)
