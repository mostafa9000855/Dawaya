import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ChatWidget from './components/chat/ChatWidget';
import AiAssistantModal from './components/ai/AiAssistantModal';
import OcrPrescriptionModal from './components/ai/OcrPrescriptionModal';
import VoiceSearchModal from './components/ai/VoiceSearchModal';
import PillIdentifierModal from './components/ai/PillIdentifierModal';
import WhatsAppReminderModal from './components/ai/WhatsAppReminderModal';

import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import SearchPage from './pages/public/SearchPage';
import PharmaciesPage from './pages/public/PharmaciesPage';
import CartPage from './pages/public/CartPage';
import DrugInteractionPage from './pages/public/DrugInteractionPage';
import ShortageRadarPage from './pages/public/ShortageRadarPage';
import InsuranceCoveragePage from './pages/public/InsuranceCoveragePage';
import UserDashboard from './pages/user/UserDashboard';
import RemindersPage from './pages/user/RemindersPage';
import ProfilePage from './pages/user/ProfilePage';
import PrescriptionUploadPage from './pages/user/PrescriptionUploadPage';
import LiveOrderTrackingPage from './pages/user/LiveOrderTrackingPage';
import PharmacistDashboard from './pages/pharmacist/PharmacistDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

import './locales/i18n';

const queryClient = new QueryClient();

export function App() {
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [ocrModalOpen, setOcrModalOpen] = useState(false);
  const [voiceSearchOpen, setVoiceSearchOpen] = useState(false);
  const [pillIdentifierOpen, setPillIdentifierOpen] = useState(false);
  const [whatsappReminderOpen, setWhatsappReminderOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <Router>
              <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
                
                <div>
                  <Navbar
                    onOpenAiAssistant={() => setAiAssistantOpen(true)}
                    onOpenOcr={() => setOcrModalOpen(true)}
                    onOpenVoice={() => setVoiceSearchOpen(true)}
                    onOpenPillId={() => setPillIdentifierOpen(true)}
                  />

                  <main>
                    <Routes>
                      <Route path="/" element={
                        <HomePage
                          onOpenAiAssistant={() => setAiAssistantOpen(true)}
                          onOpenOcr={() => setOcrModalOpen(true)}
                          onOpenVoice={() => setVoiceSearchOpen(true)}
                          onOpenPillId={() => setPillIdentifierOpen(true)}
                          onOpenWhatsapp={() => setWhatsappReminderOpen(true)}
                        />
                      } />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/search" element={<SearchPage />} />
                      <Route path="/pharmacies" element={<PharmaciesPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/prescription" element={<PrescriptionUploadPage />} />
                      <Route path="/reminders" element={<RemindersPage />} />
                      <Route path="/dashboard" element={<UserDashboard />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/drug-checker" element={<DrugInteractionPage />} />
                      <Route path="/shortage-radar" element={<ShortageRadarPage />} />
                      <Route path="/order-tracking" element={<LiveOrderTrackingPage />} />
                      <Route path="/insurance" element={<InsuranceCoveragePage />} />
                      <Route path="/pharmacist" element={<PharmacistDashboard />} />
                      <Route path="/admin" element={<AdminDashboard />} />
                      {/* Catch-all → Home */}
                      <Route path="*" element={
                        <HomePage
                          onOpenAiAssistant={() => setAiAssistantOpen(true)}
                          onOpenOcr={() => setOcrModalOpen(true)}
                          onOpenVoice={() => setVoiceSearchOpen(true)}
                          onOpenPillId={() => setPillIdentifierOpen(true)}
                          onOpenWhatsapp={() => setWhatsappReminderOpen(true)}
                        />
                      } />
                    </Routes>
                  </main>
                </div>

                <Footer />

                {/* Global Modals & Chat Widgets */}
                <ChatWidget />
                <AiAssistantModal
                  isOpen={aiAssistantOpen}
                  onClose={() => setAiAssistantOpen(false)}
                />
                <OcrPrescriptionModal
                  isOpen={ocrModalOpen}
                  onClose={() => setOcrModalOpen(false)}
                />
                <VoiceSearchModal
                  isOpen={voiceSearchOpen}
                  onClose={() => setVoiceSearchOpen(false)}
                />
                <PillIdentifierModal
                  isOpen={pillIdentifierOpen}
                  onClose={() => setPillIdentifierOpen(false)}
                />
                <WhatsAppReminderModal
                  isOpen={whatsappReminderOpen}
                  onClose={() => setWhatsappReminderOpen(false)}
                />

                <Toaster position="bottom-right" reverseOrder={false} />
              </div>
            </Router>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
