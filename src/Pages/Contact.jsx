import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input, Textarea, Button, Card } from '../Components/UI';
import { slideUpVariants, staggerContainerVariants } from '../utils/animations';
import { validateEmail } from '../utils/helpers';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.projectType.trim()) {
      newErrors.projectType = 'Project type is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Wire to your API or form service (Formspree, etc.)
      // For now, just simulate submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully! We typically respond within one business day.',
      });

      setFormData({
        name: '',
        email: '',
        projectType: '',
        message: '',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-white text-gray-900 px-6 md:px-20 py-24 scroll-mt-24 border-t border-gray-200"
      aria-labelledby="contact-heading"
    >
      {/* Background animation */}
      <motion.div
        className="absolute inset-0 -z-10 pointer-events-none"
        animate={{
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />
      </motion.div>
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 id="contact-heading" className="text-3xl md:text-5xl font-bold text-balance text-gray-900">
            Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">touch</span>
          </h2>
          <p className="text-gray-600 mt-6 text-sm md:text-base leading-relaxed">
            Share your project, constraints, and timeline. We reply with a clear path forward—no
            generic pitch decks.
          </p>
        </motion.div>

        {/* Content grid */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact info */}
          <motion.div variants={slideUpVariants}>
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Start a conversation</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              We prioritize thoughtful scoping over volume. A short brief is enough to suggest stack,
              timeline, and engagement options.
            </p>

            <dl className="space-y-4 text-sm text-gray-700">
              <div>
                <dt className="text-gray-500 font-medium uppercase tracking-wide text-xs">Email</dt>
                <dd className="mt-1">
                  <a href="mailto:contact@novascale.io" className="text-blue-600 hover:text-blue-700 transition-colors">
                    contact@novascale.io
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 font-medium uppercase tracking-wide text-xs">WhatsApp</dt>
                <dd className="mt-1">+92 XXX XXXXXXX</dd>
              </div>
              <div>
                <dt className="text-gray-500 font-medium uppercase tracking-wide text-xs">Location</dt>
                <dd className="mt-1">Remote · worldwide</dd>
              </div>
            </dl>
          </motion.div>

          {/* Contact form */}
          <motion.div variants={slideUpVariants}>
            <Card className="p-8 bg-gray-50">
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <Input
                  id="contact-name"
                  label="Name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                />

                <Input
                  id="contact-email"
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <Input
                  id="contact-type"
                  label="Project type"
                  name="projectType"
                  type="text"
                  placeholder="Web, app, marketing, AI…"
                  value={formData.projectType}
                  onChange={handleChange}
                  error={errors.projectType}
                />

                <Textarea
                  id="contact-message"
                  label="Message"
                  name="message"
                  rows={5}
                  placeholder="Goals, timeline, links, anything useful."
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                />

                {submitStatus && (
                  <div
                    className={`p-3 rounded-lg text-sm ${
                      submitStatus.type === 'success'
                        ? 'bg-green-100 text-green-700 border border-green-300'
                        : 'bg-red-100 text-red-700 border border-red-300'
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </Button>
              </form>
            </Card>
          </motion.div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          className="text-center mt-16 text-gray-600 text-sm"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          We typically respond within one business day.
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
