import { Link } from 'react-router-dom'
import { useMeta } from '../hooks/useMeta.js'

const CONTACT = import.meta.env.VITE_CONTACT_EMAIL || 'rrwiziganura@gmail.com'
const Page = ({ title, description, children }) => {
  useMeta(`${title} - SmartQR`, description)
  return <article className="mx-auto max-w-2xl space-y-4"><h1 className="text-3xl font-bold">{title}</h1>{children}</article>
}
const H = ({ children }) => <h2 className="pt-2 text-xl font-bold">{children}</h2>
const Email = () => CONTACT ? <a className="text-indigo-700 underline" href={`mailto:${CONTACT}`}>{CONTACT}</a> : <span>a contact address that has not been set up yet</span>

export const About = () => (
  <Page title="About SmartQR" description="What SmartQR is and what it can do today.">
    <p>SmartQR is a QR code toolkit for anyone: sharing WiFi at home, sharing coursework, linking a creator's profiles or putting a menu on a table.</p>
    <p>It offers eight static generators, image and camera decoding, quality and stress checks, batch creation, printable signs and projects saved in your browser. It is in early development and SmartQR is a provisional name.</p>
  </Page>
)

export const Contact = () => (
  <Page title="Contact Us" description="Get help, share feedback, or contact SmartQR about business and privacy requests.">
    <p>Have a question about SmartQR, need help using one of our QR code tools, or want to share feedback? Get in touch with us. We're here to help.</p>
    <H>How can we help?</H>
    <section className="space-y-3">
      <div><h3 className="font-semibold">General inquiries</h3><p>For general questions, suggestions, or feedback about SmartQR.</p></div>
      <div><h3 className="font-semibold">Technical support</h3><p>Experiencing a problem generating, customizing, scanning, or downloading a QR code? Tell us what happened so we can investigate.</p></div>
      <div><h3 className="font-semibold">Business and partnerships</h3><p>Interested in collaborating with SmartQR or discussing a business opportunity? Contact us.</p></div>
      <div><h3 className="font-semibold">Privacy and data requests</h3><p>For questions about personal information, privacy, or data handling, include "Privacy Request" in your subject line.</p></div>
    </section>
    <H>Contact information</H>
    <p><strong>Email:</strong> <Email /></p>
    <p><strong>Location:</strong> Kigali, Rwanda</p>
    <H>Send us a message</H>
    <p>Please include:</p>
    <ul className="list-inside list-disc space-y-1">
      <li>Your name</li>
      <li>Your email address</li>
      <li>The reason for contacting us</li>
      <li>A clear description of your question or issue</li>
    </ul>
    <p>We aim to respond to inquiries within 2–3 business days.</p>
    <H>Before contacting us</H>
    <p>For common questions about creating, customizing, and downloading QR codes, visit our <Link className="text-indigo-700 underline" to="/learn">Help Center</Link> or the <Link className="text-indigo-700 underline" to="/#faq">FAQ section</Link>.</p>
    <p>Thank you for using SmartQR.</p>
    <p className="font-semibold">SmartQR — Create. Customize. Scan. Share.</p>
  </Page>
)

export const Privacy = () => (
  <Page title="Privacy Policy" description="What SmartQR processes, stores and does not collect.">
    <H>Processed on your device</H>
    <p>QR content, logos, camera video and images you choose for decoding are processed in your browser. This version does not upload them. There is no file hosting.</p>
    <H>Stored on your device</H>
    <p>If you press "Save to project", the form details and design are kept in this browser's local storage until you delete them or clear browser data. WiFi passwords are not saved.</p>
    <H>Servers and third parties</H>
    <p>This version has no accounts, analytics or advertising. The web host may keep standard logs such as IP address, browser type and pages requested, under its own retention rules. Links you open take you to other services with their own policies.</p>
    <p>If advertising or analytics are added, this policy will be updated and consent requested where required before they load.</p>
    <H>Your choices and requests</H>
    <p>You can delete saved projects on the My Projects page. For other privacy requests use <Email />.</p>
  </Page>
)

export const Cookies = () => (
  <Page title="Cookie Policy" description="SmartQR's use of cookies and local storage.">
    <p>SmartQR does not currently set its own cookies, and there are no advertising or analytics cookies.</p>
    <p>It uses local storage under the name smartqr.projects, only when you save a project. Delete projects on the My Projects page or clear site data in your browser.</p>
    <p>A consent choice will be offered before any non-essential technology is added.</p>
  </Page>
)

export const Terms = () => (
  <Page title="Terms of Service" description="Rules for using SmartQR.">
    <p>You may use codes made here for personal or commercial purposes. You are responsible for the content and destinations you encode, and for having the right to use any logo or text.</p>
    <p>Do not use SmartQR for fraud, phishing, malware or anything unlawful.</p>
    <p>The service is provided as it is, without a promise that it is always available or that every device can read every code. Test codes before relying on or printing them. Nothing here limits rights you have under the law.</p>
    <p>These terms may change as the service develops.</p>
  </Page>
)

export const Pricing = () => (
  <Page title="Pricing" description="Everything available in SmartQR today is free.">
    <p>Every tool available today is free and needs no account. There is no paid plan and no payment system.</p>
    <p>Features that would need servers, such as editable dynamic codes, scan statistics or cloud storage, are not available.</p>
  </Page>
)

export const NotFound = () => (
  <Page title="Page not found" description="That page does not exist.">
    <meta name="robots" content="noindex" />
    <Link to="/" className="btn-primary">Go home</Link>
  </Page>
)
