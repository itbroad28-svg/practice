import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { CreateVideoPage } from '@/pages/CreateVideoPage'
import { ImageLibraryPage } from '@/pages/ImageLibraryPage'
import { VideoProjectsPage } from '@/pages/VideoProjectsPage'
import { SoundLibraryPage } from '@/pages/SoundLibraryPage'
import { ChannelsPage } from '@/pages/ChannelsPage'
import { SchedulerPage } from '@/pages/SchedulerPage'
import { AnalyticsPage } from '@/pages/AnalyticsPage'
import { SettingsPage } from '@/pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/create" element={<CreateVideoPage />} />
        <Route path="/images" element={<ImageLibraryPage />} />
        <Route path="/videos" element={<VideoProjectsPage />} />
        <Route path="/sounds" element={<SoundLibraryPage />} />
        <Route path="/channels" element={<ChannelsPage />} />
        <Route path="/scheduler" element={<SchedulerPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
