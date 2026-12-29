import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF } from '../config/site.js';
import { usePageHead } from '../utils/usePageHead.js';

export default function TermsOfService() {
  usePageHead('/terms-of-service');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-18 lg:pt-20">
      <PageHeader heading="Terms of Service">
        <p>Last updated: January 2026</p>
        <p>
          <Link to="/" className="link inline-block py-2">Back to Home</Link>
        </p>
      </PageHeader>

      <div className="container-custom py-6">
        <div className="legal">
          <section>
            <h2>Agreement to Terms</h2>
            <p>
              Welcome to Modern Steps ABA. These Terms of Service ("Terms") govern your use of our website
              and the ABA therapy services we provide. By accessing our website or using our services, you
              agree to be bound by these Terms.
            </p>
            <p>
              If you do not agree to these Terms, please do not use our website or services. We reserve the
              right to modify these Terms at any time, and your continued use of our services constitutes
              acceptance of any changes.
            </p>
          </section>

          <section>
            <h2>Description of Services</h2>
            <p>
              Modern Steps ABA provides Applied Behavior Analysis (ABA) therapy services for individuals with
              autism spectrum disorder and related developmental conditions. Our services include:
            </p>
            <ul>
              <li>In-home ABA therapy</li>
              <li>Natural Environment Teaching (NET)</li>
              <li>Functional Behavior Assessment (FBA)</li>
              <li>Caregiver training and support</li>
              <li>Behavior intervention planning</li>
              <li>Progress monitoring and reporting</li>
            </ul>
          </section>

          <section>
            <h2>Client Responsibilities</h2>
            <p>
              As a client or guardian of a client receiving services from Modern Steps ABA, you agree to:
            </p>
            <ul>
              <li>Provide accurate and complete information during the intake process</li>
              <li>Notify us of any changes to contact information, insurance, or medical status</li>
              <li>Ensure a safe and appropriate environment for in-home therapy sessions</li>
              <li>Participate in caregiver training as recommended</li>
              <li>Follow through with treatment recommendations to the best of your ability</li>
              <li>Communicate openly with our team about concerns or challenges</li>
              <li>Provide at least 24 hours notice for appointment cancellations</li>
            </ul>
          </section>

          <section>
            <h2>Scheduling and Cancellation Policy</h2>
            <p>
              We understand that unexpected situations arise. However, consistent attendance is crucial for
              therapeutic progress. Our cancellation policy is as follows:
            </p>
            <ul>
              <li>Please provide at least 24 hours notice for any cancellations</li>
              <li>Repeated late cancellations or no-shows may affect service availability</li>
              <li>We will make reasonable efforts to reschedule missed sessions</li>
              <li>Emergency situations will be handled on a case-by-case basis</li>
            </ul>
          </section>

          <section>
            <h2>Payment and Insurance</h2>
            <p>
              Modern Steps ABA works with various insurance providers and offers different payment options:
            </p>
            <ul>
              <li>We will verify insurance benefits and obtain necessary authorizations</li>
              <li>Clients are responsible for any co-pays, deductibles, or non-covered services</li>
              <li>Payment is expected at the time of service or according to the agreed payment plan</li>
              <li>We will provide documentation for out-of-network reimbursement if applicable</li>
            </ul>
          </section>

          <section>
            <h2>Confidentiality</h2>
            <p>
              We are committed to maintaining the confidentiality of all client information in accordance
              with HIPAA regulations and professional ethical standards. Information about your or your
              child's treatment will only be shared with your written consent, except as required by law
              or in emergency situations to protect safety.
            </p>
          </section>

          <section>
            <h2>Intellectual Property</h2>
            <p>
              All content on our website, including text, graphics, logos, images, and software, is the
              property of Modern Steps ABA and is protected by copyright and other intellectual property
              laws. You may not reproduce, distribute, modify, or create derivative works from any content
              without our prior written consent.
            </p>
          </section>

          <section>
            <h2>Limitation of Liability</h2>
            <p>
              While we strive to provide the highest quality ABA therapy services, we cannot guarantee
              specific outcomes. Each individual's progress depends on many factors, including the nature
              and severity of their condition, consistency of treatment, and family involvement.
            </p>
            <p>
              To the fullest extent permitted by law, Modern Steps ABA shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising from your use of our services
              or website.
            </p>
          </section>

          <section>
            <h2>Website Use</h2>
            <p>
              When using our website, you agree to:
            </p>
            <ul>
              <li>Use the website only for lawful purposes</li>
              <li>Not attempt to gain unauthorized access to any portion of the website</li>
              <li>Not use the website to transmit any harmful or malicious content</li>
              <li>Not interfere with the proper functioning of the website</li>
            </ul>
          </section>

          <section>
            <h2>Termination of Services</h2>
            <p>
              Either party may terminate services with appropriate notice. We may terminate or suspend
              services if:
            </p>
            <ul>
              <li>There is a pattern of missed appointments without proper notice</li>
              <li>The therapy environment becomes unsafe for our staff</li>
              <li>Payment obligations are not met</li>
              <li>Continued treatment is not clinically appropriate</li>
            </ul>
            <p>
              Upon termination, we will provide appropriate referrals and transition support to ensure
              continuity of care.
            </p>
          </section>

          <section>
            <h2>Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the Commonwealth
              of Virginia, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2>Dispute Resolution</h2>
            <p>
              Any disputes arising from these Terms or our services shall first be addressed through good
              faith negotiation. If a resolution cannot be reached, disputes may be submitted to mediation
              or arbitration in accordance with Virginia law.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div>
              <p>Modern Steps ABA</p>
              <p>Phone: <a href={PHONE_HREF} className="link">{PHONE_DISPLAY}</a></p>
              <p>Email: <a href={EMAIL_HREF} className="link [overflow-wrap:anywhere]">{EMAIL}</a></p>
              <p>Serving families across Virginia</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
