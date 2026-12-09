import React, { useState } from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { base44 } from "@/api/base44Client";
import { trackLeadSubmit } from "@/lib/leadTracking";
import { CheckCircle2, DollarSign, TrendingUp, Gift, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AffiliateSignup() {
  usePageMeta({
    title: "Affiliate Program",
    description: "Join the CRE AI Studio referral program and earn commissions sharing the premier AI training platform for commercial real estate.",
    path: "/AffiliateSignup",
  });
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      alert("Please fill in all fields");
      return;
    }

    // Validation passed and the applicant is being handed off to Rewardful —
    // this is the successful completion of the affiliate application form.
    trackLeadSubmit("affiliate_application");

    // Redirect to Rewardful signup page
    window.location.href = 'https://cre-ai-studio.getrewardful.com/signup';
  };

  return (
    <section className="bg-slate-50 py-8 sm:py-12">
      <div className="relative overflow-hidden bg-slate-900 text-white rounded-3xl lg:rounded-[2.5rem] mx-auto max-w-7xl xl:max-w-screen-xl border-2 border-white/10 shadow-2xl shadow-blue-500/20">
        <div className="relative z-10 flex flex-col items-start justify-start min-h-[50vh] py-10 sm:py-16 px-6 sm:px-12 lg:px-16">
          <div className="flex-1 flex items-center justify-start w-full">
            <div className="relative max-w-full lg:max-w-4xl mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
              >
                Join Our <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">Referral Program</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-3xl mx-auto"
              >
                Earn commissions by sharing CRE AI Studio with your network and help others unlock the power of AI in commercial real estate.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-12 px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="shadow-xl border-0">
            <CardHeader className="bg-slate-50 rounded-t-xl">
              <CardTitle className="text-2xl text-slate-900">Join the Referral Program</CardTitle>
              <CardDescription className="text-slate-600">
                Fill out the form below to join and you'll receive your unique referral link and start earning!
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12 bg-slate-50 border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12 bg-slate-50 border-slate-200"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base rounded-full transition-all duration-300 group"
                >
                  Join Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <Card className="bg-white border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
              <CardTitle className="text-lg text-slate-900">Earn Commissions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm leading-relaxed">Get rewarded for every referral that signs up through your unique link. Watch your earnings grow!</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <CardTitle className="text-lg text-slate-900">Easy Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm leading-relaxed">Track your referrals and earnings in real-time through your intuitive dashboard.</p>
            </CardContent>
          </Card>
          <Card className="bg-white border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Gift className="w-7 h-7 text-white" />
              </div>
              <CardTitle className="text-lg text-slate-900">Marketing Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm leading-relaxed">Access promotional materials and resources to help you succeed and close more deals.</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}