import { HashRouter, Route, Routes } from 'react-router';
import { MainLayout } from './layout/MainLayout';
import { ToastProvider } from './components/ui';
import { DesignSystem } from './routes/preview/DesignSystem';
import { HomePage } from './routes/HomePage';
import { ProductDetailPage } from './routes/ProductDetailPage';
import { ShopPage } from './routes/ShopPage';
import { InspirationPage } from './routes/InspirationPage';
import { AboutPage } from './routes/AboutPage';
import { ContactPage } from './routes/ContactPage';
import { EnquiryPage } from './routes/EnquiryPage';
import { NotFound } from './routes/NotFound';
import { CommerceProvider } from './state/CommerceContext';

/**
 * Application root: providers → router → layout → route.
 *
 * Hash routing is a deliberate Phase 1 decision — the demo must run from
 * `file://`, from a zip, or from any static host with no rewrite rules, and a
 * 404 on refresh during a live pitch is not a risk worth prettier URLs.
 * Swapping to `createBrowserRouter` for production hosting is a one-line change.
 *
 * `ToastProvider` sits outside the router so a toast survives navigation.
 */
export function App() {
  return (
    <ToastProvider>
      <CommerceProvider>
        <HashRouter>
          <MainLayout>
            <Routes>
              {/* The homepage owns `/` from Phase 4 on. The design system moves
                  to its own route — it is a QA surface, not the front door, and
                  the QA harnesses address it explicitly. */}
              <Route path="/" element={<HomePage />} />
              <Route path="/design-system" element={<DesignSystem />} />

              {/* Product links resolve against the shared sample product data. */}
              <Route path="/product/:slug" element={<ProductDetailPage />} />

              {/* Inspiration and the business pages are real routes now — each
                  owns its copy in `data/`, and `/inspiration` reads `?space=`
                  to scroll to a look. */}
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/inspiration" element={<InspirationPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Destination of the cart drawer's "Continue to enquiry". */}
              <Route path="/enquiry" element={<EnquiryPage />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </MainLayout>
        </HashRouter>
      </CommerceProvider>
    </ToastProvider>
  );
}
