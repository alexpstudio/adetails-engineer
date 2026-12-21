import { useCallback, useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/services';
import { SITE, whatsappLink } from '../config/site';
import { clearContactDraft, loadContactDraft, saveContactDraft } from '../scripts/offline-draft';
import Turnstile from './Turnstile';

interface Props {
  turnstileSiteKey: string;
}

const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|png|jpe?g|dwg|dxf|step|stp)$/i;

function formatPhoneBr(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function ContactForm({ turnstileSiteKey }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [stateUf, setStateUf] = useState('SP');
  const [service, setService] = useState(SERVICES[0]?.slug || 'projetos-mecanicos');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [files, setFiles] = useState<File[]>([]);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [resetSignal, setResetSignal] = useState(0);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const startedAtRef = useRef<number>(Date.now());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const preService = params.get('servico');
    if (preService && (SERVICES.some((s) => s.slug === preService) || preService === 'outro')) {
      setService(preService);
    }

    // Persiste UTMs na sessão
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
    for (const k of utmKeys) {
      const val = params.get(k);
      if (val) {
        try {
          sessionStorage.setItem(k, val);
        } catch {
          // ignora storage bloqueado
        }
      }
    }
    // Carrega rascunho salvo offline em IndexedDB (reenvio somente por ação do usuário)
    loadContactDraft().then((draft) => {
      if (!draft) return;
      if (draft.name) setName(draft.name);
      if (draft.phone) setPhone(draft.phone);
      if (draft.email) setEmail(draft.email);
      if (draft.company) setCompany(draft.company);
      if (draft.city) setCity(draft.city);
      if (draft.state) setStateUf(draft.state);
      if (draft.service) setService(draft.service);
      if (draft.description) setDescription(draft.description);
    });
  }, []);

  useEffect(() => {
    if (!name && !phone && !email && !description) return;
    const timer = window.setTimeout(() => {
      saveContactDraft({
        name,
        phone,
        email,
        company,
        city,
        state: stateUf,
        service,
        description,
        updatedAt: Date.now(),
      });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [name, phone, email, company, city, stateUf, service, description]);

  const handleToken = useCallback((token: string) => {
    setTurnstileToken(token);
    // Carrega rascunho salvo offline em IndexedDB (reenvio somente por ação do usuário)
    loadContactDraft().then((draft) => {
      if (!draft) return;
      if (draft.name) setName(draft.name);
      if (draft.phone) setPhone(draft.phone);
      if (draft.email) setEmail(draft.email);
      if (draft.company) setCompany(draft.company);
      if (draft.city) setCity(draft.city);
      if (draft.state) setStateUf(draft.state);
      if (draft.service) setService(draft.service);
      if (draft.description) setDescription(draft.description);
    });
  }, []);

  useEffect(() => {
    if (!name && !phone && !email && !description) return;
    const timer = window.setTimeout(() => {
      saveContactDraft({
        name,
        phone,
        email,
        company,
        city,
        state: stateUf,
        service,
        description,
        updatedAt: Date.now(),
      });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [name, phone, email, company, city, stateUf, service, description]);

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    setErrorMsg('');
    const next = [...files];
    for (const f of Array.from(incoming)) {
      if (!ALLOWED_EXT.test(f.name)) {
        setErrorMsg('Formato não aceito. Use PDF, PNG, JPG, DWG, DXF ou STEP.');
        continue;
      }
      if (next.length >= MAX_FILES) {
        setErrorMsg('Limite máximo de 3 arquivos.');
        break;
      }
      const total = next.reduce((acc, cur) => acc + cur.size, 0) + f.size;
      if (total > MAX_TOTAL_BYTES) {
        setErrorMsg('O total dos anexos não pode ultrapassar 4 MB.');
        break;
      }
      next.push(f);
    }
    setFiles(next);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!consent) {
      setErrorMsg('É necessário concordar com a Política de Privacidade.');
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setErrorMsg('Conclua a verificação anti-spam antes de enviar.');
      return;
    }

    setStatus('submitting');

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('phone', phone.trim());
    formData.append('email', email.trim());
    formData.append('company', company.trim());
    formData.append('city', city.trim());
    formData.append('state', stateUf);
    formData.append('service', service);
    formData.append('description', description.trim());
    formData.append('consent', consent ? 'true' : 'false');
    formData.append('website', website);
    formData.append('startedAt', String(startedAtRef.current));
    formData.append('cf-turnstile-response', turnstileToken);

    try {
      formData.append('utmSource', sessionStorage.getItem('utm_source') || '');
      formData.append('utmMedium', sessionStorage.getItem('utm_medium') || '');
      formData.append('utmCampaign', sessionStorage.getItem('utm_campaign') || '');
    } catch {
      // ignora
    }

    for (const file of files) {
      formData.append('attachments', file);
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        setStatus('success');
        await clearContactDraft();
        const w = window as unknown as { trackEvent?: (name: string, params?: Record<string, string>) => void };
        w.trackEvent?.('generate_lead', { service });
        window.location.href = '/obrigado/';
        return;
      }

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus('error');
      setErrorMsg(data.error || 'Não foi possível enviar sua solicitação. Tente novamente.');
      setResetSignal((s) => s + 1);
    } catch {
      setStatus('error');
      setErrorMsg('Erro de conexão ao enviar. Você pode falar conosco pelo WhatsApp ou e-mail.');
      setResetSignal((s) => s + 1);
    }
  };

  if (status === 'success') {
    return (
      <div className="cf-success" role="status">
        <h3>Solicitação enviada!</h3>
        <p>Recebemos sua mensagem e retornaremos em até 1 dia útil.</p>
        <a href="/" className="btn btn--primary">
          Voltar ao início
        </a>
      </div>
    );
  }

  return (
    <form className="cf-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot invisível */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="cf-field">
        <label htmlFor="cf-name">Nome completo *</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="cf-row">
        <div className="cf-field">
          <label htmlFor="cf-phone">Telefone / WhatsApp *</label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            required
            placeholder="(00) 00000-0000"
            value={phone}
            onChange={(e) => setPhone(formatPhoneBr(e.target.value))}
          />
        </div>

        <div className="cf-field">
          <label htmlFor="cf-email">E-mail *</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            placeholder="seuemail@empresa.com.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="cf-field">
        <label htmlFor="cf-company">Empresa</label>
        <input
          id="cf-company"
          name="company"
          type="text"
          maxLength={120}
          placeholder="Nome da empresa (opcional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="cf-row cf-row--city">
        <div className="cf-field">
          <label htmlFor="cf-city">Cidade *</label>
          <input
            id="cf-city"
            name="city"
            type="text"
            required
            minLength={2}
            maxLength={100}
            placeholder="Sua cidade"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div className="cf-field">
          <label htmlFor="cf-state">Estado *</label>
          <select
            id="cf-state"
            name="state"
            required
            value={stateUf}
            onChange={(e) => setStateUf(e.target.value)}
          >
            {UFS.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="cf-field">
        <label htmlFor="cf-service">Qual serviço você procura? *</label>
        <select
          id="cf-service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="outro">Outro serviço de engenharia</option>
        </select>
      </div>

      <div className="cf-field">
        <label htmlFor="cf-description">Descreva sua necessidade *</label>
        <textarea
          id="cf-description"
          name="description"
          required
          minLength={10}
          maxLength={3000}
          rows={4}
          placeholder="Conte um pouco sobre seu projeto, máquina ou prazo desejado..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="cf-field">
        <label htmlFor="cf-files">Anexar desenhos, PDFs ou arquivos técnicos</label>
        <div
          className={`cf-dropzone ${isDragging ? 'is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            addFiles(e.dataTransfer.files);
          }}
        >
          <input
            ref={fileInputRef}
            id="cf-files"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.dwg,.dxf,.step,.stp"
            className="sr-only"
            onChange={(e) => addFiles(e.target.files)}
          />
          <button
            type="button"
            className="cf-dropzone__btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Selecionar arquivos (até 3 arquivos, 4 MB no total)
          </button>
          <span className="cf-dropzone__hint">
            Formatos aceitos: PDF, PNG, JPG, DWG, DXF, STEP/STP
          </span>
        </div>

        {files.length > 0 && (
          <ul className="cf-file-list">
            {files.map((f, idx) => (
              <li key={`${f.name}-${idx}`}>
                <span>
                  {f.name} ({Math.max(1, Math.round(f.size / 1024))} KB)
                </span>
                <button type="button" onClick={() => removeFile(idx)} aria-label={`Remover ${f.name}`}>
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {turnstileSiteKey && (
        <div className="cf-field">
          <Turnstile siteKey={turnstileSiteKey} onToken={handleToken} resetSignal={resetSignal} />
        </div>
      )}

      <div className="cf-consent">
        <input
          id="cf-consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <label htmlFor="cf-consent">
          Li e concordo com a{' '}
          <a href="/politica-de-privacidade/" target="_blank" rel="noopener noreferrer">
            Política de Privacidade
          </a>
          .
        </label>
      </div>

      {errorMsg && (
        <div className="cf-error" role="alert">
          <p>{errorMsg}</p>
          <p className="cf-error__fallback">
            Atendimento alternativo:{' '}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.whatsapp.display}
            </a>{' '}
            ou <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      )}

      <button
        type="submit"
        className="btn btn--primary cf-submit"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Enviando solicitação...' : 'Enviar solicitação'}
      </button>

      <p className="cf-lgpd-note">
        Seus dados são usados apenas para responder à sua solicitação, conforme a LGPD.
      </p>
    </form>
  );
}
