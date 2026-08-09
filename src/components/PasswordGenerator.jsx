import { useState } from 'react';
import BulkOutput from './BulkOutput';
import BuyMeACoffee from './BuyMeACoffee';
import CollabCta from './CollabCta';
import ContactModal from './ContactModal';
import Controls from './Controls';
import Footer from './Footer';
import Header from './Header';
import HistoryPanel from './HistoryPanel';
import HowItWorks from './HowItWorks';
import PasswordDisplay from './PasswordDisplay';
import { usePasswordGenerator } from '../hooks/usePasswordGenerator';

const PasswordGenerator = () => {
  const [showContact, setShowContact] = useState(false);
  const pg = usePasswordGenerator();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header
        showHistory={pg.showHistory}
        historyCount={pg.history.length}
        onToggleHistory={() => pg.setShowHistory(!pg.showHistory)}
      />

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <PasswordDisplay
          password={pg.password}
          bulkCount={pg.bulkPasswords.length}
          strength={pg.strength}
          showPassword={pg.showPassword}
          onToggleShowPassword={() => pg.setShowPassword(!pg.showPassword)}
          copied={pg.copied}
          onCopy={() => pg.handleCopy(pg.password)}
          entropyBits={pg.entropyBits}
          charsetSize={pg.charsetSize}
          length={pg.length}
        />

        <Controls
          length={pg.length}
          onLengthChange={pg.setLength}
          options={pg.options}
          onToggleOption={pg.toggleOption}
          onToggleExcludeAmbiguous={pg.toggleExcludeAmbiguous}
          quantity={pg.quantity}
          onQuantityChange={pg.setQuantity}
          onGenerate={pg.handleGenerate}
        />

        {pg.bulkPasswords.length > 0 && (
          <BulkOutput
            passwords={pg.bulkPasswords}
            bulkCopied={pg.bulkCopied}
            onCopy={pg.handleBulkCopy}
            onDownload={pg.handleBulkDownload}
          />
        )}

        {pg.showHistory && (
          <HistoryPanel
            history={pg.history}
            onClear={pg.clearHistory}
            onUseEntry={pg.useHistoryEntry}
          />
        )}

        <HowItWorks />
      </main>

      <div className="max-w-4xl mx-auto px-6 mt-6">
        <CollabCta onContactClick={() => setShowContact(true)} />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <BuyMeACoffee />
      </div>

      <Footer />

      <ContactModal isOpen={showContact} onClose={() => setShowContact(false)} />
    </div>
  );
};

export default PasswordGenerator;
