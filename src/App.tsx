import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Mail, Linkedin, Phone, CheckCircle2, TrendingUp } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto p-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 pt-8">
          <Badge className="bg-blue-100 text-blue-700 px-4 py-2 hover:bg-blue-100">
            Now Hiring
          </Badge>
          <h1 className="text-5xl text-gray-900">
            Join Our Team – Client Acquisition Freelancer Wanted
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help our agency attract and onboard new clients with performance-based growth potential.
          </p>
        </div>

        {/* Responsibilities Section */}
        <div className="space-y-4">
          <h2 className="text-3xl text-gray-900 text-center">Your Responsibilities</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl text-gray-900">Email Campaigns</h3>
                <p className="text-gray-600">
                  Craft and send personalized outreach emails.
                </p>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Linkedin className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl text-gray-900">Social Media Outreach</h3>
                <p className="text-gray-600">
                  Connect with prospects on LinkedIn, Instagram, and Facebook.
                </p>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl text-gray-900">Cold Calling</h3>
                <p className="text-gray-600">
                  Contact leads directly and pitch our services.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Payment Structure */}
        <Card className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 shadow-xl">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h2 className="text-3xl text-gray-900">Payment Structure</h2>
            </div>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Earn <span className="text-blue-700 font-semibold">10% commission</span> of the project value for every client you bring onboard. 
              Paid only when your efforts convert into paying clients.
            </p>
          </div>
        </Card>

        {/* Ideal Candidate Section */}
        <div className="space-y-6">
          <h2 className="text-3xl text-gray-900 text-center">Ideal Candidate</h2>
          
          <Card className="p-8 rounded-2xl shadow-lg">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900">Results-driven personality</h4>
                  <p className="text-gray-600">You thrive on achieving measurable outcomes</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900">Excellent communication skills</h4>
                  <p className="text-gray-600">Articulate and persuasive in all interactions</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900">Lead generation & conversion experience</h4>
                  <p className="text-gray-600">Proven track record of turning prospects into clients</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900">Consistency in bringing high-quality clients</h4>
                  <p className="text-gray-600">Reliable and focused on quality over quantity</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Opportunity Note */}
        <div className="text-center py-4">
          <p className="text-lg text-gray-700 bg-gray-50 inline-block px-8 py-4 rounded-xl">
            This is an <span className="text-blue-700 font-semibold">ongoing role</span> with performance-based growth potential.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center space-y-6 pb-8">
          <h2 className="text-4xl text-gray-900">
            Apply Now & Start Earning
          </h2>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-xl rounded-xl shadow-lg hover:shadow-xl transition-all">
            Submit Your Application
          </Button>
        </div>
      </div>
    </div>
  );
}