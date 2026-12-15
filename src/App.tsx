import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { DashboardPage } from './pages/DashboardPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { SynonymsPage } from './pages/SynonymsPage';
import { AntonymsPage } from './pages/AntonymsPage';
import { VerbTensesPage } from './pages/VerbTensesPage';
import { PrepositionsPage } from './pages/PrepositionsPage';
import { PronominalAdverbsPage } from './pages/PronominalAdverbsPage';
import { HemHenHunPage } from './pages/HemHenHunPage';
import { JeJijPage } from './pages/JeJijPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/"           element={<HomePage />} />
            <Route path="/learn"      element={<LearnPage />} />
            <Route path="/dashboard"  element={<DashboardPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/articles"   element={<ArticlesPage />} />
            <Route path="/synonyms"   element={<SynonymsPage />} />
            <Route path="/antonyms"   element={<AntonymsPage />} />
            <Route path="/verbs"      element={<VerbTensesPage />} />
            <Route path="/prepositions" element={<PrepositionsPage />} />
            <Route path="/pronominal-adverbs" element={<PronominalAdverbsPage />} />
            <Route path="/hem-hen-hun" element={<HemHenHunPage />} />
            <Route path="/je-jij-jou-jouw" element={<JeJijPage />} />
          </Routes>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}
