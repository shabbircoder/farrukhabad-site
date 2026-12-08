import { useState } from 'react'
import { Bar, Notice, Section } from '../components/ui.jsx'
import { pollOptions } from '../data/content.js'
import { isConfigured } from '../firebase/config.js'
import usePoll from '../hooks/usePoll.js'

export default function Poll() {
  const { settings, stats, myVote, status, vote } = usePoll()
  const [selected, setSelected] = useState('')
  const locked = !isConfigured || !settings.pollOpen || Boolean(myVote) || status === 'sending'
  const total = stats?.total ?? 0

  return (
    <Section id="poll">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Your Voice Matters</h2>
      <p className="text-2xl font-semibold text-brand">आपकी राय महत्वपूर्ण है</p>
      <p className="mt-4 text-lg font-semibold">फर्रुखाबाद में किस विकास मुद्दे पर अधिक ध्यान चाहिए?<span className="block text-base font-medium text-muted">Which development issue needs more attention in Farrukhabad?</span></p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <form
          className="flex flex-col gap-2 rounded-2xl bg-mist p-5 sm:p-7"
          onSubmit={(e) => {
            e.preventDefault()
            if (selected && !locked) vote(selected)
          }}
        >
          <fieldset disabled={locked} className="flex flex-col gap-2">
            <legend className="sr-only">Choose one issue</legend>
            {pollOptions.map((o) => (
              <label key={o.id} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-transparent bg-white px-4 has-checked:border-brand">
                <input type="radio" name="issue" value={o.id} checked={(myVote ?? selected) === o.id} onChange={() => setSelected(o.id)} className="size-4 accent-brand" />
                <span>{o.hi} / {o.en}</span>
              </label>
            ))}
          </fieldset>
          <p className="mt-2 text-sm text-muted">कोई नाम, मोबाइल या लॉगिन नहीं। No name, mobile or login. <a href="#/privacy" className="font-semibold underline">Privacy</a></p>
          <button type="submit" disabled={locked || !selected} className="min-h-12 rounded-xl bg-navy font-bold text-white disabled:opacity-50">
            {status === 'sending' ? 'भेजा जा रहा है…' : 'अपनी राय जमा करें / Submit'}
          </button>
          {status === 'done' && <Notice tone="success">धन्यवाद! आपकी राय दर्ज हो गई। Your response is recorded.</Notice>}
          {status !== 'done' && myVote && <Notice tone="warn">आप पहले ही राय दे चुके हैं। You have already responded.</Notice>}
          {status === 'error' && <Notice tone="error">जमा नहीं हो सका, फिर कोशिश करें। Could not submit.</Notice>}
          {!settings.pollOpen && <Notice tone="warn">पोल अभी बंद है। The poll is closed.</Notice>}
          {!isConfigured && <Notice tone="warn">Firebase अभी जुड़ा नहीं है (.env भरें)। Voting is disabled.</Notice>}
        </form>

        <div className="rounded-2xl border border-line p-5 sm:p-7">
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <span aria-hidden="true" className="size-2.5 animate-pulse rounded-full bg-red-600" /> Live Results / परिणाम
          </h3>
          {settings.showResults ? (
            <>
              <div className="my-4 rounded-2xl bg-navy p-4 text-center text-white" aria-live="polite">
                <p className="text-4xl font-extrabold tabular-nums">{stats ? total.toLocaleString('en-IN') : '—'}</p>
                <p className="text-sm text-blue-200">लोगों ने पोल में राय दी / responses</p>
              </div>
              <div className="flex flex-col gap-3">
                {pollOptions.map((o) => <Bar key={o.id} label={`${o.hi} / ${o.en}`} count={stats?.[o.id] ?? 0} total={total} />)}
              </div>
            </>
          ) : (
            <div className="mt-4"><Notice tone="warn">परिणाम अभी प्रकाशित नहीं हैं। Results are currently hidden.</Notice></div>
          )}
          <p className="mt-4 text-xs text-amber-900">यह वैज्ञानिक जनमत सर्वेक्षण नहीं है। Not a scientific opinion poll.</p>
        </div>
      </div>
    </Section>
  )
}
