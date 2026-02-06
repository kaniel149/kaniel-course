import { Lang } from '../i18n/types';

export function generateCertificateHTML(
  studentName: string,
  completedDate: string,
  lang: Lang
): string {
  const isRtl = lang === 'he';
  const fontFamily = isRtl ? 'Heebo, sans-serif' : 'Inter, sans-serif';

  const labels = {
    he: {
      title: 'תעודת סיום',
      course: 'העוזר הראשון שלך',
      presented: 'ניתנת בזאת ל',
      completing: 'על סיום הקורס',
      signature: 'קניאל טורג\'מן',
      date: 'תאריך',
    },
    en: {
      title: 'Certificate of Completion',
      course: 'Your First AI Assistant',
      presented: 'This is to certify that',
      completing: 'has successfully completed the course',
      signature: 'Kaniel Tordjman',
      date: 'Date',
    },
    es: {
      title: 'Certificado de Finalizacion',
      course: 'Tu Primer Asistente IA',
      presented: 'Se certifica que',
      completing: 'ha completado exitosamente el curso',
      signature: 'Kaniel Tordjman',
      date: 'Fecha',
    },
  };

  const l = labels[lang];

  return `
<!DOCTYPE html>
<html dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <title>${l.title} - ${studentName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;700&family=Inter:wght@300;400;700&display=swap" rel="stylesheet">
  <style>
    @page { size: landscape; margin: 0; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: ${fontFamily};
      background: #0A0A0A;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 40px;
    }
    .certificate {
      width: 1000px;
      height: 700px;
      background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%);
      border: 2px solid #333;
      border-radius: 20px;
      padding: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .certificate::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle at center, rgba(0,102,255,0.08) 0%, transparent 60%);
      pointer-events: none;
    }
    .accent-line {
      width: 80px;
      height: 3px;
      background: #0066FF;
      margin: 15px auto;
    }
    .title {
      font-size: 14px;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #A0A0A0;
      margin-bottom: 10px;
    }
    .course-name {
      font-size: 28px;
      font-weight: 700;
      color: #0066FF;
      margin-bottom: 30px;
    }
    .presented {
      font-size: 14px;
      color: #A0A0A0;
      margin-bottom: 10px;
    }
    .student-name {
      font-size: 42px;
      font-weight: 700;
      margin-bottom: 10px;
      background: linear-gradient(90deg, #fff, #ccc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .completing {
      font-size: 14px;
      color: #A0A0A0;
      margin-bottom: 40px;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      width: 100%;
      margin-top: auto;
      padding-top: 30px;
      border-top: 1px solid #333;
    }
    .footer-item {
      text-align: center;
    }
    .footer-label {
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-top: 8px;
    }
    .footer-value {
      font-size: 16px;
      font-weight: 600;
    }
    .logo {
      font-size: 20px;
      font-weight: 800;
      letter-spacing: 3px;
      color: #0066FF;
    }
    @media print {
      body { padding: 0; background: white; }
      .certificate { border: 2px solid #ddd; }
    }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="logo">KANIEL</div>
    <div class="accent-line"></div>
    <div class="title">${l.title}</div>
    <div class="course-name">${l.course}</div>
    <div class="presented">${l.presented}</div>
    <div class="student-name">${studentName}</div>
    <div class="completing">${l.completing}</div>
    <div class="footer">
      <div class="footer-item">
        <div class="footer-value">${l.signature}</div>
        <div class="footer-label">Instructor</div>
      </div>
      <div class="footer-item">
        <div class="footer-value">${completedDate}</div>
        <div class="footer-label">${l.date}</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function downloadCertificate(
  studentName: string,
  completedDate: string,
  lang: Lang
): void {
  const html = generateCertificateHTML(studentName, completedDate, lang);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank');
  if (win) {
    win.onload = () => {
      setTimeout(() => win.print(), 500);
    };
  }
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
