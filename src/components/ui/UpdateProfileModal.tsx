import { useState, useEffect, useEffectEvent } from 'react'
import { X, ArrowRight, ArrowLeft, CheckCircle, UserCog } from 'lucide-react'
import { z } from 'zod'
import { toast } from 'sonner'
import { buttonClasses, fieldClasses, fieldErrorClasses, labelClasses } from './styles'

const UPDATABLE_FIELDS: { key: string; label: string; placeholder: string; type?: string }[] = [
  { key: 'full_name', label: 'Nome completo', placeholder: 'Ex: Maria Silva' },
  { key: 'city', label: 'Cidade', placeholder: 'Ex: São Paulo' },
  { key: 'uf', label: 'Estado (UF)', placeholder: 'Ex: SP' },
  { key: 'job_title', label: 'Cargo atual', placeholder: 'Ex: Desenvolvedora Front-end' },
  { key: 'interest_area', label: 'Área de interesse', placeholder: 'Ex: Front-end, Back-end, UI/UX…' },
  { key: 'experience_level', label: 'Nível de experiência', placeholder: 'Ex: Pleno, Sênior, Júnior…' },
  { key: 'availability', label: 'Disponibilidade', placeholder: 'Ex: Disponível para trabalho' },
  { key: 'linkedin_url', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/…', type: 'url' },
  { key: 'github_url', label: 'GitHub', placeholder: 'https://github.com/…', type: 'url' },
  { key: 'portfolio_url', label: 'Portfólio', placeholder: 'https://…', type: 'url' },
  { key: 'whatsapp', label: 'WhatsApp', placeholder: 'Ex: 11 91234-5678' },
]

const identitySchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
})

const inputClass = (hasError?: boolean) => fieldClasses(!!hasError)

interface Props {
  isOpen: boolean
  onClose: () => void
}

type Step = 'identity' | 'select' | 'fill' | 'done'

export default function UpdateProfileModal({ isOpen, onClose }: Props) {
  const [step, setStep] = useState<Step>('identity')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [identityErrors, setIdentityErrors] = useState<{ name?: string; email?: string }>({})
  const [selectedFields, setSelectedFields] = useState<Set<string>>(new Set())
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Sempre chama a versão atual de handleClose, sem recriar o listener a cada render
  const onEscape = useEffectEvent(() => handleClose())

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onEscape() }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  function handleClose() {
    onClose()
    setTimeout(() => {
      setStep('identity')
      setName('')
      setEmail('')
      setIdentityErrors({})
      setSelectedFields(new Set())
      setFieldValues({})
    }, 300)
  }

  function handleIdentityNext() {
    const result = identitySchema.safeParse({ name, email })
    if (!result.success) {
      const errs: { name?: string; email?: string } = {}
      result.error.issues.forEach((i) => {
        const f = i.path[0] as 'name' | 'email'
        if (!errs[f]) errs[f] = i.message
      })
      setIdentityErrors(errs)
      return
    }
    setIdentityErrors({})
    setStep('select')
  }

  function toggleField(key: string) {
    setSelectedFields((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
        setFieldValues((v) => { const copy = { ...v }; delete copy[key]; return copy })
      } else {
        next.add(key)
      }
      return next
    })
  }

  function handleSelectNext() {
    if (selectedFields.size === 0) {
      toast.error('Selecione pelo menos um campo para atualizar.')
      return
    }
    setStep('fill')
  }

  async function handleSubmit() {
    const missing = [...selectedFields].filter((k) => !fieldValues[k]?.trim())
    if (missing.length > 0) {
      toast.error('Preencha todos os campos selecionados antes de enviar.')
      return
    }

    const lines = [...selectedFields].map((k) => {
      const field = UPDATABLE_FIELDS.find((f) => f.key === k)!
      return `• ${field.label}: ${fieldValues[k].trim()}`
    })

    const message =
      `Olá! Gostaria de atualizar meu perfil na comunidade do Café Bugado.\n\n` +
      `Nome: ${name}\nEmail: ${email}\n\n` +
      `Campos que desejo atualizar:\n${lines.join('\n')}`

    setIsLoading(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: `Atualizar perfil de ${name}`,
          message,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setStep('done')
      } else {
        toast.error(data.error || 'Erro ao enviar. Tente novamente.')
      }
    } catch {
      toast.error('Erro de conexão. Verifique sua internet e tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  const selectedList = UPDATABLE_FIELDS.filter((f) => selectedFields.has(f.key))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Atualizar perfil"
    >
      <div className="absolute inset-0 bg-black/50 animate-fadeIn" onClick={handleClose} />

      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-panel border border-line bg-surface shadow-float animate-rise">

        {step === 'done' ? (
          <div className="flex flex-col items-center justify-center gap-3 px-8 py-14 text-center">
            <div className="mb-1 grid h-12 w-12 place-items-center rounded-full bg-positive/10">
              <CheckCircle className="h-6 w-6 text-positive" strokeWidth={1.75} />
            </div>
            <h2 className="text-h3 text-fg">
              Solicitação enviada!
            </h2>
            <p className="max-w-xs text-sm leading-6 text-fg-2">
              Recebemos seu pedido de atualização e entraremos em contato pelo email <strong className="font-medium text-fg">{email}</strong> em breve.
            </p>
            <button
              onClick={handleClose}
              className={`${buttonClasses('secondary', 'sm')} mt-3`}
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
              <div className="flex min-w-0 items-center gap-2">
                {step !== 'identity' && (
                  <button
                    onClick={() => setStep(step === 'fill' ? 'select' : 'identity')}
                    className="-ml-2 grid h-8 w-8 shrink-0 place-items-center rounded-control text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                    aria-label="Voltar"
                  >
                    <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </button>
                )}
                <div className="min-w-0">
                  <h2 className="flex items-center gap-2 text-h4 text-fg">
                    <UserCog className="h-[18px] w-[18px] text-fg-3" strokeWidth={1.75} />
                    Atualizar perfil
                  </h2>
                  <p className="mt-0.5 text-meta text-fg-3">
                    {step === 'identity' && 'Informe seus dados de contato'}
                    {step === 'select' && 'Escolha o que deseja alterar'}
                    {step === 'fill' && 'Informe os novos valores'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-control text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                aria-label="Fechar modal"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </button>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-1.5 px-6 pt-5" aria-hidden="true">
              {(['identity', 'select', 'fill'] as const).map((s, i) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    step === s
                      ? 'bg-accent-ink'
                      : i < ['identity', 'select', 'fill'].indexOf(step)
                      ? 'bg-accent-ink/40'
                      : 'bg-raised'
                  }`}
                />
              ))}
            </div>

            <div className="px-6 py-5">
              {/* Step 1 — identity */}
              {step === 'identity' && (
                <div className="flex flex-col gap-4">
                  <p className="text-sm leading-6 text-fg-2">
                    Para processar sua solicitação, precisamos confirmar quem você é.
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="perfil-nome" className={labelClasses}>
                      Seu nome completo
                    </label>
                    <input
                      id="perfil-nome"
                      type="text"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setIdentityErrors((p) => ({ ...p, name: undefined })) }}
                      placeholder="Como está cadastrado na comunidade"
                      className={inputClass(!!identityErrors.name)}
                    />
                    {identityErrors.name && (
                      <span className={fieldErrorClasses}>{identityErrors.name}</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="perfil-email" className={labelClasses}>
                      Seu email de cadastro
                    </label>
                    <input
                      id="perfil-email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setIdentityErrors((p) => ({ ...p, email: undefined })) }}
                      placeholder="O email que você usou para se cadastrar"
                      className={inputClass(!!identityErrors.email)}
                    />
                    {identityErrors.email && (
                      <span className={fieldErrorClasses}>{identityErrors.email}</span>
                    )}
                  </div>
                  <button
                    onClick={handleIdentityNext}
                    className={`${buttonClasses('primary', 'md')} mt-2 w-full`}
                  >
                    Continuar
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              )}

              {/* Step 2 — select fields */}
              {step === 'select' && (
                <div className="flex flex-col gap-4">
                  <p className="text-sm leading-6 text-fg-2">
                    Selecione os campos que você deseja atualizar:
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {UPDATABLE_FIELDS.map((field) => (
                      <label
                        key={field.key}
                        className={`flex h-11 cursor-pointer select-none items-center gap-3 rounded-control border px-3 transition-colors ${
                          selectedFields.has(field.key)
                            ? 'border-accent-ink/50 bg-accent/5 text-fg'
                            : 'border-line bg-surface text-fg-2 hover:border-line-strong hover:text-fg'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedFields.has(field.key)}
                          onChange={() => toggleField(field.key)}
                          className="h-4 w-4 shrink-0 accent-[rgb(var(--accent))]"
                        />
                        <span className="text-sm font-medium">{field.label}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    onClick={handleSelectNext}
                    disabled={selectedFields.size === 0}
                    className={`${buttonClasses('primary', 'md')} mt-2 w-full`}
                  >
                    <span className="tabular-nums">Continuar ({selectedFields.size} campo{selectedFields.size !== 1 ? 's' : ''})</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              )}

              {/* Step 3 — fill new values */}
              {step === 'fill' && (
                <div className="flex flex-col gap-4">
                  <p className="text-sm leading-6 text-fg-2">
                    Informe os novos valores para cada campo selecionado:
                  </p>
                  {selectedList.map((field) => (
                    <div key={field.key} className="flex flex-col gap-1.5">
                      <label htmlFor={`perfil-${field.key}`} className={labelClasses}>
                        {field.label}
                      </label>
                      <input
                        id={`perfil-${field.key}`}
                        type={field.type ?? 'text'}
                        value={fieldValues[field.key] ?? ''}
                        onChange={(e) =>
                          setFieldValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={field.placeholder}
                        className={inputClass()}
                      />
                    </div>
                  ))}
                  <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`${buttonClasses('primary', 'md')} mt-2 w-full`}
                  >
                    {isLoading ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Enviando solicitação…
                      </>
                    ) : (
                      <>
                        Enviar solicitação
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
