import { useState } from 'react';
import { useTranslation } from '../i18n';

export default function InvoicePage() {
  const { t } = useTranslation();
  
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Hardcoded demo values
  const amount = '100.00';
  const currency = 'USDT';
  const receiverAddress = 'demo-trx-address';
  const senderAddress = 'demo-sender-address';
  const timeLeft = '00:00';
  const invoiceId = 'DEMO-001';

  const handleConnect = () => {
    setIsConnecting(true);
    
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      
      setTimeout(() => {
        setIsSuccess(true);
      }, 1500);
    }, 2000);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const maskAddress = (addr) => {
    if (!addr || addr.length < 10) return addr;
    return addr.substring(0, 7) + '***' + addr.substring(addr.length - 7);
  };

  // Success screen
  if (isSuccess) {
    return (
      <div className="page">
        <div className="h-24 flex items-center justify-center">
          <img 
            src="https://static.tildacdn.com/tild6366-3939-4934-a133-623639343034/bbtlogo.png" 
            alt="Bybit" 
            className="h-10"
          />
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green/10 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-10 h-10 fill-green">
              <path d="M9.2 16.6L4.9 12.3l-1.4 1.4 5.7 5.7L20.5 8.1l-1.4-1.4z"/>
            </svg>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-3 text-center">{t('invoice.withdrawalSent')}</h1>
        <p className="text-center text-sm text-muted mb-2">
          {t('invoice.processingTime')}<span className="text-white font-semibold">{t('invoice.upToMinutes')}</span>.
        </p>
        <p className="text-center text-xs text-muted mb-8">
          {t('invoice.processingNote')}
        </p>

        {/* Invoice ID Section with separator */}
        <div className="mt-5 mb-3 h-px bg-line"></div>
        <div className="flex justify-between items-center">
          <div className="text-[13px] text-muted">Invoice ID:</div>
          <div className="text-[13px] text-white font-semibold">{invoiceId}</div>
        </div>

        <div className="mt-5 text-lg font-bold mb-2.5 ml-0.5">Invoice details</div>

        {/* Invoice Details Card */}
        <div className="bg-gradient-to-b from-card2 to-card rounded-bybit overflow-hidden">
          <div className="flex justify-between px-3.5 py-3 border-b border-line">
            <div className="text-[13px] text-muted">{t('invoice.senderAddress')}</div>
            <div className="flex gap-2 items-center text-sm font-medium">
              <span>{maskAddress(senderAddress)}</span>
              <button 
                onClick={() => copyToClipboard(senderAddress)}
                className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex justify-between px-3.5 py-3 border-b border-line">
            <div className="text-[13px] text-muted">{t('invoice.receiverAddress')}</div>
            <div className="flex gap-2 items-center text-sm font-medium">
              <span>{maskAddress(receiverAddress)}</span>
              <button 
                onClick={() => copyToClipboard(receiverAddress)}
                className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex justify-between px-3.5 py-3 border-b border-line">
            <div className="text-[13px] text-muted">{t('invoice.amount')}</div>
            <div className="text-sm font-medium">{amount} USDT</div>
          </div>

          <div className="flex justify-between px-3.5 py-3 border-b border-line">
            <div className="text-[13px] text-muted">{t('invoice.tokenContract')}</div>
            <div className="flex gap-2 items-center text-sm font-medium">
              <span>TR7NHq***zgjLj6t</span>
              <button 
                onClick={() => copyToClipboard('TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t')}
                className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex justify-between px-3.5 py-3">
            <div className="text-[13px] text-muted">{t('invoice.network')}</div>
            <div className="text-sm font-medium">
              <span className="text-white">TRX</span> <span className="text-muted">Tron (TRC20)</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 mb-3 text-center text-xs text-white/35">
          <p>© 2026 Bybit Pay - Demo Version</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="h-24 flex items-center justify-center">
        <img 
          src="https://static.tildacdn.com/tild6366-3939-4934-a133-623639343034/bbtlogo.png" 
          alt="Bybit" 
          className="h-10"
        />
      </div>

      <h1 className="text-2xl font-bold mb-3">{t('header.title')}</h1>

      <div className="text-[42px] font-bold text-green leading-tight">
        +{amount} <span className="text-lg font-semibold ml-1.5">{currency}</span>
      </div>
      <div className="mt-1.5 text-sm text-subtle">
        ≈ {(parseFloat(amount) * 0.998).toFixed(2)}$
      </div>

      {/* Invoice ID */}
      <div className="mt-5 mb-3 h-px bg-line"></div>
      <div className="flex justify-between items-center">
        <div className="text-[13px] text-muted">{t('invoice.invoiceId')}</div>
        <div className="text-[13px] text-white font-semibold">{invoiceId}</div>
      </div>

      {/* Timer */}
      <div className="mt-3.5 bg-await-bg rounded-bybit px-3.5 py-3.5 flex justify-between items-center">
        <div className="flex gap-2.5 items-center">
          <div className="w-3.5 h-3.5 border-2 border-white/35 border-t-transparent rounded-full animate-spin"></div>
          <div className="font-semibold">{t('invoice.awaitingReceive')}</div>
        </div>
        <div className="text-red font-bold">{timeLeft}</div>
      </div>

      <div className="mt-5 text-lg font-bold mb-2.5 ml-0.5">{t('invoice.status')}</div>

      {/* Invoice Details Card */}
      <div className="bg-gradient-to-b from-card2 to-card rounded-bybit overflow-hidden">
        <div className="flex justify-between px-3.5 py-3 border-b border-line">
          <div className="text-[13px] text-muted">{t('invoice.senderAddress')}</div>
          <div className="flex gap-2 items-center text-sm font-medium">
            <span>{maskAddress(senderAddress)}</span>
            <button 
              onClick={() => copyToClipboard(senderAddress)}
              className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex justify-between px-3.5 py-3 border-b border-line">
          <div className="text-[13px] text-muted">{t('invoice.receiverAddress')}</div>
          <div className="flex gap-2 items-center text-sm font-medium">
            <span>{maskAddress(receiverAddress)}</span>
            <button 
              onClick={() => copyToClipboard(receiverAddress)}
              className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex justify-between px-3.5 py-3 border-b border-line">
          <div className="text-[13px] text-muted">{t('invoice.amount')}</div>
          <div className="text-sm font-medium">{amount} USDT</div>
        </div>

        <div className="flex justify-between px-3.5 py-3 border-b border-line">
          <div className="text-[13px] text-muted">{t('invoice.tokenContract')}</div>
          <div className="flex gap-2 items-center text-sm font-medium">
            <span>TR7NHq***zgjLj6t</span>
            <button 
              onClick={() => copyToClipboard('TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t')}
              className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex justify-between px-3.5 py-3">
          <div className="text-[13px] text-muted">{t('invoice.network')}</div>
          <div className="text-sm font-medium">
            <span className="text-white">TRX</span> <span className="text-muted">Tron (TRC20)</span>
          </div>
        </div>
      </div>

      {/* Connect Button */}
      {!isConnected ? (
        <div className="mt-7">
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full h-[54px] rounded-full bg-accent hover:bg-accent-pressed disabled:opacity-50 font-bold text-base text-bg transition-colors"
          >
            {isConnecting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t('invoice.buttonConnecting')}
              </span>
            ) : (
              t('invoice.buttonReceive')
            )}
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-3">
          <div className="flex items-center gap-2 text-green justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">Wallet Connected</span>
          </div>
          <div className="bg-card rounded-lg p-3 text-center">
            <p className="text-muted text-xs mb-1">Connected Address</p>
            <p className="text-white font-mono text-sm">{receiverAddress}</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-muted text-sm">
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            Processing payment...
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 mb-3 text-center text-xs text-white/35">
        <p>© 2026 Bybit Pay - Demo Version</p>
      </div>
    </div>
  );
}
