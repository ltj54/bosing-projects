import { companyCopy } from "./company-copy";
import { ContactDialog, ContactLink } from "./contact-dialog";
import { homeCopy } from "./home-copy";
import type { Language } from "./site-shell";

// Brand icons from Bootstrap Icons (MIT).
function ContactDetails({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];

  return (
    <div className="contact-links">
      <a className="text-link contact-email" href="mailto:info@bosing-bv.com">
        info@bosing-bv.com<span aria-hidden="true">→</span>
      </a>
      <a className="text-link" href="tel:+31102239603">+31 10 223 9603</a>
      <div className="contact-socials">
        <a className="contact-social" href="https://www.linkedin.com/company/bosing-engineers-%26-consultants/" aria-label={copy.linkedin}>
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
          </svg>
        </a>
        <a className="contact-social" href="https://www.facebook.com/people/Bosing/100063630910390/" aria-label={copy.facebook}>
          <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export function ContactPopup({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const testRecipient = process.env.BOSING_FORMSUBMIT_TEST_RECIPIENT;
  const [formTitle, testNote, name, email, company, phone, message, send] = copy.form;

  return (
    <ContactDialog title={copy.contact} close={copy.closeContact}>
      <ContactDetails language={language} />
      {testRecipient && (
        <details className="contact-test" open>
          <summary>{formTitle}</summary>
          <form className="contact-form" action={`https://formsubmit.co/${testRecipient}`} method="post" aria-describedby="contact-test-note">
            <p id="contact-test-note">{testNote}</p>
            <input type="hidden" name="_subject" value="BOSING preview — contact form test" />
            <label><span>{name}</span><input name="name" autoComplete="name" required /></label>
            <label><span>{email}</span><input name="email" type="email" autoComplete="email" required /></label>
            <label><span>{company}</span><input name="company" autoComplete="organization" /></label>
            <label><span>{phone}</span><input name="phone" type="tel" autoComplete="tel" /></label>
            <label><span>{message}</span><textarea name="message" rows={4} required /></label>
            <button type="submit">{send}</button>
          </form>
        </details>
      )}
    </ContactDialog>
  );
}

export function ContactPrompt({ language, showDetails = false }: Readonly<{
  language: Language;
  showDetails?: boolean;
}>) {
  const copy = homeCopy[language];
  const contactPath = language === "nl" ? "/nl/contact/" : "/contact/";

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div className="contact-line">
          <h2 id="contact-title">{copy.contact}</h2>
          <ContactLink className="text-link contact-button" href={contactPath}>
            {copy.openContact}<span aria-hidden="true">→</span>
          </ContactLink>
        </div>
        {showDetails && <ContactDetails language={language} />}
      </div>
    </section>
  );
}

export function ContactPage({ language }: Readonly<{ language: Language }>) {
  const copy = companyCopy[language];
  return (
    <>
      <section className="project-intro" aria-labelledby="contact-page-title">
        <div className="wrap case-head service-page-head">
          <h1 id="contact-page-title">{copy.contact}</h1>
          <p>{copy.contactIntro}</p>
        </div>
      </section>
      <section className="wrap section split" aria-labelledby="founder-name">
        <div>
          <h2 id="founder-name">Amir Jatić</h2>
          <p className="founder-role">{copy.founder}</p>
        </div>
        <div className="case-copy">
          <p>{copy.founderBio}</p>
          <a className="text-link" href="mailto:amir@bosing-bv.com">{copy.founderLink}</a>
        </div>
      </section>
      <ContactPrompt language={language} showDetails />
    </>
  );
}
