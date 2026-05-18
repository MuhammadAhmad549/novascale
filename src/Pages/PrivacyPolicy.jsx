import { motion } from 'framer-motion';
import { slideUpVariants } from '../utils/animations';

const PrivacyPolicy = () => {
  return (
    <section className="min-h-screen bg-white text-gray-900 px-6 md:px-20 py-24 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">Privacy Policy</h1>
          <p className="text-gray-600 text-sm mb-8">Last updated: May 17, 2026</p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">1. Introduction</h2>
              <p>
                NovaScale Digital Agency ("we," "us," "our," or "Company") operates the website novascale.io (the "Site"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
              </p>
            </div>

            {/* Information Collection */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">2. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                  <p>
                    When you contact us through the contact form, we collect your name, email address, phone number (if provided), project type, and message content.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Automatically Collected Information</h3>
                  <p>
                    We may collect information about your device, including IP address, browser type, operating system, and pages visited through analytics tools.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Cookies</h3>
                  <p>
                    We use cookies and similar tracking technologies to enhance your experience on our Site. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">3. How We Use Information</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li>To provide and maintain our services</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To send periodic emails regarding updates, related services, and promotional offers</li>
                <li>To monitor and analyze trends and usage of our services</li>
                <li>To detect and prevent fraudulent transactions</li>
                <li>To improve and optimize our website performance</li>
              </ul>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">4. Data Security</h2>
              <p>
                The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </div>

            {/* Third-Party Services */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">5. Third-Party Services</h2>
              <p>
                Our Site may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">6. Children's Privacy</h2>
              <p>
                Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from children under 18. If we become aware that a child has provided us with personal information, we take steps to delete such information immediately.
              </p>
            </div>

            {/* Changes to Privacy Policy */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">7. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this page.
              </p>
            </div>

            {/* Contact Us */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">8. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-semibold">NovaScale Digital Agency</p>
                <p>Email: contact@novascale.io</p>
                <p>Website: novascale.io</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
