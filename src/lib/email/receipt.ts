import type {EmailDesign, EmailLanguage} from './renderer.ts';

export function tripReceiptDesign(language:EmailLanguage, subject:string, message:string, filename:string): EmailDesign {
  return {id:'trip-receipt', language, subject, title:subject, message, filenames:[filename]};
}

const reports = {
  ar:{title:'كشف حساب السائق',name:'السائق',period:'الفترة المالية',message:'يتضمن الكشف المرفق ملخص الإيرادات والمصروفات ورصيد الفترة.'},
  fr:{title:'Relevé du chauffeur',name:'Chauffeur',period:'Période comptable',message:'Le relevé joint récapitule les recettes, les dépenses et le solde de la période.'},
  nl:{title:'Chauffeursoverzicht',name:'Chauffeur',period:'Boekhoudperiode',message:'Het bijgevoegde overzicht bevat de inkomsten, uitgaven en het saldo van de periode.'},
  en:{title:'Driver statement',name:'Driver',period:'Financial period',message:'The attached statement summarizes income, expenses and the balance for the period.'},
};

export function driverReportDesign(language:EmailLanguage, driver:string, period:string, file:string | {url:string}): EmailDesign {
  const w=reports[language];
  const access = {
    ar: ['فتح الكشف', 'يمكن تنزيل كشف الحساب بصيغ PDF وHTML وExcel من الرابط المؤقت.'],
    fr: ['Ouvrir le relevé', 'Le lien temporaire permet de télécharger le relevé en PDF, HTML et Excel.'],
    nl: ['Afrekening openen', 'Via de tijdelijke link kunt u de afrekening als PDF, HTML en Excel downloaden.'],
    en: ['Open the statement', 'The temporary link lets you download the statement as PDF, HTML and Excel.'],
  }[language];
  return {id:'driver-report', language, subject:`JOUW DRIVER — ${w.title}`, title:w.title,
    fields:[{label:w.name,value:driver},{label:w.period,value:period,ltr:true}],
    ...(typeof file === 'string' ? { message:w.message, filenames:[file] } : {
      message:access[1], action:{label:access[0],url:file.url},
    })};
}
