import { useState } from "react";
import { Brain, Activity, Zap, Heart, Shield, BookOpen, Download, ExternalLink, Play, Lightbulb, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import { Separator } from "@/app/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/components/ui/accordion";
import { motion } from "motion/react";

export function BrainAwarenessPage() {
  const [activeVideo, setActiveVideo] = useState(0);

  const videos = [
    {
      id: 1,
      title: "Understanding Brain Health",
      thumbnail: "https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMG1lZGljYWwlMjBzY2llbmNlfGVufDF8fHx8MTc2OTE4NTkxOXww&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "8:32",
      url: "#"
    },
    {
      id: 2,
      title: "Neuroplasticity Explained",
      thumbnail: "https://images.unsplash.com/photo-1719650592946-55163c4994cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyb3NjaWVuY2UlMjBuZXVyb25zfGVufDF8fHx8MTc2OTE4NTkyMHww&ixlib=rb-4.1.0&q=80&w=1080",
      duration: "6:15",
      url: "#"
    }
  ];

  const keyPoints = [
    { icon: Brain, text: "The brain contains approximately 86 billion neurons", color: "text-purple-600" },
    { icon: Zap, text: "Neural signals can travel up to 268 mph", color: "text-purple-600" },
    { icon: Activity, text: "The brain uses 20% of the body's energy", color: "text-purple-600" },
    { icon: Heart, text: "Regular exercise improves cognitive function", color: "text-purple-600" },
    { icon: Shield, text: "Sleep is crucial for memory consolidation", color: "text-purple-600" },
    { icon: Lightbulb, text: "Learning new skills creates new neural pathways", color: "text-purple-600" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-2 rounded-xl">
                <Brain className="size-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Brain Awareness
                </h1>
                <p className="text-sm text-gray-600">Understanding Your Brain Health</p>
              </div>
            </div>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Medical Education</Badge>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Full Information */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Hero Section */}
            <Card className="border-purple-200 shadow-lg overflow-hidden">
              <div className="relative h-64 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="absolute inset-0 bg-black/20">
                  <img 
                    src="https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMG1lZGljYWwlMjBzY2llbmNlfGVufDF8fHx8MTc2OTE4NTkxOXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Brain Awareness"
                    className="w-full h-full object-cover opacity-40"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white text-center p-6">
                  <div>
                    <h2 className="text-4xl font-bold mb-2">Understanding Brain Health</h2>
                    <p className="text-xl opacity-90">A Comprehensive Guide to Neurological Wellness</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tabs Section */}
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid grid-cols-4 bg-purple-100">
                <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Overview</TabsTrigger>
                <TabsTrigger value="anatomy" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Anatomy</TabsTrigger>
                <TabsTrigger value="health" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Health</TabsTrigger>
                <TabsTrigger value="research" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Research</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-900">
                      <Brain className="size-6 text-purple-600" />
                      What is Brain Awareness?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      Brain Awareness is a global campaign to advance public awareness about the progress and benefits of brain research. 
                      Understanding how our brain works is essential for maintaining optimal cognitive health throughout our lives.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      The human brain is the most complex organ in the body, consisting of billions of neurons that communicate through 
                      trillions of connections called synapses. This intricate network enables everything from basic bodily functions to 
                      complex thought processes, emotions, and behaviors.
                    </p>
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h4 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                        <AlertCircle className="size-5" />
                        Why Brain Awareness Matters
                      </h4>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="size-5 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Promotes early detection and prevention of neurological conditions</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="size-5 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Encourages healthy lifestyle choices that support brain health</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="size-5 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Reduces stigma around mental health and neurological disorders</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="size-5 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Advances scientific research and medical treatments</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="anatomy" className="space-y-4">
                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="text-purple-900">Brain Anatomy & Structure</CardTitle>
                    <CardDescription>Understanding the major regions and their functions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="cerebrum">
                        <AccordionTrigger className="text-purple-900 hover:text-purple-700">
                          Cerebrum
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700">
                          <p className="mb-3">
                            The cerebrum is the largest part of the brain, divided into two hemispheres. It controls voluntary movements, 
                            sensory processing, speech, reasoning, emotions, learning, and fine motor control.
                          </p>
                          <div className="bg-indigo-50 p-3 rounded-md">
                            <strong className="text-indigo-900">Key Functions:</strong>
                            <ul className="mt-2 space-y-1 ml-4 list-disc text-gray-700">
                              <li>Motor control and coordination</li>
                              <li>Language and communication</li>
                              <li>Memory formation and recall</li>
                              <li>Problem-solving and decision-making</li>
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="cerebellum">
                        <AccordionTrigger className="text-purple-900 hover:text-purple-700">
                          Cerebellum
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700">
                          <p className="mb-3">
                            Located at the back of the brain, the cerebellum coordinates voluntary movements, balance, posture, 
                            and motor learning. It ensures smooth, coordinated muscular activities.
                          </p>
                          <div className="bg-indigo-50 p-3 rounded-md">
                            <strong className="text-indigo-900">Key Functions:</strong>
                            <ul className="mt-2 space-y-1 ml-4 list-disc text-gray-700">
                              <li>Balance and equilibrium</li>
                              <li>Fine motor control</li>
                              <li>Timing and precision of movements</li>
                              <li>Motor skill learning</li>
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="brainstem">
                        <AccordionTrigger className="text-purple-900 hover:text-purple-700">
                          Brainstem
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700">
                          <p className="mb-3">
                            The brainstem connects the brain to the spinal cord and controls automatic functions necessary for life, 
                            such as breathing, heart rate, blood pressure, and digestion.
                          </p>
                          <div className="bg-indigo-50 p-3 rounded-md">
                            <strong className="text-indigo-900">Key Functions:</strong>
                            <ul className="mt-2 space-y-1 ml-4 list-disc text-gray-700">
                              <li>Respiratory control</li>
                              <li>Cardiovascular regulation</li>
                              <li>Sleep-wake cycles</li>
                              <li>Consciousness and alertness</li>
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="limbic">
                        <AccordionTrigger className="text-purple-900 hover:text-purple-700">
                          Limbic System
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700">
                          <p className="mb-3">
                            The limbic system is a complex set of structures that regulate emotions, memory formation, motivation, 
                            and various behavioral responses. It includes the hippocampus, amygdala, and hypothalamus.
                          </p>
                          <div className="bg-indigo-50 p-3 rounded-md">
                            <strong className="text-indigo-900">Key Functions:</strong>
                            <ul className="mt-2 space-y-1 ml-4 list-disc text-gray-700">
                              <li>Emotional processing and regulation</li>
                              <li>Long-term memory formation</li>
                              <li>Motivation and reward</li>
                              <li>Fight-or-flight response</li>
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="health" className="space-y-4">
                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-900">
                      <Heart className="size-6 text-purple-600" />
                      Maintaining Brain Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-purple-900 mb-3 text-lg">Lifestyle Factors</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200"
                        >
                          <Activity className="size-8 text-purple-600 mb-2" />
                          <h5 className="font-semibold text-purple-900 mb-2">Physical Exercise</h5>
                          <p className="text-sm text-gray-700">
                            Regular aerobic exercise increases blood flow to the brain, promotes neurogenesis, 
                            and improves cognitive function. Aim for 150 minutes weekly.
                          </p>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200"
                        >
                          <BookOpen className="size-8 text-purple-600 mb-2" />
                          <h5 className="font-semibold text-purple-900 mb-2">Mental Stimulation</h5>
                          <p className="text-sm text-gray-700">
                            Engage in challenging mental activities like reading, puzzles, learning new skills, 
                            or languages to build cognitive reserve and maintain neural plasticity.
                          </p>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200"
                        >
                          <Heart className="size-8 text-purple-600 mb-2" />
                          <h5 className="font-semibold text-purple-900 mb-2">Healthy Diet</h5>
                          <p className="text-sm text-gray-700">
                            Follow a Mediterranean-style diet rich in omega-3 fatty acids, antioxidants, 
                            fruits, vegetables, and whole grains to support brain health.
                          </p>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200"
                        >
                          <Shield className="size-8 text-purple-600 mb-2" />
                          <h5 className="font-semibold text-purple-900 mb-2">Quality Sleep</h5>
                          <p className="text-sm text-gray-700">
                            Prioritize 7-9 hours of quality sleep nightly. Sleep is essential for memory 
                            consolidation, toxin removal, and overall brain restoration.
                          </p>
                        </motion.div>
                      </div>
                    </div>

                    <Separator className="bg-purple-200" />

                    <div>
                      <h4 className="font-semibold text-purple-900 mb-3 text-lg">Risk Factors to Avoid</h4>
                      <div className="space-y-2">
                        {[
                          "Chronic stress and anxiety without management strategies",
                          "Excessive alcohol consumption and substance abuse",
                          "Smoking and exposure to environmental toxins",
                          "Social isolation and lack of meaningful connections",
                          "Untreated chronic conditions (hypertension, diabetes, depression)"
                        ].map((risk, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-md border border-red-200">
                            <AlertCircle className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{risk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="research" className="space-y-4">
                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="text-purple-900">Latest Research & Developments</CardTitle>
                    <CardDescription>Current advances in neuroscience and brain research</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="size-6 text-purple-600 mt-1 flex-shrink-0" />
                          <div>
                            <h5 className="font-semibold text-purple-900 mb-2">Neuroplasticity Research</h5>
                            <p className="text-gray-700 mb-2">
                              Recent studies demonstrate that the brain maintains the ability to reorganize and form new neural 
                              connections throughout life. This neuroplasticity is the foundation for learning, memory, and recovery 
                              from brain injuries.
                            </p>
                            <p className="text-sm text-gray-600 italic">
                              Published: Journal of Neuroscience, 2025
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="size-6 text-indigo-600 mt-1 flex-shrink-0" />
                          <div>
                            <h5 className="font-semibold text-indigo-900 mb-2">Brain-Computer Interfaces</h5>
                            <p className="text-gray-700 mb-2">
                              Breakthrough developments in BCIs are enabling direct communication between the brain and external 
                              devices, offering hope for patients with paralysis and neurodegenerative diseases.
                            </p>
                            <p className="text-sm text-gray-600 italic">
                              Published: Nature Neuroscience, 2025
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="size-6 text-purple-600 mt-1 flex-shrink-0" />
                          <div>
                            <h5 className="font-semibold text-purple-900 mb-2">Alzheimer's Disease Treatment</h5>
                            <p className="text-gray-700 mb-2">
                              New therapeutic approaches targeting amyloid plaques and tau proteins show promising results in 
                              clinical trials, potentially slowing cognitive decline in early-stage patients.
                            </p>
                            <p className="text-sm text-gray-600 italic">
                              Published: The Lancet Neurology, 2026
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="size-6 text-indigo-600 mt-1 flex-shrink-0" />
                          <div>
                            <h5 className="font-semibold text-indigo-900 mb-2">Mental Health Innovations</h5>
                            <p className="text-gray-700 mb-2">
                              Advanced neuroimaging techniques combined with AI are improving diagnosis and treatment 
                              personalization for depression, anxiety, and other mental health conditions.
                            </p>
                            <p className="text-sm text-gray-600 italic">
                              Published: JAMA Psychiatry, 2026
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Resources Section */}
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-900">
                  <BookOpen className="size-6 text-purple-600" />
                  Additional Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-between border-purple-200 hover:bg-purple-50">
                  <span className="flex items-center gap-2">
                    <Download className="size-4" />
                    Download Brain Health Guide (PDF)
                  </span>
                  <ExternalLink className="size-4" />
                </Button>
                <Button variant="outline" className="w-full justify-between border-purple-200 hover:bg-purple-50">
                  <span className="flex items-center gap-2">
                    <BookOpen className="size-4" />
                    Brain Awareness Week Materials
                  </span>
                  <ExternalLink className="size-4" />
                </Button>
                <Button variant="outline" className="w-full justify-between border-purple-200 hover:bg-purple-50">
                  <span className="flex items-center gap-2">
                    <Activity className="size-4" />
                    Interactive Brain Atlas
                  </span>
                  <ExternalLink className="size-4" />
                </Button>
                <Button variant="outline" className="w-full justify-between border-purple-200 hover:bg-purple-50">
                  <span className="flex items-center gap-2">
                    <Shield className="size-4" />
                    Mental Health Support Resources
                  </span>
                  <ExternalLink className="size-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column - Videos and Key Points */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Video Section */}
            <div className="sticky top-24 space-y-6">
              <Card className="border-purple-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-900">
                    <Play className="size-5 text-purple-600" />
                    Educational Videos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Featured Video */}
                  <div className="relative group cursor-pointer overflow-hidden rounded-lg">
                    <img 
                      src={videos[activeVideo].thumbnail}
                      alt={videos[activeVideo].title}
                      className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="bg-white rounded-full p-4 shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="size-8 text-purple-600 fill-purple-600" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <p className="text-white font-semibold">{videos[activeVideo].title}</p>
                      <p className="text-white/80 text-sm">{videos[activeVideo].duration}</p>
                    </div>
                  </div>

                  {/* Video Thumbnails */}
                  <div className="space-y-2">
                    {videos.map((video, index) => (
                      <motion.div
                        key={video.id}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setActiveVideo(index)}
                        className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                          activeVideo === index 
                            ? 'bg-purple-100 border-2 border-purple-600' 
                            : 'bg-gray-50 hover:bg-purple-50 border-2 border-transparent'
                        }`}
                      >
                        <img 
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-20 h-14 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{video.title}</p>
                          <p className="text-xs text-gray-600">{video.duration}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Key Points */}
              <Card className="border-purple-200 shadow-lg bg-gradient-to-br from-purple-50 to-indigo-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-900">
                    <Lightbulb className="size-5 text-purple-600" />
                    Important Facts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {keyPoints.map((point, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm border border-purple-200 cursor-default"
                      >
                        <div className="bg-purple-100 p-2 rounded-lg">
                          <point.icon className={`size-5 ${point.color}`} />
                        </div>
                        <p className="text-sm text-gray-700 flex-1 pt-1">{point.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="border-purple-200 shadow-lg bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-3xl font-bold">86B</p>
                      <p className="text-sm opacity-90">Neurons</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold">20%</p>
                      <p className="text-sm opacity-90">Body Energy</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold">268</p>
                      <p className="text-sm opacity-90">MPH Signals</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold">100T</p>
                      <p className="text-sm opacity-90">Connections</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Call to Action */}
              <Card className="border-purple-200 shadow-lg">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <Brain className="size-12 text-purple-600 mx-auto" />
                    <h3 className="font-semibold text-purple-900">Take Action Today</h3>
                    <p className="text-sm text-gray-700">
                      Start your journey to better brain health with our comprehensive resources and expert guidance.
                    </p>
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                      Get Started
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-90">
            © 2026 Brain Awareness Initiative. All rights reserved. For educational purposes only.
          </p>
          <p className="text-xs opacity-75 mt-2">
            Always consult with healthcare professionals for medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
