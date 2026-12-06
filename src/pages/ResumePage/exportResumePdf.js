import { jsPDF } from 'jspdf';

const PAGE_W = 210;
const PAGE_H = 297;
const HEADER_H = 33;
const SIDE_X = 148;
const SIDE_W = PAGE_W - SIDE_X;

const COLORS = {
  headerBg: [20, 23, 31],
  orange: [255, 138, 61],
  orangeText: [214, 85, 10],
  orangeLight: [255, 177, 110],
  orangePillBg: [253, 239, 230],
  sideBg: [247, 248, 250],
  sideBorder: [230, 232, 238],
  ink: [20, 23, 31],
  body: [43, 46, 54],
  muted: [91, 96, 108],
  lightMuted: [154, 160, 174],
  linkMuted: [194, 199, 212],
  divider: [236, 238, 243],
  white: [255, 255, 255],
};

function drawSectionHeading(pdf, title, x, y, width) {
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.8);
  pdf.setTextColor(...COLORS.ink);
  pdf.text(title.toUpperCase(), x, y);
  pdf.setDrawColor(...COLORS.ink);
  pdf.setLineWidth(0.45);
  pdf.line(x, y + 1.6, x + width, y + 1.6);
  return y + 6.2;
}

function drawBulletList(pdf, items, x, y, maxWidth, fontSize = 8.8, lineH = 4.05, itemGap = 1.4) {
  let cursorY = y;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(fontSize);

  for (const item of items) {
    pdf.setFillColor(232, 102, 20);
    pdf.circle(x + 1.1, cursorY - 1.05, 0.55, 'F');
    pdf.setTextColor(...COLORS.body);
    const lines = pdf.splitTextToSize(item, maxWidth - 4.0);
    pdf.text(lines, x + 4.0, cursorY);
    cursorY += lines.length * lineH + itemGap;
  }

  return cursorY;
}

/**
 * Generates a 1-page A4 vector-text PDF for ATS compatibility and crisp printing.
 */
export function buildResumePdf(resume) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  pdf.setProperties({
    title: `${resume.name} — ${resume.role}`,
    subject: `${resume.role} Resume`,
    author: resume.name,
  });

  // 1. Header background + accent bar
  pdf.setFillColor(...COLORS.headerBg);
  pdf.rect(0, 0, PAGE_W, HEADER_H, 'F');
  pdf.setFillColor(...COLORS.orange);
  pdf.rect(0, HEADER_H - 0.9, PAGE_W, 0.9, 'F');

  // 2. Identity block (left)
  const leftX = 13;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(21);
  pdf.setTextColor(...COLORS.white);
  pdf.text(resume.name, leftX, 13.2);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10.5);
  pdf.setTextColor(...COLORS.orangeLight);
  pdf.text(resume.role, leftX, 19.6);

  const roleW = pdf.getTextWidth(resume.role);
  const badgeText = '3+ Years Experience';
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  const badgeW = pdf.getTextWidth(badgeText) + 5;
  const badgeX = leftX + roleW + 3.5;
  pdf.setFillColor(54, 41, 35);
  pdf.setDrawColor(168, 97, 52);
  pdf.setLineWidth(0.25);
  pdf.roundedRect(badgeX, 15.8, badgeW, 4.9, 2.4, 2.4, 'FD');
  pdf.setTextColor(255, 211, 176);
  pdf.text(badgeText, badgeX + 2.5, 19.15);

  const locationContact = resume.contact.find((c) => c.label === 'Location');
  if (locationContact) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.4);
    pdf.setTextColor(...COLORS.lightMuted);
    pdf.text(locationContact.value, leftX, 25.8);
  }

  // 3. Contact stack (right, leading-aligned)
  const contactX = 136;
  const primaryContacts = resume.contact.filter((c) => c.label === 'Email' || c.label === 'Phone');
  const linkContacts = resume.contact.filter((c) => c.label === 'Portfolio' || c.label === 'LinkedIn');

  let contactY = 10.8;
  for (const item of primaryContacts) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.2);
    pdf.setTextColor(...COLORS.white);
    if (item.href) {
      pdf.textWithLink(item.value, contactX, contactY, { url: item.href });
    } else {
      pdf.text(item.value, contactX, contactY);
    }
    contactY += 5.0;
  }

  contactY += 1.2;
  for (const item of linkContacts) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.1);
    pdf.setTextColor(...COLORS.linkMuted);
    if (item.href) {
      pdf.textWithLink(item.value, contactX, contactY, { url: item.href });
    } else {
      pdf.text(item.value, contactX, contactY);
    }
    contactY += 4.3;
  }

  // 4. Right sidebar background
  pdf.setFillColor(...COLORS.sideBg);
  pdf.rect(SIDE_X, HEADER_H, SIDE_W, PAGE_H - HEADER_H, 'F');
  pdf.setDrawColor(...COLORS.sideBorder);
  pdf.setLineWidth(0.3);
  pdf.line(SIDE_X, HEADER_H, SIDE_X, PAGE_H);

  // 5. Main column (Summary, Experience, Selected Projects)
  const mainX = 13;
  const mainW = 127;
  let mainY = HEADER_H + 9.5;

  mainY = drawSectionHeading(pdf, 'Professional Summary', mainX, mainY, mainW);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.1);
  pdf.setTextColor(...COLORS.body);
  const summaryLines = pdf.splitTextToSize(resume.summary, mainW);
  pdf.text(summaryLines, mainX, mainY);
  mainY += summaryLines.length * 4.2 + 6.5;

  mainY = drawSectionHeading(pdf, 'Professional Experience', mainX, mainY, mainW);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10.2);
  pdf.setTextColor(...COLORS.ink);
  pdf.text(resume.experience.title, mainX, mainY);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.0);
  const expDateW = pdf.getTextWidth(resume.experience.dates) + 5;
  const expDateX = mainX + mainW - expDateW;
  pdf.setFillColor(...COLORS.orangePillBg);
  pdf.roundedRect(expDateX, mainY - 3.4, expDateW, 4.9, 2.3, 2.3, 'F');
  pdf.setTextColor(...COLORS.orangeText);
  pdf.text(resume.experience.dates, expDateX + 2.5, mainY);

  mainY += 4.3;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.8);
  pdf.setTextColor(...COLORS.muted);
  pdf.text(`${resume.experience.org} · ${resume.experience.location}`, mainX, mainY);
  mainY += 5.0;

  mainY = drawBulletList(pdf, resume.experience.highlights, mainX, mainY, mainW, 8.8, 4.05, 1.5);
  mainY += 5.5;

  mainY = drawSectionHeading(pdf, 'Selected Projects', mainX, mainY, mainW);

  resume.projects.forEach((project, idx) => {
    if (idx > 0) {
      pdf.setDrawColor(...COLORS.divider);
      pdf.setLineWidth(0.25);
      pdf.line(mainX, mainY - 2.4, mainX + mainW, mainY - 2.4);
      mainY += 2.2;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.8);
    pdf.setTextColor(...COLORS.ink);
    pdf.text(project.title, mainX, mainY);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.4);
    pdf.setTextColor(...COLORS.muted);
    const ctxW = pdf.getTextWidth(project.context);
    pdf.text(project.context, mainX + mainW - ctxW, mainY);

    mainY += 4.1;
    pdf.setFont('courier', 'normal');
    pdf.setFontSize(8.0);
    pdf.setTextColor(...COLORS.orangeText);
    pdf.text(project.stack, mainX, mainY);

    mainY += 4.0;
    mainY = drawBulletList(pdf, project.highlights, mainX, mainY, mainW, 8.6, 3.8, 1.2);
    mainY += 2.2;
  });

  // 6. Sidebar column (Technical Skills, Education, Core Highlights)
  const sideInnerX = SIDE_X + 7;
  const sideInnerW = SIDE_W - 16;
  let sideY = HEADER_H + 9.5;

  sideY = drawSectionHeading(pdf, 'Technical Skills', sideInnerX, sideY, sideInnerW);

  for (const skill of resume.skills) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.9);
    pdf.setTextColor(...COLORS.ink);
    pdf.text(skill.label, sideInnerX, sideY);
    sideY += 4.0;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.7);
    pdf.setTextColor(...COLORS.body);
    const lines = pdf.splitTextToSize(skill.value, sideInnerW);
    pdf.text(lines, sideInnerX, sideY);
    sideY += lines.length * 4.0 + 4.4;
  }

  sideY += 5.0;
  if (resume.education?.length > 0) {
    sideY = drawSectionHeading(pdf, 'Education', sideInnerX, sideY, sideInnerW);
    for (const edu of resume.education) {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.0);
      pdf.setTextColor(...COLORS.ink);
      const degLines = pdf.splitTextToSize(edu.degree, sideInnerW - 18);
      pdf.text(degLines, sideInnerX, sideY);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(7.5);
      const dW = pdf.getTextWidth(edu.dates) + 4;
      const dX = sideInnerX + sideInnerW - dW;
      pdf.setFillColor(...COLORS.orangePillBg);
      pdf.roundedRect(dX, sideY - 3.1, dW, 4.5, 2, 2, 'F');
      pdf.setTextColor(...COLORS.orangeText);
      pdf.text(edu.dates, dX + 2, sideY);

      sideY += degLines.length * 4.0 + 1.4;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.7);
      pdf.setTextColor(...COLORS.body);
      pdf.text(edu.school, sideInnerX, sideY);
      sideY += 4.0;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.2);
      pdf.setTextColor(...COLORS.muted);
      pdf.text(edu.place, sideInnerX, sideY);
      sideY += 9.0;
    }
  }

  sideY += 3.5;
  sideY = drawSectionHeading(pdf, 'Core Highlights', sideInnerX, sideY, sideInnerW);

  const highlights = [
    { title: '4 Production Apps', text: 'Shipped across iOS, iPadOS & macOS' },
    { title: 'Zero-Dependency SDK', text: 'SUICore Swift package with unit tests' },
    { title: 'Full-Stack Ownership', text: 'Swift clients + Java 17 / PostgreSQL APIs' },
  ];

  for (const h of highlights) {
    const subLines = pdf.splitTextToSize(h.text, sideInnerW - 5.5);
    const boxH = 8.4 + subLines.length * 3.8;
    pdf.setFillColor(...COLORS.white);
    pdf.setDrawColor(...COLORS.sideBorder);
    pdf.setLineWidth(0.3);
    pdf.roundedRect(sideInnerX, sideY - 3.4, sideInnerW, boxH, 1.8, 1.8, 'FD');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.8);
    pdf.setTextColor(...COLORS.ink);
    pdf.text(h.title, sideInnerX + 2.8, sideY + 0.8);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.2);
    pdf.setTextColor(...COLORS.muted);
    pdf.text(subLines, sideInnerX + 2.8, sideY + 4.8);

    sideY += boxH + 4.2;
  }

  return { pdf, mainEndY: mainY, sideEndY: sideY };
}
