import logo from '../assets/images/logo-mark.svg';
import githubIcon from '../assets/github-icon.svg';
import ticketPattern from '../assets/images/pattern-ticket.svg';
import { QRCodeSVG } from 'qrcode.react';

const Ticket = ({ ticketData }) => {
  if (!ticketData) return null;

  // Generate unique ticket data for QR code
  const ticketId = `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  // Create JSON data for QR code with user registration details
  const qrData = JSON.stringify({
    ticketId: ticketId,
    fullName: ticketData.fullName,
    email: ticketData.email,
    githubUsername: ticketData.githubUsername,
    event: 'Coding Conf 2025',
    date: 'Jan 31, 2025',
    location: 'Austin, TX',
    registeredAt: new Date().toISOString()
  });

  return (
    <div className="w-full max-w-[600px] mx-auto px-4">
      <div className="relative">
        {/* Ticket Pattern Background */}
        <img 
          src={ticketPattern} 
          alt="" 
          className="w-full h-auto"
          aria-hidden="true"
        />
        
        {/* Ticket Content Overlay */}
        <div className="absolute inset-0 p-4 sm:p-6 md:p-8">
          {/* Left Section */}
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 md:mb-8">
              <img src={logo} alt="Coding Conf" className="w-6 h-6 sm:w-8 sm:h-8" />
              <div>
                <h3 className="text-white font-semibold text-sm sm:text-base md:text-lg">Coding Conf</h3>
                <p className="text-text-secondary text-xs sm:text-sm">Jan 31, 2025 / Austin, TX</p>
              </div>
            </div>

            {/* User Section */}
            <div className="flex items-center gap-2 sm:gap-5 md:gap-8 mt-auto">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-lg sm:rounded-xl overflow-hidden bg-input-bg/50 border-2 border-border-color/30">
                  {ticketData.avatarPreview ? (
                    <img 
                      src={ticketData.avatarPreview} 
                      alt={ticketData.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-secondary">
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <circle cx="16" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
                        <path d="M6 26C6 21 10 18 16 18C22 18 26 21 26 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0 flex flex-col justify-center items-start">
                <h4 className="text-white font-semibold text-base sm:text-lg md:text-xl truncate">
                  {ticketData.fullName}
                </h4>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1 text-text-secondary text-xs sm:text-sm">
                  <img src={githubIcon} alt="GitHub" className="w-3 h-3 sm:w-4 sm:h-4 opacity-70" />
                  <span className="truncate">@{ticketData.githubUsername}</span>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code - Right Side */}
          <div className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="bg-white p-1 sm:p-2 rounded-lg shadow-lg">
              <QRCodeSVG 
                value={qrData}
                size={48}
                level="H"
                includeMargin={false}
                className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
