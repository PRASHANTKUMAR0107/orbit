"use client";

import { MessageCircle, Mail, BookOpen, LifeBuoy, Info } from "lucide-react";
import Link from "next/link";

export default function HelpPage() {
  const faqs = [
    {
      q: "How do I assign a role to a user?",
      a: "Go to the 'Users' section, click 'Edit' on the desired user, and select one or more roles from the list before saving changes.",
    },
    {
      q: "What happens when I update a role's permissions?",
      a: "All users assigned to that role automatically get updated access in real-time using Socket.io synchronization.",
    },
    {
      q: "Why can’t I edit or delete the Admin role?",
      a: "The Admin role is protected to prevent accidental loss of system access. You can, however, create new custom roles.",
    },
    {
      q: "What does '403 Forbidden' mean?",
      a: "This means your account does not have permission to access that resource. Contact your administrator if this seems incorrect.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Help & Support</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Need assistance? Find answers to common questions or get in touch with support.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <details
                key={i}
                className="group border rounded-xl p-5 bg-gray-50 hover:bg-gray-100 transition cursor-pointer"
              >
                <summary className="font-semibold text-gray-800 flex justify-between items-center">
                  {q}
                  <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-3">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="text-center mt-16 border-t pt-10">
          <Mail className="mx-auto text-blue-600 mb-3" size={36} />
          <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
          <p className="text-gray-600 mb-6">
            We’re always happy to assist. Send us your query and we’ll get back soon.
          </p>
          <a
            href="mailto:prashantkumar010704@gmail.com"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition font-medium"
          >
            Contact Support
          </a>
        </section>
      </div>
    </div>
  );
}
