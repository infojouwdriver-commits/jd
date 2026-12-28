import { Mail, FileText, Building2, Users, Car, MapPin, Settings, Bell, MessageSquare, ShieldCheck, UserCog, CheckCircle, Shield, Megaphone, TestTube, RadioTower } from 'lucide-react';

/** One route catalog shared by the workspace and dashboard. */
export const managementMenu = [
  {title:"تنبيهات مطار بروكسل",description:"نقطة الالتقاء ومداخل موقف التاكسي",icon:MapPin,href:"/admin/airport-notices",group:"التشغيل"},
  {title:'قوالب البريد',description:'المعاينة واللغات والإرسال التجريبي',icon:Mail,href:'/admin/email-templates',group:'الإدارة'},
  {title:"بريد فواتير الرحلات",description:"تشغيل الإعلان وتعديل نصه ورابطه",icon:MessageSquare,href:"/admin/receipt-email",group:"الإدارة"},
  {title:'الفواتير',description:'فواتير مستقلة للشركات وسجل الدفعات',icon:FileText,href:'/admin/invoices',group:'التشغيل'},
  {title:'تطبيق السائق',description:'شاشة الترحيب والصورة والحركة',icon:Car,href:'/admin/app-experience',group:'الإدارة'},
  {title:'مركز المتابعة',description:'الاشتراكات والطلبات وحالات التشغيل التي تحتاج مراجعة',icon:CheckCircle,href:'/admin/operations',group:'التشغيل'},
  { title: 'حسابي', description: 'البريد وكلمة المرور وأمان الجلسات', icon: UserCog, href: '/admin/account', group: 'الإدارة' },
  { title: 'الشركات', description: 'الحسابات والعقود والأسعار', icon: Building2, href: '/admin/companies', group: 'التشغيل' },
  { title: 'السائقون', description: 'الملفات والصلاحيات والمركبات', icon: Users, href: '/admin/drivers', group: 'التشغيل' },
  { title: 'المركبات', description: 'الأسطول وتعيين السيارات', icon: Car, href: '/admin/vehicles', group: 'التشغيل' },
  { title: 'الرحلات', description: 'السجل والأسعار وحالة الإرسال', icon: MapPin, href: '/admin/trips', group: 'التشغيل' },
  { title: 'تتبع الأسطول', description: 'آخر موقع وحالة وردية السائقين', icon: RadioTower, href: '/admin/fleet', group: 'التشغيل' },
  { title: 'الإشعارات', description: 'إرسال التحديثات للسائقين', icon: Bell, href: '/admin/notifications', group: 'التواصل' },
  { title: 'الرسائل', description: 'محادثات الشركة والسائقين', icon: MessageSquare, href: '/admin/messages', group: 'التواصل' },
  { title: 'الموزعون', description: 'الحسابات والعمولات', icon: UserCog, href: '/admin/distributors', group: 'الإدارة' },
  { title: 'طلبات الموافقة', description: 'مراجعة التعديلات المطلوبة', icon: CheckCircle, href: '/admin/approval-requests', group: 'الإدارة' },
  { title: 'المستخدمون', description: 'أمان الحسابات وصلاحيات الإدارة', icon: ShieldCheck, href: '/admin/users', group: 'الإدارة' },
  { title: 'الإعلانات', description: 'المحتوى والمساحات الإعلانية', icon: Megaphone, href: '/admin/ad-slots', group: 'الإدارة' },
  { title: 'طلبات حذف الحسابات', description: 'مراجعة طلبات حذف الحسابات الشخصية وتنفيذها', icon: Shield, href: '/admin/account-deletions', group: 'الإدارة' },
  { title: 'الخصوصية', description: 'طلبات البيانات وسجل الامتثال', icon: Shield, href: '/admin/gdpr', group: 'الإدارة' },
  { title: 'مزامنة Chiron', description: 'متابعة الإرسال وإعادة المحاولة', icon: Settings, href: '/admin/chiron-sync', group: 'التكامل' },
  { title: 'اختبار Chiron', description: 'التحقق من الرحلات التجريبية', icon: TestTube, href: '/admin/test-trips', group: 'التكامل' },
];

const sections = [
  ['العمل اليومي', 'operations', 'fleet', 'trips', 'approval-requests'],
  ['الشركات والأسطول', 'companies', 'drivers', 'vehicles', 'distributors'],
  ['الفواتير والأسعار', 'invoices', 'approval-requests?tab=company-registration', 'receipt-email'],
  ['التواصل والمحتوى', 'messages', 'notifications', 'airport-notices', 'email-templates', 'ad-slots', 'app-experience'],
  ['الحسابات والخصوصية', 'account', 'users', 'gdpr', 'account-deletions'],
  ['ربط Chiron', 'chiron-sync', 'test-trips'],
];
export const managementSections = sections.map(([title,...routes])=>({
  title, items:routes.map(route=>route.includes('?')?{title:'الأسعار والعروض',description:'تعديل رسوم التفعيل والاشتراك والإضافات',href:'/admin/'+route,icon:Settings,group:title}:managementMenu.find(item=>item.href==='/admin/'+route)!)
}));
export function sectionFor(path:string){
  return managementSections.find(section=>section.items.some(item=>path===item.href||path.startsWith(item.href+'/')));
}
