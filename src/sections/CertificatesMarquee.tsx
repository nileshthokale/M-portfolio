import React from 'react';
import deloitte from '../assets/certificates/deloitte-data-analytics.jpg';
import mastercard from '../assets/certificates/mastercard-cybersecurity.jpg';
import tata from '../assets/certificates/tata-data-visualisation.jpg';
import britishAirways from '../assets/certificates/british-airways-data.jpg';
import commonwealth from '../assets/certificates/commonwealth-software.jpg';
import googleGenAi from '../assets/certificates/google-genai-intro.jpg';
import googleLlm from '../assets/certificates/google-llm-intro.jpg';
import googleResponsible from '../assets/certificates/google-responsible-ai.jpg';
import promptDesign from '../assets/certificates/prompt-design-vertex.jpg';
import ibmAi from '../assets/certificates/ibm-ai-fundamentals.jpg';
import ibmData from '../assets/certificates/ibm-data-fundamentals.jpg';
import linkedinPartnership from '../assets/certificates/linkedin-genai-partnership.jpg';
import linkedinPlaybook from '../assets/certificates/linkedin-prompt-playbook.jpg';
import linkedinEveryday from '../assets/certificates/linkedin-everyday-ai.jpg';

// His real 14 certificates (images from LinkedIn, Dec 2026) — auto-moving
// marquee, two rows moving opposite ways, pause on hover.
const CERTIFICATES: Array<{ name: string; issuer: string; img: string; url: string }> = [
  { name: 'Data Analytics Virtual Experience', issuer: 'Deloitte · Forage', img: deloitte, url: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6b2a17a260c081e781fd5fc6_1797942247809_completion_certificate.pdf' },
  { name: 'Cybersecurity Virtual Experience', issuer: 'Mastercard · Forage', img: mastercard, url: 'https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6b2a17a260c081e781fd5fc6_1797941420621_completion_certificate.pdf' },
  { name: 'Data Visualisation Virtual Experience', issuer: 'Tata · Forage', img: tata, url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_6b2a17a260c081e781fd5fc6_1797945131840_completion_certificate.pdf' },
  { name: 'Data Science Job Simulation', issuer: 'British Airways · Forage', img: britishAirways, url: 'https://www.theforage.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_6b2a17a260c081e781fd5fc6_1798005306562_completion_certificate.pdf' },
  { name: 'Software Engineering Job Simulation', issuer: 'Commonwealth Bank · Forage', img: commonwealth, url: 'https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/xv8eSGu7nksKNiCQj_2sNmYuurxgpFYawco_6b2a17a260c081e781fd5fc6_1798005844630_completion_certificate.pdf' },
  { name: 'Introduction to Generative AI', issuer: 'Google Cloud', img: googleGenAi, url: 'https://www.skills.google/public_profiles/aa6771a4-2a00-4d78-91a2-19717f919f1a/badges/30507912' },
  { name: 'Introduction to Large Language Models', issuer: 'Google Cloud', img: googleLlm, url: 'https://www.skills.google/public_profiles/aa6771a4-2a00-4d78-91a2-19717f919f1a/badges/30508047' },
  { name: 'Responsible AI: Applying AI Principles', issuer: 'Google Cloud', img: googleResponsible, url: 'https://www.skills.google/public_profiles/aa6771a4-2a00-4d78-91a2-19717f919f1a/badges/30513944' },
  { name: 'Prompt Design in Vertex AI', issuer: 'Google', img: promptDesign, url: 'https://www.credly.com/badges/80d12058-374b-448f-a2e4-32ae4f5cd3ec/linked_in_profile' },
  { name: 'AI Fundamentals', issuer: 'IBM SkillsBuild', img: ibmAi, url: 'https://skills.yourlearning.ibm.com/credential/CREDLY-e440a1be-c35b-4604-b698-1b6d089acb11' },
  { name: 'Data Fundamentals', issuer: 'IBM SkillsBuild', img: ibmData, url: 'https://skills.yourlearning.ibm.com/credential/CREDLY-5ce6af3f-f3a2-4eb9-9d44-690812d45210' },
  { name: 'Generative AI: From Prompts to Partnership', issuer: 'LinkedIn Learning', img: linkedinPartnership, url: 'https://www.linkedin.com/learning/certificates/c82f25dd77226e5031e5be3ad97e58d619caa84564f1695deb3c15036a4151d9/' },
  { name: 'The GenAI Prompt Playbook', issuer: 'LinkedIn Learning', img: linkedinPlaybook, url: 'https://www.linkedin.com/learning/certificates/7b4a6b186c599ac8c29f75b4cddd0b7e1cdf065b8392a9e0bcc27130a48d83d2/' },
  { name: 'Everyday AI Concepts', issuer: 'LinkedIn Learning', img: linkedinEveryday, url: 'https://www.linkedin.com/learning/certificates/763e4d0eb56b1a9aeee2d9a9ff54d0948b7121f96b1340ba064f723424467059/' },
];

const CertCard: React.FC<{ name: string; issuer: string; img: string; url: string }> = ({ name, issuer, img, url }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${name} certificate`} className="block shrink-0">
  <figure className="shrink-0 w-[300px] sm:w-[340px] mx-2.5 rounded-lg bg-white overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
    <img
      src={img}
      alt={`${name} certificate — ${issuer}`}
      loading="lazy"
      className="w-full aspect-[491/347] object-cover object-top bg-white"
    />
    <figcaption className="px-4 py-2.5 bg-[#0a0d18] text-left">
      <span className="block truncate text-[13px] font-semibold text-white">{name}</span>
      <span className="block text-[11px] font-mono-num uppercase tracking-widest text-[#ff9a3c]">
        {issuer}
      </span>
    </figcaption>
  </figure>
  </a>
);

const MarqueeRow: React.FC<{
  items: typeof CERTIFICATES;
  reverse?: boolean;
}> = ({ items, reverse }) => (
  <div className="relative w-full overflow-hidden py-2">
    <div className={reverse ? 'animate-marquee-certs-reverse' : 'animate-marquee-certs'}>
      {[...items, ...items].map((cert, i) => (
        <CertCard key={`${cert.name}-${i}`} {...cert} />
      ))}
    </div>
  </div>
);

export const CertificatesMarquee: React.FC = () => {
  const rowOne = CERTIFICATES.slice(0, 7);
  const rowTwo = CERTIFICATES.slice(7);

  return (
    <section
      aria-label="Certificates"
      className="bg-[#000000] text-[#eef0f5] py-14 sm:py-20 relative z-20 overflow-hidden"
    >
      <div className="text-center mb-8 sm:mb-10 px-4">
        <p className="text-xs font-mono-num uppercase tracking-[0.24em] text-[#ff9a3c]">
          14 CERTIFICATES · LINKEDIN VERIFIED
        </p>
        <h2 className="mt-3 font-display uppercase text-[clamp(2.2rem,6vw,4.5rem)] tracking-tight leading-[0.95]">
          CERTIFICATES
        </h2>
      </div>

      <div className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
};
