/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/src/context/AuthContext';
import Layout from '@/src/components/Layout';
import Login from '@/src/pages/Login';
import Dashboard from '@/src/pages/Dashboard';
import Inbox from '@/src/pages/Inbox';
import MasterList from '@/src/pages/MasterList';
import TenderDetails from '@/src/pages/TenderDetails';
import RejectedTenders from '@/src/pages/RejectedTenders';
import OfflineTenders from '@/src/pages/OfflineTenders';
import LiveProjects from '@/src/pages/LiveProjects';
import CompanyHistory from '@/src/pages/CompanyHistory';
import MorningDigest from '@/src/pages/MorningDigest';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="digest" element={<MorningDigest />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="offline-tenders" element={<OfflineTenders />} />
          <Route path="rejected" element={<RejectedTenders />} />
          <Route path="master-list" element={<MasterList />} />
          <Route path="live-projects" element={<LiveProjects />} />
          <Route path="history" element={<CompanyHistory />} />
          <Route path="tender/:id" element={<TenderDetails />} />
          <Route path="agent" element={<Dashboard />} />
          <Route path="settings" element={<div className="p-8">Settings Page Placeholder</div>} />
          <Route path="help" element={<div className="p-8">Help Page Placeholder</div>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
