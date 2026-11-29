import { useState, useRef } from 'react';
import Header from './components/Header';
import OverviewDashboard from './components/OverviewDashboard';
import DiagnosisPage from './components/DiagnosisPage';
import CvAnalysisPage from './components/CvAnalysisPage';
import JobsPage from './components/JobsPage';
import ExploreIndustriesPage from './components/ExploreIndustriesPage';
import TabPlaceholder from './components/TabPlaceholder';
import BackToTopSupport from './components/BackToTopSupport';
import AuthModal from './components/AuthModal';
import { NAV_TABS } from './data/dashboardData';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [visitedTabs, setVisitedTabs] = useState(() => new Set(['overview']));
  const [selectedRole, setSelectedRole] = useState('guest');
  const [toast, setToast] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signup'); // 'signup' | 'login'
  const pagesRef = useRef(null);

  const activeIndex = NAV_TABS.findIndex((t) => t.id === activeTab);
  const safeActiveIndex = activeIndex >= 0 ? activeIndex : 0;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setVisitedTabs((prev) => {
      if (prev.has(tabId)) return prev;
      const next = new Set(prev);
      next.add(tabId);
      return next;
    });
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleOpenAuth = (mode = 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleExport = (quarterLabel, provinceLabel) => {
    showToast(`Đang xuất báo cáo (${provinceLabel} • ${quarterLabel})...`);
  };

  const renderTabContent = (tabId) => {
    switch (tabId) {
      case 'overview':
        return <OverviewDashboard onExport={handleExport} />;
      case 'diagnosis':
        return <DiagnosisPage onNotify={showToast} onOpenAuth={handleOpenAuth} />;
      case 'cv-ai':
        return <CvAnalysisPage onNotify={showToast} onOpenAuth={handleOpenAuth} />;
      case 'jobs':
        return (
          <JobsPage
            onNotify={showToast}
            onOpenAuth={handleOpenAuth}
            isLoggedIn={selectedRole !== 'guest'}
          />
        );
      case 'explore':
        return <ExploreIndustriesPage />;
      default:
        return (
          <TabPlaceholder
            tabLabel={NAV_TABS.find((t) => t.id === tabId)?.label || 'Tính năng'}
            onBack={() => setActiveTab('overview')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        selectedRole={selectedRole}
        onRoleChange={(roleId) => {
          setSelectedRole(roleId);
          showToast(`Đã chuyển vai trò sang: ${roleId}`);
        }}
        onOpenAuth={handleOpenAuth}
        onActionClick={(label) => showToast(`Tính năng "${label}" đang ở chế độ xem trước.`)}
        pagesRef={pagesRef}
      />

      {/* Swipe-Linked Horizontal Pages Viewport (Prompt #048) */}
      <div
        ref={pagesRef}
        className="u048-pages-viewport"
        tabIndex={-1}
      >
        {NAV_TABS.map((tab, idx) => {
          const isActive = idx === safeActiveIndex;
          const isAdjacent = Math.abs(idx - safeActiveIndex) <= 1;
          const shouldRender = visitedTabs.has(tab.id) || isActive || isAdjacent;

          return (
            <section
              key={tab.id}
              id={`u048-p-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`u048-t-${tab.id}`}
              className={`u048-page-panel ${
                isActive
                  ? 'is-active'
                  : isAdjacent
                  ? 'is-adjacent'
                  : 'is-inactive'
              }`}
              inert={!isActive ? '' : undefined}
            >
              {shouldRender ? (
                renderTabContent(tab.id)
              ) : (
                <div style={{ minHeight: '600px' }} />
              )}
            </section>
          );
        })}
      </div>

      {/* Back to top + Support Buttons (Prompt #450) */}
      <BackToTopSupport onQuickNotify={showToast} />

      {/* Authentication Modal */}
      <AuthModal
        key={`${authModalOpen}-${authMode}`}
        isOpen={authModalOpen}
        mode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />

      {/* Toast Notification styled after Relay */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[rgba(22,21,27,0.1)] bg-[#16151B] px-5 py-2.5 text-xs font-bold text-white shadow-xl shadow-black/20 animate-modal">
          {toast}
        </div>
      )}
    </div>
  );
}
