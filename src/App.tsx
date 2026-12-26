/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CakeDetailsModal } from './components/CakeDetailsModal';
import { CustomCakeView } from './components/CustomCakeView';
import { DeliveryDetailsView } from './components/DeliveryDetailsView';
import { FloatingMiniCakes } from './components/FloatingMiniCakes';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HomepageView } from './components/HomepageView';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { OrderReviewView } from './components/OrderReviewView';
import { WhatsAppSuccessView } from './components/WhatsAppSuccessView';
import { CAKES } from './data/cakes';
import {
  AppView,
  Cake,
  CustomCakeRequest,
  DeliveryDetails,
  OrderDraft,
  WeightOption,
} from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Cake Details Modal state
  const [modalCake, setModalCake] = useState<Cake | null>(null);
  const [modalInitialWeight, setModalInitialWeight] = useState<WeightOption>(1);

  // Gallery Lightbox state
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Active Order Draft state
  const [selectedOrderCake, setSelectedOrderCake] = useState<Cake>(CAKES[10]); // Rich Chocolate Truffle default
  const [selectedOrderWeight, setSelectedOrderWeight] = useState<WeightOption>(1);
  const [deliveryDraft, setDeliveryDraft] = useState<DeliveryDetails | null>(null);
  const [customDraft, setCustomDraft] = useState<CustomCakeRequest | null>(null);
  const [activeOrderDraft, setActiveOrderDraft] = useState<OrderDraft | null>(null);

  const navigate = useCallback((view: AppView, sectionId?: string) => {
    setModalCake(null);
    setLightboxIdx(null);
    setCurrentView(view);

    if (view === 'home' && sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectCake = useCallback((cake: Cake) => {
    setModalInitialWeight(1);
    setModalCake(cake);
  }, []);

  const handleModalOrderNow = useCallback((cake: Cake, weight: WeightOption) => {
    setModalCake(null);
    setSelectedOrderCake(cake);
    setSelectedOrderWeight(weight);
    setCurrentView('delivery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDeliverySubmit = useCallback(
    (delivery: DeliveryDetails) => {
      setDeliveryDraft(delivery);
      setActiveOrderDraft({
        kind: 'signature',
        cake: selectedOrderCake,
        weight: selectedOrderWeight,
        delivery,
      });
      setCurrentView('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedOrderCake, selectedOrderWeight]
  );

  const handleCustomSubmit = useCallback((request: CustomCakeRequest) => {
    setCustomDraft(request);
    setActiveOrderDraft({
      kind: 'custom',
      request,
    });
    setCurrentView('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEditOrder = useCallback(() => {
    if (!activeOrderDraft) {
      navigate('home', 'collection');
      return;
    }
    if (activeOrderDraft.kind === 'signature') {
      setCurrentView('delivery');
    } else {
      setCurrentView('custom');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeOrderDraft, navigate]);

  const handleConfirmWhatsApp = useCallback(() => {
    setCurrentView('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGalleryItem = useCallback((index: number) => {
    setCurrentView('gallery');
    setLightboxIdx(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChangeCakeOrWeight = useCallback(() => {
    setModalInitialWeight(selectedOrderWeight);
    setModalCake(selectedOrderCake);
  }, [selectedOrderCake, selectedOrderWeight]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-0 min-h-screen flex flex-col bg-cream text-chocolate">
      <FloatingMiniCakes />
      <Header
        currentView={currentView}
        onNavigate={navigate}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onEditOrder={currentView === 'review' ? handleEditOrder : undefined}
      />

      <div className="relative z-[1] flex-1 flex flex-col">
        {currentView === 'home' && (
          <HomepageView
            onSelectCake={handleSelectCake}
            onNavigate={navigate}
            onOpenGalleryItem={handleOpenGalleryItem}
          />
        )}

        {currentView === 'gallery' && (
          <GalleryView
            activeLightboxIndex={lightboxIdx}
            onOpenLightbox={setLightboxIdx}
            onCloseLightbox={() => setLightboxIdx(null)}
          />
        )}

        {currentView === 'custom' && (
          <CustomCakeView
            initialRequest={customDraft}
            onSubmit={handleCustomSubmit}
          />
        )}

        {currentView === 'delivery' && (
          <DeliveryDetailsView
            cake={selectedOrderCake}
            weight={selectedOrderWeight}
            initialDelivery={deliveryDraft}
            onBack={handleChangeCakeOrWeight}
            onSubmit={handleDeliverySubmit}
          />
        )}

        {currentView === 'review' && activeOrderDraft && (
          <OrderReviewView
            draft={activeOrderDraft}
            onEditOrder={handleEditOrder}
            onConfirmWhatsApp={handleConfirmWhatsApp}
          />
        )}

        {currentView === 'success' && activeOrderDraft && (
          <WhatsAppSuccessView
            draft={activeOrderDraft}
            onReturnHome={() => navigate('home', 'home')}
          />
        )}
      </div>

      <div className="relative z-[1]">
        <Footer
          variant={currentView === 'home' ? 'full' : 'compact'}
          onNavigate={navigate}
        />
      </div>

      {/* Interactive Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={navigate}
      />

      {/* Interactive Cake Details Modal */}
      <CakeDetailsModal
        cake={modalCake}
        initialWeight={modalInitialWeight}
        onClose={() => setModalCake(null)}
        onOrderNow={handleModalOrderNow}
      />
      </div>
    </MotionConfig>
  );
}
