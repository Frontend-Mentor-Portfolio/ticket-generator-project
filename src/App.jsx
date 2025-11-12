import { useState } from 'react';
import logo from './assets/images/logo-mark.svg';
import TicketForm from './components/TicketForm';
import Ticket from './components/Ticket';
import squigglyTop from './assets/images/pattern-squiggly-line-top.svg';
import squigglyBottomDesktop from './assets/images/pattern-squiggly-line-bottom-desktop.svg';
import squigglyBottomMobile from './assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg';

function App() {
  const [ticketData, setTicketData] = useState(null);
  const [showTicket, setShowTicket] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = (data) => {
    setLoading(true);
    setError(null);
    // Immediately generate ticket locally using submitted form data
    try {
      setTicketData({
        fullName: data.fullName,
        email: data.email,
        githubUsername: data.githubUsername,
        avatarPreview: data.avatarPreview,
      });
      setShowTicket(true);
    } catch (err) {
      console.error('Ticket generation error:', err);
      setError('Failed to generate ticket. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen background-pattern gradient-overlay overflow-hidden">
      {/* Decorative Elements */}
      <div className="decorative-blur-top"></div>
      <div className="decorative-blur-bottom"></div>
      {/* Decorative Circle Patterns */}
      <div className="circle-pattern-top"></div>
      <div className="circle-pattern-bottom"></div>
      
      {/* Squiggly Line Patterns */}
      <img 
        src={squigglyTop} 
        alt="" 
        className="squiggly-line-top hidden md:block"
        aria-hidden="true"
      />
      <img 
        src={squigglyBottomDesktop} 
        alt="" 
        className="squiggly-line-bottom hidden md:block"
        aria-hidden="true"
      />
      <img 
        src={squigglyBottomMobile} 
        alt="" 
        className="squiggly-line-bottom block md:hidden"
        aria-hidden="true"
      />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
            <img src={logo} alt="Coding Conf" className="w-8 h-8" />
            <h1 className="text-white font-bold text-xl">Coding Conf</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl">
            {!showTicket ? (
              <div className="text-center space-y-8">
                {/* Hero Section */}
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                    Your Journey to Coding Conf 2025 Starts Here!
                  </h2>
                  <p className="text-text-secondary text-lg">
                    Secure your spot at next year's biggest coding conference.
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-error/10 border border-error rounded-lg p-4 text-error text-sm">
                    {error}
                  </div>
                )}

                {/* Loading State */}
                {loading && (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
                    <p className="text-text-secondary mt-4">Processing your registration...</p>
                  </div>
                )}

                {/* Form */}
                {!loading && <TicketForm onSubmit={handleFormSubmit} />}
              </div>
            ) : ticketData ? (
              <div className="text-center space-y-8">
                {/* Success Message */}
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                    <span className="text-white">Congrats, </span>
                    <span className="text-primary">{ticketData.fullName}</span>
                    <span className="text-white">!</span>
                  </h2>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    Your ticket is ready.
                  </h3>
                  <p className="text-text-secondary text-lg">
                    We've emailed your ticket to{' '}
                    <span className="text-primary">{ticketData.email}</span> and will send
                    updates in the run up to the event.
                  </p>
                </div>

                {/* Ticket Display */}
                <Ticket ticketData={ticketData} />
              </div>
            ) : null}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-text-secondary text-sm">
          <p>© 2025 Coding Conf. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
