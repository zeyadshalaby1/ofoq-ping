import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import './Login.css';

interface LoginProps {
  onLogin: (apiKey: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const { t } = useTranslation();
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      setError(t('login.apiKeyRequired'));
      return;
    }
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey,
        },
      });

      if (response.ok) {
        onLogin(apiKey);
      } else {
        const errorData = await response.json().catch(() => ({}));
        setError(errorData.message || t('login.invalidKey'));
      }
    } catch {
      setError(t('login.connectionError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Visual Brand Panel (Crimson & Gold details) */}
      <div className="login-brand-panel">
        <div className="brand-overlay" />
        <div className="brand-content">
          <img src="/ofoq_logo.png" alt="Ofoq Ping" className="brand-large-logo" />
          <h1 className="brand-title">{t('common.appName')}</h1>
          <p className="brand-tagline">بوابة إرسال واستقبال واتساب الفورية بأداء خارق وموثوقية تامة</p>
          <div className="brand-features">
            <div className="feature-item">
              <span className="feature-dot" />
              <span>سرعة اتصال فائقة الجودة</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot" />
              <span>واجهة مستخدم عربية كاملة RTL</span>
            </div>
            <div className="feature-item">
              <span className="feature-dot" />
              <span>لوحة تحكم إحصائية وإدارة الجلسات</span>
            </div>
          </div>
        </div>
        <span className="brand-version">
          {t('login.version', {
            version: '0.9',
            date: new Date(__BUILD_TIME__).toLocaleDateString(),
          })}
        </span>
      </div>

      {/* Form Panel */}
      <div className="login-form-panel">
        <div className="form-content-wrapper">
          <div className="form-header">
            <h2>تسجيل الدخول للمنصة</h2>
            <p>أدخل مفتاح الـ API الخاص بك للاتصال بالخادم والتحكم بالجلسات</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="apiKey">{t('login.apiKey')}</label>
              <div className="input-wrapper">
                <input
                  id="apiKey"
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  placeholder={t('login.apiKeyPlaceholder')}
                  className={error ? 'error' : ''}
                />
                <button type="button" className="toggle-visibility" onClick={() => setShowKey(!showKey)}>
                  {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {error && <span className="error-message">{error}</span>}
            </div>

            <button type="submit" className="connect-btn" disabled={isLoading}>
              {isLoading ? t('login.connecting') : t('login.connect')}
            </button>
          </form>

          <p className="login-help">
            {t('login.help')}{' '}
            <a href="/api/docs" target="_blank" rel="noopener noreferrer">
              {t('login.viewDocs')}
            </a>
          </p>

          <footer className="login-footer">
            <span>{t('login.footer')}</span>
            <a
              href="/api/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="github-link"
              title={t('login.viewDocs')}
            >
              <BookOpen size={18} />
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
}
