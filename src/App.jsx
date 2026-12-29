import React  from 'react'
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route,useLocation } from 'react-router-dom'
import './App.css'
import Banner from './pages/home/Banner'
import Navbar from './common-component/Navbar'
// import Mouse from './common-component/Mouse'
import WelcomeSection from './pages/home/WekcomeSection'
import StatsSection from './pages/home/StatsSection'
//import Portfolio from './pages/home/Portfolio'
import Testimonal from './pages/home/Testimonal'
import Footer from './common-component/Footer'
import ServiceSection from './pages/home/Services'
import WhyChooseUs from './pages/home/WhyChooseUs'
import ContactPage from './pages/contact/Contact'
import Portfolio1 from './pages/portfolio/Portfolio'
import TechnologyPage from './pages/technology/Technology'
import About from './pages/about/About'
import CareerPage from './pages/about/CareerPage'
import DeboxTechnologyCards from './pages/home/Technology'
import DigitalMarketingBlog from './pages/home/Blog'
import AdvertisementPage from './pages/services/advertisment/page'
import BlogFrontend from './pages/blog/Blog'
import BlogDetails from './pages/blog/BlogDetails'
import Banner1 from './pages/services/common-components/Banner'
import GoogleListing from './pages/services/google-listing/page'
import SearchEngineOptimization from './pages/services/search-engine-optimization/page'
import SocialMediaMarketing from './pages/services/social-media-marketing/page'
import WebsiteDevelopment from './pages/services/website-development/page'
import WebsiteMaintenance from './pages/services/website-maintenance/page'
import GraphicDesign from './pages/services/graphic-design/page'
import OurTeam from './pages/about/Team'
import PrivacyPolicy from './pages/policy/PrivacyPolicy'
import RefundPolicy from './pages/policy/ReturnPolicy'
import TermsAndConditions from './pages/policy/TermCondition'
import ContentPage from './pages/services/content-writing/page'
import GoogleAds from './pages/services/advertisment/googleAds/googleads'
import MetaAds from './pages/services/advertisment/metaads/page'
import TwitterAds from './pages/services/advertisment/twitterads/page'
import SoftwareDevelopment from './pages/services/software-development/page'
import CRMSoftware from './pages/services/software-development/crmsoftware/page'
import HrmsSoftware from './pages/services/software-development/hrmssoftware/page'
import ErpSoftware from './pages/services/software-development/erpsoftware/page'
import BillingSoftware from './pages/services/software-development/billingsoftware/page'
import AppDevelopment from './pages/services/app-development/page'
import IosDevelopment from './pages/services/app-development/iosdevelopment/page'
import AndroidDevelopment from './pages/services/app-development/androiddevelopment/page';
import CustomSoftwareDevelopment from './pages/services/custom-software-development/page';
import { SideContactButtons } from "./common-component/ContactButton";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  
  return (
    <Router>
        <ScrollToTop />
      <Navbar/>

      <Routes>
        <Route path="/" element={
          <div>
           <Banner />
          <WelcomeSection/>
          <StatsSection/>
          <ServiceSection/>
          {/* <Portfolio/> */}
          <WhyChooseUs/>
       <DeboxTechnologyCards/>
       <DigitalMarketingBlog/>
          <Testimonal/>
          </div>} />

          <Route path="/contact" element={
            <div>
                            <Banner1
              title="Contact Us"
              description="Get in touch with our team to discuss your project needs and explore how we can help you achieve your goals."/>
            <ContactPage/>
            </div>
          }/>

        <Route path='/portfolio' element={
          <div>
                          <Banner1
              title="Revolutionize Your Portfolio"
              description="Showcase your work in the most impactful way with our expert portfolio design services."/>
          <Portfolio1/>
          </div>
        }/>

        <Route path='/technology' element={
          <div>
                          <Banner1
              title="Revolutionize Your Technology"
              description="Discover the latest advancements in technology that can transform your business operations and drive innovation."/>
          <TechnologyPage/>
          </div>
        }/>


        <Route path='/about' element={
          <div>
                        <Banner1
              title="About Us"
              description="Learn more about our company, mission, and values that drive our success."/>
          <About/>
          </div>
        }/>

        <Route path="/career-page" element={
          <div>
                          <Banner1
              title="Join Our Team of Innovators"
              description="Explore exciting career opportunities with our dynamic team of professionals."/>
          <CareerPage/>
          </div>
        }/>

        <Route path="/services/advertisement" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <AdvertisementPage/>
          </div>
         
        }/>

                <Route path="/services/google-listing" element={
          <div>
            <Banner1
              title="Dominate Google Search & Maps"
              description="Optimize your Google Business Profile to rank higher, attract local customers, and generate consistent leads."/>
             <GoogleListing/>
          </div>
         
        }/>
                <Route path="/services/graphic-design" element={
          <div>
            <Banner1
              title="Revolutionize Your Graphic Design"
              description="Transform your visual identity with our cutting-edge graphic design services tailored to your brand."/>
             <GraphicDesign/>
          </div>
         
        }/>

          <Route
  path="/services/custom-software-development"
  element={
    <div>
      <Banner1
        title="Custom Software Development"
        description="Build powerful, scalable and customised software solutions tailored to your business requirements."
      />
      <CustomSoftwareDevelopment />
    </div>
  }
/>

          <Route path="/services/search-engine-optimization" element={    
          <div>
            <Banner1
              title="Revolutionize Your Search Engine Visibility"
              description="Improve your website's ranking and visibility on search engines with our expert SEO strategies."/>
             <SearchEngineOptimization/>
          </div>
          
          }/>

          <Route path="/services/social-media-marketing" element={
          <div>
            <Banner1
              title="Revolutionize Your Social Media Presence"
              description="Boost your brand visibility and engagement with our expert social media marketing strategies."/>
             <SocialMediaMarketing/>
          </div>
          
          }/>

          <Route path="/services/website-development" element={
          <div>
            <Banner1
              title="Develop Your Website with Us"
              description="Our expert team will build a custom website tailored to your business needs and goals."/>
             <WebsiteDevelopment/>
          </div>
          
          }/>

          <Route path="/services/website-maintenance" element={
          <div>
            <Banner1
              title="Maintain Your Website Effectively"
              description="Keep your website secure, up-to-date, and performing at its best with our professional maintenance services."/>
             <WebsiteMaintenance/>
          </div>
          
          }/> 

              <Route path="/services/content-writing" element={
   <div>
  <Banner1
    title="Powerful Content That Grows Your Business"
    description="Engage your audience and boost your online presence with high-quality, SEO-optimized content tailored to your brand."
  />
  <ContentPage/>
</div>
          
          }/> 
          

<Route
  path="/services/advertisment/googleads"
  element={
   <div>
            <Banner1
              title="High-Converting Google Ads"
              description="Capture high-intent search traffic and maximize your ROI."/>
      
          <GoogleAds />
              </div>}
/>

<Route
  path="/services/advertisment/metaads"
  element={
     <div>
            <Banner1
              title="Your Brand with Targeted Meta Ads Campaigns"
              description="Engage your ideal audience on Facebook and Instagram."/>
             
  <MetaAds />
  </div>}
/>

<Route
  path="/services/advertisment/twitterads"
  element={
  <div>
    
            <Banner1
              title="Strategic Twitter Ads"
              description="Spark real-time conversations and boost brand awareness."/>
            
  
  <TwitterAds />
  </div>}
/>


<Route
  path="/services/software-development"
  element={
  <div>
     <Banner1
              title="Custom Software Solutions"
              description="Build scalable and secure software for your business needs."/>

  <SoftwareDevelopment />
   </div>}
/>

<Route
  path="/services/software-development/crmsoftware"
  element={
  <div>
     <Banner1
              title="Advanced CRM Systems"
              description="Boost your sales pipeline, automate customer service, and strengthen client relationships with our intelligent and user-friendly CRM software."/>
  <CRMSoftware />
    </div>}
/>

<Route
  path="/services/software-development/hrmssoftware"
  element={
  <div>
      <Banner1
              title="Smart HRMS Solutions"
              description="Simplify payroll, attendance tracking, recruitment, and employee management efficiently with our all-in-one modern HRMS solutions."/>
<HrmsSoftware />
  </div>
  }
/>

<Route
  path="/services/software-development/erpsoftware"
  element={
  <div>
      <Banner1
              title="All-in-One ERP Software"
              description="Integrate and automate your core business processes seamlessly in real-time."/>
              <ErpSoftware />
    </div>}
/>

<Route
  path="/services/software-development/billingsoftware"
  element={
  <div>
    <Banner1
              title="Secure Billing Software"
              description="Eliminate manual errors and speed up your checkout process with automated, tax-compliant, and reliable billing software for your business."/>
      <BillingSoftware />
  </div>
}
/>

<Route
  path="/services/app-development"
  element={
  <div>
    <Banner1
              title=" Mobile App Development Solutions"
              description="Turn your innovative app ideas into reality with cross-platform and native mobile applications designed for high engagement and retention."/>
              <AppDevelopment />
    </div>}
/>

<Route
  path="/services/app-development/iosdevelopment"
  element={
  <div>
     <Banner1
              title="Premium iOS App Development"
              description="Deliver seamless and fast applications for Apple users."/>
           <IosDevelopment />
  </div>
 }
/>

<Route
  path="/services/app-development/androiddevelopment"
  element={
  <div>
     <Banner1
              title="Powerful Android App Development"
              description="Expand your mobile footprint with robust, user-friendly, and custom Android applications built for performance across all devices."/>
            <AndroidDevelopment />
  </div>
 }
/>


        <Route path="/blog" element={
          <div>
             <Banner1
               title="Our Blog"
               description="Explore our latest insights, industry trends, and expert opinions on digital marketing and web development."/>
          <BlogFrontend/>
          </div>
        }/>
        <Route path="/blog/:id" element={
          <div>
            <Banner1
              title="Blog Details"
              description="Read detailed insights and updates from our latest blog posts."/>
            <BlogDetails />
          </div>
        }/>
        {/* <Route path="/our-team" element={
          <div>
            <Banner1
              title="Our Team"
              description="Meet the talented professionals behind our success."/>
            <OurTeam/>
          </div>
        }/> */}

        <Route path="/policy/privacyPolicy" element={
  <div>
    <Banner1 title="Privacy Policy" description="Read our privacy policy."/>
    <PrivacyPolicy/>
  </div>
}/>

{/* <Route path="policy/termcondition" element={
  <div>
    <Banner1 title="Terms and Conditions" description="Read our terms and conditions."/>
    <TermsAndConditions/>
  </div>
}/> */}

{/* <Route path="/policy/returnPolicy" element={
  <div>
    <Banner1 title="Refund & Return Policy" description="Read our refund and return policy."/>
    <RefundPolicy/>
  </div>
}/> */}
      </Routes>
        <SideContactButtons
        phone="+919708455757"
        whatsappPhone="919708455757"
        side="right"
      />
      <Footer/>
    </Router>
  )
}

export default App
