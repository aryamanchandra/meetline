import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-48 bg-blue-50/30 -z-10"></div>
      <div className="absolute top-60 right-20 w-64 h-64 bg-blue-50/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-60 left-20 w-80 h-80 bg-indigo-50/20 rounded-full blur-3xl -z-10"></div>
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Schedule Meetings <span className="bg-blue-600 bg-clip-text text-transparent">Without the Hassle</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10">
            Timely helps you find the perfect meeting time with your team, clients, or anyone else - all without the back-and-forth emails.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/create-meeting" 
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Create Meeting
            </Link>
            <a 
              href="#features" 
              className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2"
            >
              Learn More
            </a>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-2 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
            {/* App screenshot mockup */}
            <div className="w-full h-[480px] bg-gray-100 rounded-xl overflow-hidden relative">
              {/* Generate a pattern instead of using an image */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="absolute top-0 left-0 w-full h-14 bg-white flex items-center px-4">
                  <div className="w-3 h-3 rounded-full bg-red-400 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400 mr-4"></div>
                  <div className="flex-1 h-6 bg-gray-100 rounded-md"></div>
                </div>
                
                <div className="absolute top-14 left-0 w-52 h-[calc(100%-56px)] bg-blue-100/50 border-r border-blue-200/50">
                  <div className="p-4">
                    <div className="h-8 w-36 bg-white rounded-md mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-6 w-40 bg-white/60 rounded-md"></div>
                      <div className="h-6 w-32 bg-white/60 rounded-md"></div>
                      <div className="h-6 w-36 bg-white/60 rounded-md"></div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-14 left-52 right-0 p-6">
                  <div className="h-10 w-full max-w-md bg-white rounded-md mb-6 mx-auto"></div>
                  
                  <div className="grid grid-cols-7 gap-2 mb-6">
                    {Array.from({length: 7}).map((_, i) => (
                      <div key={i} className="aspect-square bg-white/70 rounded-md flex items-center justify-center">
                        <div className="h-4 w-4 rounded-full bg-blue-500/20"></div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    {Array.from({length: 3}).map((_, i) => (
                      <div key={i} className="h-16 w-full bg-white rounded-md flex items-center p-3">
                        <div className="h-10 w-10 rounded-full bg-blue-200/70 mr-4"></div>
                        <div className="flex-1">
                          <div className="h-4 w-32 bg-gray-300 rounded-md mb-2"></div>
                          <div className="h-3 w-48 bg-gray-200 rounded-md"></div>
                        </div>
                        <div className="h-8 w-24 rounded-md bg-blue-500/20"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-sm px-6 py-4 rounded-xl shadow-sm">
                  <p className="text-gray-700 font-medium">Timely Meeting Scheduler Interface</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div id="features" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Timely?</h2>
            <p className="max-w-2xl mx-auto text-xl text-gray-500">
              Our platform makes scheduling meetings efficient and painless.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Save Time</h3>
              <p className="text-gray-600">
                No more back-and-forth emails trying to find a time that works for everyone.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md group">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Friendly</h3>
              <p className="text-gray-600">
                Automatic timezone conversion makes scheduling across borders simple.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Coordination</h3>
              <p className="text-gray-600">
                Collect availability from everyone and find the perfect time slot automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to simplify your scheduling?</h2>
          <p className="max-w-2xl mx-auto text-xl text-blue-100 mb-8">
            Join thousands of professionals who trust Timely to handle their meeting scheduling.
          </p>
          <Link 
            href="/create-meeting" 
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 font-medium rounded-xl shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Started Now
          </Link>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Timely</h3>
              <p className="text-gray-500">Scheduling made simple</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">GitHub</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-100 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2023 Timely. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
