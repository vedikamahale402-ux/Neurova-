import { useEffect, useRef } from "react";

export function BrainInfoPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Inject the HTML content into the iframe
    const iframe = iframeRef.current;
    if (iframe && iframe.contentWindow) {
      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(getHTMLContent());
      doc.close();
    }
  }, []);

  return (
    <iframe
      ref={iframeRef}
      className="w-full h-full border-0"
      title="Brain Information Page"
    />
  );
}

function getHTMLContent() {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Brain Awareness - Understanding Brain Health</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #f5f3ff 0%, #ffffff 50%, #ede9fe 100%);
            min-height: 100vh;
        }

        .header {
            background: linear-gradient(135deg, #7c3aed 0%, #6366f1 100%);
            color: white;
            padding: 2rem 0;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .header-content {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .header-icon {
            font-size: 2.5rem;
        }

        .header h1 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 0.25rem;
        }

        .header p {
            font-size: 0.95rem;
            opacity: 0.9;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 2rem;
            display: grid;
            grid-template-columns: 1.5fr 1fr;
            gap: 2rem;
            align-items: start;
        }

        /* Left Column - Information */
        .content-section {
            background: white;
            border-radius: 12px;
            padding: 2.5rem;
            box-shadow: 0 4px 6px rgba(124, 58, 237, 0.1);
            border: 1px solid rgba(124, 58, 237, 0.1);
        }

        .content-section h2 {
            color: #7c3aed;
            font-size: 2rem;
            margin-bottom: 1.5rem;
            padding-bottom: 0.75rem;
            border-bottom: 3px solid #7c3aed;
        }

        .content-section h3 {
            color: #6366f1;
            font-size: 1.5rem;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }

        .content-section p {
            color: #4b5563;
            margin-bottom: 1.25rem;
            text-align: justify;
            line-height: 1.8;
        }

        .highlight-box {
            background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%);
            border-left: 4px solid #7c3aed;
            padding: 1.5rem;
            margin: 1.5rem 0;
            border-radius: 8px;
        }

        .highlight-box h4 {
            color: #7c3aed;
            margin-bottom: 0.75rem;
            font-size: 1.1rem;
        }

        .highlight-box ul {
            list-style: none;
            padding-left: 0;
        }

        .highlight-box li {
            padding: 0.5rem 0;
            padding-left: 1.5rem;
            position: relative;
            color: #4b5563;
        }

        .highlight-box li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #7c3aed;
            font-weight: bold;
        }

        .sources {
            background: #f9fafb;
            padding: 1.5rem;
            border-radius: 8px;
            margin-top: 2rem;
            border: 1px solid #e5e7eb;
        }

        .sources h3 {
            color: #7c3aed;
            font-size: 1.25rem;
            margin-top: 0;
            margin-bottom: 1rem;
        }

        .sources ul {
            list-style: none;
            padding-left: 0;
        }

        .sources li {
            padding: 0.75rem;
            margin-bottom: 0.5rem;
            background: white;
            border-radius: 6px;
            border-left: 3px solid #7c3aed;
            transition: transform 0.2s;
        }

        .sources li:hover {
            transform: translateX(5px);
            box-shadow: 0 2px 4px rgba(124, 58, 237, 0.2);
        }

        .sources a {
            color: #6366f1;
            text-decoration: none;
            font-size: 0.95rem;
        }

        .sources a:hover {
            text-decoration: underline;
        }

        /* Right Column - Video and Points */
        .sidebar {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .video-section {
            background: white;
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 4px 6px rgba(124, 58, 237, 0.1);
            border: 1px solid rgba(124, 58, 237, 0.1);
        }

        .video-section h3 {
            color: #7c3aed;
            margin-bottom: 1rem;
            font-size: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .video-container {
            position: relative;
            width: 100%;
            padding-bottom: 56.25%; /* 16:9 aspect ratio */
            background: #000;
            border-radius: 8px;
            overflow: hidden;
            margin-bottom: 1rem;
        }

        .video-container video {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .video-controls {
            display: flex;
            gap: 0.5rem;
            margin-top: 1rem;
        }

        .video-controls button {
            flex: 1;
            padding: 0.75rem;
            border: none;
            border-radius: 6px;
            background: linear-gradient(135deg, #7c3aed 0%, #6366f1 100%);
            color: white;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
        }

        .video-controls button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(124, 58, 237, 0.3);
        }

        .video-controls button:active {
            transform: translateY(0);
        }

        .video-thumbnail {
            width: 100%;
            height: 100%;
            object-fit: cover;
            cursor: pointer;
        }

        .play-overlay {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80px;
            height: 80px;
            background: rgba(124, 58, 237, 0.9);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;
        }

        .play-overlay:hover {
            background: rgba(124, 58, 237, 1);
            transform: translate(-50%, -50%) scale(1.1);
        }

        .play-overlay::after {
            content: "▶";
            color: white;
            font-size: 2rem;
            padding-left: 5px;
        }

        .hidden {
            display: none;
        }

        .important-points {
            background: linear-gradient(135deg, #7c3aed 0%, #6366f1 100%);
            border-radius: 12px;
            padding: 1.5rem;
            color: white;
            box-shadow: 0 4px 6px rgba(124, 58, 237, 0.2);
        }

        .important-points h3 {
            color: white;
            margin-bottom: 1rem;
            font-size: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .important-points ul {
            list-style: none;
            padding: 0;
        }

        .important-points li {
            background: rgba(255, 255, 255, 0.15);
            padding: 1rem;
            margin-bottom: 0.75rem;
            border-radius: 8px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.3s;
            animation: fadeInUp 0.5s ease-out forwards;
            opacity: 0;
        }

        .important-points li:nth-child(1) { animation-delay: 0.1s; }
        .important-points li:nth-child(2) { animation-delay: 0.2s; }
        .important-points li:nth-child(3) { animation-delay: 0.3s; }
        .important-points li:nth-child(4) { animation-delay: 0.4s; }
        .important-points li:nth-child(5) { animation-delay: 0.5s; }
        .important-points li:nth-child(6) { animation-delay: 0.6s; }

        .important-points li:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: translateX(5px);
        }

        .point-icon {
            display: inline-block;
            margin-right: 0.5rem;
            font-size: 1.2rem;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-top: 1rem;
            background: white;
            padding: 1.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(124, 58, 237, 0.1);
        }

        .stat-item {
            text-align: center;
            padding: 1rem;
            background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%);
            border-radius: 8px;
            border: 1px solid rgba(124, 58, 237, 0.2);
        }

        .stat-value {
            font-size: 2rem;
            font-weight: bold;
            color: #7c3aed;
            margin-bottom: 0.25rem;
        }

        .stat-label {
            font-size: 0.85rem;
            color: #6b7280;
        }

        @media (max-width: 1024px) {
            .container {
                grid-template-columns: 1fr;
            }

            .sidebar {
                position: static;
            }

            .stats-grid {
                grid-template-columns: repeat(4, 1fr);
            }
        }

        @media (max-width: 640px) {
            .header h1 {
                font-size: 1.5rem;
            }

            .content-section {
                padding: 1.5rem;
            }

            .stats-grid {
                grid-template-columns: 1fr 1fr;
            }
        }

        footer {
            background: linear-gradient(135deg, #581c87 0%, #4338ca 100%);
            color: white;
            text-align: center;
            padding: 2rem;
            margin-top: 4rem;
        }

        footer p {
            margin: 0.5rem 0;
            opacity: 0.9;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <div class="header-icon">🧠</div>
            <div>
                <h1>Brain Awareness</h1>
                <p>Understanding Your Brain Health - A Comprehensive Medical Guide</p>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <div class="container">
        <!-- Left Column - Information -->
        <div class="content-section">
            <h2>What is the Brain?</h2>
            
            <p>
                The brain is a complex organ that controls thought, memory, emotion, touch, motor skills, vision, 
                breathing, temperature, hunger, and every process that regulates our body. Together, the brain and 
                spinal cord that extends from it make up the central nervous system, or CNS. This remarkable organ 
                weighs approximately three pounds in the average adult and contains about 86 billion neurons that 
                communicate through trillions of synaptic connections.
            </p>

            <p>
                The human brain is the command center for the human nervous system. It receives signals from the 
                body's sensory organs and outputs information to the muscles. Despite comprising only about 2% of 
                the body's weight, the brain uses approximately 20% of the body's energy. This high energy consumption 
                is necessary to maintain the complex network of neural pathways and support continuous cognitive functions.
            </p>

            <h3>What is the Brain Made Of?</h3>

            <p>
                Weighing about 3 pounds in the average adult, the brain is about 60% fat. The remaining 40% is a 
                combination of water, protein, carbohydrates, and salts. The brain itself is not a muscle, but contains 
                blood vessels and nerves, including neurons and glial cells. These specialized cells work together to 
                process information, form memories, and coordinate bodily functions.
            </p>

            <p>
                The brain's structure is highly organized into distinct regions, each responsible for specific functions. 
                The cerebrum, the largest part, controls voluntary movements and processes sensory information. The 
                cerebellum coordinates balance and fine motor control, while the brainstem regulates vital automatic 
                functions such as breathing, heart rate, and blood pressure.
            </p>

            <div class="highlight-box">
                <h4>Key Brain Functions:</h4>
                <ul>
                    <li>Processing sensory information from all parts of the body</li>
                    <li>Controlling voluntary movements and motor coordination</li>
                    <li>Regulating involuntary functions like breathing and heartbeat</li>
                    <li>Managing emotions, thoughts, and consciousness</li>
                    <li>Storing and retrieving memories</li>
                    <li>Enabling language, communication, and complex reasoning</li>
                </ul>
            </div>

            <h3>How Does the Brain Work?</h3>

            <p>
                The brain works through an intricate network of neurons that communicate via electrical and chemical 
                signals. When you learn something new, neurons form new connections, a process called neuroplasticity. 
                This remarkable ability allows the brain to adapt, reorganize, and form new neural pathways throughout 
                life, enabling learning, memory formation, and recovery from injury.
            </p>

            <p>
                Neurotransmitters are chemical messengers that transmit signals across synapses from one neuron to 
                another. Different neurotransmitters have different effects: dopamine is associated with reward and 
                motivation, serotonin with mood regulation, and acetylcholine with learning and memory. The balance 
                of these chemicals is crucial for proper brain function and mental health.
            </p>

            <div class="highlight-box">
                <h4>Protecting Your Brain Health:</h4>
                <ul>
                    <li>Engage in regular physical exercise to increase blood flow</li>
                    <li>Maintain a healthy diet rich in omega-3 fatty acids and antioxidants</li>
                    <li>Get adequate sleep (7-9 hours) for memory consolidation</li>
                    <li>Challenge your mind with learning and problem-solving activities</li>
                    <li>Manage stress through meditation, yoga, or relaxation techniques</li>
                    <li>Stay socially connected and maintain meaningful relationships</li>
                </ul>
            </div>

            <h3>Understanding Brain Disorders</h3>

            <p>
                Brain disorders can affect anyone, regardless of age, gender, or background. Common conditions include 
                Alzheimer's disease, Parkinson's disease, epilepsy, stroke, traumatic brain injury, and various mental 
                health conditions. Early detection and intervention are crucial for managing these conditions effectively. 
                Modern neuroscience and medical advances have led to improved treatments and better outcomes for many 
                neurological conditions.
            </p>

            <p>
                Research in neuroscience continues to unveil the mysteries of the brain, leading to breakthrough 
                treatments and therapies. From advanced neuroimaging techniques that allow us to see the brain in 
                action to innovative treatments like deep brain stimulation and targeted drug therapies, the field 
                is rapidly evolving to improve the quality of life for millions of people worldwide.
            </p>

            <!-- Sources Section -->
            <div class="sources">
                <h3>📚 Sources & Additional Resources</h3>
                <ul>
                    <li>
                        <a href="#" target="_blank">
                            National Institute of Neurological Disorders and Stroke (NINDS) - Brain Basics
                        </a>
                    </li>
                    <li>
                        <a href="#" target="_blank">
                            Harvard Medical School - Understanding the Brain
                        </a>
                    </li>
                    <li>
                        <a href="#" target="_blank">
                            Journal of Neuroscience - Latest Research Articles
                        </a>
                    </li>
                    <li>
                        <a href="#" target="_blank">
                            World Health Organization - Brain Health Initiative
                        </a>
                    </li>
                    <li>
                        <a href="#" target="_blank">
                            Alzheimer's Association - Brain Health Resources
                        </a>
                    </li>
                    <li>
                        <a href="#" target="_blank">
                            American Brain Foundation - Educational Materials
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Right Column - Video and Important Points -->
        <aside class="sidebar">
            <!-- Video Section -->
            <div class="video-section">
                <h3>🎥 Educational Video</h3>
                <div class="video-container" id="videoContainer">
                    <img 
                        src="https://images.unsplash.com/photo-1732704573802-8ec393009148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800" 
                        alt="Brain Video Thumbnail"
                        class="video-thumbnail"
                        id="thumbnail"
                    />
                    <div class="play-overlay" id="playOverlay"></div>
                    <video id="brainVideo" class="hidden" controls>
                        <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
                <div class="video-controls">
                    <button id="playBtn">▶ Play</button>
                    <button id="pauseBtn" class="hidden">⏸ Pause</button>
                    <button id="restartBtn">↻ Restart</button>
                </div>
            </div>

            <!-- Important Points -->
            <div class="important-points">
                <h3>💡 Important Facts</h3>
                <ul>
                    <li>
                        <span class="point-icon">🧬</span>
                        The brain contains approximately 86 billion neurons
                    </li>
                    <li>
                        <span class="point-icon">⚡</span>
                        Neural signals can travel up to 268 mph
                    </li>
                    <li>
                        <span class="point-icon">🔋</span>
                        The brain uses 20% of the body's total energy
                    </li>
                    <li>
                        <span class="point-icon">❤️</span>
                        Regular exercise improves cognitive function
                    </li>
                    <li>
                        <span class="point-icon">😴</span>
                        Sleep is crucial for memory consolidation
                    </li>
                    <li>
                        <span class="point-icon">📚</span>
                        Learning new skills creates new neural pathways
                    </li>
                </ul>
            </div>

            <!-- Quick Stats -->
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-value">86B</div>
                    <div class="stat-label">Neurons</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">20%</div>
                    <div class="stat-label">Body Energy</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">268</div>
                    <div class="stat-label">MPH Signals</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">100T</div>
                    <div class="stat-label">Connections</div>
                </div>
            </div>
        </aside>
    </div>

    <!-- Footer -->
    <footer>
        <p><strong>Brain Awareness Initiative</strong></p>
        <p>© 2026 All rights reserved. For educational purposes only.</p>
        <p style="font-size: 0.85rem;">Always consult with healthcare professionals for medical advice.</p>
    </footer>

    <script>
        // Video control functionality
        const video = document.getElementById('brainVideo');
        const thumbnail = document.getElementById('thumbnail');
        const playOverlay = document.getElementById('playOverlay');
        const playBtn = document.getElementById('playBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const restartBtn = document.getElementById('restartBtn');

        // Function to play video
        function playVideo() {
            thumbnail.classList.add('hidden');
            playOverlay.classList.add('hidden');
            video.classList.remove('hidden');
            video.play();
            playBtn.classList.add('hidden');
            pauseBtn.classList.remove('hidden');
            
            // Smooth fade in
            video.style.opacity = '0';
            setTimeout(() => {
                video.style.transition = 'opacity 0.5s ease-in';
                video.style.opacity = '1';
            }, 10);
        }

        // Function to pause video
        function pauseVideo() {
            video.pause();
            playBtn.classList.remove('hidden');
            pauseBtn.classList.add('hidden');
        }

        // Function to restart video
        function restartVideo() {
            video.currentTime = 0;
            playVideo();
        }

        // Event listeners
        playOverlay.addEventListener('click', playVideo);
        thumbnail.addEventListener('click', playVideo);
        playBtn.addEventListener('click', playVideo);
        pauseBtn.addEventListener('click', pauseVideo);
        restartBtn.addEventListener('click', restartVideo);

        // When video ends, show thumbnail again
        video.addEventListener('ended', function() {
            video.classList.add('hidden');
            thumbnail.classList.remove('hidden');
            playOverlay.classList.remove('hidden');
            playBtn.classList.remove('hidden');
            pauseBtn.classList.add('hidden');
            video.currentTime = 0;
        });

        // Smooth scroll for any internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add smooth scroll behavior to the page
        document.documentElement.style.scrollBehavior = 'smooth';
    </script>
</body>
</html>
`;
}