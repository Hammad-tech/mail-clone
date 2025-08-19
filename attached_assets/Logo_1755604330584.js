/**
 * MailerLite logo component.
 *
 * Renders the MailerLite wordmark with a green speech bubble around
 * the "lite" portion to more closely resemble the official logo. This
 * component accepts optional className to tweak spacing if needed.
 */
export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center ${className}`}>
      <span className="font-bold text-2xl text-gray-900">mailer</span>
      <span className="ml-1 px-1 py-0.5 text-xl font-bold text-white bg-brand rounded-sm">
        lite
      </span>
    </span>
  );
}