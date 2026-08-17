import React, { useState, useEffect } from 'react';
import { CmsPage as CmsType } from '../types';
import { cmsService } from '../services/cmsService';
import { ShieldCheck, RefreshCw, FileText, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface CmsPageProps {
  slug: string;
}

export const CmsPage: React.FC<CmsPageProps> = ({ slug }) => {
  const [pageData, setPageData] = useState<CmsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCms = async () => {
      setLoading(true);
      try {
        const data = await cmsService.getCmsPage(slug);
        if (data) {
          setPageData(data);
        } else {
          toast.error("Failed to load page content");
        }
      } catch (err) {
        toast.error("An error occurred while loading the page");
      } finally {
        setLoading(false);
      }
    };
    fetchCms();
  }, [slug]);

  // Dedicated Static Page for Refund Policy (no seed data needed)
  if (slug === 'refund-policy' || slug === 'refund-and-return-policy') {
    return (
      <div className="bg-[#FAF6F0] min-h-0 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 font-sans">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="bg-[#5C1318] text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 shadow-lg text-center space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37]">
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest font-sans">Customer Protection Policy</span>
            </div>
            <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">Refund & Return Policy</h1>
            <p className="text-[10px] sm:text-xs text-[#EAD8C0] font-sans">Maa Kesar Customer Guarantee</p>
          </div>

          <div className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-6 sm:space-y-8 font-sans text-xs sm:text-sm text-gray-700 leading-relaxed">
            
            {/* Section 1: Cancellation Policy */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Cancellation Policy
              </h2>
              <ul className="space-y-2 sm:space-y-2.5 list-disc pl-4 sm:pl-5">
                <li>You may cancel your order anytime before the product is shipped.</li>
                <li>If the order is shipped already but not delivered, then you may cancel the order and you will be given a complete refund.</li>
                <li>The Courier / payment Gateway cost is to be borne by the customer if cancelled after shipping.</li>
                <li>
                  The refund will be processed immediately upon cancellation. A maximum timeframe of{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    24 working hours
                  </mark>{' '}
                  is applicable, after which payment gateway processing time applies.
                </li>
              </ul>
            </div>

            {/* Section 2: Return Eligibility */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Return Eligibility
              </h2>
              <ul className="space-y-2 sm:space-y-2.5 list-disc pl-4 sm:pl-5">
                <li>
                  The Goods must be in the{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    original packaging and unopened
                  </mark>{' '}
                  and sent back to the company head office.
                </li>
                <li>
                  An email must be sent within{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    2 days from the receipt of the goods
                  </mark>{' '}
                  along with appropriate images showing the damage or defect in pack.
                </li>
                <li>After opening the parcel, if the product is found damaged, pictures of the damaged product may be required.</li>
                <li>If any product under any FREE scheme is given, it must be returned back with the purchased product.</li>
              </ul>
            </div>

            {/* Section 3: Refunds */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Refunds
              </h2>
              <ul className="space-y-3 list-disc pl-4 sm:pl-5">
                <li>If order is shipped already but not delivered, then you may cancel the order and you will be given a complete refund.</li>
                <li>
                  After delivery, the customer is eligible for refunds in the following cases:
                  <div className="mt-2 space-y-2 bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#EAD8C0]/80">
                    <p>
                      <strong className="text-[#5C1318]">Quality Issue:</strong> Pictures or a small video of the product will be required.
                    </p>
                    <p>
                      <strong className="text-[#5C1318]">Late Delivery:</strong> Delivery exceeding the shipping time declared in shipping policy. The customer will need to return the product in original packaging in order for a refund.
                    </p>
                  </div>
                </li>
                <li>
                  Customer needs to send an email to{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-2 py-0.5 rounded border border-[#D4AF37]/60 font-bold font-mono text-[10px] sm:text-xs">
                    orders@maakesar.com
                  </mark>{' '}
                  stating the reason that they are requesting a refund.
                </li>
                <li>
                  Partial or complete refund is on the discretion of Maa Kesar after the product is inspected through pictures/video or physically. Within{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    4 to 5 working days
                  </mark>{' '}
                  we will issue the process of the refund and furthermore the timeframe will depend on the payment gateway.
                </li>
                <li>Products purchased under a scheme with freebies must be sent along with the freebies back in order for a refund.</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Dedicated Static Page for Cancellation Policy (exact text provided by user)
  if (slug === 'cancellation-policies' || slug === 'cancellation-policy') {
    return (
      <div className="bg-[#FAF6F0] min-h-0 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 font-sans">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="bg-[#5C1318] text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 shadow-lg text-center space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37]">
              <XCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest font-sans">Customer Order Rules</span>
            </div>
            <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">Cancellation Policy</h1>
            <p className="text-[10px] sm:text-xs text-[#EAD8C0] font-sans">Order Cancellation & Unboxing Video Requirements</p>
          </div>

          <div className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-6 sm:space-y-8 font-sans text-xs sm:text-sm text-gray-700 leading-relaxed">
            
            {/* Section 1: Cancellation Policy */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Cancellation Policy
              </h2>
              <ul className="space-y-2 sm:space-y-2.5 list-disc pl-4 sm:pl-5">
                <li>You may cancel your order anytime before the product is shipped.</li>
                <li>If order is shipped already but not delivered then you may cancel the order and you will be given a complete refund.</li>
                <li>The Courier /payment Gateway cost to be borne by customer if cancelled after shipping.</li>
                <li>
                  The refund will be processed immediately upon cancellation. A maximum timeframe of{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    24 working hours
                  </mark>{' '}
                  is applicable. After which the payment gateway processing time is applicable.
                </li>
              </ul>
            </div>

            {/* Section 2: Return Eligibility */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Return Eligibility
              </h2>
              <ul className="space-y-2 sm:space-y-2.5 list-disc pl-4 sm:pl-5">
                <li>
                  The Goods must be in the{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    original packaging and unopened
                  </mark>{' '}
                  and sent back to the company head office.
                </li>
                <li>
                  An email is sent within{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    2 days from the receipt of the goods
                  </mark>{' '}
                  along with appropriate images showing the damage or defect in pack.
                </li>
                <li>After opening the parcel, if product is found damaged - Pics of the damaged product may be required.</li>
                <li>If any product under any FREE scheme is given has to be returned back with the product purchased.</li>
              </ul>
            </div>

            {/* Section 3: Refunds & Unboxing Video Rule */}
            <div className="space-y-4">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Refunds
              </h2>
              <p>If order is shipped already but not delivered then you may cancel the order and you will be given a complete refund.</p>
              
              {/* Highlighted Callout Box for Mandatory Unboxing Video */}
              <div className="bg-[#FAF6F0] p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl border-2 border-[#D4AF37]/60 text-[#5C1318] space-y-2">
                <div className="flex items-center gap-2 font-serif font-bold text-sm">
                  <span>📹 MANDATORY UNBOXING VIDEO REQUIREMENT:</span>
                </div>
                <p className="text-[10px] sm:text-xs leading-relaxed text-gray-800">
                  All our products are carefully checked, packed, and dispatched with love. We request our customers to kindly record a product opening/unboxing video upon delivery. This helps us ensure transparency and clarity about what is delivered. <strong>Please note that, without an unboxing video, claims regarding missing or damaged products cannot be entertained.</strong>
                </p>
              </div>

              <p className="font-semibold text-gray-900 pt-1 font-sans">After delivery the customer is eligible for refunds on the following cases:</p>
              <ul className="space-y-3 list-disc pl-4 sm:pl-5">
                <li>If order is shipped already but not delivered then you may cancel the order and you will be given a complete refund.</li>
                <li>
                  <strong className="text-[#5C1318]">Quality issue:</strong> Pics/small video of the product will be required.
                </li>
                <li>
                  <strong className="text-[#5C1318]">Late delivery:</strong> Above than shipping time declared in shipping policy. The customer will need to return the product in original packaging in order for a refund.
                </li>
                <li>
                  Customer needs to send a mail at{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-2 py-0.5 rounded border border-[#D4AF37]/60 font-bold font-mono text-[10px] sm:text-xs">
                    orders@maakesar.com
                  </mark>{' '}
                  stating the reason that they are requesting a refund.
                </li>
                <li>
                  Partial or complete refund is on discretion of Maa Kesar after the product is inspected through pictures/video or physically. Within{' '}
                  <mark className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
                    4 to 5 working days
                  </mark>{' '}
                  we will issue the process of the refund and furthermore the timeframe will depend on the payment gateway.
                </li>
                <li>Products purchased under a scheme with freebies must be sent along with the freebies back in order for a refund.</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Dedicated Static Page for Terms of Service (exact text provided by user, no seed file needed)
  if (slug === 'terms-of-service' || slug === 'terms-and-conditions') {
    return (
      <div className="bg-[#FAF6F0] min-h-0 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 font-sans">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="bg-[#5C1318] text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 shadow-lg text-center space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 text-[#D4AF37]">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest font-sans">Legal Agreement</span>
            </div>
            <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">Terms of Service</h1>
            <p className="text-[10px] sm:text-xs text-[#EAD8C0] font-sans">Conditions of Use & Terms of Sale for Maakesar.com</p>
          </div>

          <div className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-6 sm:space-y-8 font-sans text-xs sm:text-sm text-gray-700 leading-relaxed">
            
            {/* Section 1: Conditions of Use */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Conditions of Use
              </h2>
              <p>
                When you use the website <strong>Maakesar.com</strong>, it is understood that the usage is subject to the notices, terms, and conditions set forth in this agreement (the "Agreement"). In addition, when you use any Maa Kesar Service (e.g., Customer Reviews), you will be subject to the rules, guidelines, policies, terms, and conditions applicable to such service, and they are incorporated into this Agreement by this reference. Maa Kesar reserves the right to change these terms and conditions at any time.
              </p>
              <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#D4AF37]/40 text-[#5C1318] font-semibold text-[10px] sm:text-xs leading-relaxed">
                ACCESSING, BROWSING, OR OTHERWISE USING THE SITE INDICATES YOUR AGREEMENT TO ALL THE TERMS AND CONDITIONS IN THIS AGREEMENT, SO PLEASE READ THIS AGREEMENT CAREFULLY BEFORE PROCEEDING.
              </div>
            </div>

            {/* Section 2: Use of Site */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Use of Site
              </h2>
              <p>
                You may not reproduce, distribute, display, sell, lease, transmit, create derivative works from, translate, modify, reverse-engineer, disassemble, decompile or otherwise exploit this Site or any portion of it unless expressly permitted by Maa Kesar in writing. You may not make any commercial use of any of the information provided on the Site or make any use of the Site for the benefit of another business unless explicitly permitted by Maa Kesar in advance. Maa Kesar reserves the right to refuse service, terminate accounts, and/or cancel orders at its discretion, including, without limitation, if Maa Kesar believes that customer conduct violates applicable law or is harmful to Maa Kesar's interests.
              </p>
              <p>
                You shall not upload to, distribute, or otherwise publish through this Site any Content, information, or other material that (a) violates or infringes the copyrights, patents, trademarks, service marks, trade secrets, or other proprietary rights of any person or firm; (b) is libelous, threatening, defamatory, obscene, indecent, pornographic, or could give rise to any civil or criminal liability under Indian or international law; or (c) includes any bugs, viruses, worms, trap doors, Trojan horses or other harmful code or properties.
              </p>
              <p>
                Maa Kesar may assign you a password and account identification to enable you to access and use certain portions of this Site. Each time you use a password or identification, you will be deemed to be authorized to access and use the Site in a manner consistent and in agreement with the terms and conditions of this Agreement, and Maa Kesar has no obligation to investigate the authorization or source of any such access or use of the Site.
              </p>
              <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#EAD8C0] text-gray-800 text-[10px] sm:text-xs leading-relaxed">
                <strong>ACCOUNT RESPONSIBILITY:</strong> YOU WILL BE SOLELY RESPONSIBLE FOR ALL ACCESS TO AND USE OF THIS SITE BY ANYONE USING THE PASSWORD AND IDENTIFICATION ORIGINALLY ASSIGNED TO YOU WHETHER OR NOT SUCH ACCESS TO AND USE OF THIS SITE IS ACTUALLY AUTHORIZED BY YOU, INCLUDING WITHOUT LIMITATION, ALL COMMUNICATIONS AND TRANSMISSIONS AND ALL OBLIGATIONS (INCLUDING WITHOUT LIMITATION FINANCIAL OBLIGATIONS) INCURRED THROUGH SUCH ACCESS OR USE.
              </div>
              <p>
                You are solely responsible for protecting the security and confidentiality of the password and identification assigned to you. You shall immediately notify Maa Kesar of any unauthorized use of your password or identification or any other breach or threatened breach of this Site's security.
              </p>
            </div>

            {/* Section 3: Reviews and Comments */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Reviews and Comments
              </h2>
              <p>
                Except as otherwise provided elsewhere in this Agreement or on the Site, anything that you submit or post to the Site and/or provide Maa Kesar including without limitation, ideas, know-how, techniques, questions, reviews, comments, and suggestions (collectively, "Submissions") is and will be treated as non-confidential and non-proprietary, and Maa Kesar shall have the royalty-free, worldwide, perpetual, irrevocable and transferable right to use, copy, distribute, display, publish, perform, sell, lease, transmit, adapt, create derivative works from such Submissions by any means and in any form, and to translate, modify, reverse-engineer, disassemble, or decompile such Submissions. All Submissions shall automatically become the sole and exclusive property of MAA KESAR and shall not be returned to you.
              </p>
              <p>
                In addition to the rights applicable to any Submission, when you post comments or reviews to the Site, you also grant MAA KESAR the right to use the name that you submit with any review, comment, or other Content, if any, in connection with such review, comment, or other content. You represent and warrant that you own or otherwise control all of the rights to the reviews, comments and other Content that you post on this Site and that use of your reviews, comments, or other Content by MAA KESAR will not infringe upon or violate the rights of any third party. You shall not use a false e-mail address, pretend to be someone other than yourself, or otherwise mislead MAA KESAR or third-parties as to the origin of any Submissions or Content. MAA KESAR may, but shall not be obligated to, remove or edit any Submissions (including comments or reviews) for any reason.
              </p>
            </div>

            {/* Section 4: Risk of loss & Other terms of sale */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Risk of Loss: Other Terms of Sale
              </h2>
              <ul className="space-y-2 sm:space-y-2.5 list-disc pl-4 sm:pl-5">
                <li>All orders shall be pre-approved with an acceptable method of payment as established by MAA KESAR which may call for and require additional verification or information.</li>
                <li>The address at which delivery of the product ordered by you are to be made should be correct and proper in all respects.</li>
                <li>After the receipt of payment from the Buyer, the Vendor shall arrange for the invoicing and delivery of the product to the buyer at the shipping address provided by the Buyer. Any and all orders placed by you on this Site are a firm commitment to purchase and you are obligated to complete the transaction and not contest it in any way.</li>
                <li>Before placing an order you are advised to check the product description carefully. By placing an order for a product you agree to be bound by the conditions of sale included in the item's description.</li>
              </ul>
            </div>

            {/* Section 5: Termination and Effect of termination */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Termination and Effect of Termination
              </h2>
              <p>
                In addition to any other legal or equitable remedies, MAA KESAR may, without prior notice to you, immediately terminate the Agreement or revoke any or all of your rights granted under this Agreement. Upon any termination of this Agreement, you shall immediately cease all access to and use of the Site and MAA KESAR shall, in addition to any other legal or equitable remedies, immediately revoke all password(s) and account identification issued to you and deny your access to and use of this Site in whole or in part. Any termination of this Agreement shall not affect the respective rights and obligations (including without limitation, payment obligations) of the parties arising before the date of termination.
              </p>
            </div>

            {/* Section 6: International Access */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                International Access
              </h2>
              <p>
                This Site may be accessed from countries other than India. This Site may contain products or references to products that are not available outside of India. Any such references do not imply that such products will be made available outside India. If you access and use this Site outside India you are responsible for complying with your local laws and regulations.
              </p>
            </div>

            {/* Section 7: Disclaimer & Limitation of Liability */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Disclaimer & Limitation of Liability
              </h2>
              <div className="space-y-3 text-[10px] sm:text-xs bg-gray-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200 font-sans text-gray-700 leading-relaxed">
                <p>
                  EXCEPT AS OTHERWISE PROVIDED IN THE STANDARD TERMS OF SALE THAT GOVERN THE SALE OF EACH PRODUCT ON THIS SITE, THIS SITE, THE PRODUCTS OFFERED FOR SALE ON IT, AND THE TRANSACTIONS CONDUCTED THROUGH IT ARE PROVIDED BY MAA KESAR ON AN "AS IS" AND BEST EFFORT BASIS. MAA KESAR MAKES NO REPRESENTATIONS OR WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, AS TO THE OPERATION OF THE SITE OR THE INFORMATION, CONTENT, MATERIALS, OR PRODUCTS INCLUDED ON THIS SITE. TO THE FULL EXTENT PERMISSIBLE BY APPLICABLE LAW, MAA KESAR DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, TITLE, QUIET ENJOYMENT, DATA ACCURACY, AND SYSTEM INTEGRATION. THIS SITE MAY INCLUDE INACCURACIES, MISTAKES, OR TYPOGRAPHICAL ERRORS. MAA KESAR DOES NOT WARRANT THAT THE CONTENT WILL BE UNINTERRUPTED OR ERROR-FREE.
                </p>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, MAA KESAR WILL NOT BE LIABLE FOR ANY DAMAGES OF ANY KIND ARISING FROM THE USE OF THIS SITE, INCLUDING, BUT NOT LIMITED TO INDIRECT, INCIDENTAL, PUNITIVE, EXEMPLARY, SPECIAL, OR CONSEQUENTIAL DAMAGES. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, MAA KESAR'S TOTAL LIABILITY TO YOU FOR ANY DAMAGES (REGARDLESS OF THE FOUNDATION FOR THE ACTION) SHALL NOT EXCEED IN THE AGGREGATE THE AMOUNT OF FEES ACTUALLY PAID BY YOU TO MAA KESAR DURING THE MONTH IMMEDIATELY PRECEDING THE ACT ALLEGEDLY GIVING RISE TO MAA KESAR'S LIABILITY.
                </p>
              </div>
            </div>

            {/* Section 8: Links & Copyright Complaints */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Links & Intellectual Property Remedies
              </h2>
              <p>
                This site may contain links to other sites on the Internet that are owned and operated by third parties. You acknowledge that MAA KESAR is not responsible for the operation of or content located on or through any such site.
              </p>
              <p>
                <strong>Copyright Complaints:</strong> MAA KESAR respects the intellectual property of others. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us at Customer Support.
              </p>
              <p>
                You agree that MAA KESAR's remedy at law for any actual or threatened breach of this Agreement would be inadequate and that MAA KESAR shall be entitled to specific performance or injunctive relief, or both, in addition to any damages that MAA KESAR may be legally entitled to recover, together with reasonable expenses of any form of dispute resolution, including, without limitation, attorneys' fees.
              </p>
              <p>
                No right or remedy of MAA KESAR shall be exclusive of any other, whether at law or in equity, including without limitation damages, injunctive relief, attorneys' fees, and expenses.
              </p>
            </div>

            {/* Section 9: Electronic Communication */}
            <div className="space-y-3">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Electronic Communication
              </h2>
              <p>
                When you visit MAA KESAR or send e-mails to us or give us your feedback, you are communicating with us electronically. You consent to receive communications from us electronically. We will communicate with you by e-mail or by posting notices on this website. You agree that all agreements, notices, disclosures, and other communications that we provide to you electronically satisfy any legal requirement that such communications be in writing.
              </p>
            </div>

            {/* Section 10: Definitions, Trademarks & Your Account */}
            <div className="space-y-4 pt-2">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318] pb-2 border-b border-[#EAD8C0]">
                Definitions, Trademarks & Account Age Rules
              </h2>
              <div className="space-y-2">
                <p>
                  <strong>"Agreement":</strong> means the terms and conditions as detailed herein including all schedules, appendices, annexures, and privacy policy, and will include the references to this agreement as amended, negated, supplemented, varied, or replaced from time to time.
                </p>
                <p>
                  <strong>"Product/Products":</strong> means and includes any goods/merchandise/products/services/offers/display items that are uploaded/showcased/displayed on USMS Saffron Co. Inc. by its Vendor and the related description, information, procedure, processes, warranties, delivery schedule, etc.
                </p>
                <p>
                  <strong>Trademark:</strong> The wordmark of MAA KESAR on the home page of the website & other pages and as used in the communication to the User is registered by MAA KESAR.
                </p>
              </div>
              <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#EAD8C0]">
                <strong className="text-[#5C1318] block mb-1">Your Account & Minors:</strong>
                If you use this site, you are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and also you agree to accept responsibility for all activities that occur under your account or password. MAA KESAR does sell products for children, but it sells them to adults, who can purchase with a credit card or otherwise. If you are under 18, you may use MAA KESAR only with the involvement of a parent or guardian otherwise, MAA KESAR has the right to cancel any order or service to the User. MAA KESAR and its affiliates reserve the right to refuse service, terminate accounts, remove or edit content, or cancel orders at their sole discretion.
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-[#5C1318] rounded-full animate-spin mx-auto"></div>
          <p className="text-xs text-gray-500 font-sans">Loading policy content...</p>
        </div>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-16 text-center space-y-4 font-sans px-4">
        <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Page Not Found</h2>
        <p className="text-xs text-gray-600 font-sans">The requested policy document could not be located.</p>
        <button
          onClick={() => window.history.back()}
          className="mt-4 text-[#D96B27] font-bold text-sm hover:underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  const highlightKeywords = (text: string): React.ReactNode[] => {
    const keywords = [
      'credit card information',
      'credit cards',
      'Secure Socket Layer (SSL)',
      'SSL technology',
      'not be sold, exchanged, transferred',
      'not be stored on our servers',
      'COPPA',
      'orders@maakesar.com',
      'cookies',
      'California Online Privacy Protection Act'
    ];

    const pattern = new RegExp(`(${keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = text.split(pattern);

    return parts.map((part, i) => {
      if (keywords.some(k => k.toLowerCase() === part.toLowerCase())) {
        return (
          <mark key={i} className="bg-[#FAF0E6] text-[#5C1318] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 font-semibold font-sans">
            {part}
          </mark>
        );
      }
      return part;
    });
  };

  const processInlineFormatting = (text: string): React.ReactNode[] => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const inner = part.slice(2, -2);
        return (
          <strong key={index} className="font-semibold text-gray-900 font-sans">
            {highlightKeywords(inner)}
          </strong>
        );
      }
      return <React.Fragment key={index}>{highlightKeywords(part)}</React.Fragment>;
    });
  };

  const renderFormattedContent = (contentStr: string) => {
    if (!contentStr) return null;
    const lines = contentStr.split('\n');

    return lines.map((line, idx) => {
      let cleanLine = line.trim();

      if (!cleanLine) {
        return null;
      }

      // Check for Headings (remove #, ##, ###)
      if (cleanLine.startsWith('# ')) {
        const headingText = cleanLine.replace(/^#\s+/, '');
        return (
          <h2 key={idx} className="font-serif text-lg sm:text-xl lg:text-2xl font-bold text-[#5C1318] pt-4 sm:pt-6 pb-2 border-b border-[#EAD8C0]">
            {headingText}
          </h2>
        );
      }
      if (cleanLine.startsWith('## ')) {
        const headingText = cleanLine.replace(/^##\s+/, '');
        return (
          <h3 key={idx} className="font-serif text-base sm:text-lg lg:text-xl font-bold text-[#5C1318] pt-3 sm:pt-5 pb-2">
            {headingText}
          </h3>
        );
      }
      if (cleanLine.startsWith('### ')) {
        const headingText = cleanLine.replace(/^###\s+/, '');
        return (
          <h4 key={idx} className="font-serif text-sm sm:text-base font-bold text-[#5C1318] pt-2 sm:pt-4 pb-1">
            {headingText}
          </h4>
        );
      }

      // Bullet lists
      const isBullet = cleanLine.startsWith('- ') || cleanLine.startsWith('* ');
      if (isBullet) {
        cleanLine = cleanLine.replace(/^[-*]\s+/, '');
        return (
          <li key={idx} className="ml-4 sm:ml-5 list-disc text-xs sm:text-sm text-gray-700 leading-relaxed py-1 font-sans">
            {processInlineFormatting(cleanLine)}
          </li>
        );
      }

      return (
        <p key={idx} className="text-xs sm:text-sm text-gray-700 leading-relaxed py-1.5 font-sans">
          {processInlineFormatting(cleanLine)}
        </p>
      );
    });
  };

  return (
    <div className="bg-[#FAF6F0] min-h-0 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        
        {/* Header Banner */}
        <div className="bg-[#5C1318] text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 shadow-lg text-center space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 text-[#D4AF37]">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest font-sans">Legal & Security Policy</span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">{pageData.title}</h1>
          <p className="text-[10px] sm:text-xs text-[#EAD8C0] font-sans">Last modified date: {pageData.updatedAt}</p>
        </div>

        {/* Content Card */}
        <div className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl border border-[#EAD8C0] shadow-sm space-y-2">
          {renderFormattedContent(pageData.content)}
        </div>

      </div>
    </div>
  );
};