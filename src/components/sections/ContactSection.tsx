import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github,
  MessageCircle,
  User,
  FileText,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import emailjs from 'emailjs-com';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    error: false,
    message: '',
  });

  // TODO: Replace with your EmailJS credentials
  const SERVICE_ID = 'service_xp44d7b';
  const TEMPLATE_ID = 'template_k4xco85';
  const USER_ID = 'cTTL5rhvDIXphsefm';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ submitted: false, submitting: true, error: false, message: '' });
    
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        USER_ID
      );
      setStatus({
        submitted: true,
        submitting: false,
        error: false,
        message: 'Thank you! Your message has been sent successfully.',
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      
    } catch (error: any) {
      console.error('EmailJS error:', error);
      setStatus({
        submitted: false,
        submitting: false,
        error: true,
        message: 'Oops! Something went wrong. ' + (error?.text || error?.message || ''),
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'abhikalp15092003@gmail.com',
      href: 'mailto:abhikalp15092003@gmail.com',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9483855063',
      href: 'tel:+919483855063',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bangalore, India',
      href: null,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/',
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/abhisri15',
      color: 'from-gray-700 to-gray-800'
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:abhikalp15092003@gmail.com',
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1.5">
        <p className="font-mono text-xs text-accent-500/60 dark:text-accent-400/50 select-none">// contact.init()</p>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Get In Touch</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl">
          Have a question or want to collaborate? I'd love to hear from you.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left — info */}
        <div className="space-y-4">
          {/* Contact items */}
          <div className="card p-5 space-y-1">
            <p className="font-mono text-[10px] text-gray-400 dark:text-gray-600 mb-3 select-none">// reach_me_at</p>
            {contactInfo.map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <div className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <Icon className="w-3.5 h-3.5 text-accent-500 flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] text-gray-400 dark:text-gray-500">{c.label}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{c.value}</p>
                  </div>
                </div>
              );
              return c.href
                ? <a key={i} href={c.href}>{inner}</a>
                : <div key={i}>{inner}</div>;
            })}
          </div>

          {/* Social */}
          <div className="card p-5">
            <p className="font-mono text-[10px] text-gray-400 dark:text-gray-600 mb-3 select-none">// connect</p>
            <div className="flex gap-3">
              {socialLinks.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="p-2.5 rounded-lg border border-gray-200/70 dark:border-gray-700/50 text-gray-400 hover:text-accent-500 hover:border-accent-400/50 transition-all duration-200">
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Status */}
          <div className="card p-5 border-l-2 border-l-emerald-500">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">SWE @ UKG, Pune</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Open to side projects, research collaborations, and interesting conversations.
            </p>
          </div>
        </div>

        {/* Right — form */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-accent-500" />
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Full Name
              </label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/50 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-accent-500 focus:border-accent-400 transition-all duration-200"
                placeholder="Your full name"
              />
            </div>
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address
              </label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/50 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-accent-500 focus:border-accent-400 transition-all duration-200"
                placeholder="your.email@example.com"
              />
            </div>
            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Subject
              </label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/50 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-accent-500 focus:border-accent-400 transition-all duration-200"
                placeholder="What's this about?"
              />
            </div>
            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <MessageCircle className="w-4 h-4 inline mr-2" />
                Message
              </label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-gray-800/60 border border-gray-200/70 dark:border-gray-700/50 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-accent-500 focus:border-accent-400 transition-all duration-200 resize-none"
                placeholder="Tell me about your project or question..."
              ></textarea>
            </div>
            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={status.submitting}
              className="w-full px-6 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-medium rounded-xl shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
            >
              {status.submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
            {/* Status Messages */}
            {status.submitted && !status.error && (
              <div className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-xl flex items-center space-x-3 mt-4">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-green-700 dark:text-green-300">{status.message}</span>
              </div>
            )}
            {status.error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-xl flex items-center space-x-3 mt-4">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="text-red-700 dark:text-red-300">{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;