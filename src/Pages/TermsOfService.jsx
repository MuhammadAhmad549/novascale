import { motion } from 'framer-motion';
import { slideUpVariants } from '../utils/animations';

const TermsOfService = () => {
  return (
    <section className="min-h-screen bg-white text-gray-900 px-6 md:px-20 py-24 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">Terms of Service</h1>
          <p className="text-gray-600 text-sm mb-8">Last updated: May 17, 2026</p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            {/* Agreement */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">1. Agreement to Terms</h2>
              <p>
                By accessing and using the NovaScale Digital Agency website (novascale.io), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            {/* Use License */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">2. Use License</h2>
              <p className="mb-4">
                Permission is granted to temporarily download one copy of the materials (information or software) on NovaScale Digital Agency's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
                <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              </ul>
            </div>

            {/* Disclaimer */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">3. Disclaimer</h2>
              <p>
                The materials on NovaScale Digital Agency's website are provided on an 'as is' basis. NovaScale Digital Agency makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </div>

            {/* Limitations */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">4. Limitations</h2>
              <p>
                In no event shall NovaScale Digital Agency or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on NovaScale Digital Agency's website.
              </p>
            </div>

            {/* Accuracy of Materials */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">5. Accuracy of Materials</h2>
              <p>
                The materials appearing on NovaScale Digital Agency's website could include technical, typographical, or photographic errors. NovaScale Digital Agency does not warrant that any of the materials on our website are accurate, complete, or current. NovaScale Digital Agency may make changes to the materials contained on its website at any time without notice.
              </p>
            </div>

            {/* Materials and Links */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">6. Materials and Links</h2>
              <p>
                NovaScale Digital Agency has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by NovaScale Digital Agency of the site. Use of any such linked website is at the user's own risk.
              </p>
            </div>

            {/* Modifications */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">7. Modifications</h2>
              <p>
                NovaScale Digital Agency may revise these terms of service for our website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </div>

            {/* Governing Law */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">8. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction where NovaScale Digital Agency is located, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </div>

            {/* User Responsibilities */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">9. User Responsibilities</h2>
              <p className="mb-4">
                When using our website and services, you agree to:
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Provide accurate and complete information</li>
                <li>Not engage in any unlawful or abusive behavior</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Respect intellectual property rights</li>
                <li>Not transmit viruses or malicious code</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">10. Contact Information</h2>
              <p className="mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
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

export default TermsOfService;
