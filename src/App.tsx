//! Copyright Eeveedose 2026. All rights reserved.

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import DefaultHome from './Pages/home/DefaultHome';
import DefaultHeader from './elements/Header/defaultHeader'
import PersonalHeader from './elements/Header/PersonalHeader'
import PersonalHome from './Pages/home/PersonalHome';
import DefaultFooter from './elements/Footer/defaultFooter';
import PersonalFooter from './elements/Footer/personalFooter';
import './scss/App.scss';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<div>
                    <DefaultHeader />
                    <DefaultHome />
                    <DefaultFooter />
                    </div>} />
                <Route path="/personal" element={<div>
                    <PersonalHeader />
                    <PersonalHome />
                    <PersonalFooter />
                </div>} />
            </Routes>
        </Router>
    )
}

export default App;
