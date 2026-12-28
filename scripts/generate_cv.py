#!/usr/bin/env python3
"""Generate the downloadable PMP CV PDF."""

from __future__ import annotations

from pathlib import Path

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "Ozoemenam-Nwaduhu-PMP-CV.pdf"

PAGE_WIDTH = 595
PAGE_HEIGHT = 842
LEFT = 40
RIGHT = 555
CONTENT_WIDTH = RIGHT - LEFT
BOTTOM = 38
TOP = 800
NAVY = (0.086, 0.2, 0.365)
BODY = (0.22, 0.25, 0.28)

# Page 1 is denser so five roles fit cleanly; page 2 opens up so the remaining
# role, certifications, and education fill the sheet without looking sparse.
PAGE_STYLES = {
    1: {
        "body_size": 9.15,
        "body_leading": 12.55,
        "bullet_size": 9.05,
        "bullet_leading": 12.7,
        "role_title_size": 9.35,
        "role_date_size": 8.0,
        "role_title_gap": 15.0,
        "role_after": 11.5,
        "heading_size": 10.5,
        "heading_after": 17.5,
        "section_gap": 9.0,
        "para_after": 5.4,
        "cert_after": 4.6,
        "edu_after": 6.2,
    },
    2: {
        "body_size": 10.7,
        "body_leading": 18.05,
        "bullet_size": 10.6,
        "bullet_leading": 17.85,
        "role_title_size": 11.2,
        "role_date_size": 9.1,
        "role_title_gap": 19.4,
        "role_after": 20.5,
        "heading_size": 12.2,
        "heading_after": 25.5,
        "section_gap": 20.0,
        "para_after": 8.0,
        "cert_after": 14.8,
        "edu_after": 16.8,
    },
}

FONT_CANDIDATES = (
    (
        Path("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"),
        Path("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"),
    ),
    (
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    ),
    (
        Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf"),
        Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf"),
    ),
)


def register_fonts() -> tuple[str, str]:
    for regular, bold in FONT_CANDIDATES:
        if regular.exists() and bold.exists():
            pdfmetrics.registerFont(TTFont("CVSans", str(regular)))
            pdfmetrics.registerFont(TTFont("CVSans-Bold", str(bold)))
            return "CVSans", "CVSans-Bold"
    raise SystemExit(
        "Need Liberation Sans or DejaVu Sans so PMP® and Universität render cleanly."
    )


def wrap_text(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    if not words:
        return [""]
    lines: list[str] = []
    current = words[0]
    for word in words[1:]:
        trial = f"{current} {word}"
        if pdfmetrics.stringWidth(trial, font, size) <= width:
            current = trial
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines


class CvWriter:
    def __init__(self, path: Path, regular: str, bold: str) -> None:
        self.regular = regular
        self.bold = bold
        self.canvas = canvas.Canvas(str(path), pagesize=(PAGE_WIDTH, PAGE_HEIGHT))
        self.canvas.setTitle("Ozoemenam Endurance Nwaduhu, PMP®")
        self.canvas.setAuthor("Ozoemenam Endurance Nwaduhu")
        self.y = TOP
        self.page_count = 1

    def style(self) -> dict[str, float]:
        return PAGE_STYLES[self.page_count]

    def new_page(self) -> None:
        self.canvas.showPage()
        self.y = TOP
        self.page_count += 1
        if self.page_count not in PAGE_STYLES:
            raise SystemExit(f"CV must stay on 2 pages, got {self.page_count}.")

    def ensure_space(self, needed: float) -> None:
        if self.y - needed < BOTTOM:
            self.new_page()

    def keep_together(self, needed: float) -> None:
        if self.y - needed < BOTTOM:
            self.new_page()

    def draw_wrapped(
        self,
        text: str,
        *,
        font: str,
        size: float,
        color: tuple[float, float, float],
        leading: float,
        x: float = LEFT,
        width: float = CONTENT_WIDTH,
    ) -> None:
        lines = wrap_text(text, font, size, width)
        for line in lines:
            self.ensure_space(leading)
            self.canvas.setFillColorRGB(*color)
            self.canvas.setFont(font, size)
            self.canvas.drawString(x, self.y, line)
            self.y -= leading

    def heading(self, text: str) -> None:
        style = self.style()
        self.ensure_space(style["heading_after"] + 18)
        style = self.style()
        if self.y < TOP - 24:
            self.y -= style["section_gap"]
        self.canvas.setFillColorRGB(*NAVY)
        self.canvas.setFont(self.bold, style["heading_size"])
        self.canvas.drawString(LEFT, self.y, text)
        self.y -= style["heading_after"]

    def paragraph(self, text: str) -> None:
        style = self.style()
        self.draw_wrapped(
            text,
            font=self.regular,
            size=style["body_size"],
            color=BODY,
            leading=style["body_leading"],
        )
        self.y -= style["para_after"]

    def job_height(self, title: str, dates: str, bullets: list[str]) -> float:
        style = self.style()
        height = style["role_title_gap"]
        title_width = pdfmetrics.stringWidth(title, self.bold, style["role_title_size"])
        date_width = pdfmetrics.stringWidth(dates, self.regular, style["role_date_size"])
        if title_width + date_width + 14 > CONTENT_WIDTH:
            height += style["role_title_gap"]
        for bullet in bullets:
            lines = wrap_text(bullet, self.regular, style["bullet_size"], CONTENT_WIDTH - 14)
            height += style["bullet_leading"] * len(lines)
        height += style["role_after"]
        return height

    def job(self, title: str, dates: str, bullets: list[str]) -> None:
        self.keep_together(self.job_height(title, dates, bullets))
        style = self.style()
        title_width = pdfmetrics.stringWidth(title, self.bold, style["role_title_size"])
        date_width = pdfmetrics.stringWidth(dates, self.regular, style["role_date_size"])
        self.canvas.setFillColorRGB(*NAVY)
        self.canvas.setFont(self.bold, style["role_title_size"])
        self.canvas.drawString(LEFT, self.y, title)
        self.canvas.setFillColorRGB(*BODY)
        self.canvas.setFont(self.regular, style["role_date_size"])
        if title_width + date_width + 14 > CONTENT_WIDTH:
            self.y -= style["role_title_gap"]
        self.canvas.drawRightString(RIGHT, self.y, dates)
        self.y -= style["role_title_gap"]
        for bullet in bullets:
            lines = wrap_text(bullet, self.regular, style["bullet_size"], CONTENT_WIDTH - 14)
            for index, line in enumerate(lines):
                self.ensure_space(style["bullet_leading"])
                style = self.style()
                self.canvas.setFillColorRGB(*BODY)
                self.canvas.setFont(self.regular, style["bullet_size"])
                prefix = "- " if index == 0 else "  "
                self.canvas.drawString(LEFT + 12, self.y, f"{prefix}{line}")
                self.y -= style["bullet_leading"]
        self.y -= style["role_after"]

    def save(self) -> None:
        self.canvas.save()


def build() -> None:
    regular, bold = register_fonts()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    writer = CvWriter(OUTPUT, regular, bold)
    c = writer.canvas

    c.setFillColorRGB(*NAVY)
    c.setFont(bold, 16)
    c.drawString(LEFT, writer.y, "Ozoemenam Endurance Nwaduhu, PMP®")
    writer.y = 782
    c.setFont(regular, 8.4)
    c.drawString(
        LEFT,
        writer.y,
        "PMP | Project Planner & Project Controls | Primavera P6 & MS Project | Earned Value & Risk Management | Programme Delivery",
    )
    writer.y = 769.5
    c.setFillColorRGB(*BODY)
    c.setFont(regular, 8.0)
    c.drawString(
        LEFT,
        writer.y,
        "Dublin, Ireland | ozoemenamnwaduhu@gmail.com | nwaduhuozoemenam.com | linkedin.com/in/ozoemenam-nwaduhu-2a541123a",
    )
    writer.y = 754
    c.setStrokeColorRGB(*NAVY)
    c.setLineWidth(1.1)
    c.line(LEFT, writer.y, RIGHT, writer.y)
    writer.y = 734

    writer.heading("EXECUTIVE PROFILE")
    writer.paragraph(
        "I plan and control projects so that the schedule, the cost and the risks stay visible from kickoff to handover."
    )
    writer.paragraph(
        "I am a PMP-certified Project Planner with more than five years of project, product and delivery leadership. "
        "My core work is building and maintaining Primavera P6 and Microsoft Project (MS Project) schedules: "
        "logic-driven programmes, resource loading, baselines, weekly progress updates and critical path analysis. "
        "I use Earned Value to track cost and schedule performance. I report S-curves and variances in Power BI and Excel, with a recovery plan rather than a surprise."
    )
    writer.paragraph(
        "Before moving into planning, I led cross-functional product and delivery teams, managed budgets and roadmaps, and built reporting "
        "that leadership used to make decisions. That background shapes how I plan today: I work closely with the people doing the work, keep "
        "stakeholders aligned, and make sure the numbers behind every update can be trusted."
    )
    writer.paragraph(
        "I also founded GlobalMoveHub, an education and relocation platform, where I plan and track client application timelines, budgets and "
        "deadlines across multiple countries."
    )
    writer.paragraph(
        "I focus on planning and project controls for construction, engineering, pharma and data centre projects."
    )

    writer.heading("CORE COMPETENCIES")
    writer.paragraph(
        "Primavera P6, Microsoft Project (MS Project), Power BI, Excel (S-curves and Earned Value reporting), "
        "Project Scheduling, Project Controls, Critical Path Method, Earned Value Management, Baseline Management, "
        "Progress Reporting, Risk Management, Cost Control, Stakeholder Management"
    )

    writer.heading("PROFESSIONAL EXPERIENCE")
    writer.job(
        "Founder & CEO - Global Relocation Guide",
        "Dec 2024 - Present | Remote",
        [
            "I lead delivery for an education and visa consultancy and the GlobalMoveHub global mobility platform.",
            "I schedule client application timelines end to end and track milestones on each engagement.",
            "I plan budgets and coordinate stakeholders across borders.",
        ],
    )
    writer.job(
        "Site Logistics Operative - MCR Group",
        "Aug 2026 - Dec 2026 | Dublin, Ireland",
        [
            "I supported on-site operations across active build phases.",
            "I coordinated site logistics and workflows so delivery could keep moving.",
        ],
    )
    writer.job(
        "Operations Analyst - Su.N Gastronomie Betriebs GmbH",
        "Jun 2025 - Jun 2026 | Vienna, Austria",
        [
            "I tracked operational workflows and coordinated resources in a fast-paced environment.",
            "I used operational and point-of-sale records to find process bottlenecks and reduce reconciliation breaks.",
            "I coordinated inventory tracking and supplier invoicing so those records stayed consistent.",
            "I produced structured management reporting and KPI monitoring dashboards.",
        ],
    )
    writer.job(
        "Product Manager & Financial Data Analyst - Zion Global Limited",
        "May 2023 - May 2026 | Abuja, Nigeria (Remote)",
        [
            "I led the planning and delivery of product releases for a financial services business.",
            "I planned and prioritised a multi-release AI/ML product roadmap, delivering a 45% revenue uplift within six months.",
            "I led cross-functional delivery squads, tracking milestones and dependencies, and improved delivery efficiency by 33%.",
            "I built SQL data pipelines and reporting that removed reconciliation breaks and gave leadership reliable progress and cost data.",
            "I introduced customer behaviour metrics to guide decisions, contributing to a 43-point rise in NPS.",
            "I mentored 8+ product managers on planning, prioritisation and delivery reporting.",
        ],
    )
    writer.job(
        "Executive Product Manager & Quantitative Finance Analyst - Bostaneeastern",
        "May 2022 - Apr 2023 | Saudi Arabia (Remote)",
        [
            "I coordinated vendor and partner delivery that unlocked $10M in new revenue lines.",
            "I led portfolio-level planning, cost control and risk control across a $50M+ product portfolio.",
            "I ran a Voice-of-the-Customer programme that lifted core product NPS from +32 to +65.",
            "I streamlined decision and reporting workflows, improving execution speed by 40%.",
        ],
    )
    writer.job(
        "Product Manager & Data Analytics Strategy Lead - SynCore EDU LLC",
        "Oct 2021 - Mar 2022 | United States (Remote)",
        [
            "I led product delivery and data strategy for an education technology platform.",
            "I built and coached a team of 8+ product managers, setting delivery cadence, priorities and reporting.",
            "I planned and delivered a data-informed roadmap that supported 25% annual revenue growth and more than $8M in incremental revenue from new AI features.",
            "I delivered customer data automation that increased platform activity by 35%.",
        ],
    )

    writer.heading("LICENSES, CERTIFICATIONS & MEMBERSHIPS")
    for line in [
        "Project Management Professional (PMP) - Project Management Institute (PMI) | Issued Dec 2026 | Expires Dec 2029 | Above Target overall and in all three domains | PMI ID: 12275900",
        "Primavera P6 Professional and Microsoft Project (MS Project) | Baseline Scheduling, Critical Path Method (CPM), Resource Loading & Progress Tracking",
        "Control and Replan using Earned Value and Risk Management - Politecnico di Milano | Issued Dec 2026",
        "PMI Membership (Ireland Chapter) - Project Management Institute | Issued Dec 2026 | Expires Dec 2027 | Credential ID: 12275900",
        "Foundations of Project Management - Google Certification",
        "Safe Pass & Manual Handling | Construction Site Compliance (Ireland)",
    ]:
        style = writer.style()
        lines = wrap_text(line, regular, style["bullet_size"], CONTENT_WIDTH)
        writer.keep_together(style["body_leading"] * len(lines) + style["cert_after"])
        style = writer.style()
        writer.draw_wrapped(
            line,
            font=regular,
            size=style["bullet_size"],
            color=BODY,
            leading=style["body_leading"],
        )
        writer.y -= style["cert_after"]

    writer.heading("EDUCATION")
    for line in [
        "Master of Science, Data Analytics (in progress) - University of Hertfordshire | Expected September 2027 | Applying data analytics, enterprise databases, and machine learning to project planning, controls and reporting",
        "Bachelor of Arts, Accounting and Finance - Independent College Dublin | Key modules: Construction Contract Accounting (IFRS 15), Cost Accounting, and Financial Management",
        "Bachelor of Applied Science (BASc), Artificial Intelligence - Johannes Kepler Universität Linz | Machine learning, data science, and AI-driven product and project delivery",
        "Higher National Diploma (HND), Accounting - Federal Polytechnic Oko, Anambra State | Grade: 3.20/4.00 | Cost-benefit analysis and decision-making",
    ]:
        style = writer.style()
        lines = wrap_text(line, regular, style["bullet_size"], CONTENT_WIDTH)
        writer.keep_together(style["body_leading"] * len(lines) + style["edu_after"])
        style = writer.style()
        writer.draw_wrapped(
            line,
            font=regular,
            size=style["bullet_size"],
            color=BODY,
            leading=style["body_leading"],
        )
        writer.y -= style["edu_after"]

    if writer.page_count != 2:
        raise SystemExit(f"CV must stay on 2 pages, got {writer.page_count}.")

    writer.save()
    print(f"Wrote {OUTPUT} ({writer.page_count} pages)")


if __name__ == "__main__":
    build()
