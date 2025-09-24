import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Home from './Home';
import RegisterEvent from './RegisterEvent';
import { Routes,Route } from 'react-router-dom';
import AdminDashboard from './AdminDashbord';
import DEvent from './DEvent';
import SideBar from './SideBar';
import DContact from './DContact';
import DClientVist from './DClientVist';
import DEventDone from './DEventDone';
import ContactUs from './ContactUs';
import AboutUs from './AboutUs';
import Messages from './Messages';
import Services from './Services';
import AddService from './AddService';
import DService from './DService';
import AdminLogin from './AdminLogin';
import UploadMedia from './UploadMedia';
import Gallery from './Gallery';


function App() {
  return (
    <div>
      <Routes>
           <Route path="/" element={<Home></Home>} />
           <Route path="/register" element={<RegisterEvent></RegisterEvent>} />
           <Route path="/contact" element={<ContactUs></ContactUs>} />
           <Route path="/about" element={<AboutUs></AboutUs>} />
           <Route path="/service" element={<Services></Services>} />
           <Route path="/adminlogin" element={<AdminLogin></AdminLogin>} />
           <Route path="/dhome" element={<AdminDashboard />} />
            <Route path="/sidebar" element={<SideBar />} />
            <Route path="/addservice" element={<AddService></AddService>} />
            <Route path="/registeredevents" element={<DEvent />} />
             <Route path="/dcontact" element={<DContact />} /> 
             <Route path="/clientvisited" element={<DClientVist></DClientVist>} /> 
             <Route path="/eventdone" element={<DEventDone></DEventDone>} />
             <Route path="/messages" element={<Messages></Messages>} />
             <Route path="/dservice" element={<DService></DService>} />
              <Route path="/media" element={<UploadMedia></UploadMedia>} />
               <Route path="/gallery" element={<Gallery></Gallery>} />
          </Routes>
    </div>
  );
}

export default App;
