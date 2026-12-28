'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, LayoutDashboard, Menu, X, LogOut, Loader2 } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import {approvalPage,approvalReturnPath} from '@/lib/approval-link';
import { managementMenu, managementSections, sectionFor } from './management-menu';

export default function ManagementShell({ children,group,onGroup }: { children: React.ReactNode;group?:number;onGroup?:(index:number)=>void }) {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [expanded,setExpanded]=useState(sectionFor(pathname)?.title);
  const [signingOut, setSigningOut] = useState(false);
  useEffect(()=>{
    if(!open)return;
    const dismiss=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};
    window.addEventListener('keydown',dismiss);
    return ()=>window.removeEventListener('keydown',dismiss);
  },[open]);
  useEffect(() => { setOpen(false); setExpanded(sectionFor(pathname)?.title); }, [pathname]);
  useEffect(() => {
    if (!isLoading && !user) {
      const target=pathname===approvalPage?approvalReturnPath(pathname+window.location.search):null;
      router.replace(target?'/login?'+new URLSearchParams({redirect:target}):'/login');
    }
    else if (!isLoading && user && !user.isAdmin) router.replace('/dashboard');
  }, [user, isLoading, router, pathname]);
  if (isLoading || !user?.isAdmin) return <div role="status" className="flex min-h-screen items-center justify-center gap-3"><Loader2 className="animate-spin" /> جارٍ التحقق من الحساب…</div>;
  const selected = managementMenu.find(item => pathname===item.href||pathname.startsWith(item.href+"/"));
  return <div className="management-workspace" dir="rtl">
    <a href="#workspace-content" className="workspace-skip">انتقل إلى المحتوى</a>
    <header className="workspace-header">
      <div className="flex min-w-0 items-center gap-3">
        <button type="button" className="workspace-icon lg:hidden" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} aria-controls="management-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <Link href="/dashboard" className="workspace-brand" dir="ltr">JOUW <span>DRIVER</span></Link>
        <span className="hidden border-s border-border ps-4 text-sm text-muted-foreground sm:block">{selected?.title || 'نظرة عامة'}</span>
      </div>
      <div className="flex items-center gap-3"><span className="hidden max-w-52 truncate text-xs text-muted-foreground md:block" dir="ltr">{user.email}</span><ThemeToggle /><span className="workspace-avatar" aria-label="حساب المدير">{user.email[0]?.toUpperCase()}</span></div>
    </header>
    {open && <button type="button" aria-label="إغلاق القائمة" className="workspace-backdrop lg:hidden" onClick={() => setOpen(false)} />}
    <aside id="management-navigation" className={`workspace-sidebar ${open ? 'is-open' : ''}`} aria-label="التنقل الرئيسي">
      <nav><Link href="/dashboard" onClick={()=>{onGroup?.(0);setOpen(false)}} className="workspace-nav-link" aria-current={pathname === '/dashboard' ? 'page' : undefined}><LayoutDashboard size={19} /> نظرة عامة</Link>
      {managementSections.map(({title,items},index)=>{
        const active=expanded===title;
        const GroupIcon=items[0].icon;
        if(onGroup)return <button type="button" className="workspace-nav-link w-full text-start aria-pressed:bg-white/10 aria-pressed:text-amber-200" aria-pressed={group===index} key={title} onClick={()=>{onGroup(index);setOpen(false)}}><GroupIcon size={18}/>{title}</button>;
        return <div key={title} className="border-t border-white/10 py-1">
          <button type="button" className="workspace-nav-link w-full text-start" aria-expanded={active} onClick={()=>setExpanded(active?undefined:title)}>
            <GroupIcon size={18}/><span className="flex-1">{title}</span><ChevronDown size={16} className={active?'rotate-180':''}/>
          </button>
          {active&&<div className="ms-5 border-s border-white/15 ps-2 pb-2">{items.map(item=>
            <Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className="workspace-nav-link" aria-current={selected?.href===item.href?'page':undefined}>{item.title}</Link>)}</div>}
        </div>;
      })}
      </nav>
      <button type="button" className="workspace-nav-link mt-5 w-full text-destructive" disabled={signingOut} onClick={async () => { setSigningOut(true); try { await logout(); } finally { setSigningOut(false); } }}>{signingOut ? <Loader2 size={19} className="animate-spin" /> : <LogOut size={19} />} تسجيل الخروج</button>
    </aside>
    <main id="workspace-content" className="workspace-content" tabIndex={-1}>{children}</main>
  </div>;
}
