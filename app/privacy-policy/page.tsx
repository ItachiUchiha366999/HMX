"use client"

import { MonochromeBackground } from "@/components/monochrome-background"
import { MonochromeCursor } from "@/components/monochrome-cursor"
import { Instagram, Linkedin, Youtube } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-white relative">
      <MonochromeBackground />
      <MonochromeCursor />
      
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">Privacy Policy</h1>
          <p className="text-gray-300 text-center mb-12">
            Last updated: July 28, 2025
          </p>

          <div className="bg-gray-900/30 border border-gray-700 rounded-lg p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                At Hanumatrix, we collect information you provide directly to us when you contact us through our website forms, subscribe to our newsletters or services, request information about our products or services, or participate in surveys or feedback forms. This may include your name, email address, phone number, company name, and any messages you send to us.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use the information we collect to respond to your inquiries and provide customer support, send you information about our products and services, improve our website and services, comply with legal obligations, and protect our rights and prevent fraud. We are committed to using your information responsibly and only for legitimate business purposes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Information Sharing</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in specific circumstances such as when working with service providers who assist us in operating our website and conducting business, when legal requirements necessitate disclosure to comply with law, or when protecting our rights, property, or safety, or that of others.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Cookies and Tracking</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Our website may use cookies and similar tracking technologies to enhance your experience, remember your preferences, and analyze website traffic. You can control cookie settings through your browser preferences and choose to disable cookies, though this may affect certain functionality of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                You have the right to access and receive a copy of your personal information, rectify inaccurate personal information, request deletion of your personal information, object to processing of your personal information, and withdraw consent at any time. To exercise these rights, please contact us using the information provided below.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Data Retention</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law. When your information is no longer needed, we will securely delete or anonymize it in accordance with our data retention policies.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Links</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Our website may contain links to third-party websites for your convenience and reference. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies before providing any personal information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by posting the new policy on this page with an updated revision date and, where appropriate, by sending you a notification.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="bg-gray-800/50 p-6 rounded-lg">
                <p className="text-white font-semibold mb-4">Hanumatrix</p>
                <p className="text-gray-300 mb-1">Email: info@hanumatrix.com</p>
                <p className="text-gray-300 mb-1">Phone: +91 77690 42069</p>
                <p className="text-gray-300 mb-4">Address: Pimpale saudagar, Pune, MH, IND</p>
                
                <div className="flex space-x-4 mt-4">
                  <a 
                    href="https://instagram.com/hanumatrix" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    <Instagram size={24} />
                  </a>
                  <a 
                    href="https://linkedin.com/company/hanumatrix" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a 
                    href="https://youtube.com/@hanumatrix" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    <Youtube size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button 
              onClick={() => window.history.back()}
              className="px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
