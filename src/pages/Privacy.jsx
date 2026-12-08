import { Section } from '../components/ui.jsx'

export default function Privacy() {
  return (
    <Section>
      <a href="#home" className="font-bold text-brand">← वापस / Back</a>
      <h1 className="mt-4 text-3xl font-extrabold">Privacy Policy / गोपनीयता नीति</h1>
      <p className="text-sm text-muted">Draft for legal review.</p>
      <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5">
        <li>हम आपका नाम, मोबाइल नंबर, ईमेल या कोई व्यक्तिगत जानकारी नहीं पूछते।</li>
        <li>We never ask for your name, mobile number, email or login.</li>
        <li>When you vote, your browser gets a random anonymous ID so that it can respond only once. We store that ID, the chosen option and the time.</li>
        <li>Only totals are shown publicly.</li>
        <li>The website runs on Google Firebase. Google may process technical data such as IP address for security and operation. YouTube applies its own policy when you play a video.</li>
        <li>Contact for questions or deletion: [email@example.com]</li>
      </ul>
    </Section>
  )
}
