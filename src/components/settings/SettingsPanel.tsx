import { useState, useEffect } from 'react';
import { Key, Database, Trash2, CheckCircle, XCircle } from 'lucide-react';

interface SettingsState {
  geminiApiKey: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

const STORAGE_KEY = 'daimon-settings';

function loadSettings(): SettingsState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored
      ? JSON.parse(stored)
      : { geminiApiKey: '', supabaseUrl: '', supabaseAnonKey: '' };
  } catch {
    return { geminiApiKey: '', supabaseUrl: '', supabaseAnonKey: '' };
  }
}

export function SettingsPanel() {
  const [settings, setSettings] = useState<SettingsState>(() => loadSettings());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(false);
  }, [settings]);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all saved data including threads, settings, and theme preference?')) {
      localStorage.clear();
      setSettings({ geminiApiKey: '', supabaseUrl: '', supabaseAnonKey: '' });
      window.location.reload();
    }
  };

  const geminiConfigured = Boolean(
    import.meta.env.VITE_GEMINI_API_KEY || settings.geminiApiKey
  );
  const supabaseConfigured = Boolean(
    (import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) ||
      (settings.supabaseUrl && settings.supabaseAnonKey)
  );

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Settings
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Configure your API keys and application preferences.
          </p>
        </div>

        {/* Connection Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
            {geminiConfigured ? (
              <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
            ) : (
              <XCircle size={20} className="text-gray-300 flex-shrink-0" />
            )}
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                Gemini API
              </div>
              <div className="text-xs text-gray-400">
                {geminiConfigured ? 'Connected' : 'Not configured'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
            {supabaseConfigured ? (
              <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
            ) : (
              <XCircle size={20} className="text-gray-300 flex-shrink-0" />
            )}
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                Supabase
              </div>
              <div className="text-xs text-gray-400">
                {supabaseConfigured ? 'Connected' : 'Not configured'}
              </div>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="space-y-6 mb-8">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Key size={14} /> Gemini API Key
            </label>
            <input
              type="password"
              value={settings.geminiApiKey}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, geminiApiKey: e.target.value }))
              }
              placeholder="Enter your Gemini API key..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#2a2a2a] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 text-sm"
            />
            <p className="text-xs text-gray-400 mt-1">
              Or set via <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded">VITE_GEMINI_API_KEY</code> in .env
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Database size={14} /> Supabase URL
            </label>
            <input
              type="text"
              value={settings.supabaseUrl}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, supabaseUrl: e.target.value }))
              }
              placeholder="https://your-project.supabase.co"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#2a2a2a] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 text-sm"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <Key size={14} /> Supabase Anon Key
            </label>
            <input
              type="password"
              value={settings.supabaseAnonKey}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, supabaseAnonKey: e.target.value }))
              }
              placeholder="Enter your Supabase anon key..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#2a2a2a] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 text-sm"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
          >
            {saved ? 'Saved ✓' : 'Save Settings'}
          </button>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 px-4 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg font-medium text-sm transition-colors"
          >
            <Trash2 size={14} /> Clear All Data
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Note: Settings saved here are stored in your browser's localStorage. For production use,
          configure API keys via environment variables in your .env file.
        </p>
      </div>
    </div>
  );
}
