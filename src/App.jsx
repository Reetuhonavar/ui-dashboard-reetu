import React, { useState } from 'react';
import Sidebar from "./components/Layout/Sidebar";
import Header from './components/Layout/Header';
import Notifications from './components/Layout/Notifications';
import Dashboard from './components/Dashboard/Dashboard';
import OrderList from './components/OrderList/OrderList';

function App() {
  const [dark, setDark] = useState(false);
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [notiBarVisible, setNotiBarVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className={dark ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      <div className="transition-all duration-500">
        <div className="md:flex overflow-auto md:overflow-auto">
          <Sidebar
            dark={dark}
            collapsed={sideBarCollapsed}
            onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
          />
          <div className="flex-1">
            <Header
              dark={dark}
              setDark={setDark}
              sideBarCollapsed={sideBarCollapsed}
              onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)}
              onToggleNotiSidebar={() => setNotiBarVisible(!notiBarVisible)}
              setCurrentPage={setCurrentPage} // pass function to header
            />
            <div className="flex-1 overflow-auto">
              <main>
                <div className="p-4 md:p-2 md:pr-5 space-y-2">
                  {currentPage === 'dashboard' && <Dashboard dark={dark} />}
                  {currentPage === 'orderlist' && <OrderList dark={dark} />}
                </div>
              </main>
            </div>
          </div>
          {notiBarVisible && <Notifications notiBarCollapsed={!notiBarVisible} />}
        </div>
      </div>
    </div>
  )
}

export default App;
