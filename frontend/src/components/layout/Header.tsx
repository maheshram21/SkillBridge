import React, { useState } from 'react';
import {
  Bell,
  Play,
  Menu,
  ChevronDown,
  User,
  GraduationCap,
  School,
  Building2,
  Sparkles,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { UserRole, NotificationItem } from '../../types';

interface HeaderProps {
  currentRole: UserRole;
  currentView?: string;
  onNavigate?: (view: string) => void;
  onRoleChange: (role: UserRole) => void;
  onOpenDemoTour: () => void;
  onToggleMobileSidebar: () => void;
  notifications: NotificationItem[];
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  currentView = 'overview',
  onNavigate,
  onRoleChange,
  onOpenDemoTour,
  onToggleMobileSidebar,
  notifications,
}) => {
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const roleMeta: Record<
    UserRole,
    { title: string; subtitle: string; icon: any; institution: string }
  > = {
    admin: { title: 'Administrator', subtitle: 'Platform overview', icon: User, institution: 'Administration' },
    student: {
      title: 'Mahesh Ram',
      subtitle: 'Computer Science & Engineering • 2026–27',
      icon: User,
      institution: 'B.Tech Candidate',
    },
    academia: {
      title: 'Academic Directorate',
      subtitle: 'Career Development & T&P Cell',
      icon: School,
      institution: 'Institutional Intelligence',
    },
    university: {
      title: 'Academic Directorate',
      subtitle: 'Career Development & T&P Cell',
      icon: School,
      institution: 'Institutional Intelligence',
    },
    industry: {
      title: 'TMR Group',
      subtitle: 'Campus Talent Acquisition',
      icon: Building2,
      institution: 'Corporate Recruiter',
    },
    faculty: {
      title: 'Dr.puli Danaiah',
      subtitle: 'Department of Technical Education',
      icon: GraduationCap,
      institution: 'Faculty Advisory',
    },
  };

  const currentInfo = roleMeta[currentRole] || roleMeta.student;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E2E2DA] bg-[#FFFFFF]/95 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded text-[#525252] hover:text-[#171717] hover:bg-[#F3F3EE] transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-[#171717] text-white flex items-center justify-center font-black tracking-wider text-sm select-none">
            SB
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-[#171717] uppercase">
                SKILLBRIDGE
              </span>
            </div>
            <p className="text-[11px] text-[#737373] hidden sm:block tracking-tight font-medium">
              Academia–Industry Skill Mapping & Placement Engine
            </p>
          </div>
        </div>
      </div>

      {/* Center Nav matching exact user specification: Overview | Skills | Opportunities | Portfolio */}
      {currentRole === 'student' && onNavigate && (
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'skills', label: 'Skills' },
            { id: 'opportunities', label: 'Opportunities' },
            { id: 'portfolio', label: 'Portfolio' },
          ].map((tab) => {
            const isActive = currentView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate(tab.id)}
                className={`py-1 transition-colors ${
                  isActive
                    ? 'text-[#171717] font-bold border-b border-[#171717]'
                    : 'text-[#525252] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      )}

      {/* Center / Right Control Area */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono text-[#525252] tracking-widest hidden lg:inline mr-1">
          2026–27
        </span>

        {/* Core 3-Minute Story Evaluator Walkthrough Button */}
        <button
          id="header-walkthrough-btn"
          onClick={onOpenDemoTour}
          className="inline-flex items-center gap-2 rounded border border-[#D6D6CC] bg-[#F3F3EE] hover:bg-[#ECECE5] text-[#3F5F49] hover:text-[#171717] px-3 py-1.5 text-xs font-semibold tracking-tight transition-colors shadow-xs"
          title="Interactive SkillBridge walkthrough"
        >
          <Play className="h-3 w-3 fill-current text-emerald-400" />
          <span className="hidden sm:inline">3-Minute Evaluation Story</span>
          <span className="sm:hidden">Demo Story</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded text-[#525252] hover:text-[#171717] hover:bg-[#F3F3EE] transition-colors relative"
            title="System Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadNotifs > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-[#FFFFFF]" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2E2DA] mb-2">
                <span className="text-xs font-bold text-[#171717] tracking-tight uppercase">
                  Institutional Notices
                </span>
                <span className="text-[10px] font-mono text-emerald-400">
                  {unreadNotifs} Unread
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded bg-[#F3F3EE] border border-[#E2E2DA] space-y-1"
                  >
                    <div className="flex justify-between items-center text-slate-200 font-semibold">
                      <span>{n.title}</span>
                      <span className="text-[10px] text-[#737373] font-mono">{n.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-[#525252] leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Stakeholder Perspective Switcher */}
        <div className="relative">
          <button
            id="header-role-switcher-dropdown"
            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
            className="flex items-center gap-2.5 rounded border border-[#E2E2DA] bg-[#FFFFFF] hover:bg-[#F3F3EE] px-3 py-1.5 text-xs text-[#171717] transition-colors"
          >
            <div className="h-6 w-6 rounded bg-[#F3F3EE] border border-[#D6D6CC] text-[#3F5F49] flex items-center justify-center font-bold text-xs">
              {currentRole[0].toUpperCase()}
            </div>
            <div className="text-left hidden md:block">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-xs text-[#171717]">{currentInfo.title}</span>
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-mono">
                  [{currentRole}]
                </span>
              </div>
              <p className="text-[10px] text-[#737373] leading-none">{currentInfo.institution}</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-[#737373]" />
          </button>

          {isRoleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-lg bg-[#FFFFFF] border border-[#E2E2DA] shadow-2xl p-2 z-50">
              <div className="px-3 py-1.5 border-b border-[#E2E2DA] mb-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#737373]">
                  Switch Stakeholder Perspective
                </p>
                <p className="text-[11px] text-[#525252]">
                  See how SkillBridge connects students, faculty and industry:
                </p>
              </div>

              {[
                {
                  role: 'student' as UserRole,
                  name: 'Student (Mahesh Ram)',
                  desc: 'Target Role, Skill Gaps, Bridging & Applications',
                  icon: User,
                },
                {
                  role: 'university' as UserRole,
                  name: 'Academia (University / T&P)',
                  desc: 'Industry Demand vs Student Supply, Curriculum Interventions',
                  icon: School,
                },
                {
                  role: 'industry' as UserRole,
                  name: 'Industry (TMR Group)',
                  desc: 'Candidate Ranking, Explainable Match Breakdown',
                  icon: Building2,
                },
                {
                  role: 'faculty' as UserRole,
                  name: 'Faculty (Dr.Puli Danaiah)',
                  desc: 'Mentoring, Skill Verification, NOC Endorsements',
                  icon: GraduationCap,
                },
              ].map((item) => {
                const isSelected =
                  currentRole === item.role ||
                  (currentRole === 'academia' && item.role === 'university');
                const Icon = item.icon;

                return (
                  <button
                    key={item.role}
                    id={`role-select-${item.role}`}
                    onClick={() => {
                      onRoleChange(item.role);
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full p-2.5 rounded text-left flex items-start gap-3 transition-colors ${
                      isSelected
                        ? 'bg-[#F3F3EE] border border-[#D6D6CC] text-[#171717]'
                        : 'hover:bg-[#F3F3EE] text-[#525252] hover:text-[#171717]'
                    }`}
                  >
                    <div
                      className={`h-7 w-7 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#171717] text-white'
                          : 'bg-[#F3F3EE] text-[#737373]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#171717] leading-snug">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#737373] leading-snug mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};



