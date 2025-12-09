import React, { useEffect } from 'react';
import { HeroSection, SearchBar, JobCard, ContentBlock } from '../components/Sections';
import { MOCK_JOBS, SEO_TEXT_HOME, EMPLOYER_CONTENT, EMPLOYEE_CONTENT, FAQ_ITEMS } from '../constants';
import { CheckCircle, HelpCircle, AlertCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <div className="container mx-auto px-4 -mt-8 relative z-20 mb-12">
        <SearchBar />
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-med-blue-900 mb-4">Aktuelle Top-Jobs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Entdecken Sie die neuesten Stellenangebote von erstklassigen Arbeitgebern in Ihrer Umgebung.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_JOBS.slice(0, 3).map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#/jobs" className="inline-block border-2 border-med-teal-600 text-med-teal-600 hover:bg-med-teal-600 hover:text-white font-bold py-3 px-8 rounded-full transition-colors">
            Alle Jobs anzeigen
          </a>
        </div>
      </section>

      <section className="bg-med-teal-50 py-16">
        <div className="container mx-auto px-4">
          <ContentBlock title="Karriere im Gesundheitswesen" content={SEO_TEXT_HOME} imageSeed={12} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-med-blue-900 mb-8 text-center">Häufig gestellte Fragen (FAQ)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FAQ_ITEMS.map((faq, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-3">
                <HelpCircle className="text-med-teal-600 h-6 w-6 mr-3 flex-shrink-0" />
                <h3 className="font-bold text-lg text-gray-900">{faq.question}</h3>
              </div>
              <p className="text-gray-600 pl-9">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export const JobsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-med-blue-900 mb-8">Stellenangebote durchsuchen</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
            <h2 className="text-lg font-semibold mb-4">Filter</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select className="border p-2 rounded w-full"><option>Alle Berufe</option><option>Pflege</option><option>Ärzte</option></select>
                <select className="border p-2 rounded w-full"><option>Alle Regionen</option><option>Berlin</option><option>München</option></select>
                <select className="border p-2 rounded w-full"><option>Vollzeit</option><option>Teilzeit</option></select>
                <button className="bg-med-teal-600 text-white rounded font-bold hover:bg-med-teal-700">Filtern</button>
            </div>
        </div>

        <div className="grid gap-4">
          {MOCK_JOBS.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
          {MOCK_JOBS.map(job => (
             <JobCard key={`dup-${job.id}`} job={{...job, id: `dup-${job.id}`}} /> 
          ))}
        </div>
      </div>
    </div>
  );
};

export const EmployerPage: React.FC = () => {
  return (
    <div className="py-12">
      <div className="bg-med-blue-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Finden Sie das beste Personal</h1>
            <p className="text-xl text-med-blue-100 max-w-2xl mx-auto">
                Effizientes Recruiting für Kliniken, Pflegeheime und medizinische Einrichtungen.
            </p>
        </div>
      </div>
      <div className="container mx-auto px-4">
        <ContentBlock title="Für Arbeitgeber" content={EMPLOYER_CONTENT} imageSeed={55} reverse={true} />
        
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
             <h2 className="text-3xl font-bold text-med-blue-900 mb-8">Unsere Preise</h2>
             <div className="grid md:grid-cols-3 gap-8 text-left">
                 {['Basis', 'Standard', 'Premium'].map((plan, i) => (
                     <div key={plan} className={`bg-white p-8 rounded-xl shadow-lg border ${i === 1 ? 'border-med-teal-500 ring-2 ring-med-teal-500 ring-opacity-50' : 'border-gray-100'}`}>
                         <h3 className="text-2xl font-bold mb-2">{plan}</h3>
                         <div className="text-3xl font-bold text-med-teal-600 mb-6">{i === 0 ? '99€' : i === 1 ? '199€' : '499€'} <span className="text-sm text-gray-400 font-normal">/ Monat</span></div>
                         <ul className="space-y-3 mb-8">
                             <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2"/> 30 Tage Laufzeit</li>
                             <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2"/> {i > 0 ? 'Social Media Boost' : 'Standard Listing'}</li>
                             {i > 1 && <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-500 mr-2"/> Bewerberdatenbank</li>}
                         </ul>
                         <button className="w-full bg-med-blue-900 text-white py-3 rounded-lg font-bold hover:bg-med-blue-800">Auswählen</button>
                     </div>
                 ))}
             </div>
        </div>
      </div>
    </div>
  );
};

export const EmployeePage: React.FC = () => {
  return (
    <div className="py-12">
       <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-med-blue-900 mb-4">Ihr Weg zum Traumjob</h1>
            <p className="text-gray-600">Wir unterstützen Sie bei jedem Schritt Ihrer Karriere im Gesundheitswesen.</p>
        </div>
        <ContentBlock title="Für Bewerber" content={EMPLOYEE_CONTENT} imageSeed={88} />
        
        <div className="grid md:grid-cols-2 gap-12 mt-16">
            <div className="bg-med-teal-600 text-white p-10 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Kostenlose Registrierung</h3>
                <p className="mb-6 opacity-90">Erstellen Sie in wenigen Minuten Ihr Bewerberprofil und lassen Sie sich von Arbeitgebern finden.</p>
                <button className="bg-white text-med-teal-600 px-6 py-3 rounded-lg font-bold">Profil erstellen</button>
            </div>
            <div className="bg-med-blue-800 text-white p-10 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Job-Newsletter</h3>
                <p className="mb-6 opacity-90">Verpassen Sie keine Stelle mehr. Wir senden Ihnen passende Angebote direkt per E-Mail.</p>
                <button className="bg-white text-med-blue-800 px-6 py-3 rounded-lg font-bold">Anmelden</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export const ImpressumPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-med-blue-900 mb-8">Impressum</h1>
      
      <div className="prose text-gray-700 space-y-6">
        <div>
          <h2 className="text-xl font-bold mb-2">Angaben gemäß § 5 TMG</h2>
          <p>
            Gesundheitspflege Stellenangebote GmbH<br />
            Musterstraße 123<br />
            10115 Berlin<br />
            Deutschland
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Kontakt</h2>
          <p>
            Telefon: +49 (0) 30 12345678<br />
            E-Mail: kontakt@gesundheitspflege-stellenangebote.de
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Vertretungsberechtigte Geschäftsführer</h2>
          <p>Max Mustermann, Erika Musterfrau</p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Registereintrag</h2>
          <p>
            Eintragung im Handelsregister.<br />
            Registergericht: Amtsgericht Berlin-Charlottenburg<br />
            Registernummer: HRB 123456
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-2">Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:<br />
            DE 123456789
          </p>
        </div>

        <div>
            <h2 className="text-xl font-bold mb-2">Haftungsausschluss (Disclaimer)</h2>
            <p className="text-sm">
                <strong>Haftung für Inhalte</strong><br/>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
        </div>
      </div>
    </div>
  );
};