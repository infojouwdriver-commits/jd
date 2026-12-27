
"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Car, Building2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { CompanyLoginForm } from "@/components/auth/CompanyLoginForm";
import { CompanySignInOptions } from "@/components/registration/CompanySignInOptions";
import type { CompanyProvider } from "@/lib/company-social";

enum ModeEnum {
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
  RESET = "RESET",
}

enum PortalEnum {
  ADMIN = "ADMIN",
  COMPANY = "COMPANY",
}

function LoginPageContent({emailEnabled,providers}: {emailEnabled: boolean;providers:CompanyProvider[]}) {
  const [mode, setMode] = useState<ModeEnum>(ModeEnum.LOGIN);
  const searchParams = useSearchParams();
  const [portal, setPortal] = useState<PortalEnum>(searchParams.get("portal") === "company" ? PortalEnum.COMPANY : PortalEnum.ADMIN);
  const router = useRouter();

  const handleSuccess = () => {
    const redirectTo = searchParams.get("redirect");
    router.replace(redirectTo?.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : portal === PortalEnum.COMPANY ? "/company/dashboard" : "/dashboard");
  };

  const handlePortalSwitch = (newPortal: PortalEnum) => {
    setPortal(newPortal);
    setMode(ModeEnum.LOGIN);
  };

  return (
    <div
      className="jd-access dark relative flex min-h-[100vh] items-center justify-center overflow-hidden text-white"
    >
      <svg className="jd-lines" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
       <defs>
        <pattern id="district" width="172" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)">
          <path d="M0 0H172V120H0ZM54 0V120M0 68H172M112 68V120" stroke="#264150" strokeWidth="1.5"/>
        </pattern>
       </defs>
       <rect width="1440" height="900" fill="url(#district)"/>
       <g stroke="#355367" strokeWidth="8"><path d="M-30 586L390 372Q462 342 490 280L628 -20M1080 920L1530 304M966 -36L1274 560L1500 614"/><ellipse cx="273" cy="432" rx="137" ry="176" transform="rotate(-27 273 432)"/></g>
       <path d="M-30 586L273 432L349 583Q381 646 445 646H932Q992 646 1028 599L1202 363L1138 236L1470 68" stroke="#eec36b" strokeWidth="3" strokeLinejoin="round"/>
       {[[273,432],[1202,363]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="23" fill="#edc378" opacity=".14"/><circle cx={x} cy={y} r="9" stroke="#edc378" strokeWidth="4" fill="#0c2032"/></g>)}
      </svg>
      <div className="absolute right-6 top-6 z-50">
        <Link href="/driver-login">
          <Button
            variant="outline"
            className="rounded-2xl border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20"
          >
            <Car className="mr-2 h-4 w-4" />
            Driver Login
          </Button>
        </Link>
      </div>

      <div className="jd-entry z-10 mx-auto w-full max-w-md px-4">
        <div className="mb-6 flex overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
          <button
            onClick={() => handlePortalSwitch(PortalEnum.ADMIN)}
            className={`flex-1 py-3 text-sm font-medium transition-all ${
              portal === PortalEnum.ADMIN
                ? "bg-[#f2c66e] text-[#122638]"
                : "text-white/85 hover:text-white"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <User className="h-4 w-4" />
              Admin / User
            </span>
          </button>
          <button
            onClick={() => handlePortalSwitch(PortalEnum.COMPANY)}
            className={`flex-1 py-3 text-sm font-medium transition-all ${
              portal === PortalEnum.COMPANY
                ? "bg-[#f2c66e] text-[#122638]"
                : "text-white/85 hover:text-white"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <Building2 className="h-4 w-4" />
              Company Portal
            </span>
          </button>
        </div>

        {portal === PortalEnum.ADMIN && (
          <>
            {mode === ModeEnum.LOGIN && (
              <LoginForm
                onSuccess={handleSuccess}
                onSwitchToRegister={emailEnabled ? () => setMode(ModeEnum.REGISTER) : undefined}
                onForgotPassword={emailEnabled ? () => setMode(ModeEnum.RESET) : undefined}
              />
            )}
            {mode === ModeEnum.REGISTER && (
              <RegisterForm
                onSuccess={() => setMode(ModeEnum.LOGIN)}
                onSwitchToLogin={() => setMode(ModeEnum.LOGIN)}
              />
            )}
            {mode === ModeEnum.RESET && (
              <ResetPasswordForm
                onBack={() => setMode(ModeEnum.LOGIN)}
                onSuccess={() => setMode(ModeEnum.LOGIN)}
              />
            )}
          </>
        )}

        {portal === PortalEnum.COMPANY && (mode === ModeEnum.RESET ? <ResetPasswordForm onBack={()=>setMode(ModeEnum.LOGIN)} onSuccess={()=>setMode(ModeEnum.LOGIN)} /> : <><CompanySignInOptions providers={providers} intent="login"/><CompanyLoginForm onSuccess={handleSuccess} onForgotPassword={emailEnabled?()=>setMode(ModeEnum.RESET):undefined} /></>)}
        {!emailEnabled && <p dir="rtl" className="mt-5 text-center text-sm text-slate-200">لإنشاء حساب أو استعادة الوصول، تواصل مع إدارة شركتك.</p>}
        <p className="mt-4 text-center text-sm text-slate-200"><Link href="/privacy-policy" className="underline">الخصوصية · Confidentialité</Link></p>
      </div>
    </div>
  );
}

export function LoginPageClient({emailEnabled = false,providers=[]}: {emailEnabled?: boolean;providers?:CompanyProvider[]}) {
  return (
    <Suspense fallback={null}>
      <LoginPageContent emailEnabled={emailEnabled} providers={providers} />
    </Suspense>
  );
}
