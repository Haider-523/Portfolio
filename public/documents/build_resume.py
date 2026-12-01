#!/usr/bin/env python3
"""Rebuild HZ-Resume.pdf (Dec 2026) — fixes the stale Jun 2026 Word résumé:
CGPA 3.44 (was 3.38), LinkedIn haiderzaman-dev (was haider-zaman-49209637b),
adds Salon + SocialApp + CodeAlpha, removes the YouTube UI Clone,
skills rebuilt from the real .NET stack, Maktab e Qulaab spelling unified.
Source of truth: portfolio.ts + Haider's confirmations (17 Nov, 1 Dec 2026).
"""
from fpdf import FPDF

GREEN = (15, 61, 46)       # #0F3D2E deep forest green
ACCENT = (4, 120, 87)      # #047857
MUTED = (75, 85, 99)       # grey
DARK = (17, 24, 39)
RULE = (220, 234, 217)     # sage line

REG = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"


class Resume(FPDF):
    def __init__(self):
        super().__init__("P", "mm", "A4")
        self.set_auto_page_break(auto=True, margin=14)
        self.set_margins(18, 15, 18)
        self.add_font("sans", "", REG)
        self.add_font("sans", "B", BOLD)
        self.add_page()

    def section(self, title):
        self.ln(4.5)
        self.set_font("sans", "B", 11)
        self.set_text_color(*GREEN)
        self.cell(0, 6, title.upper(), new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(*RULE)
        self.set_line_width(0.4)
        self.line(self.l_margin, self.get_y(), self.w - self.r_margin, self.get_y())
        self.ln(2.2)

    def head(self, left, right):
        """Bold left title, grey right date on one line."""
        self.set_font("sans", "B", 10.5)
        self.set_text_color(*DARK)
        lw = self.get_string_width(left)
        self.cell(lw + 1, 5.5, left, new_x="END")
        self.set_font("sans", "", 9.5)
        self.set_text_color(*MUTED)
        self.cell(0, 5.5, right, align="R", new_x="LMARGIN", new_y="NEXT")

    def sub(self, text):
        self.set_font("sans", "", 9.5)
        self.set_text_color(*MUTED)
        self.multi_cell(0, 4.8, text, new_x="LMARGIN", new_y="NEXT")

    def bullets(self, items):
        self.set_font("sans", "", 10)
        self.set_text_color(*DARK)
        for it in items:
            x = self.get_x()
            self.cell(4, 5, "\u2022")
            self.multi_cell(0, 5, it, new_x="LMARGIN", new_y="NEXT")
            self.set_x(x)
        self.ln(0.5)

    def entry_gap(self):
        self.ln(1.5)


pdf = Resume()

# ---------- Header ----------
pdf.set_font("sans", "B", 24)
pdf.set_text_color(*GREEN)
pdf.cell(0, 10, "Haider Zaman", align="C", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("sans", "B", 11.5)
pdf.set_text_color(*ACCENT)
pdf.cell(0, 6, "Junior .NET Backend Developer", align="C", new_x="LMARGIN", new_y="NEXT")
pdf.ln(1.5)
pdf.set_font("sans", "", 9.5)
pdf.set_text_color(*MUTED)
pdf.cell(
    0, 5,
    "Multan, Pakistan  \u00b7  +92370-1403149  \u00b7  haiderzaman.dev@gmail.com  \u00b7  "
    "linkedin.com/in/haiderzaman-dev  \u00b7  github.com/Haider-523",
    align="C", new_x="LMARGIN", new_y="NEXT",
)
pdf.set_draw_color(*GREEN)
pdf.set_line_width(0.7)
pdf.line(pdf.l_margin, pdf.get_y() + 2, pdf.w - pdf.r_margin, pdf.get_y() + 2)
pdf.ln(2)

# ---------- Summary ----------
pdf.section("Summary")
pdf.set_font("sans", "", 10.5)
pdf.set_text_color(*DARK)
pdf.multi_cell(
    0, 5.6,
    "BS Computer Science student at MNSUAM and junior .NET backend developer. I build real, tested "
    "backend systems \u2014 a salon management system for a real client (64/64 tests passing) and a social "
    "platform on ASP.NET Core with SQL Server. I teach programming to 20+ students and compete in ICPC, "
    "where my team took Silver and 5th in Pakistan. Seeking junior .NET backend roles where I can ship "
    "production code.",
    new_x="LMARGIN", new_y="NEXT",
)

# ---------- Education ----------
pdf.section("Education")
pdf.head("Muhammad Nawaz Shareef University of Agriculture, Multan", "2024 \u2013 2028")
pdf.sub("BS Computer Science  \u00b7  CGPA: 3.44 / 4.00  \u00b7  2nd Position \u2014 University Programming Contest (Dec 2024)")
pdf.sub("Relevant coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Systems "
        "(SQL Server), .NET (Core, Web API, MVC), Python Programming, Programming Fundamentals")

# ---------- Experience ----------
pdf.section("Experience")
pdf.head("Software Programming Instructor \u2014 Maktab e Qulaab", "Sep 2024 \u2013 Present")
pdf.sub("Multan, Pakistan")
pdf.bullets([
    "Teaching programming fundamentals, OOP, data structures and basic Python to 20+ students across "
    "online and in-person sessions.",
    "Designed structured lesson plans in C, C++ and Python with introductory machine learning; mentoring "
    "in competitive programming, GitHub portfolio building and real-world project development.",
])
pdf.entry_gap()
pdf.head(".NET Developer (Internship) \u2014 CodeAlpha", "Aug \u2013 Sep 2026")
pdf.sub("Remote \u00b7 Multan, Pakistan")
pdf.bullets([
    "Built SocialApp, a social media platform with ASP.NET Core MVC and C# \u2014 user authentication, "
    "posts and image uploads; database management and responsive web design.",
])

# ---------- Projects ----------
pdf.section("Projects")

def project(name, stack, year, bullets):
    pdf.set_font("sans", "B", 10.5)
    pdf.set_text_color(*DARK)
    right = f"{stack}   {year}"
    avail = pdf.w - pdf.l_margin - pdf.r_margin
    name_w = pdf.get_string_width(name)
    pdf.set_font("sans", "B", 9)
    right_w = pdf.get_string_width(right)
    if name_w + right_w + 4 <= avail:
        # One line: name left, stack + year right.
        pdf.set_font("sans", "B", 10.5)
        pdf.cell(name_w + 1, 5.5, name, new_x="END")
        pdf.set_font("sans", "B", 9)
        pdf.set_text_color(*ACCENT)
        pdf.cell(0, 5.5, right, align="R", new_x="LMARGIN", new_y="NEXT")
    else:
        # Name too long to share the line: stack goes on its own
        # line underneath (otherwise the two collide — the UniGuide
        # overlap in the first build).
        pdf.set_font("sans", "B", 10.5)
        pdf.cell(0, 5.5, name, new_x="LMARGIN", new_y="NEXT")
        pdf.set_font("sans", "B", 9)
        pdf.set_text_color(*ACCENT)
        pdf.cell(0, 5, right, new_x="LMARGIN", new_y="NEXT")
    pdf.bullets(bullets)
    pdf.ln(0.5)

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
pdf.section("Technical Skills")
pdf.set_font("sans", "", 10)
pdf.set_text_color(*DARK)
skills = [
    ("Languages:", "C#, C, C++, Python, HTML, CSS, JavaScript"),
    ("Backend & Frameworks:", "ASP.NET Core (MVC, Web API), .NET 10, Entity Framework Core, WPF, MVVM"),
    ("Databases:", "SQL Server, SQLite"),
    ("Developer Tools:", "Visual Studio, VS Code, Git, GitHub"),
    ("Core Concepts:", "Data Structures & Algorithms, OOP, REST APIs, Competitive Programming"),
]
for label, val in skills:
    pdf.set_font("sans", "B", 10)
    pdf.set_text_color(*GREEN)
    lw = pdf.get_string_width(label + " ")
    pdf.cell(lw, 5.5, label + " ", new_x="END")
    pdf.set_font("sans", "", 10)
    pdf.set_text_color(*DARK)
    pdf.cell(0, 5.5, val, new_x="LMARGIN", new_y="NEXT")

# ---------- Competitions & Activities ----------
pdf.section("Competitions & Activities")
pdf.head("Competitive Programming", "Dec 2024 \u2013 Feb 2026")
pdf.sub("300+ problems solved across LeetCode, Codeforces and CodeChef  \u00b7  "
        "leetcode.com/u/Haider5123  \u00b7  codeforces.com/profile/Haider5123")
pdf.bullets([
    "ICPC (Dec 2025 & Feb 2026) \u2014 Silver Medal, 5th in Pakistan (online preliminary); qualified for "
    "the ICPC Asia West Continental Round.",
    "MIT Programming Contest (Nov 2025) \u00b7 Calico Coding Contest (May 2025) \u00b7 Ignite International "
    "Competition (May 2025) \u00b7 Veiro Mind AI Competition (Oct 2025) \u00b7 COMSATS Programming Contest "
    "(Dec 2025) \u00b7 PIT \u2014 Punjab IT Board (Nov 2025) \u00b7 Maktab e Qulaab Contest (Nov 2025) \u00b7 "
    "University Programming Contest (Dec 2024) \u2014 2nd Position.",
])
pdf.entry_gap()
pdf.head("Competitive Programming Team \u2014 Team Leader", "2025 \u2013 Present")
pdf.sub("MNSUAM, Multan")
pdf.bullets([
    "Led a 3-member team in 9 national and international contests, coordinating practice sessions and "
    "contest strategy; organized weekly problem-solving sessions.",
])

out = "/home/hatch/workspace/goals/haider-zaman-multan-search-ranking/files/portfolio-next/public/documents/HZ-Resume.pdf"
pdf.output(out)
print("wrote", out, "pages:", pdf.pages_count)
