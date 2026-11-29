import { companyCopy } from "./company-copy";
import { homeCopy } from "./home-copy";
import type { Language } from "./site-shell";

export function ContactSection({ language }: Readonly<{ language: Language }>) {
  const copy = homeCopy[language];
  const testRecipient = process.env.BOSING_FORMSUBMIT_TEST_RECIPIENT;
  const [formTitle, testNote, name, email, company, phone, message, send] = copy.form;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div className="contact-line">
          <h2 id="contact-title">{copy.contact}</h2>
          <div className="contact-links">
            <a className="text-link contact-email" href="mailto:info@bosing-bv.com">
              info@bosing-bv.com<span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="tel:+31102239603">+31 10 223 9603</a>
            <a className="text-link" href="https://nl.linkedin.com/company/bosing-engineers-%26-consultants">{copy.linkedin}</a>
          </div>
        </div>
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
      <ContactSection language={language} />
    </>
  );
}
