function DashboardLayout({ sidebar, children }) {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-titulo">Panel Analítico</div>
                {sidebar}
            </aside>
            <main className="dashboard-main">{children}</main>
        </div>
    );
}

export default DashboardLayout;