import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Welcome from './pages/Welcome';
import Proposal from './pages/Proposal';
import NameInput from './pages/NameInput';
import PreferencesForm from './pages/PreferencesForm';
import FinalPage from './pages/FinalPage';
import DateSelection from './pages/DateSelection';
import LoveQuizPage from './pages/LoveQuizPage';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Layout>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/name" element={<NameInput />} />
          <Route path="/proposal" element={<Proposal />} />
          <Route path="/love-quiz" element={<LoveQuizPage />} />
          <Route path="/date-selection" element={<DateSelection />} />
          <Route path="/preferences" element={<PreferencesForm />} />
          <Route path="/final" element={<FinalPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
