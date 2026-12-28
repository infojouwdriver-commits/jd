
"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ManagementShell from "@/components/navigation/ManagementShell";
import { managementSections } from "@/components/navigation/management-menu";
import Link from "next/link";
import { Search, ArrowUpLeft, X } from "lucide-react";
import DriverDashboard from "@/components/driver/DriverDashboard";

function AdminDashboard(){
  const [query,setQuery]=useState('');
  const [group,setGroup]=useState(0);
  const term=query.trim().toLowerCase();
  const items=term?managementSections.flatMap(s=>s.items.filter(item=>
    [s.title,item.title,item.description,item.href].join(' ').toLowerCase().includes(term)
  )):managementSections[group].items;
  return <ManagementShell group={term?undefined:group} onGroup={i=>{setQuery('');setGroup(i)}}>
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-12">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
        <h1 className="text-2xl font-bold sm:text-3xl">لوحة الإدارة</h1>
        <div className="workspace-search w-full focus-within:ring-2 focus-within:ring-amber-500 sm:max-w-sm">
          <Search size={19}/><input aria-label="البحث في أقسام الإدارة" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن سائقين، فواتير، أسعار…"/>
          {query&&<button type="button" aria-label="مسح البحث" onClick={()=>setQuery('')}><X size={20}/></button>}
        </div>
      </div>
      <div className="mb-7 grid grid-cols-2 overflow-hidden rounded-2xl bg-[#102638] text-white sm:grid-cols-4">
        {['fleet','trips','drivers','invoices'].map(route=>{
          const item=managementSections.flatMap(s=>s.items).find(i=>i.href==='/admin/'+route)!;
          return <Link key={route} href={item.href} className="flex items-center gap-3 border border-white/10 p-4 text-sm font-medium hover:bg-white/10 sm:py-6"><item.icon size={21} color="#f4cb7c"/>{item.title}</Link>;
        })}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-[200px_1fr] lg:grid-cols-1">
        <div className="flex flex-wrap gap-1 md:flex-col lg:hidden" aria-label="الأقسام">
          {managementSections.map(({title},i)=><button type="button" key={title} aria-pressed={!term&&i===group} onClick={()=>{setQuery('');setGroup(i)}} className="min-h-11 rounded-lg px-3 text-start text-sm hover:bg-muted aria-pressed:bg-[#f5d894] aria-pressed:text-[#102638] aria-pressed:font-bold">{title}</button>)}
        </div>
        <section className="min-w-0 overflow-hidden rounded-2xl border bg-card">
          <h2 className="border-b px-5 py-4 font-bold">{term?'نتائج البحث':managementSections[group].title} <span className="ms-2 text-sm font-normal text-muted-foreground" aria-live="polite">{items.length}</span></h2>
          {items.map(item=><Link className="flex items-center gap-4 border-b px-5 py-4 last:border-0 hover:bg-muted" key={item.href} href={item.href}>
            <item.icon size={21} className="shrink-0 text-muted-foreground"/>
            <div className="flex-1"><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm text-muted-foreground">{item.description}</p></div>
            <ArrowUpLeft size={17} className="shrink-0"/>
          </Link>)}
          {!items.length&&<p role="status" className="p-6">لا توجد نتائج. جرّب اسم القسم أو المهمة.</p>}
        </section>
      </div>
    </div>
  </ManagementShell>;
}

export default function DashboardClient() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    } else if (!isLoading && user && !user.isAdmin && ['manager', 'company', 'owner'].includes(user.userType || '')) {
      router.replace('/company/dashboard');
    } else if (!isLoading && user?.userType === "distributor") {
      router.push("/distributor/dashboard");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) return null;
  if (user.userType === "distributor") return null;

  if (user.userType === "driver" && !user.isAdmin) {
    return <DriverDashboard />;
  }

  if (!user.isAdmin) return null;
  return <AdminDashboard />;
}
