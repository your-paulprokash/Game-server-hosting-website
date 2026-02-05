import React, { useEffect } from 'react';

export const PrivacyPolicy: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
            <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300">
                <p>Last updated: October 24, 2024</p>
                <p>At Zyronodes, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our game server hosting services.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Information We Collect</h3>
                <p>We collect information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, hometown, and interests, that you voluntarily give to us when you register with the website or when you choose to participate in various activities related to the website.</li>
                    <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services from the website.</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Use of Your Information</h3>
                <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the website to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Create and manage your account.</li>
                    <li>Process your payments and refunds.</li>
                    <li>Email you regarding your account or order.</li>
                    <li>Enable user-to-user communications (if applicable).</li>
                    <li>Generate a personal profile about you to make future visits to the website more personalized.</li>
                </ul>
            </div>
        </div>
    </div>
)};

export const TermsOfService: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
            <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300">
                <p>Last updated: October 24, 2024</p>
                <p>Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Zyronodes website and services operated by Zyronodes LLC.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Acceptance of Terms</h3>
                <p>By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Accounts</h3>
                <p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">3. Service Availability (SLA)</h3>
                <p>We guarantee a 99.9% network uptime during any monthly billing cycle. If we fail to meet this guarantee, you will be eligible for credits calculated as a percentage of the bill for the affected service.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Acceptable Use Policy</h3>
                <p>You agree not to use the Service to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Upload, post, email, transmit or otherwise make available any content that is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, libelous, invasive of another's privacy, hateful, or racially, ethnically or otherwise objectionable.</li>
                    <li>Engage in any activity that interferes with or disrupts the Service (or the servers and networks which are connected to the Service).</li>
                    <li>Use the service for crypto-mining or other CPU-intensive tasks unrelated to game hosting.</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Termination</h3>
                <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
            </div>
        </div>
    </div>
)};

export const RefundPolicy: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-white mb-8">Refund Policy</h1>
            <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300">
                <p>Last updated: October 24, 2024</p>
                <p>We want you to be completely satisfied with our service. This Refund Policy outlines the conditions under which you may request a refund.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">1. 48-Hour Money-Back Guarantee</h3>
                <p>New customers are eligible for a full refund within 48 hours of their initial purchase if they are not satisfied with our services. To request a refund, please open a support ticket within this timeframe.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Non-Refundable Items</h3>
                <p>The following items or services are non-refundable:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Dedicated Servers (due to setup costs)</li>
                    <li>Domain Name Registrations</li>
                    <li>Software Licenses (e.g., cPanel, Windows)</li>
                    <li>Funds added to the account credit balance</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">3. Chargebacks</h3>
                <p>If you initiate a chargeback or dispute with your payment provider, your account will be immediately suspended. We encourage you to contact our support team first to resolve any billing issues.</p>
            </div>
        </div>
    </div>
)};

export const SLA: React.FC = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-white mb-8">Service Level Agreement (SLA)</h1>
            <div className="prose prose-invert prose-slate max-w-none space-y-6 text-slate-300">
                <p>Last updated: October 24, 2024</p>
                <p>This Service Level Agreement ("SLA") outlines the performance guarantees provided by Zyronodes for our game hosting services.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Network Uptime Guarantee</h3>
                <p>We guarantee that our network will be available 99.9% of the time in a given monthly billing cycle. Network uptime is defined as the ability to transmit and receive data from our data center to the public internet.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Hardware Guarantee</h3>
                <p>In the event of a hardware failure (e.g., disk drive, RAM, motherboard), we guarantee to replace the faulty component within 4 hours of diagnosing the issue.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">3. SLA Credits</h3>
                <p>If we fail to meet the guarantees above, you are eligible for a service credit calculated as follows:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>99.5% - 99.8% Uptime:</strong> 10% Credit</li>
                    <li><strong>99.0% - 99.4% Uptime:</strong> 25% Credit</li>
                    <li><strong>Less than 99.0% Uptime:</strong> 50% Credit</li>
                </ul>
                <p>Credits must be requested via a support ticket within 7 days of the incident.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Exclusions</h3>
                <p>This SLA does not cover downtime caused by:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Scheduled maintenance</li>
                    <li>Customer-installed software or mods</li>
                    <li>DDoS attacks exceeding our mitigation capacity (12Tbps)</li>
                    <li>Force majeure events</li>
                </ul>
            </div>
        </div>
    </div>
)};